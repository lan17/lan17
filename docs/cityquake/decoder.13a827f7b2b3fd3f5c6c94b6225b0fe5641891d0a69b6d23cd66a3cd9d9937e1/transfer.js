'use strict';

// Undo sf_transfer.py's byte shuffle after decompression, in place,
// preserving the original BSP directory, padding and unmodified lumps.
function decodeCityBsp(buffer) {
  const bsp = new DataView(buffer);
  if (buffer.byteLength < 124 || bsp.getUint32(0) !== 0x53464231) throw Error('Expected SFB1');
  const widths = [[3, 12], [5, 44], [7, 28], [9, 12], [10, 44], [11, 4], [12, 8], [13, 4]];
  const restore = restoreFields(bsp, false);
  for (const [index, width] of widths) {
    const offset = bsp.getUint32(4 + index * 8, true);
    const length = bsp.getUint32(8 + index * 8, true);
    if (!length) continue;
    if (offset < 124 || offset + length > buffer.byteLength || length % width)
      throw Error('Invalid SFB1 lump ' + index);
    restore(offset, length / width, width);
  }
  bsp.setUint32(0, 0x42535032); // BSP2
  return buffer;
}

// Only the worker instantiates the optional accelerator. The next field can
// use it as soon as it's ready, without delaying the first frame or any fetch.
let restoreDelta;
async function loadRestore() {
  try {
    const {instance} = await WebAssembly.instantiateStreaming(fetch('restore.wasm'));
    const {memory, capacity, input, output, field} = instance.exports;
    if (typeof field !== 'function') throw Error('Incompatible scenery decoder');
    const packed = new Uint8Array(memory.buffer, input(), capacity());
    const decoded = new Uint8Array(memory.buffer, output(), capacity());
    restoreDelta = (bytes, rows, width) => {
      if (bytes.length > packed.length) return false;
      packed.set(bytes);
      if (!field(rows, width)) return false;
      bytes.set(decoded.subarray(0, bytes.length));
      return true;
    };
  } catch (error) {
    console.warn('Using JavaScript scenery decoder', error);
  }
}

// HTTP Brotli support doesn't imply that JS can decode an explicit payload.
// The page and the worker may expose different streaming decoders.
const nativeBrotli = (() => {
  try { new DecompressionStream('brotli'); return true; }
  catch { return false; }
})();

let brotliModule;
function loadBrotli() {
  return brotliModule ??= import('./brotli/brotli_dec_wasm.js').then(async module => {
    await module.default();
    return module;
  });
}

// A city BSP expands past 100 MB. Only pass small windows through the WASM
// heap, which cannot shrink after a one-shot decode.
async function decodeBrotli(source) {
  const {DecompressStream, BrotliStreamResultCode: codes} = await loadBrotli();
  const decoder = new DecompressStream();
  let finished = false;
  try {
    const stream = source.stream().pipeThrough(new TransformStream({
      transform(chunk, controller) {
        const step = 64 * 1024;
        for (let start = 0; start < chunk.length; start += step) {
          let input = chunk.subarray(start, start + step);
          if (finished) throw TypeError('Trailing Brotli data');
          for (;;) {
            const result = decoder.decompress(input, 256 * 1024);
            const {buf, code, input_offset: consumed} = result;
            result.free();
            if (buf.length) controller.enqueue(buf);
            input = input.subarray(consumed);
            if (code === codes.NeedsMoreOutput) {
              if (!consumed && !buf.length) throw TypeError('Brotli decoder stalled');
              continue;
            }
            finished = code === codes.ResultSuccess;
            if (input.length || (!finished && code !== codes.NeedsMoreInput))
              throw TypeError('Invalid Brotli stream');
            break;
          }
        }
      },
      flush() {
        if (!finished) throw TypeError('Truncated Brotli stream');
      }
    }));
    return await new Response(stream).arrayBuffer();
  } finally {
    decoder.free();
  }
}

