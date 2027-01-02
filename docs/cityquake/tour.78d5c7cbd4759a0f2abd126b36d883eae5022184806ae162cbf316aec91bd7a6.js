'use strict';

// Cubic Hermite through the authored poses. Derivatives use actual key times
// so one slow turn can span several keys without stopping at each of them.
function tourPose(frames, t) {
  let i = 0;
  while (i + 2 < frames.length && frames[i + 1][0] < t) i++;
  const a = frames[i], b = frames[i + 1];
  const prev = frames[i - 1], next = frames[i + 2];
  const dt = b[0] - a[0], u = (t - a[0]) / dt;
  function sample(k) {
    const m0 = prev ? dt * (b[k] - prev[k]) / (b[0] - prev[0]) : 0;
    const m1 = next ? dt * (next[k] - a[k]) / (next[0] - a[0]) : 0;
    return a[k] + u * (1 - u) * ((1 - u) * m0 - u * m1) +
      u * u * (3 - 2 * u) * (b[k] - a[k]);
  }
  // FTE's fixed view takes the eye itself, not a player's feet or origin.
  return [sample(1) * 40, sample(2) * 40, (sample(3) - 209.4) * 40, sample(4), sample(5)];
}

// Both kinds of flight use the same buttons, including when storage is blocked.
const flightPace = (() => {
  const key = 'cityquake.flightSpeed';
  const rates = [1 / 6, 1 / 3, 0.5, 1, 2];
  const slower = document.querySelector('#flight-slower');
  const faster = document.querySelector('#flight-faster');
  const pace = document.querySelector('#flight-speed');
  let step = rates.indexOf(1);
  try {
    const saved = rates.indexOf(Number(localStorage.getItem(key)));
    if (saved >= 0) step = saved;
  } catch { /* Session only. */ }

  function update() {
    slower.disabled = step === 0;
    faster.disabled = step === rates.length - 1;
    pace.value = Number(rates[step].toFixed(2)) + '×';
  }
  function change(delta) {
    step += delta;
    update();
    try { localStorage.setItem(key, String(rates[step])); } catch { /* Session only. */ }
  }
  slower.onclick = () => change(-1);
  faster.onclick = () => change(1);
  update();
  return {
    get rate() { return rates[step]; },
    enabled: () => Module._SF_CameraTop && !matchMedia('(prefers-reduced-motion: reduce)').matches,
    key(code) {
      if (code === 'KeyW') faster.click();
      if (code === 'KeyS') slower.click();
    }
  };
})();

