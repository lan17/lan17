'use strict';

// Keep only encoded San Francisco assets. A synthetic key records the size
// alongside each body, so an interrupted write can't leave a separate index
// out of sync. Neither launch URLs nor the gateway's cookies go to disk.
window.sf.sceneryCache = function(limit, seen, position, variant) {
  const published = !!sf.release;
  const prefix = published ? 'cityquake-sf-pages-' : 'cityquake-scenery-';
  const loopback = location.hostname === '127.0.0.1';
  const base = location.origin + '/__scenery__/';
  const files = new Map();
  const pending = new Map();
  let disk, memory = false, used = 0, writable = false, fullAt;
  let writes = Promise.resolve();

  // Plain Wi-Fi and restricted HTTPS contexts may lack usable Cache Storage.
  // Discard any partial disk index before retaining encoded tiles in this tab.
  function useMemory() {
    disk = null;
    files.clear();
    used = 0;
    memory = location.protocol === 'http:' || location.protocol === 'https:';
    writable = memory;
    if (memory) limit = Math.min(limit, 64e6);
  }

  // Loopback can skip validation within a revision. Everywhere else we
  // check each ETag anyway, so keep compatible files across map updates.
  function bucket(names) {
    // Published URLs identify the encoding and content of each file, so
    // releases and browser decoder upgrades can share one cache.
    if (published) return prefix + 'v1';
    if (!loopback) {
      const existing = names.find(key => key.startsWith(prefix) && key.endsWith('-' + variant));
      if (existing) return existing;
    }
    return prefix + sf.sceneryVersion + '-' + variant;
  }

  async function responseStore(owner) {
    if (!window.caches) return;
    const names = await caches.keys();
    const name = bucket(names);
    if (!owner && !names.includes(name)) return;
    const cache = await caches.open(name);
    const keys = await cache.keys();
    // Some WebKit profiles resolve put() even when the record is unreadable.
    if (!keys.length) {
      if (!owner) return;
      const probe = base + 'probe';
      await cache.put(probe, new Response('ok'));
      const readable = await cache.match(probe);
      await cache.delete(probe);
      if (!readable || await readable.text() !== 'ok') {
        await caches.delete(name);
        return;
      }
    }
    if (owner) {
      for (const old of names)
        if (old.startsWith(prefix) && old !== name) await caches.delete(old);
    }
    return {
      keys,
      match: url => cache.match(url),
      delete: url => cache.delete(url),
      put: (url, blob, headers) => cache.put(url, new Response(blob, {headers}))
    };
  }

  // WebKit can still offer origin-private files when Cache Storage fails.
  // Keep the headers and payload in one write. The size in the file name
  // lets us index without opening files and slice off just the header.
  async function fileStore(owner) {
    if (!navigator.storage?.getDirectory || !window.FileSystemFileHandle?.prototype.createWritable) return;
    const root = await navigator.storage.getDirectory();
    const store = await root.getDirectoryHandle('cityquake-scenery', {create: owner});
    const names = [];
    for await (const key of store.keys()) names.push(key);
    const name = bucket(names);
    const dir = await store.getDirectoryHandle(name, {create: owner});
    if (owner) {
      for (const old of names)
        if (old.startsWith(prefix) && old !== name) await store.removeEntry(old, {recursive: true});
    }
    const keys = [];
    for await (const key of dir.keys()) keys.push({url: base + decodeURIComponent(key)});
    const filename = url => encodeURIComponent(url.slice(base.length));
    return {
      keys,
      delete: url => dir.removeEntry(filename(url)),
      async match(url) {
        const handle = await dir.getFileHandle(filename(url));
        const file = await handle.getFile();
        const offset = file.size - Number(url.slice(url.lastIndexOf('?') + 1));
        if (offset < 1 || offset > 4096) return;
        const headers = JSON.parse(await file.slice(0, offset).text());
        return new Response(file.slice(offset), {headers});
      },
      async put(url, blob, headers) {
        const handle = await dir.getFileHandle(filename(url), {create: true});
        let stream;
        try {
          stream = await handle.createWritable();
          await stream.write(new Blob([JSON.stringify(Object.fromEntries(headers)), blob]));
          await stream.close();
        } catch (error) {
          await stream?.abort().catch(() => {});
          await dir.removeEntry(filename(url)).catch(() => {});
          throw error;
        }
      }
    };
  }

  async function open(owner = true) {
    const cache = await responseStore(owner).catch(() => null) ||
      await fileStore(owner).catch(() => null);
    if (!cache) {
      if (owner) useMemory();
      return;
    }
    // Drop the browser's Request objects after indexing the URLs.
    const {keys, ...storage} = cache;
    for (const {url} of keys) {
      const [path, bytes] = url.slice(base.length).split('?');
      const size = Number(bytes);
      if (!url.startsWith(base) || !Number.isSafeInteger(size) || size <= 0 || files.has(path)) {
        if (owner) await cache.delete(url);
        continue;
      }
      files.set(path, {url, size});
      used += size;
    }
    disk = storage;
    if (owner && used > limit) await makeRoom(0);
    for (const path of files.keys()) seen.add(path);
    writable = owner;
  }

  // One writer owns the byte count. Other tabs can reuse existing files.
  async function start() {
    if (!navigator.locks) return open();
    let finish, fail;
    const started = new Promise((resolve, reject) => { finish = resolve; fail = reject; });
    navigator.locks.request(prefix, {ifAvailable: true}, async lock => {
      await open(!!lock);
      finish();
      if (lock && disk) {
        await new Promise(resolve => addEventListener('pagehide', resolve, {once: true}));
        writable = false;
        await writes;
      }
    }).catch(fail);
    return started;
  }
  const ready = start().catch(useMemory);

  async function remove(path) {
    const entry = files.get(path);
    if (!entry) return;
    if (disk) await disk.delete(entry.url);
    files.delete(path);
    seen.delete(path);
    used -= entry.size;
  }

  // Reclaim a little headroom in one pass. A speculative download at the
  // outer edge must never displace the ground closer to the player.
  async function makeRoom(size, speculativePath) {
    if (used + size <= limit) return true;
    const pose = position() ?? [0, 0];
    const distance = path => sf.terrain.distance(path, pose) ?? 0;
    const minimum = speculativePath ? distance(speculativePath) : -1;
    const victims = [];
    let available = limit - used;
    for (const [path, entry] of files) {
      const score = distance(path);
      if (score <= minimum) continue;
      available += entry.size;
      victims.push({path, score});
    }
    if (available < size) {
      fullAt = pose;
      return false;
    }
    victims.sort((a, b) => b.score - a.score);
    for (const {path} of victims) {
      await remove(path);
      if (used + size <= limit - Math.floor(limit / 100)) break;
    }
    return true;
  }

  async function put(path, blob, headers, speculative) {
    if (!writable || !blob.size || blob.size > limit) return;
    await remove(path);
    if (!await makeRoom(blob.size, speculative && path)) return;
    const entry = {size: blob.size};
    if (memory) {
      entry.blob = blob;
      entry.headers = headers;
    } else {
      entry.url = base + path + '?' + blob.size;
      try {
        await disk.put(entry.url, blob, headers);
      } catch (error) {
        // The browser can grant less than the device preset. Retry once
        // within the payload size it already accepted, using the same policy.
        if (error.name !== 'QuotaExceededError' || used < blob.size) throw error;
        limit = used;
        if (!await makeRoom(blob.size, speculative && path)) return;
        await disk.put(entry.url, blob, headers);
      }
    }
    files.set(path, entry);
    used += blob.size;
    seen.add(path);
  }

  // Serialize writes, never the renderer's reads. Only an immediate reuse
  // of the very same file waits for the write to finish.
  function enqueue(path, task) {
    const write = writes.then(task).catch(() => { writable = false; });
    writes = write;
    pending.set(path, write);
    write.then(() => { if (pending.get(path) === write) pending.delete(path); });
  }

  // Interrupted wire bytes belong only to this tab. They never enter the
  // completed-file index, count as a cache hit, or survive a version change.
  const partials = new Map();
  const partialLimit = 32e6;
  let partialBytes = 0;

  function forget(url) {
    const saved = partials.get(url);
    if (!saved) return;
    partialBytes -= saved.blob.size;
    partials.delete(url);
  }

  function remember(url, headers, {prefix, chunks, total}) {
    // Discard a completed but undecodable file. If we failed before the
    // first new byte, the previous prefix is still usable.
    if (!chunks) return forget(url);
    if (!chunks.length) return;
    forget(url);
    const size = chunks.reduce((n, chunk) => n + chunk.byteLength, prefix?.size ?? 0);
    if (!size || size >= total || size > partialLimit) return;
    while (partialBytes + size > partialLimit || partials.size >= 128)
      forget(partials.keys().next().value);
    if (prefix) chunks.unshift(prefix);
    partials.set(url, {blob: new Blob(chunks), total, tag: headers.get('ETag'),
      type: headers.get('Content-Type'), encoding: headers.get('X-CityQuake-Encoding')});
    partialBytes += size;
  }

  function matchesRange(response, saved) {
    const h = response.headers;
    const {blob, total, tag, type, encoding} = saved;
    return response.status === 206 && h.get('ETag') === tag &&
      !/no-store/i.test(h.get('Cache-Control') || '') &&
      !h.has('Content-Encoding') && h.get('Content-Type') === type &&
      h.get('X-CityQuake-Encoding') === encoding &&
      h.get('Content-Range') === `bytes ${blob.size}-${total - 1}/${total}` &&
      Number(h.get('Content-Length')) === total - blob.size;
  }

  async function read(path, url, options, consume) {
    await ready;
    // Shared meshes recur across tiles but have no single map coordinate.
    // Keep one-time starter and horizon files out of the small RAM budget.
    const cacheable = disk || (memory && (path.startsWith('sniper/maps/dale/model_') ||
      sf.terrain.distance(path, [0, 0]) !== undefined));
    if (pending.has(path)) await pending.get(path);
    const entry = files.get(path);
    const [codec, hash] = published ? url.split('/').slice(-2) : [];
    let response;
    if (entry) {
      const cached = memory ? new Response(entry.blob, {headers: entry.headers}) :
        await disk.match(entry.url).catch(() => null);
      options.signal?.throwIfAborted();
      const tag = cached?.headers.get('ETag');
      if (tag) {
        // Published files must match both parts of the manifest key.
        // Only private links use loopback freshness or gateway validation.
        const fresh = published
          ? tag === '"' + hash + '"' && cached.headers.get('X-SF-Codec') === codec
          : loopback && Date.now() < Number(cached.headers.get('X-Fresh-Until'));
        if (!published && !fresh) {
          response = await fetch(url, {...options, cache: 'no-store',
            headers: {...options.headers, 'If-None-Match': tag}});
        }
        if (fresh || response?.status === 304) {
          try {
            return await consume(cached, true);
          } catch {
            options.signal?.throwIfAborted();
            // A damaged body must not poison subsequent retries.
            response = null;
          }
        }
      }
      if (writable) enqueue(path, () => remove(path));
    }

    let saved = !response && partials.get(url);
    if (saved) {
      const headers = {...options.headers, Range: 'bytes=' + saved.blob.size + '-', 'If-Range': saved.tag};
      response = await fetch(url, {...options, headers, cache: 'no-store'});
      if (!matchesRange(response, saved)) {
        // A changed file or a server ignoring Range normally returns a full
        // 200. A rejected or malformed range needs a clean request instead.
        forget(url);
        saved = null;
        if ([206, 400, 416, 501].includes(response.status) ||
            (response.ok && response.headers.has('Content-Range'))) {
          await response.body?.cancel();
          response = await fetch(url, {...options, cache: 'no-store'});
        }
      }
    }
    if (!response) response = await fetch(url, disk && writable ? {...options, cache: 'no-store'} : options);
    if (!saved && (response.status === 206 || (response.ok && response.headers.has('Content-Range')))) {
      await response.body?.cancel();
      throw TypeError('Unexpected partial scenery response');
    }
    const control = response.headers.get('Cache-Control') || '';
    const tag = response.headers.get('ETag');
    if (!saved && (!tag || response.status !== 200 || /no-store/i.test(control)))
      return consume(response);
    const total = saved?.total ?? Number(response.headers.get('Content-Length'));
    const resumable = saved || (response.headers.get('Accept-Ranges')?.toLowerCase() === 'bytes' &&
      !response.headers.has('Content-Encoding') && /^"[^"]+"$/.test(tag) &&
      Number.isSafeInteger(total) && total > 0);
    const partial = resumable ? {total, prefix: saved?.blob, chunks: []} : null;
    const save = cacheable && writable ? writer(path, response, tag, control, codec) : undefined;
    try {
      const result = await consume(response, false, save, partial);
      forget(url);
      return result;
    } catch (error) {
      if (partial) remember(url, response.headers, partial);
      throw error;
    }
  }

  function writer(path, response, tag, control, codec) {
    const headers = new Headers({ETag: tag});
    for (const key of ['Content-Type', 'X-CityQuake-Encoding']) {
      if (response.headers.has(key)) headers.set(key, response.headers.get(key));
    }
    if (published) {
      headers.set('X-SF-Codec', codec);
    } else {
      const age = Number(control.match(/max-age=(\d+)/i)?.[1]);
      if (age && !/no-cache/i.test(control))
        headers.set('X-Fresh-Until', Date.now() + age * 1000);
    }
    return (blob, speculative) => {
      headers.set('Content-Length', blob.size);
      enqueue(path, () => put(path, blob, headers, speculative));
    };
  }

  // Let disk writes catch up before spending more idle bandwidth. If
  // nothing farther can be evicted, wait until nextAsset rebuilds its rings.
  function canPrefetch([x, y]) {
    if (fullAt && Math.hypot(fullAt[0] - x, fullAt[1] - y) >= 2560) fullAt = null;
    return !!disk && writable && !fullAt && !pending.size;
  }

  return {
    read, canPrefetch, hasPartial: url => partials.has(url),
    get used() { return used; },
    get limit() { return limit; },
    get writing() { return pending.size > 0; },
    get state() { return memory ? 'memory' : !disk ? 'off' : writable ? 'ready' : 'read only'; }
  };
};
