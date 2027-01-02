'use strict';

// Keep only the original artwork and sounds. In particular, never mount
// startup scripts, game logic, demos or campaign levels from a selected file.
async function readLocalPaks(fileList) {
  const files = Array.from(fileList);
  const pair = ['pak0.pak', 'pak1.pak'].map(name =>
    files.find(file => file.name.toLowerCase() === name));
  if (files.length !== 2 || pair.some(file => !file))
    throw Error('Select both pak0.pak and pak1.pak from the original Quake id1 folder.');

  const asset = /^(gfx\.wad|gfx\/\w+\.lmp|progs\/\w+\.(mdl|spr)|maps\/b_\w+\.bsp|sound\/\w+\/\w+\.wav)$/;
  const magic = {wad: 'WAD2', mdl: 'IDPO', spr: 'IDSP', bsp: '\x1d\0\0\0', wav: 'RIFF'};

  async function read(file, required) {
    const invalid = () => Error(file.name + ' is damaged or is not a classic Quake PAK.');
    if (file.size < 12 || file.size > 64 * 1024 * 1024) throw invalid();
    let buffer;
    try {
      buffer = await file.arrayBuffer();
    } catch {
      throw Error('Could not read ' + file.name + '. Select the files again.');
    }
    const data = new DataView(buffer);
    const uint = offset => data.getUint32(offset, true);
    if (buffer.byteLength !== file.size || data.getUint32(0) !== 0x5041434b) throw invalid();
    const start = uint(4), length = uint(8);
    if (start < 12 || !length || length % 64 || length > 4096 * 64 ||
        start + length > file.size) throw invalid();

    const names = new Set();
    // Classic pak0 has data after the directory. Reserve the directory
    // itself when checking the entries for overlap.
    const spans = [[start, start + length]];
    const assets = [];
    let size = 12;
    for (let i = start; i < start + length; i += 64) {
      const field = new Uint8Array(buffer, i, 56);
      const end = field.indexOf(0); // Real archives have garbage after the NUL.
      if (end < 1) throw invalid();
      const name = String.fromCharCode(...field.subarray(0, end)).toLowerCase();
      const offset = uint(i + 56), count = uint(i + 60);
      if (!/^[a-z0-9_-][a-z0-9_.-]*(\/[a-z0-9_-][a-z0-9_.-]*)*$/.test(name) ||
          names.has(name) || offset < 12 || !count || offset + count > file.size) throw invalid();
      names.add(name);
      spans.push([offset, offset + count]);

      if (!asset.test(name)) continue;
      const bytes = new Uint8Array(buffer, offset, count);
      const signature = magic[name.slice(-3)];
      if ((signature && String.fromCharCode(...bytes.subarray(0, 4)) !== signature) ||
          (name === 'gfx/palette.lmp' && count !== 768) ||
          (name === 'gfx/pop.lmp' && count !== 256)) throw invalid();
      assets.push({name, bytes});
      size += count;
    }
    spans.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < spans.length; i++)
      if (spans[i][0] < spans[i - 1][1]) throw invalid();
    if (required.some(name => !names.has(name)))
      throw Error(file.name + ' is missing original Quake assets. Choose the full game’s id1 files.');

    const out = new Uint8Array(size + assets.length * 64);
    const header = new DataView(out.buffer);
    header.setUint32(0, 0x5041434b);
    header.setUint32(4, size, true);
    header.setUint32(8, assets.length * 64, true);
    let position = 12, entry = size;
    const encoder = new TextEncoder();
    for (const {name, bytes} of assets) {
      out.set(encoder.encode(name), entry);
      header.setUint32(entry + 56, position, true);
      header.setUint32(entry + 60, bytes.length, true);
      out.set(bytes, position);
      position += bytes.length;
      entry += 64;
    }
    return out.buffer;
  }

  // Read one archive at a time so only the compact packs need to coexist.
  return [
    await read(pair[0], ['gfx.wad', 'gfx/palette.lmp', 'progs/player.mdl', 'progs/v_shot.mdl']),
    await read(pair[1], ['gfx/pop.lmp', 'progs/shalrath.mdl', 'progs/enforcer.mdl'])
  ];
}

// Keep the active choice separate so switching doesn't rewrite the media.
// Older records have no preference and continue to open the original files.
async function pakStore(mode, operation) {
  const name = 'cityquake-paks';
  if (mode === 'readonly' && indexedDB.databases &&
      !(await indexedDB.databases()).some(db => db.name === name)) return;
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(name);
    open.onupgradeneeded = () => open.result.createObjectStore('packs');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      try {
        const tx = db.transaction('packs', mode);
        const request = operation(tx.objectStore('packs'));
        tx.oncomplete = () => resolve(request.result);
        tx.onabort = () => reject(tx.error);
      } catch (error) {
        reject(error);
      } finally {
        db.close();
      }
    };
  });
}

function savedPaks(key = 'original') {
  return pakStore('readonly', store => store.get(key));
}

function rememberPaks(record) {
  return pakStore('readwrite', store => {
    // Queue the potentially fallible structured clone before changing the preference.
    if (record) store.put(record, 'original');
    else store.delete('original');
    return store.delete('libre');
  });
}

function preferLibre(libre) {
  return pakStore('readwrite', store => {
    // Another tab may already have forgotten the files. Never recreate its selection.
    const original = store.getKey('original');
    original.onsuccess = () => {
      if (libre && original.result) store.put(true, 'libre');
      else store.delete('libre');
    };
    return original;
  });
}

async function readPakHandles(handles) {
  const files = await Promise.all(handles.map(handle => handle.getFile()));
  return readLocalPaks(files);
}

async function restorePakMedia(media) {
  // Check persisted bytes with the same constraints as a fresh selection.
  return readLocalPaks(media.map((bytes, i) => new File([bytes], 'pak' + i + '.pak')));
}