// The page and its single dedicated worker share the same decoder. Keep the
// compressed Blob for cache writes and transfer the expanded buffer or bitmap.
const unpackScenery = (() => {
  async function unpack(source, format) {
    if (format === 'image') return createImageBitmap(source);
    if (format === 'prepare-brotli') {
      if (!nativeBrotli) await loadBrotli();
      return true;
    }
    const map = format === 'brotli-bsp';
    if (map) format = 'brotli';
    let bytes;
    if (format === 'brotli' && !nativeBrotli) bytes = await decodeBrotli(source);
    else {
      let stream = source.stream();
      if (format) stream = stream.pipeThrough(new DecompressionStream(format));
      bytes = await new Response(stream).arrayBuffer();
    }
    return map ? bytes : decodeScenery(bytes);
  }

  if (typeof WorkerGlobalScope !== 'undefined') {
    if (self.location.search === '?wasm') loadRestore();
    // A message that could not be deserialized has no readable job ID.
    self.onmessageerror = () => self.postMessage(null);
    self.onmessage = async ({data: {id, source, format}}) => {
      if (format === 'gzip' && typeof DecompressionStream !== 'function')
        return self.postMessage(null);
      let result;
      try {
        result = await unpack(source, format);
        if (format === 'prepare-brotli') self.postMessage({id, ready: result});
        else self.postMessage(format === 'image' ? {id, image: result} : {id, bytes: result}, [result]);
      } catch (error) {
        // If transfer failed, the worker still owns the decoded bitmap.
        result?.close?.();
        // A corrupt payload only fails its own request. The page owns retries.
        self.postMessage({id, error: error.message, typeError: error instanceof TypeError});
      }
    };
    return;
  }

  // Published decoders live beside their WASM in a content-addressed folder.
  const script = globalThis.document?.currentScript?.src ?? 'transfer.js';
  const jobs = new Map();
  let worker, serial = 0;

  // If workers are blocked or the script fails, finish all outstanding
  // requests locally from the same Blobs without another download.
  function disable() {
    worker?.terminate();
    worker = null;
    for (const job of jobs.values()) job.resolve(null);
  }

  return async (source, format, signal) => {
    signal?.throwIfAborted();
    if (worker === undefined) {
      try {
        worker = new Worker(script + (globalThis.sf?.restore ? '?wasm' : ''));
        worker.onerror = worker.onmessageerror = disable;
        worker.onmessage = ({data}) => {
          if (!data) return disable();
          const {id, bytes, image, ready, error, typeError} = data;
          const job = jobs.get(id);
          if (!job) return; // The last owner released this section.
          // Startup retries TypeErrors, including interrupted gzip streams.
          if (error !== undefined) job.reject(typeError ? TypeError(error) : Error(error));
          else job.resolve(image ?? bytes ?? ready);
        };
      } catch { disable(); }
    }
    if (!worker) return unpack(source, format);
    const id = ++serial;
    const abort = () => jobs.get(id).reject(signal.reason);
    try {
      const result = await new Promise((resolve, reject) => {
        jobs.set(id, {resolve, reject});
        signal?.addEventListener('abort', abort, {once: true});
        try { worker.postMessage({id, source, format}); }
        catch { disable(); }
      });
      signal?.throwIfAborted();
      return result ?? unpack(source, format);
    } finally {
      jobs.delete(id);
      signal?.removeEventListener('abort', abort);
    }
  };
})();

// Inverse of sf_transfer.encode_scenery. Use unsigned arithmetic for both
// float bit patterns and indices. Only one field needs scratch space at a time.
function decodeScenery(buffer) {
  const data = new DataView(buffer);
  const magic = data.getUint32(0);
  const count = data.getUint32(4, true);
  const restore = restoreFields(data, true);
  let offset = 8;
  function field(n, width) {
    restore(offset, n, width);
    offset += n * width;
  }

  if (magic === 0x53464f31) { // SFO1
    field(count, 32);
    if (offset !== buffer.byteLength) throw Error('Invalid collision records');
  } else if (magic === 0x444c4731 || magic === 0x444c4732 || magic === 0x444c4733) {
    const instanced = magic === 0x444c4733; // DLG3 adds groups after the ordinary DLG1 batches.
    if (instanced && count >= 4096) throw Error('No room for instance groups');
    for (let i = 0; i < count; ++i) {
      const vertices = data.getUint32(offset + 4, true);
      const indices = data.getUint32(offset + 8, true);
      offset += 36;
      field(vertices, 16);
      field(vertices, 8);
      field(vertices, 16);
      field(indices, 2);
      offset += (4 - offset % 4) % 4;
    }
    if (instanced) {
      if (offset + 4 > buffer.byteLength) throw Error('Missing instance count');
      const groups = data.getUint32(offset, true);
      offset += 4;
      if (!groups || groups > 4096 - count) throw Error('Invalid instance group count');
      for (let i = 0; i < groups; ++i) {
        if (offset + 36 > buffer.byteLength) throw Error('Missing instance group header');
        const model = data.getUint32(offset, true);
        const material = data.getUint32(offset + 4, true);
        const placements = data.getUint32(offset + 8, true);
        offset += 36;
        if (model > 65535 || material >= 65535 || !placements || placements > 65535)
          throw Error('Invalid instance group');
        field(placements, 60); // 3x4 transform and RGB tint
      }
      if (offset + 4 > buffer.byteLength) throw Error('Missing instance tile directory');
      const clusters = data.getUint32(offset, true);
      if (clusters > 4096 || offset + 4 + 28 * clusters !== buffer.byteLength)
        throw Error('Invalid instance tile directory');
    }
  } else throw Error('Unknown scenery format');
  return buffer;
}


// Reassemble little-endian words from columns without converting float fields.
// BSP records are shuffled only. Scenery also uses deltas and 16-bit indices.
function restoreFields(data, delta) {
  const buffer = data.buffer;
  let scratch = new Uint8Array();

  return (offset, n, width) => {
    const length = n * width;
    if (length > buffer.byteLength - offset) throw Error('Truncated scenery field');
    const bytes = new Uint8Array(buffer, offset, length);
    if (delta && restoreDelta?.(bytes, n, width)) return;
    if (scratch.length < length) scratch = new Uint8Array(length);
    scratch.set(bytes);
    if (width === 2) {
      let value = 0;
      for (let i = 0; i < n; i++) {
        value = (value + (scratch[i] | scratch[i + n] << 8)) & 65535;
        data.setUint16(offset + i * 2, value, true);
      }
    } else {
      for (let column = 0; column < width; column += 4) {
        let value = 0, dst = offset + column;
        const start = column * n;
        for (let i = start; i < start + n; i++, dst += width) {
          const diff = scratch[i] | scratch[i + n] << 8 |
            scratch[i + 2 * n] << 16 | scratch[i + 3 * n] << 24;
          value = delta ? (value + diff) | 0 : diff;
          data.setUint32(dst, value, true);
        }
      }
    }
  };
}
