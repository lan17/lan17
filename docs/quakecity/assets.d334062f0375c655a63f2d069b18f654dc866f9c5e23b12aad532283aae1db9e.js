'use strict';

// FTE owns another reference for each open handle. Replacing a directory
// entry must leave those handles valid until their readers close them.
function unmountFile(file) {
  delete FTEH.f[file.n];
  file.n = null;
  _emscriptenfte_buf_release(file.h);
}

function mountFile(name, bytes) {
  const path = 'sniper/' + name;
  const file = FTEH.h[_emscriptenfte_buf_createfromarraybuf(bytes)];
  if (FTEH.f[path]) unmountFile(FTEH.f[path]);
  file.n = path;
  FTEH.f[path] = file;
  return file;
}

// Only names in the server's PAK directory participate. Core files already
// exist in FTE's search paths, and optional engine probes must stay local.
const pak = (() => {
  const directory = new Map();
  const groups = new Map();
  const live = new Map();
  // Each FIFO contains unfinished reads, including those already in flight.
  // Promotion moves the same entry so the safety gate never duplicates a fetch.
  const NOW = 0, AHEAD = 1, BACKGROUND = 2;
  const queues = [new Set(), new Set(), new Set()];
  const priorities = ['high', 'auto', 'low'];
  let active = 0;
  let lastFrame = 0, nextBackground = 0;
  let sweep = 0;

  async function init() {
    const entries = JSON.parse(new TextDecoder().decode(await read('assets.json')));
    for (const [name, size] of Object.entries(entries)) {
      directory.set(name, size);
      // Quake stores each monster's sounds under its model basename.
      if (name.startsWith('sound/')) {
        const model = 'progs/' + name.split('/')[1] + '.mdl';
        if (!groups.has(model)) groups.set(model, []);
        groups.get(model).push(name);
      }
    }
  }

  function available(name) {
    return !directory.has(name) || !!live.get(name)?.file;
  }

  // Before FTE starts, replace both preloaded packs as a pair. Every model
  // and sound is in the local packs, so no streamed overrides should mount.
  function useLocal(pair) {
    [Module.files['id1/pak0.pak'], Module.files['id1/pak1.pak']] = pair;
    directory.clear();
    groups.clear();
  }

  async function download(entry) {
    const {name, priority} = entry;
    active++;
    entry.controller = new AbortController();
    try {
      const signal = AbortSignal.any([entry.controller.signal, AbortSignal.timeout(12000)]);
      const bytes = await read('assets/' + name, signal, priorities[priority]);
      if (signal.aborted || live.get(name) !== entry) return;
      if (bytes.byteLength !== directory.get(name)) throw Error('Incomplete ' + name);
      // Mount raw bytes only. FTE decodes a model or sound on actual use.
      entry.file = mountFile(name, bytes);
      entry.used = performance.now();
      queues[entry.priority].delete(entry);
    } catch (error) {
      if (entry.controller.signal.aborted) return;
      if (++entry.errors >= 3 && entry.priority === NOW) fail(error.message);
      entry.retry = performance.now() + 500 * entry.errors;
    } finally {
      entry.controller = null;
      active--;
    }
  }

  function enqueue(name, priority) {
    if (!directory.has(name)) return 1;
    let entry = live.get(name);
    if (!entry) {
      entry = {name, priority, errors: 0, retry: 0};
      live.set(name, entry);
      queues[priority].add(entry);
    }
    if (priority === BACKGROUND) entry.keep = true;
    entry.used = performance.now();
    if (entry.file) return 1;
    if (priority < entry.priority) {
      queues[entry.priority].delete(entry);
      entry.priority = priority;
      entry.errors = entry.retry = 0;
      queues[priority].add(entry);
    }
    return failed ? -1 : 0;
  }

  function asset(name, required = true) {
    return enqueue(name, required ? NOW : AHEAD);
  }

  function nearby(name, required) {
    asset(name, required);
    const sounds = groups.get(name);
    if (sounds && !probe) for (const sound of sounds) asset(sound, required);
  }

  function mapAsset(name) {
    enqueue(name, BACKGROUND);
  }

  function reset() {
    // Release the old level's reservations. Mounted files remain reusable
    // across mode switches until the normal cold-file sweep.
    for (const [name, entry] of live) {
      entry.keep = false;
      if (entry.file) continue;
      entry.controller?.abort();
      live.delete(name);
    }
    for (const queue of queues) queue.clear();
  }

  function sweepFiles(now) {
    let models = false, sounds = false;
    for (const [name, entry] of live) {
      if (entry.keep || now - entry.used <= 12000 || entry.controller) continue;
      if (entry.file) {
        unmountFile(entry.file);
        if (name.endsWith('.mdl')) models = true;
        else sounds = true;
      } else {
        if (entry.priority === NOW) continue;
        queues[entry.priority].delete(entry);
      }
      live.delete(name);
    }
    if (models) Module._Dale_PurgeModels();
    if (sounds) Module._Dale_PurgeSounds();
  }

  function fill(priority, limit, now) {
    for (const entry of queues[priority]) {
      if (active >= limit) break;
      if (entry.controller || now < entry.retry || entry.errors >= 3) continue;
      download(entry);
    }
  }

  function waiting(report) {
    const now = performance.now();
    if (now >= sweep) {
      sweepFiles(now);
      sweep = now + 1000;
    }
    // Reserve two slots for urgent reads, and one more for the path ahead.
    // Space out optional work on slower frames without blocking gameplay.
    fill(NOW, 6, now);
    fill(AHEAD, 4, now);
    if (queues[BACKGROUND].size && now >= nextBackground) {
      const slow = now - lastFrame > 25;
      fill(BACKGROUND, slow ? 1 : 3, now);
      nextBackground = now + (slow ? 50 : 0);
    }
    lastFrame = now;
    if (report) {
      for (const entry of queues[NOW]) report('assets/' + entry.name, entry.errors, entry.retry);
    }
    return queues[NOW].size;
  }

  return {init, useLocal, asset, available, nearby, waiting, mapAsset, reset};
})();

