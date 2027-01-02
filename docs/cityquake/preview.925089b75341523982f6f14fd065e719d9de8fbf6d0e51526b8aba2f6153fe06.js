'use strict';

// Reuse the same backdrop on pause. Only create a second WebGL context
// if the skyline is unavailable and we need to draw the starter mesh.
async function drawCityPreview(geometry, image) {
  const skyline = document.querySelector('#landscape img');
  if (skyline) {
    try {
      await skyline.decode();
      return;
    } catch {
      skyline.remove();
    }
  }
  const data = new DataView(geometry);
  if (data.getUint32(0) !== 0x444c4732 || data.getUint32(8, true) !== 65535)
    throw Error('Expected DLG2 city terrain');
  const terrain = document.querySelector('#terrain');
  const view = document.createElement('canvas');
  view.width = terrain.width;
  view.height = terrain.height;
  const bitmap = await createImageBitmap(new Blob([image]));
  const gl = view.getContext('webgl2', {antialias: false, premultipliedAlpha: false});
  try {
    if (!gl) throw Error('City preview needs WebGL 2');
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const program = gl.createProgram();
    function shader(type, source) {
      const part = gl.createShader(type);
      gl.shaderSource(part, '#version 300 es\n' + source);
      gl.compileShader(part);
      gl.attachShader(program, part);
    }
    shader(gl.VERTEX_SHADER, `
      layout(location=0) in vec3 xyz;
      layout(location=1) in vec2 uv;
      out vec2 st;
      out vec3 point;
      void main() {
        // Look across Mount Davidson toward the bay. Relief is exaggerated
        // in this overview only. FTE uses the original 40 units per metre.
        point = xyz * vec3(1., 1., 2.5) / 40. - vec3(2900., 4200., 1700.);
        vec3 forward = normalize(vec3(-.26, -1., -.4));
        vec3 right = normalize(vec3(forward.y, -forward.x, 0.));
        vec3 up = cross(right, forward);
        float d = dot(point, forward);
        gl_Position = vec4(2.5 * vec2(dot(point,right) * 7./12., dot(point,up)), d-20., d);
        st = uv;
      }`);
    shader(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform sampler2D region;
      in vec2 st;
      in vec3 point;
      out vec4 color;
      void main() {
        vec3 n = normalize(cross(dFdx(point), dFdy(point)));
        float light = max(0., dot(n, normalize(vec3(-.7, -1., .46))));
        vec3 albedo = texture(region, st).rgb;
        vec3 rgb = albedo * (vec3(.34,.68,.85) + light * vec3(2.3,1.7,1.));
        // Subtle 25 metre contour lines over the actual city texture.
        float band = point.z / (25. * 2.5);
        float width = max(.001, 1.3 * fwidth(band));
        rgb += vec3(.29,.25,.16) * (1.-smoothstep(0., width, abs(fract(band)-.5)));
        float haze = smoothstep(2600., 11600., 1./gl_FragCoord.w);
        color = vec4(rgb, 1.-haze);
      }`);
    gl.linkProgram(program);
    // Let input and the game loader run while a cold shader compiles.
    while (parallel && !gl.isContextLost() &&
           !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))
      await new Promise(requestAnimationFrame);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error('City preview shader failed: ' + gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    gl.generateMipmap(gl.TEXTURE_2D);
    if (!Module.antialias) {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST_MIPMAP_NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);

    // sf_relief.horizon writes the terrain batches first. See tile_mesh.write_mesh
    // for the separate vec4 positions, vec2 UVs, vec4 colours and padded indices.
    let offset = 8;
    for (let i = 0; i < data.getUint32(4, true); i++) {
      if (data.getUint32(offset, true) !== 65535) break;
      const vertices = data.getUint32(offset + 4, true);
      const count = data.getUint32(offset + 8, true);
      offset += 36;
      gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(geometry, offset, vertices * 24), gl.STREAM_DRAW);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 8, vertices * 16);
      offset += vertices * 40;
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(geometry, offset, count), gl.STREAM_DRAW);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
      offset += (count * 2 + 3) & ~3;
    }

    const g = terrain.getContext('2d');
    const sky = g.createRadialGradient(1385, 210, 0, 1385, 210, 780);
    sky.addColorStop(0, '#ffdb9c');
    sky.addColorStop(.35, '#e69969');
    sky.addColorStop(1, '#395f6a');
    g.fillStyle = sky;
    g.fillRect(0, 0, view.width, view.height);
    g.fillStyle = '#fff2c6';
    g.beginPath();
    g.arc(1385, 166, 90, 0, 2 * Math.PI);
    g.fill();
    g.drawImage(view, 0, 0);
  } finally {
    bitmap.close();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