// A map trip is a single shot in FTE eye coordinates (40 units per metre).
// Find the high point once, without loading collision all along the route.
function mapFlight(from, to, eta) {
  const [x, y, z, pitch, yaw] = from;
  const dx = to[0] - x, dy = to[1] - y;
  const metres = Math.hypot(dx, dy) / 40;
  const roof = Module._SF_CameraTop(x, y), targetRoof = Module._SF_CameraTop(to[0], to[1]);
  let high = Math.max(z, to[2]);
  if (roof > high) high = roof;
  if (targetRoof > high) high = targetRoof;
  if (metres < 64) {
    // Short hops have both collision grids resident. A whole section's
    // height could send a trip across a plaza over a nearby skyscraper.
    for (let i = 1; i < metres; i++) {
      const top = Module._SF_CameraTop(x + dx * i / metres, y + dy * i / metres);
      if (Number.isFinite(top)) high = Math.max(high, top);
    }
  } else if (sf.sections) {
    // Each section records min/max elevation and lateral overhang in metres.
    // Test the segment against the padded boxes, including roofs in adjacent
    // sections. Dalewood's unbounded sentinel covers the entire starting hill.
    const [west, south, east] = sf.bounds;
    for (let i = 0; i < sf.sections.length; i += 3) {
      const pad = sf.sections[i + 2], top = sf.sections[i + 1];
      if (!(sf.sections[i] || top || pad)) continue;
      const core = top === 600 && sf.sections[i] === -300 && pad === 128;
      const height = (core ? 100 : top) * 40;
      if (height <= high) continue;
      const cx = (west + (i / 3) % (east - west) + 0.5) * 5120 - x;
      const cy = (south + Math.floor(i / 3 / (east - west)) + 0.5) * 5120 - y;
      const half = (64 + pad) * 40;
      if (Math.abs(cx - dx / 2) > half + Math.abs(dx / 2) ||
          Math.abs(cy - dy / 2) > half + Math.abs(dy / 2) ||
          Math.abs(cx * dy - cy * dx) > half * (Math.abs(dx) + Math.abs(dy))) continue;
      high = height;
    }
  }
  const climb = (high - Math.min(z, to[2])) / 40;
  const peak = Math.min(22400, high + 40 * Math.min(220, metres * 0.09 + climb * 0.05 + 4));
  const turn = angle => angle - 360 * Math.round(angle / 360);
  const bearing = metres < 2 ? yaw : yaw + turn(Math.atan2(dy, dx) * 180 / Math.PI - yaw);
  const arrive = bearing + turn(to[4] - bearing);
  function ease(t) {
    const u = Math.max(0, Math.min(t, 1));
    return u * u * (3 - 2 * u);
  }
  function rise(t) {
    // Ease the acceleration as well as the speed at street level.
    const u = Math.min(1, t / 0.24);
    return u * u * u * (10 + u * (6 * u - 15));
  }
  function frame(t) {
    // Rise clear before travelling horizontally. Soften the skyline arc
    // and look further down as the destination comes under the camera.
    const s = ease((t - 0.2) / 0.6);
    const lift = rise(t) * rise(1 - t);
    const floor = z + (to[2] - z) * s;
    const altitude = floor + (peak - floor) * lift + 40 * Math.min(32, metres / 25) * Math.sin(Math.PI * s);
    const out = ease(t / 0.35), level = ease((t - 0.76) / 0.24);
    const tilt = 24 + 21 * ease((t - 0.4) / 0.34);
    // Complete the turn first, then look up as the landmark fills the frame.
    const eye = [x + dx * s, y + dy * s, altitude,
      pitch * (1 - out) + tilt * (out - level) + to[3] * level,
      yaw + (bearing - yaw) * out + (arrive - bearing) * ease((t - 0.54) / 0.39)];
    // Fade through a ceiling only at covered stops, e.g. a tower lobby.
    const ceiling = t < 0.5 ? roof : targetRoof;
    const base = t < 0.5 ? z : to[2];
    const shade = ceiling > base + 4
      ? ease((altitude - base) / (ceiling - base)) * (1 - ease((altitude - ceiling) / 800)) : 0;
    return {eye, shade, cruise: metres * Math.min(s, 1 - s) > 130};
  }
  // Keep the landing heights warm beyond the terrain cache's 15s lifetime.
  dale.approach = to;
  // The renderer recycles untouched sections after two seconds. Refresh the
  // landing pairs during long flights, even while Tour playback is paused.
  const hold = Module._SF_LandingReady && setInterval(() => {
    if (failed) return clearInterval(hold);
    Module._SF_LandingReady(to[0], to[1]);
  }, 500);
  // Even in Nearby mode the skyline needs to reach beyond the flight path.
  if (!fullMap.checked) FTEC.cbufadd('gl_maxdist 0\nfog 0\n');
  const duration = 10000;
  const views = new Float32Array(4 * 5);
  let elapsed = 0, nextViews = 0, lastRate;
  function advance(ms) {
    // Apply speed only to new time so changing pace keeps the current pose.
    const rate = flightPace.rate;
    elapsed = Math.min(duration, elapsed + ms * rate);
    const t = elapsed / duration;
    const remaining = Math.ceil((duration - elapsed) / (1000 * rate)) + 's left';
    if (eta.textContent !== remaining) eta.textContent = remaining;
    const {eye, shade, cruise} = frame(t);
    dale.cruising = cruise;
    // Predict along the actual camera arc, including turns and the descent.
    // FTE reads four consecutive [x, y, z, pitch, yaw] poses in engine units.
    if (rate !== lastRate || elapsed >= nextViews) {
      for (let i = 0; i < 4; i++) {
        const ahead = (350 + 400 * i) * rate;
        views.set(frame(Math.min(1, (elapsed + ahead) / duration)).eye, 5 * i);
      }
      dale.flightViews = views;
      nextViews = elapsed + 100 * rate;
      lastRate = rate;
    }
    Module._SF_TourView(1, ...eye);
    return {t, eye, shade};
  }
  function stop() {
    clearInterval(hold);
    dale.flightViews = null;
    dale.cruising = false;
    dale.approach = null;
    if (!fullMap.checked) FTEC.cbufadd(distanceConfig().join('\n') + '\n');
  }
  return {advance, stop};
}