// FTE owns sections by pointer, but multiple sections can need the same file.
// Keep one transfer (or completed buffer) until the last section lets it go.
function sceneryQueue(read, canYield) {
  const files = new Map();
  // FTE holds the shared mesh after dropping its temporary request bytes.
  const models = new Set();
  const modelPath = id => 'sniper/maps/dale/model_' + id.toString(16).padStart(4, '0') + '.geo';
  let x, y, ahead, landing, active = 0, scheduled = false;

  // The simulation waits within 40 m of a section's edge (half width 2560).
  function blocks(tile, px, py) {
    return Math.abs(px - tile.x) < 4160 && Math.abs(py - tile.y) < 4160;
  }

  // Match SF_LandingReady's float coordinates and 50 m search reach.
  // Each section includes its lower edge and excludes its upper edge.
  function inReach(center, point) {
    const p = Math.fround(point), reach = 50 * 40;
    return center + 2560 > Math.fround(p - reach) && center - 2560 <= Math.fround(p + reach);
  }

  function schedule() {
    // Batch a whole FTE draw before starting optional work.
    if (!scheduled) queueMicrotask(pump);
    scheduled = true;
  }

  function pump() {
    scheduled = false;
    const urgent = [], near = [], visible = [], hints = [], optional = [];
    const candidates = [], runningVisible = [], runningNear = [];
    let blocked = false, running = 0;
    for (const file of files.values()) {
      if (file.bytes || file.retry) continue;
      let queue = optional;
      for (const owner of file.owners) {
        const tile = owner.hintFor ?? owner;
        if (!tile.ground) {
          if (tile.visible && queue === optional) queue = visible;
          continue;
        }
        // During travel the player is paused. Reserve new slots for the
        // destination even while its height pack is still arriving.
        if (landing ? inReach(tile.x, landing[0]) && inReach(tile.y, landing[1]) :
            blocks(tile, x, y)) {
          queue = owner.hintFor ? hints : urgent;
          break;
        }
        if (landing && owner.hintFor) continue;
        // Prefer the next ring of ground before distant sections and optional models.
        if (!Number.isFinite(x + y) ||
            Math.max(Math.abs(x - tile.x), Math.abs(y - tile.y)) < 3 * 5120)
          queue = owner.hintFor ? hints : near;
      }
      // A second section may still hint at a model already requested by FTE.
      if (queue === hints && models.has(file.path)) queue = visible;
      if (queue === urgent) blocked = true;
      if (!file.controller) queue.push(file);
      else if (!file.controller.signal.aborted) {
        running++;
        if (!file.yielded && queue === optional) candidates.push(file);
        // As the section arrives the concurrency limit drops from six to
        // four. Don't preempt its model for speculative neighboring ground.
        if (!file.yielded && (queue === visible || queue === hints)) runningVisible.push(file);
        if (!file.yielded && queue === near) runningNear.push(file);
      }
    }
    if (landing && !blocked) return;

    // A new row can bring several pairs at once. Start the ones nearest
    // the next camera pose first, without changing priority or interrupting
    // active reads. A shared texture follows its nearest section.
    if (!blocked && ahead && near.length > 1) {
      const [px, py] = ahead;
      for (const file of near) {
        file.distance = Infinity;
        for (const tile of file.owners)
          if (tile.ground)
            file.distance = Math.min(file.distance, (px - tile.x) ** 2 + (py - tile.y) ** 2);
      }
      near.sort((a, b) => a.distance - b.distance);
    }

    // Ignore pending aborts when calculating the shortfall. Their slots
    // still count against active until start() finishes unwinding.
    // Visible skyline can take the fourth slot after nearby ground. Both
    // can displace predictions, but only urgent ground can displace either.
    const waiting = blocked ? urgent : near.concat(visible);
    const limit = blocked ? 6 : 4;
    const need = running + waiting.length - limit;
    if (canYield && waiting.length && need > 0) {
      if (blocked) candidates.push(...runningVisible, ...runningNear);
      const victims = candidates.filter(file => canYield(file.path));
      // After a move, more than four earlier reads may still be running.
      // Don't interrupt any if we can't free even one usable slot.
      if (running - victims.length < limit) {
        for (const file of victims.slice(0, need)) {
          // Keep all owners, requeue at the tail and let a resumed file finish.
          file.yielded = true;
          files.delete(file.path);
          files.set(file.path, file);
          file.controller.abort();
        }
      }
    }
    for (const file of waiting) {
      if (active >= limit) break;
      start(file, blocked ? 'high' : 'auto');
    }
    // Overlap nearby model downloads with the section payload, using only
    // spare slots. Hints neither preempt other work nor block a landing.
    for (const file of hints) {
      if (active >= limit) break;
      start(file, 'low');
    }
    if (blocked) return;
    for (const file of optional) {
      if (active >= 3) break;
      start(file, 'low');
    }
  }

  function assemble(tile) {
    if (tile.hintFor) return;
    tile.error = tile.files.find(part => part.error)?.error;
    if (!tile.files.every(part => part.bytes)) return;
    tile.pair = [tile.files[0].bytes, tile.files[1]?.bytes ?? new Uint8Array()];
  }

  async function start(file, priority) {
    active++;
    file.controller = new AbortController();
    // Queue time is not network time. Each retry gets a fresh deadline.
    const signal = AbortSignal.any([file.controller.signal, AbortSignal.timeout(20000)]);
    try {
      const bytes = await read(file.path, signal, priority);
      if (signal.aborted) throw signal.reason;
      file.bytes = new Uint8Array(bytes);
      file.error = null;
      for (const tile of file.owners) assemble(tile);
    } catch (error) {
      if (file.controller.signal.aborted) return;
      console.warn('Scenery download failed', file.path, error);
      if (++file.attempts >= 3) {
        for (const tile of file.owners) {
          if (tile.ground) {
            if (loadingMap) fail(error.message);
            file.error = tile.error = error.message;
          }
        }
        // An empty completion lets FTE skip an unavailable district or
        // shared model without blocking its owner or retrying forever.
        if (/^sniper\/maps\/dale\/(?:sky|model)_[0-9a-f]{4}\.geo$/.test(file.path)) {
          file.bytes = new Uint8Array();
          for (const tile of file.owners) assemble(tile);
          return;
        }
      }
      file.retry = performance.now() + 2500;
      file.timer = setTimeout(() => {
        file.retry = 0;
        schedule();
      }, 2500);
    } finally {
      file.controller = null;
      active--;
      schedule();
    }
  }

  function share(tile, path) {
    let file = files.get(path);
    if (!file) {
      file = {path, owners: new Set(), attempts: 0};
      files.set(path, file);
    }
    file.owners.add(tile);
    tile.files.push(file);
  }

  function add(mesh, ground, modelHints) {
    const tile = {ground, files: []};
    let ids;
    if (ground) {
      // Signed 12-bit section coordinates match FTE's sect_xxx_yyy paths.
      const center = hex => ((parseInt(hex, 16) << 20 >> 20) + 0.5) * 5120;
      const [, sx, sy] = mesh.match(/sect_([0-9a-f]{3})_([0-9a-f]{3})/);
      tile.x = center(sx);
      tile.y = center(sy);
      ids = modelHints?.[sx + '_' + sy];
    }
    share(tile, mesh);
    if (ground) {
      share(tile, ground);
      if (Array.isArray(ids) && ids.length <= 4096) {
        for (const id of new Set(ids)) {
          if (!Number.isInteger(id) || id < 0 || id > 65535) continue;
          const path = modelPath(id);
          if (!models.has(path)) share(tile.hints ??= {hintFor: tile, files: []}, path);
        }
      }
    } else if (/^sniper\/maps\/dale\/model_[0-9a-f]{4}\.geo$/.test(mesh)) {
      models.add(mesh);
      tile.visible = true;
    }
    assemble(tile);
    schedule();
    return tile;
  }

  function release(tile) {
    if (tile.hints) {
      // FTE drops a complete tile just before requesting its real models
      // in the same call. Keep in-flight and ready bytes through that handoff.
      if (tile.pair) queueMicrotask(() => release(tile.hints));
      else release(tile.hints);
    }
    for (const file of tile.files) {
      file.owners.delete(tile);
      if (file.owners.size) continue;
      files.delete(file.path);
      clearTimeout(file.timer);
      file.controller?.abort();
    }
    schedule();
  }

  return {
    add, release, blocks,
    releaseModel(id) { models.delete(modelPath(id)); },
    setVisible(tile, visible) {
      if (!tile || tile.visible === visible) return;
      tile.visible = visible;
      schedule();
    },
    focus(px, py, views) {
      if (x === px && y === py && ahead === views) return;
      x = px;
      y = py;
      ahead = views;
      if (files.size) schedule();
    },
    landing(point) { landing = point; schedule(); }
  };
}
