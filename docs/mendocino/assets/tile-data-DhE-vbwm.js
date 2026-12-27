// Seamless value noise. Periods are powers of two, including across UV seams.
function random(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) / 2147483648;
}
function noise(x, y, nx, ny = nx) {
  x *= nx;
  y *= ny;
  const i = Math.floor(x),
    j = Math.floor(y);
  x -= i;
  y -= j;
  x *= x * (3 - 2 * x);
  y *= y * (3 - 2 * y);
  const a = i & (nx - 1),
    b = (i + 1) & (nx - 1),
    c = j & (ny - 1),
    d = (j + 1) & (ny - 1);
  return (
    (1 - y) * ((1 - x) * random(a, c) + x * random(b, c)) + y * ((1 - x) * random(a, d) + x * random(b, d))
  );
}

function grain(u, v, boards) {
  const row = Math.floor(v * 8);
  const shift = boards ? random(17, row) : 0;
  u += shift;
  v += shift + 0.021 * noise(u, v, 4, 8) + 0.005 * noise(u, v, 8, 32);
  const rings = Math.sin(2 * Math.PI * (v * 38 + 1.2 * noise(u, v, 4, 16)));
  const ring = (1 + rings) * 0.5;
  let value =
    0.08 * noise(u, v, 4, 8) +
    0.095 * noise(u, v, 8, 64) +
    0.075 * noise(u, v, 16, 128) -
    0.11 * ring * ring * ring * ring * ring;
  if (boards) {
    const joint = u * 2 - Math.floor(u * 2);
    value +=
      0.115 * random(row, Math.floor(u * 2) & 1) - 0.28 * Math.max(0, 1 - Math.min(joint, 1 - joint) * 230);
  }
  return value;
}

function marble(u, v) {
  const warp = noise(u, v, 4) * 0.32 + noise(u, v, 16) * 0.075 + noise(u, v, 64) * 0.026;
  const vein = Math.abs(Math.sin(Math.PI * (u - 2 * v + warp)));
  return 0.055 * noise(u, v, 8) - 0.17 * Math.exp(-vein * 7) - 0.31 * Math.exp(-vein * 38);
}

export function tilePixels(pattern) {
  const wood = pattern === 'wood' || pattern === 'oak';
  const width = pattern === 'brushed' ? 64 : 256,
    height = 256;
  const albedo = new Uint8Array(width * height * 4);
  const normals = new Uint8Array(albedo.length);
  let sum = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width,
        v = y / height;
      const grit = random(x + 13, y);
      let delta;
      if (wood) delta = grain(u, v, pattern === 'oak') + grit * 0.033;
      else if (pattern === 'marble') delta = marble(u, v) + grit * 0.024;
      else if (pattern === 'quartz')
        delta = noise(u, v, 32) * 0.043 + grit * 0.082 - (grit < -0.93 ? 0.22 : 0);
      else if (pattern === 'brushed') delta = 0.105 * noise(u, v, 4, 128) + 0.03 * grit;
      else if (pattern === 'weave') {
        const warp = Math.cos((x * Math.PI) / 2),
          weft = Math.cos((y * Math.PI) / 2);
        delta = 0.1 * (warp + weft) + grit * 0.22 + 0.078 * noise(u, v, 32) + 0.049 * noise(u, v, 8);
      } else {
        const broad = noise(u, v, 4) + 0.6 * noise(u, v, 16) + 0.45 * noise(u, v, 64);
        delta = pattern === 'stone' ? 0.075 * broad + 0.115 * grit : 0.024 * broad + 0.045 * grit;
      }
      const tone = Math.min(255, Math.round(188 * (1 + delta)));
      sum += tone;
      const i = (y * width + x) * 4;
      albedo[i] = albedo[i + 1] = albedo[i + 2] = tone;
      albedo[i + 3] = 255;
    }
  }
  const sample = (x, y) => albedo[((y & (height - 1)) * width + (x & (width - 1))) * 4];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      normals[i] = 128 + (sample(x - 1, y) - sample(x + 1, y)) * 0.5;
      normals[i + 1] = 128 + (sample(x, y - 1) - sample(x, y + 1)) * 0.5;
      normals[i + 2] = normals[i + 3] = 255;
    }
  return { albedo, normals, width, height, sum };
}

// The worker and the synchronous fallback use identical texture samples.
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = ({ data }) => {
    for (const pattern of data) {
      const pixels = tilePixels(pattern);
      self.postMessage({ pattern, pixels }, [pixels.albedo.buffer, pixels.normals.buffer]);
    }
    self.close();
  };
}