// Stay inside the space cleared for the walking camera. An orbit around
// the pin could pass through the wall of a gallery or the side of a hill.
function tourPan({name, x, y, view}) {
  let floor = sf.floors?.[name];
  const sweep = floor == null ? 36 : 23;
  if (floor == null) {
    // Use the engine's landing trace for streets and exposed terrain. The
    // hidden player is still in walking mode while the camera is detached.
    if (!Module._Dale_Teleport(x, y)) throw Error('No clear viewpoint');
    const [px, py, pz] = dale.position;
    x = px;
    y = py;
    floor = pz - 24;
  }
  if (!view) {
    // A handful of the original survey pins predate arrival angles.
    const [, tx, ty] = sf.places.find(([label]) => label === 'Transamerica Pyramid') ?? ['', 0, 0];
    view = [-5, Math.atan2(ty - y, tx - x) * 180 / Math.PI];
  }
  const [pitch, yaw] = view;
  const z = floor / 40 + 209.4;
  return [
    [0, x / 40, y / 40, z + 1.04, pitch + 5, yaw - sweep],
    [0.5, x / 40, y / 40, z + 1.15, pitch, yaw],
    [1, x / 40, y / 40, z + 1.25, pitch - 4, yaw + sweep]
  ];
}

window.sf.tour = (() => {
  const ui = id => document.querySelector('#tour-' + id);
  const panel = ui('controls'), curtain = ui('curtain'), status = ui('status');
  const loadInfo = ui('loading'), retry = ui('retry');
  const progress = ui('progress'), play = ui('pause'), settings = ui('settings');
  const duration = ui('duration'), shuffle = ui('shuffle'), loop = ui('loop'), titles = ui('titles');
  const pace = document.querySelector('#flight-pace'), skip = document.querySelector('#skip-flight');
  const shots = sf.tourShots;
  const pref = 'cityquake.tour';
  let order = shots.slice(), index = 0, paused = false;
  let eye, last, frameMs, ready, loading, loadingPhase, loadTimer, flight, attempt = 0;
  // An automatic pan is a single detour, never part of the shuffled reel.
  let detour;
  const current = () => detour ?? order[index];

  try {
    const saved = JSON.parse(localStorage.getItem(pref));
    if ([...duration.options].some(o => o.value === saved?.duration)) duration.value = saved.duration;
    for (const input of [shuffle, loop, titles]) {
      if (typeof saved?.[input.id] === 'boolean') input.checked = saved[input.id];
    }
  } catch { /* Defaults also work with storage disabled. */ }

  function caption() {
    const shot = current();
    ui('name').textContent = shot.name;
    if (!flight) ui('area').textContent = shot.area ?? '';
    ui('index').textContent = flight ? (titles.checked ? 'Flying to' : 'In flight') : detour ? 'Auto pan' :
      [index + 1, order.length].map(n => String(n).padStart(2, '0')).join(' / ');
    status.textContent = titles.checked ? shot.name : '';
  }

  function reorder() {
    const current = order[index];
    order = shots.slice();
    if (shuffle.checked) {
      // Preserve the current stop and a reversible order for Previous.
      order.splice(order.indexOf(current), 1);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      order.unshift(current);
    }
    index = order.indexOf(current);
    caption();
  }

  panel.onchange = event => {
    if (event.target === shuffle) reorder();
    if (event.target === titles) caption();
    const state = {duration: duration.value};
    for (const input of [shuffle, loop, titles]) state[input.id] = input.checked;
    try { localStorage.setItem(pref, JSON.stringify(state)); } catch { /* Session only. */ }
  };

  function pose(t) {
    eye = tourPose(current().frames, t);
    Module._SF_TourView(1, ...eye);
    progress.value = t;
  }

  function stopFlight() {
    if (!flight) return;
    flight.stop();
    flight = null;
    canvas.style.removeProperty('opacity');
    panel.classList.remove('in-flight');
    skip.onclick = null;
    skip.setAttribute('aria-keyshortcuts', 'Space Escape');
    document.querySelector('#flight-progress').before(pace, skip);
    caption();
  }

  function arrive() {
    stopFlight();
    last = null;
    ready = false;
    pose(0);
    // Keep the opening pose until the destination has actually drawn.
    watchLoad();
  }

  function flyTo(opening) {
    clearInterval(loadTimer);
    flight = mapFlight(eye, opening, ui('area'));
    duration.before(pace);
    ui('explore').before(skip);
    skip.removeAttribute('aria-keyshortcuts');
    skip.onclick = arrive;
    panel.classList.add('in-flight');
    curtain.hidden = true;
    ready = true;
    caption();
    stepFlight(0);
  }

  function stepFlight(ms) {
    const frame = flight.advance(ms);
    eye = frame.eye;
    progress.value = frame.t;
    canvas.style.opacity = 1 - frame.shade;
    if (frame.t === 1) arrive();
  }

  // Do not flash a loading screen between two ready camera views.
  function watchLoad() {
    clearInterval(loadTimer);
    const start = performance.now();
    loadInfo.textContent = '';
    loadTimer = setInterval(() => {
      curtain.hidden = false;
      let phase = loadingPhase;
      if (!loading) {
        const count = dale.pendingSections();
        phase = count ? count + (count === 1 ? ' tile pending' : ' tiles pending') : 'Preparing view';
      }
      const elapsed = Math.floor((performance.now() - start) / 1000);
      const activity = downloads.activity;
      loadInfo.textContent = phase + ' · ' + elapsed + ' s' + (activity ? '\n' + activity : '');
    }, 500);
  }

  async function cut(to, stop) {
    stopFlight();
    const animate = eye && !paused && flightPace.enabled();
    const token = ++attempt;
    index = (to + order.length) % order.length;
    detour = stop;
    const shot = current();
    last = null;
    ready = false;
    loading = true;
    progress.value = 0;
    caption();
    ui('explore').disabled = true;
    curtain.hidden = !!animate;
    retry.hidden = true;
    loadingPhase = 'Loading terrain';
    watchLoad();
    const unavailable = (message, error) => {
      clearInterval(loadTimer);
      curtain.hidden = false;
      console.warn('Tour view failed', shot.name, error);
      loadInfo.textContent = message;
      retry.hidden = false;
    };
    const [x, y] = detour ? [shot.x, shot.y] : tourPose(shot.frames, 0);
    for (let n = 0; ; n++) {
      try {
        await sf.terrain.ensure(x, y);
        break;
      } catch (error) {
        if (token !== attempt || failed) return;
        if (n === 2) return unavailable('Terrain failed to load after 3 attempts.', error);
        loadingPhase = 'Retrying terrain (' + (n + 1) + '/2)';
        await new Promise(resolve => setTimeout(resolve, 1000 * (n + 1)));
        if (token !== attempt || failed) return;
      }
    }
    if (token !== attempt || failed) return;
    try {
      if (detour) shot.frames = tourPan(shot);
      loading = false;
      const opening = tourPose(shot.frames, 0);
      // Resuming a pending first draw can already be at the opening pose.
      if (animate && Math.hypot(eye[0] - opening[0], eye[1] - opening[1], eye[2] - opening[2]) > 1)
        flyTo(opening);
      else pose(0);
    } catch (error) {
      unavailable('Could not open this view.', error);
    }
  }

  // The engine calls this only after visiting the local square at the new eye.
  // An empty fetch queue on the frame before a cut is not evidence of a draw.
  function drawn(settled) {
    if (!eye || loading || ready || !settled || panel.hidden) return;
    clearInterval(loadTimer);
    ready = true;
    curtain.hidden = true;
    ui('explore').disabled = false;
    last = null;
  }

  function setPaused(value) {
    paused = value;
    last = null;
    play.setAttribute('aria-pressed', String(paused));
    play.setAttribute('aria-label', paused ? 'Play tour' : 'Pause tour');
  }

  // Called by FTE's existing pre-frame wait check. Time spent buffering,
  // in a background tab, or in the menu never advances the camera.
  function advance(waiting) {
    if (!ready || paused || waiting || document.hidden || panel.hidden) {
      last = null;
      return;
    }
    // The display timestamp stays fixed even if other work delays this callback.
    const now = document.timeline?.currentTime ?? performance.now();
    if (last === null) {
      last = now;
      frameMs = 0;
      return;
    }
    if (now <= last) return;
    const elapsed = Math.min(now - last, 100);
    last = now;
    // Smooth long/short frame pairs in WebKit. Seed from the actual cadence
    // after each cut or pause so playback also works at 30 and 120 Hz.
    if (!frameMs) frameMs = elapsed;
    frameMs += (elapsed - frameMs) / 4;
    if (flight) return stepFlight(frameMs);
    const t = progress.value + frameMs / (1000 * Number(duration.value));
    if (t < 1) return pose(t);
    pose(1);
    if (index + 1 < order.length || loop.checked) return cut(index + 1);
    setPaused(true);
  }

  retry.onclick = () => cut(index, detour);
  ui('prev').onclick = () => cut(detour ? index : index - 1);
  ui('next').onclick = () => cut(index + 1);
  play.onclick = () => {
    if (progress.value === 1) cut(0);
    setPaused(!paused);
  };
  ui('exit').onclick = () => pause();
  ui('explore').onclick = () => {
    // A queued pause can reach the new server after the map restarts.
    exploreStop = current().name;
    choose('explore').catch(error => fail(error.message));
  };
  document.addEventListener('visibilitychange', () => { last = null; });

  function keydown(event) {
    event.stopImmediatePropagation();
    if (event.ctrlKey || event.altKey || event.metaKey || settings.matches(':popover-open')) return;
    if (event.target === retry && event.key === ' ') return;
    if (event.target === duration && event.key !== 'Escape') return;
    if (flight && !event.repeat) flightPace.key(event.code);
    const action = {ArrowLeft: 'prev', ArrowRight: 'next', ' ': 'pause', Escape: 'exit'}[event.key];
    if (action) {
      event.preventDefault();
      if (!event.repeat) ui(action).click();
    }
  }

  // The map pauses the game first. Queue the selection for the same
  // show() path used when resuming from the menu during a pending cut.
  function select(name, x, y, view) {
    stopFlight();
    const to = order.findIndex(shot => shot.name === name);
    if (to >= 0) index = to;
    detour = to < 0 ? {name, x, y, view} : null;
    ready = false;
    setPaused(false);
  }

  function show() {
    panel.hidden = false;
    if (!eye || !ready) {
      if (!eye) reorder();
      cut(index, detour);
    }
  }

  function hide() {
    ++attempt;
    clearInterval(loadTimer);
    last = null;
    if (settings.matches(':popover-open')) settings.hidePopover();
    panel.hidden = curtain.hidden = true;
  }

  function stop() {
    stopFlight();
    hide();
    Module._SF_TourView(0, 0, 0, 0, 0, 0);
    eye = null;
    detour = null;
    index = 0;
    order = shots.slice();
    setPaused(false);
  }

  return {
    show, hide, stop, keydown, drawn, advance, select,
    get eye() { return eye; },
    // Reuse the idle transfer budget. Start around the next opening frame.
    get ahead() {
      if (!eye) return;
      const next = order[index + 1] ?? (loop.checked ? order[0] : order[index]);
      const [x, y, z, , yaw] = tourPose(next.frames, 0);
      return [x, y, z, yaw];
    }
  };
})();
