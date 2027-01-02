'use strict';

// The central square is always mounted (start.pak and the loose authored
// sections). Elsewhere sf_bootstrap.py groups 8 × 8 sections around multiples
// of eight, including across zero. Never use coarse rendering for collision.
window.sf.terrain = (() => {
  const [west, south, east, north] = sf.bounds;
  const packs = new Map();
  const group = section => Math.floor((section + 4) / 8);
  const hex = n => (n & 4095).toString(16).padStart(3, '0');
  const central = (x, y) => x >= -8 && x < 8 && y >= -8 && y < 8;
  let sweep = 0, fetching = 0;

  function unpack(buffer, gx, gy) {
    const data = new DataView(buffer);
    const u32 = i => data.getUint32(i, true);
    const dir = u32(4), size = u32(8);
    if (u32(0) !== 0x4b434150 || dir < 12 || dir + size !== buffer.byteLength ||
        size % 64 || size > 64 * 64) throw Error('Invalid terrain pack');
    // Accept only the exact height grids expected in this group. Validate
    // the whole set before exposing any files to the simulation.
    const decoder = new TextDecoder();
    const files = new Map();
    for (let i = dir; i < dir + size; i += 64) {
      const name = decoder.decode(new Uint8Array(buffer, i, 56)).split('\0')[0];
      const start = u32(i + 56), length = u32(i + 60);
      if (start < 12 || length < 12 || start + length > dir || u32(start) !== 0x534d4d48 ||
          u32(start + 4) !== 2 || files.has(name)) throw Error('Invalid terrain grid');
      // HMS v2 flags for a full height grid and a 64 × 64 shadow channel.
      const flags = u32(start + 8);
      const expected = (flags & 4 ? 4416 : 64) + (flags & 8 ? 4096 : 0);
      if ((flags & ~12) || length !== expected) throw Error('Invalid terrain grid');
      files.set(name, buffer.slice(start, start + length));
    }
    const mounted = [];
    for (let y = Math.max(south, gy * 8 - 4); y < Math.min(north, gy * 8 + 4); y++)
      for (let x = Math.max(west, gx * 8 - 4); x < Math.min(east, gx * 8 + 4); x++) {
        if (central(x, y)) continue;
        const name = 'maps/dale/sect_' + hex(x) + '_' + hex(y) + '.hms';
        if (!files.has(name)) throw Error('Missing ' + name);
        mounted.push(name);
      }
    return mounted.map(name => mountFile(name, files.get(name)));
  }

  const heightPath = (gx, gy) => 'height/height_' + hex(gx) + '_' + hex(gy) + '.pak';

  // Squared distance in sections for cache eviction. Use the same tile
  // centers as nextAsset, but keep an entire height pack near any of its tiles.
  const signed = code => parseInt(code, 16) << 20 >> 20;
  function distance(path, [px, py]) {
    const x = px / 5120, y = py / 5120;
    const tile = /^sniper\/maps\/dale\/sect_([0-9a-f]{3})_([0-9a-f]{3})\.geo$/.exec(path)
      || /^sniper\/textures\/dale\/city_([0-9a-f]{3})_([0-9a-f]{3})\.png$/.exec(path);
    if (tile) return (signed(tile[1]) + 0.5 - x) ** 2 + (signed(tile[2]) + 0.5 - y) ** 2;
    const ground = /^sniper\/textures\/dale\/ground_([0-5])_([0-4])\.png$/.exec(path);
    if (ground) return (ground[1] - 3 + 0.5 - x) ** 2 + (ground[2] - 3 + 0.5 - y) ** 2;
    const pack = /^height\/height_([0-9a-f]{3})_([0-9a-f]{3})\.pak$/.exec(path);
    if (!pack) return;
    const dx = Math.max(0, Math.abs(signed(pack[1]) * 8 - x) - 4);
    const dy = Math.max(0, Math.abs(signed(pack[2]) * 8 - y) - 4);
    return dx * dx + dy * dy;
  }

  // Walk only the non-water sections in sf_sections.bounds. Rebuild the
  // 128 m rings after half a tile of movement. A turn only reorders the
  // current ring, and completed paths survive travel and mode switches.
  let originX, originY, rings, ring;
  function nextAsset([px, py, , yaw], seen) {
    const x = px / 5120, y = py / 5120;
    const cols = east - west;
    if (!rings || Math.hypot(x - originX, y - originY) >= 0.5) {
      originX = x;
      originY = y;
      rings = [];
      ring = 0;
      for (let i = 0; i < sf.sections.length; i += 3) {
        if (!(sf.sections[i] || sf.sections[i + 1] || sf.sections[i + 2])) continue;
        const sx = west + i / 3 % cols, sy = south + Math.floor(i / 3 / cols);
        const radius = Math.floor(Math.hypot(sx + 0.5 - x, sy + 0.5 - y));
        (rings[radius] ??= []).push({sx, sy});
      }
    }

    const angle = yaw * Math.PI / 180;
    const forwardX = Math.cos(angle), forwardY = Math.sin(angle);
    while (ring < rings.length) {
      const tiles = rings[ring];
      let best, score = -Infinity;
      for (const tile of tiles ?? []) {
        const {sx, sy} = tile;
        if (!tile.paths) {
          const key = hex(sx) + '_' + hex(sy);
          // The original 6 × 5 Dalewood grid keeps its authored texture names.
          const image = sx >= -3 && sx < 3 && sy >= -3 && sy < 2
            ? 'ground_' + (sx + 3) + '_' + (sy + 3) : 'city_' + key;
          tile.paths = ['sniper/maps/dale/sect_' + key + '.geo',
            'sniper/textures/dale/' + image + '.png'];
          if (!central(sx, sy)) tile.paths.unshift(heightPath(group(sx), group(sy)));
        }
        const path = tile.paths.find(name => !seen.has(name));
        if (!path) continue;
        const dx = sx + 0.5 - x, dy = sy + 0.5 - y;
        const facing = (dx * forwardX + dy * forwardY) / (Math.hypot(dx, dy) || 1);
        if (facing > score) {
          score = facing;
          best = path;
        }
      }
      if (best) return best;
      rings[ring++] = null;
    }
  }

  function request(gx, gy, optional = false) {
    const key = gx + gy * 4096;
    let pack = packs.get(key);
    const now = performance.now();
    // Local prefetch and landings always have priority. A broad skyline
    // must not start a request for every visible height pack at once.
    if (optional && fetching >= 4 && !pack?.files) return;
    if (!pack) {
      pack = {attempts: 0, path: heightPath(gx, gy)};
      packs.set(key, pack);
    }
    pack.used = now;
    if (!pack.promise || (pack.error && now >= pack.retry)) {
      pack.error = null;
      fetching++;
      pack.promise = read(pack.path, AbortSignal.timeout(12000), optional ? 'low' : 'high')
        .then(bytes => { pack.files = unpack(bytes, gx, gy); })
        .catch(error => {
          pack.error = error;
          pack.retry = performance.now() + 500 * ++pack.attempts;
        }).finally(() => { fetching--; });
    }
    return pack;
  }

  function has(x, y, draw) {
    if (central(x, y)) return true;
    if (x < west || x >= east || y < south || y >= north) return false;
    const gx = group(x), gy = group(y);
    // Distant physics traces may query a grid, but only the local player
    // and the renderer can initiate requests.
    return !!(draw ? request(gx, gy, true) : packs.get(gx + gy * 4096))?.files;
  }

  function around(x, y, radius) {
    const x0 = Math.max(west, Math.floor((x - radius) / 5120));
    const y0 = Math.max(south, Math.floor((y - radius) / 5120));
    const x1 = Math.min(east - 1, Math.floor((x + radius) / 5120));
    const y1 = Math.min(north - 1, Math.floor((y + radius) / 5120));
    const result = [];
    // A wide fly view can span three packs on either axis. Include the
    // middle packs, skipping intersections entirely covered by start.pak.
    for (let gx = group(x0); gx <= group(x1); gx++) {
      for (let gy = group(y0); gy <= group(y1); gy++) {
        if (central(Math.max(x0, gx * 8 - 4), Math.max(y0, gy * 8 - 4)) &&
            central(Math.min(x1, gx * 8 + 3), Math.min(y1, gy * 8 + 3))) continue;
        result.push(request(gx, gy));
      }
    }
    return result;
  }

  async function ensure(x, y) {
    const landing = around(x, y, 2560);
    await Promise.all(landing.map(p => p.promise));
    for (const pack of landing) if (pack.error) throw pack.error;
  }

  function waiting(x, y, detailMetres, report) {
    if (!Number.isFinite(x + y)) return 0;
    const now = performance.now();
    if (now >= sweep) {
      // Lead the detailed square by 120 m. The 64 m collision wait below
      // stays local, regardless of how far out we render.
      // FTE requests the visible outer rings separately at low priority.
      const local = detailMetres === -1 ? 320 : Math.min(detailMetres, 576);
      around(x, y, 40 * (local + 120));
      for (const [key, pack] of packs) {
        if (now - pack.used < 15000 || (!pack.files && !pack.error)) continue;
        pack.files?.forEach(unmountFile);
        packs.delete(key);
      }
      sweep = now + 1000;
    }
    if (Math.max(Math.abs(x), Math.abs(y)) < 8 * 5120 - 2560) return 0;
    let missing = 0;
    for (const pack of around(x, y, 2560)) {
      if (pack.error && pack.attempts >= 3) fail(pack.error.message);
      if (!pack.files) {
        missing++;
        report?.(pack.path, pack.attempts, pack.retry);
      }
    }
    return missing;
  }

  let started = false, pair;
  async function refine() {
    if (started) return;
    started = true;
    async function fetchPart(name) {
      for (let attempt = 1; ; attempt++) {
        try {
          return await read(name, AbortSignal.timeout(90000), 'low');
        } catch (error) {
          if (attempt === 3) throw error;
          await new Promise(resolve => setTimeout(resolve, 2000 * attempt));
        }
      }
    }
    try {
      const files = await Promise.all([fetchPart('horizon.geo'), fetchPart('region.png')]);
      pair = files.map(bytes => new Uint8Array(bytes));
    } catch (error) {
      console.warn('Keeping the starter terrain', error);
    }
  }

  function finish(success) {
    const files = pair;
    pair = undefined;
    if (!success) return;
    // The engine has copied the two buffers. Future mode changes and map
    // restarts can open the upgraded files directly without another request.
    for (const [index, name] of ['maps/dale/horizon.geo', 'textures/dale/region.png'].entries()) {
      mountFile(name, files[index].buffer);
      Module.files['sniper/' + name] = files[index].buffer;
    }
  }
  return {has, ensure, waiting, nextAsset, distance, refine, ready: () => pair, finish};
})();
