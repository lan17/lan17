'use strict';

// FTE updates the window title while loading. Keep the launcher's game and map name.
const pageTitle = document.title;
new MutationObserver(() => {
  if (document.title !== pageTitle) document.title = pageTitle;
}).observe(document.querySelector('title'), {childList: true});

const canvas = document.querySelector('#canvas');
const loader = document.querySelector('#loader');
const statusText = document.querySelector('#status');
const progress = document.querySelector('#spawn-progress');
const controls = document.querySelector('#controls');
const notice = document.querySelector('#notice');
const fpsBadge = document.querySelector('#fps');
const modes = document.querySelector('#modes');
const tour = window.sf?.tour;
if (tour) modes.querySelector('[value=tour]').hidden = false;
const buttons = [...modes.querySelectorAll('button:not([hidden])')];
const loading = document.querySelector('#loading');
const fullMap = document.querySelector('#full');
const mapButton = document.querySelector('header .map-link');
const movement = document.querySelector('#movement');
const hint = document.querySelector('#hint');
const query = new URLSearchParams(location.search);
const probe = query.has('probe');
const sharedWorld = !!tour && !probe;
const packDialog = document.querySelector('#packs');
const packButton = document.querySelector('#open-packs');
let localPaks;
const packReady = !probe && typeof readLocalPaks === 'function' ? setupPackPicker() : null;

const terrain = window.sf?.terrain;
const pending = new Map();
// Optional house geometry never holds the loading screen open.
const details = new Map();
let mode;
let flying = false;
let combatEye;
let switchingMode = false;
let loadingMap = false;
let captured = false;
let consoleOpen = false;
let settle;
let uploaded = 0;
let failed = false;

// Leave the open canvas to FTE's native touch-look handler.
const touch = !probe && (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches);
const gameControls = probe ? null : installControls();

function installTouch() {
  const panel = document.querySelector('#touch');
  const pad = panel.querySelector('#walk-pad');
  const jump = panel.querySelector('#jump');
  const fire = panel.querySelector('#fire');
  const releases = [];
  panel.hidden = false;
  // Suppress compatibility clicks on whichever control appears under a released thumb.
  panel.addEventListener('touchstart', event => event.preventDefault(), {passive: false});
  panel.oncontextmenu = event => event.preventDefault();
  controls.querySelector('span').textContent = 'Drag to look';
  hint.textContent = 'Left pad to move · Drag to look · Tap Weapons or hold and slide';

  const nativeTouch = 'ontouchstart' in window;
  function bind(node, down, move, up) {
    let active;
    function start(contact) {
      active = contact;
      node.classList.add('pressed');
      down(contact);
    }
    function finish(contact = null) {
      if (!active) return;
      active = null;
      node.classList.remove('pressed');
      up(contact);
    }

    // Touch events stay on the original target even when a thumb slides off.
    // Track each finger independently of pointer capture and canvas gestures.
    function onTouch(event) {
      for (const contact of event.changedTouches) {
        if (event.type === 'touchstart') {
          if (!active && node.contains(contact.target)) start(contact);
        } else if (contact.identifier === active?.identifier) {
          if (event.type === 'touchmove') move(contact);
          else finish(event.type === 'touchend' ? contact : null);
        }
      }
    }
    if (nativeTouch) {
      node.ontouchstart = node.ontouchend = node.ontouchcancel = onTouch;
      if (move) node.ontouchmove = onTouch;
    }

    // Keep mouse, pen and pointer-only browsers working without double presses.
    node.onpointerdown = event => {
      if (active || event.button !== 0 || (nativeTouch && event.pointerType === 'touch')) return;
      event.preventDefault();
      if (event.pointerType !== 'touch') event.target.setPointerCapture(event.pointerId);
      start(event);
    };
    if (move) node.onpointermove = event => {
      if (active?.pointerId === event.pointerId) move(event);
    };
    node.onpointerup = node.onpointercancel = node.onlostpointercapture = event => {
      if (active?.pointerId === event.pointerId) finish(event.type === 'pointerup' ? event : null);
    };
    releases.push({node, finish});
  }

  // A positive key number preserves sub-frame taps and lets a physical key
  // stay held independently when the thumb lifts.
  function key(command, held) {
    if (command) FTEC.cbufadd((held ? '+' : '-') + command + ' 9001\n');
  }

  let forward = '', side = '';
  function steer(event) {
    const box = pad.getBoundingClientRect();
    const dx = event ? event.clientX - box.left - box.width / 2 : 0;
    const dy = event ? event.clientY - box.top - box.height / 2 : 0;
    const f = Math.abs(dy) < 11 ? '' : dy < 0 ? 'forward' : 'back';
    const s = Math.abs(dx) < 11 ? '' : dx < 0 ? 'moveleft' : 'moveright';
    if (forward !== f) { key(forward, false); key(f, true); forward = f; }
    if (side !== s) { key(side, false); key(s, true); side = s; }
    const scale = 35 / Math.max(35, Math.hypot(dx, dy));
    pad.style.setProperty('--stick', 'translate(' + dx * scale + 'px,' + dy * scale + 'px)');
  }
  bind(pad, steer, steer, () => steer(null));
  for (const button of [jump, fire]) {
    const press = () => {
      if (button === jump && mode === 'explore' && !flying) switchFlight(true);
      key(button.dataset.action, true);
    };
    const release = () => key(button.dataset.action, false);
    bind(button, press, null, release);
    button.onclick = event => {
      if (!event.detail) { press(); release(); } // Assistive technology activation.
    };
  }

  function release(keep, alsoKeep) {
    for (const {node, finish} of releases) if (node !== keep && node !== alsoKeep) finish();
  }
  return {
    bind, release,
    setFlight(flying) {
      // A held Jump keeps climbing. Release Down before it becomes Fire.
      release(pad, flying ? jump : null);
      jump.dataset.action = flying ? 'moveup' : 'jump';
      fire.dataset.action = flying ? 'movedown' : 'attack';
      jump.querySelector('span').textContent = flying ? 'Up' : 'Jump';
      fire.querySelector('span').textContent = flying ? 'Down' : 'Fire';
    }
  };
}

function installControls() {
  const thumbs = touch ? installTouch() : null;
  const armory = document.querySelector('#armory');
  const weapons = armory.querySelector('#weapons');
  const wheel = armory.querySelector('#weapon-wheel');
  const center = armory.querySelector('#wheel-center');
  const slots = [...wheel.querySelectorAll('[data-impulse]')];

  // Fixed slots keep directions predictable even when a pickup changes
  // the available weapons. The rifle uses impulse 90. 9 would grant items.
  const step = 2 * Math.PI / slots.length;
  wheel.style.setProperty('--sector', step + 'rad');
  for (const [i, slot] of slots.entries()) {
    slot.style.left = 50 + 37 * Math.sin(i * step) + '%';
    slot.style.top = 50 - 37 * Math.cos(i * step) + '%';
    slot.onclick = event => { if (!event.detail) select(slot); };
  }
  let current, highlighted, opening, dragged, box;
  let mouseX, mouseY;

  function highlight(slot) {
    highlighted = slot;
    const choice = slot || current;
    wheel.style.setProperty('--angle', slots.indexOf(choice) * step + 'rad');
    for (const button of slots) button.classList.toggle('selected', button === choice);
    center.querySelector('strong').textContent = choice.getAttribute('aria-label');
    center.querySelector('span').textContent = choice.dataset.status;
    if (!touch) center.querySelector('small').textContent = !slot ? 'Move mouse'
      : slot.getAttribute('aria-disabled') === 'true' ? 'Unavailable' : 'Release Q to equip';
  }
  function openWheel() {
    if (!Module._Dale_Inventory?.()) return;
    const inventory = dale.inventory;
    current = null;
    for (const slot of slots) {
      const {item, ammo, cost = 1} = slot.dataset;
      const owned = !!(inventory.items & item);
      const empty = ammo && inventory[ammo] < cost;
      slot.dataset.status = !owned ? 'Not collected' : empty ? 'Low ammo'
        : ammo ? inventory[ammo] + ' ' + ammo : 'Melee';
      slot.setAttribute('aria-disabled', String(!owned || !!empty));
      const active = inventory.weapon === Number(item);
      slot.setAttribute('aria-pressed', String(active));
      if (active) current = slot;
    }
    if (!current) return;
    highlight(null);
    wheel.hidden = false;
    weapons.setAttribute('aria-expanded', 'true');
    if (touch) box = wheel.getBoundingClientRect();
    else mouseX = mouseY = 0;
  }
  function closeWheel() {
    wheel.hidden = true;
    weapons.setAttribute('aria-expanded', 'false');
  }
  function select(slot) {
    if (slot?.getAttribute('aria-disabled') === 'true') return touch ? highlight(slot) : closeWheel();
    if (slot) FTEC.cbufadd('impulse ' + slot.dataset.impulse + '\n');
    closeWheel();
  }
  function point(event, initial = false) {
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    // Dragging beyond the rim is fine. A new tap outside dismisses the wheel.
    if (initial && Math.hypot(x, y) > box.width / 2) return closeWheel();
    aim(x, y, box.width * .21);
  }
  function aim(x, y, deadZone) {
    const index = Math.round(Math.atan2(x, -y) / step);
    const slot = Math.hypot(x, y) < deadZone ? null : slots[(index + slots.length) % slots.length];
    if (slot) dragged = true;
    if (slot !== highlighted) highlight(slot);
  }
  if (touch) {
    thumbs.bind(armory, event => {
      opening = wheel.hidden;
      dragged = false;
      if (opening) openWheel();
      else point(event, true);
    }, event => {
      if (!wheel.hidden) point(event);
    }, event => {
      if (!event || wheel.hidden) return closeWheel();
      point(event);
      if (!opening || dragged) select(highlighted);
    });
    weapons.onclick = event => { if (!event.detail) openWheel(); };
    center.onclick = event => { if (!event.detail) closeWheel(); };
  } else {
    document.body.append(wheel);
    wheel.inert = true;
    let lastX = innerWidth / 2, lastY = innerHeight / 2;
    function block(event) {
      if (wheel.hidden) return;
      event.stopImmediatePropagation();
      event.preventDefault();
    }
    // Keep pointer lock. FTE listens on the canvas, so consume movement
    // before it turns the camera and let held mouse buttons release normally.
    window.addEventListener('mousemove', event => {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (wheel.hidden) return;
      block(event);
      const locked = document.pointerLockElement === canvas;
      mouseX += locked ? event.movementX : dx;
      mouseY += locked ? event.movementY : dy;
      // Cap travel so even a long flick takes just a short motion to reverse.
      const scale = Math.max(1, Math.hypot(mouseX, mouseY) / 60);
      mouseX /= scale;
      mouseY /= scale;
      aim(mouseX, mouseY, 8);
    }, true);
    window.addEventListener('mousedown', block, true);
    window.addEventListener('wheel', block, {capture: true, passive: false});
    window.addEventListener('keyup', event => {
      if (event.code !== 'KeyQ' || wheel.hidden) return;
      block(event);
      select(highlighted);
    }, true);
  }

  function release() {
    thumbs?.release();
    closeWheel();
  }
  window.addEventListener('blur', release);
  window.addEventListener('resize', release);
  document.addEventListener('visibilitychange', release);
  return {
    release,
    openWheel,
    setFlight(flying) {
      closeWheel();
      armory.hidden = flying;
      thumbs?.setFlight(flying);
    }
  };
}

function fail(reason) {
  failed = true;
  tour?.hide();
  gameControls?.release();
  notice.hidden = true;
  modes.hidden = controls.hidden = true;
  options.close();
  packDialog?.close();
  document.querySelector('#travel').close();
  mapButton.hidden = true;
  loading.hidden = false;
  if (document.pointerLockElement) document.exitPointerLock();
  loader.hidden = false;
  statusText.textContent = 'Could not load ' + (window.sf ? 'San Francisco' : 'Dalewood') + '. ' + reason;
  progress.hidden = true;
  document.querySelector('#retry').hidden = false;
}

document.querySelector('#retry').onclick = () => location.reload();
canvas.addEventListener('webglcontextlost', () => fail('WebGL context lost.'));
canvas.oncontextmenu = event => event.preventDefault();

function showGame(arrival) {
  resetFpsSamples();
  loader.hidden = true;
  controls.hidden = probe || mode === 'tour' || consoleOpen || !!document.pointerLockElement;
  canvas.focus();
  if (mode === 'tour') tour.show(arrival);
  // Give the player a frame before starting optional citywide transfers.
  if (terrain) requestAnimationFrame(terrain.refine);
}

async function startFlight() {
  const {x, y, pitch, yaw} = sf.release.explore;
  if (!await sf.prepareLanding(x, y, false) || !Module._Dale_SetFlight(1))
    throw Error('Could not start the flight.');
  // The landing trace supplies roof clearance and cancels the takeoff impulse.
  if (!Module._Dale_Teleport(x, y)) {
    Module._Dale_SetFlight(0);
    throw Error('Could not land above Chinatown.');
  }
  Module._SF_View(pitch, yaw);
  flying = true;
  return [dale.position[0], dale.position[1], dale.position[2] + 22, pitch, yaw];
}

async function finishSpawn() {
  if (failed || !loadingMap || !uploaded || pending.size) return;
  loadingMap = false;
  if (sharedWorld) {
    if (!Module._SF_SetCombat) return fail('Rebuild the city engine for shared modes.');
    if (!Module._SF_SetCombat(Number(mode === 'combat'), 0)) return fail('City player unavailable.');
    Module._Dale_Position();
    const [x, y, z, yaw] = dale.position;
    combatEye = [x, y, z + 22, 0, yaw];
    if (mode !== 'combat') FTEC.cbufadd('set dale_combat 0\n');
    // The Tour camera moves independently. Keep the player and simulation still.
    if (mode === 'tour') FTEC.cbufadd('pause\n');
    // The shared game spawns at the Combat start. Move only the temporary
    // explorer, leaving both the suspended fight and the Tour camera alone.
    if (sf.release && mode === 'explore') {
      try {
        // Let the engine apply dale_combat before requesting flight.
        await new Promise(requestAnimationFrame);
        const playerEye = await startFlight();
        Module._SF_TourView(2, ...playerEye);
      } catch (error) {
        return fail(error.message);
      }
    }
  }
  showGame();
  if (flying) applyFlightControls();
  // The spawn and controls take priority over the rest of the map's PAKs.
  if (!probe && mode !== 'tour') requestAnimationFrame(() => {
    if (!loadingMap && mode !== 'tour') Module._Dale_MapAssets?.();
  });
}

function pause() {
  if (probe || !loader.hidden) return;
  downloads.cancelAhead();
  if (mode === 'tour') tour.hide();
  loader.hidden = false;
  modes.hidden = false;
  mapButton.hidden = false;
  loading.hidden = controls.hidden = true;
  // A fast map jump can resume play before this unlock event arrives.
  captured = false;
  if (document.pointerLockElement) document.exitPointerLock();
  gameControls?.release();
  // Release any mouse buttons held at the moment we lost capture.
  FTEC.cbufadd('-attack\n-riflescope\n' + (mode === 'tour' ? '' : 'pause\n'));
  document.querySelector('#title').textContent = 'Paused';
  hint.textContent = sharedWorld ? 'Switch modes anytime. Your fight stays where you left it.'
    : touch ? 'Switching modes starts a new run.' : 'Esc resumes. Switching modes starts a new run.';
  for (const button of buttons) {
    if (button.value === mode) {
      button.setAttribute('aria-current', 'true');
      button.focus();
    } else button.removeAttribute('aria-current');
  }
}

function captureMouse() {
  if (!touch && mode !== 'tour') canvas.requestPointerLock?.()?.catch(() => {}); // Click to look if refused.
}

// FTE frees the pointer when it opens its console. Remember whether the
// player was looking around so we can restore that on close.
function consoleChanged(open) {
  consoleOpen = open;
  if (probe || !loader.hidden || mode === 'tour') return;
  controls.hidden = open || !!document.pointerLockElement;
  if (open) gameControls?.release();
  else if (captured && !document.pointerLockElement) {
    captured = false;
    captureMouse();
  }
}

document.querySelector('#pause').onclick = pause;
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === canvas) {
    if (!loader.hidden || consoleOpen || mode === 'tour') return document.exitPointerLock();
    gameControls?.release();
    captured = true;
    controls.hidden = true;
  } else if (!consoleOpen) {
    if (captured) pause();
    else if (loader.hidden && !probe && mode !== 'tour') controls.hidden = false;
  }
});

// FTE captures keys at document level. Keep menu input in the browser,
// but let key releases through so held movement never sticks on resume.
window.addEventListener('keydown', event => {
  if (probe || packDialog?.open) return;
  if (event.code === 'KeyV' && !unlimited.disabled && loader.hidden && !consoleOpen &&
      !event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey &&
      !options.open && !document.querySelector('#travel').open && !event.target.closest?.('input, textarea, select')) {
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!event.repeat) setMetrics(metrics.hidden);
    return;
  }
  // Game options are shared by every mode. Leave map searches and the
  // console alone, and handle the shortcut before Tour consumes the key.
  if (event.code === 'KeyO' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !consoleOpen && !options.open && !document.querySelector('#travel').open) {
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!event.repeat) openOptions();
    return;
  }
  if (mode === 'tour' && loader.hidden) return tour.keydown(event);
  if (options.open) {
    if (tabs.includes(event.target) && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (tabs.indexOf(event.target) + step + tabs.length) % tabs.length;
      showTab(tabs[next]);
      tabs[next].focus();
    }
    event.stopImmediatePropagation();
    return;
  }
  if (loader.hidden && (event.code === 'Backquote' || event.key === '~' || event.key === '`') &&
      !event.ctrlKey && !event.altKey && !event.metaKey) {
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!event.repeat) FTEC.cbufadd('toggleconsole\n');
    return;
  }
  // Let FTE handle all console input, including Escape, O and P.
  if (consoleOpen) return;
  if (!touch && event.code === 'KeyQ' && loader.hidden && !flying && !switchingMode &&
      !event.ctrlKey && !event.altKey && !event.metaKey && !document.querySelector('#travel').open &&
      !event.target.closest?.('input, textarea, select, [contenteditable]')) {
    event.stopImmediatePropagation();
    event.preventDefault();
    if (!event.repeat) gameControls.openWheel();
    return;
  }
  // FTE receives the same Space press for continuous ascent and its release.
  if (event.code === 'Space' && !event.repeat && loader.hidden && mode === 'explore' && !flying &&
      !event.ctrlKey && !event.metaKey && !event.altKey && !document.querySelector('#travel').open &&
      !event.target.closest?.('button, input, select')) {
    switchFlight(true);
  }
  if (!loader.hidden) {
    event.stopImmediatePropagation();
    if (modes.hidden) return;
    if (mode && event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) resume();
      return;
    }
    if (event.target.type === 'radio') return;
    const index = buttons.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      buttons[(index + step + buttons.length) % buttons.length].focus();
    }
  } else if (event.key === 'Escape' || event.code === 'KeyP') {
    event.stopImmediatePropagation();
    if (!event.repeat) pause();
  }
}, true);
window.addEventListener('keypress', event => {
  if (!loader.hidden || mode === 'tour') event.stopImmediatePropagation();
}, true);

// Reapply the selection when Quake reloads the world on death.
function distanceConfig() {
  if (probe) return []; // The automated walking route uses dale.cfg's streaming radius.
  const full = fullMap.checked;
  return [
    ...(window.sf ? ['gl_mindist 4'] : []),
    'gl_maxdist ' + (full ? 0 : 40000),
    'alias f_spawn "fog ' + (full ? '0' : '0.022 0.57 0.66 0.77') + '"',
    'f_spawn'
  ];
}

document.querySelector('#distance').onchange = () => {
  if (!fullMap.checked) autoObjects = autoMetres = 192;
  if (mode) FTEC.cbufadd(distanceConfig().join('\n') + '\n');
};

// FTE inverts +speed with cl_run. Shift then gives a fixed precision
// speed, even at 5×. Match the server cap so diagonals cannot outrun it.
const runSpeed = 320, flySpeed = 1200;
function movementConfig() {
  const full = flying ? flySpeed : runSpeed;
  return [
    'sv_maxspeed ' + full * speed,
    'cl_run 1', 'cl_movespeedkey ' + 2 * speed,
    'cl_forwardspeed ' + full / 2, 'cl_sidespeed ' + full / 2,
    'cl_backspeed ' + full / 2, 'cl_upspeed ' + full / 2
  ];
}

function flightControls(flying) {
  return flying ? [
    'bind SPACE +moveup', 'bind c +movedown',
    'unbind MOUSE1', 'unbind MOUSE2', 'unbind f', 'unbind z',
    'viewsize 120', 'crosshair 0', 'r_drawviewmodel 0'
  ] : [
    mode === 'explore' && !probe ? 'bind SPACE +moveup' : 'bind SPACE +jump', 'unbind c',
    'bind MOUSE1 +attack', 'bind MOUSE2 +riflescope', 'bind f +attack', 'bind z +riflescope',
    'viewsize 100', 'crosshair 1', 'r_drawviewmodel 1'
  ];
}

function combatConfig() {
  return [
    'set hq_enemy_percent ' + enemyPercent,
    'set hq_city_style ' + cityStyle
  ];
}

function launchConfig() {
  const touring = mode === 'tour';
  const settings = [
    // Spawn the full roster once. Quiet modes suspend it before the first draw.
    'set dale_combat ' + Number(sharedWorld || mode === 'combat'),
    ...(cityEncounters ? combatConfig() : []),
    'sv_cheats ' + Number(probe),
    'sv_nqplayerphysics ' + (touring ? '0' : 'auto'),
    ...movementConfig(),
    // Let the local server register names without loading all client assets.
    'sv_gameplayfix_setmodelrealbox 0', 'mod_precache 0', 's_precache 0',
    // Keep the first landmark in frame even before the first mouse event.
    // Set this before dale.cfg starts the map and waits for the player.
    ...(window.sf ? ['v_centerspeed 0'] : []),
    'exec dale.cfg',
    // dale.cfg loads the shared native defaults. Override them for every web
    // game, including restarts. FTE's nn keeps mip levels without blending.
    ...(Module.antialias
      ? ['gl_texturemode ll', 'gl_texturemode2d l', 'gl_texture_anisotropy 4']
      : ['gl_texturemode nn', 'gl_texturemode2d n', 'gl_texture_anisotropy 1']),
    ...distanceConfig(),
    // Let requestAnimationFrame pace rendering. Keep cl_netfps at 72.
    'vid_vsync 1', 'cl_maxfps 0', 'showpause 0',
    // Older engine builds still draw the native counter. Keep it above the ammo HUD.
    'show_fps_y 8',
    'cvarreset sensitivity', ...flightControls(touring)
  ];
  return settings.join('\n') + '\n';
}

function resume(arrival) {
  if (mode !== 'tour') FTEC.cbufadd('pause\n');
  showGame(arrival);
  captureMouse();
}

function updateControls() {
  gameControls?.setFlight(flying);
  document.querySelector('#weapon-key').hidden = flying || touch;
  movement.textContent = flying
    ? 'Space up · C down to land · Shift slow'
    : mode === 'explore' ? 'Space to fly · C to land · Shift walk · Right click zoom'
    : 'Shift walk · Space twice to double jump · 0 Swarm launcher · Right click zoom';
  if (mode === 'tour') hint.textContent = 'San Francisco highlights';
  else if (!touch) hint.textContent = movement.textContent;
  else hint.textContent = flying ? 'Drag to look · Hold Down to land'
    : mode === 'explore' ? 'Tap Jump to fly · Hold to climb · Descend to walk'
    : 'Drag to look · Tap Jump twice · Hold and slide to switch weapons';
}

function switchFlight(next) {
  if (failed || loadingMap || !loader.hidden || mode !== 'explore' || flying === next ||
      !Module._Dale_SetFlight?.(Number(next))) return;
  flying = next;
  applyFlightControls();
}

function applyFlightControls() {
  updateControls();
  FTEC.cbufadd([
    ...(flying ? ['-attack', '-riflescope'] : ['-moveup', '-movedown']),
    'sv_nqplayerphysics ' + (flying ? '0' : 'auto'),
    ...movementConfig(), ...flightControls(flying)
  ].join('\n') + '\n');
}

async function setupPackPicker() {
  const picker = document.querySelector('#local-paks');
  const chooseFiles = document.querySelector('#choose-paks');
  const useLibre = document.querySelector('#use-libre');
  const forget = document.querySelector('#forget-paks');
  const instructions = document.querySelector('#pack-instructions');
  const status = document.querySelector('#pack-status');
  const storage = document.querySelector('#pack-storage');
  const close = document.querySelector('#close-packs');
  const canRememberFiles = typeof window.showOpenFilePicker === 'function';
  let remembered = false;
  let temporary, reconnect;
  let replace = false;

  function update() {
    const available = remembered || !!temporary;
    packButton.querySelector('span').textContent = localPaks ? 'Original Quake' : 'LibreQuake';
    useLibre.disabled = !localPaks && !reconnect && !replace;
    useLibre.textContent = useLibre.disabled ? 'Selected' : 'Use LibreQuake';
    chooseFiles.textContent = localPaks ? 'Selected' : reconnect ? 'Reconnect' :
      available && !replace ? 'Use Original' : 'Choose files…';
    chooseFiles.disabled = !!localPaks;
    instructions.hidden = available && !replace;
    forget.hidden = !available;
    forget.disabled = close.disabled = false;
    storage.textContent = temporary ? 'Storage unavailable. Files stay in this tab until reload.' :
      canRememberFiles ? 'This browser remembers both files for reading only.' :
      'Only graphics and sounds are saved on this device.';
  }

  function busy() {
    close.disabled = chooseFiles.disabled = useLibre.disabled = forget.disabled = true;
  }

  async function restore(saved) {
    if (!saved) throw Error('Saved files unavailable. Select both files again.');
    if (saved.handles) {
      const permissions = await Promise.all(
        saved.handles.map(handle => handle.queryPermission({mode: 'read'})));
      if (permissions.some(result => result !== 'granted')) {
        reconnect = saved.handles;
        status.textContent = 'Reconnect to allow this browser to read your saved files again.';
        return;
      }
      return readPakHandles(saved.handles);
    }
    return restorePakMedia(saved.media);
  }

  async function select(files) {
    busy();
    status.textContent = 'Checking game files…';
    const reuse = remembered && !replace;
    try {
      let pair;
      if (reconnect) {
        // Invoke permission requests directly from the click, never on reload.
        const handles = reconnect;
        reconnect = null;
        const permissions = await Promise.all(
          handles.map(handle => handle.requestPermission({mode: 'read'})));
        if (permissions.some(result => result !== 'granted'))
          throw Error('Access declined. Select both files again or use LibreQuake.');
        pair = await readPakHandles(handles);
      } else if (reuse) {
        pair = await restore(await savedPaks());
        if (!pair) return; // Wait for an explicit Reconnect click.
      } else if (temporary) {
        pair = temporary;
      } else {
        const handles = files ? null : await window.showOpenFilePicker({
          multiple: true,
          types: [{description: 'Quake PAK files', accept: {'application/octet-stream': ['.pak']}}]
        });
        pair = handles ? await readPakHandles(handles) : await readLocalPaks(files);
        try {
          await rememberPaks(handles ? {handles} : {media: pair});
          remembered = true;
        } catch {
          if (remembered) throw Error('Could not replace the saved files. Try again or use LibreQuake.');
          temporary = pair;
        }
      }
      if (reuse && !await preferLibre(false))
        throw Error('Saved files unavailable. Select both files again.');
      localPaks = pair;
      replace = false;
      status.textContent = '';
      if (remembered) packDialog.close();
    } catch (error) {
      if (reuse) replace = true;
      status.textContent = error.name === 'AbortError' ? '' :
        error instanceof DOMException ? 'Could not open the files. Select both files again.' : error.message;
    } finally {
      update();
    }
  }

  async function switchToLibre(clear) {
    busy();
    try {
      if (clear) {
        if (remembered) await rememberPaks(null);
        remembered = false;
        temporary = null;
      } else if (remembered) {
        remembered = !!(await preferLibre(true));
      }
      localPaks = reconnect = null;
      replace = false;
      status.textContent = '';
      packDialog.close();
    } catch {
      status.textContent = clear ? 'Could not forget the files. Try again or clear site data.' :
        'Could not save your choice. Try again.';
    } finally {
      update();
    }
  }

  packButton.onclick = () => packDialog.showModal();
  close.onclick = () => packDialog.close();
  useLibre.onclick = () => switchToLibre(false);
  forget.onclick = () => switchToLibre(true);
  chooseFiles.onclick = () => {
    if (canRememberFiles || temporary || (remembered && !replace)) select();
    else picker.click();
  };
  picker.onchange = () => {
    if (!picker.files.length) return;
    const files = Array.from(picker.files);
    picker.value = '';
    select(files);
  };
  packDialog.oncancel = event => {
    if (close.disabled) event.preventDefault();
  };

  // Leave the saved media and file permissions alone while LibreQuake is active.
  remembered = !!(await savedPaks('libre').catch(() => false));
  if (!remembered) {
    const saved = await savedPaks().catch(() => null);
    if (saved) {
      remembered = true;
      try {
        localPaks = await restore(saved);
      } catch {
        replace = true;
        status.textContent = 'Saved files unavailable. Select both files again or use LibreQuake.';
      }
    }
  }
  update();
  packButton.hidden = false;
  if ((reconnect || replace) && !failed && !options.open) packDialog.showModal();
}

// The city has one server. Tour moves only the camera, and Explore borrows
// the player while FTE keeps the original Combat body and actors suspended.
async function switchMode(next) {
  if (switchingMode) return;
  switchingMode = true;
  if (loader.hidden) pause(); // Explore here bypasses the menu.
  modes.hidden = mapButton.hidden = true;
  loader.classList.add('switching');
  const combat = next === 'combat';
  const touring = next === 'tour';
  const takeover = mode === 'tour' && next === 'explore';
  let target;
  try {
    // Use the rendered eye, including the current pitch and any in-progress
    // Tour movement. The actor origin is lower and doesn't include view bob.
    Module._SF_ReadView();
    const from = dale.eye;
    if (mode === 'combat') combatEye = from;
    if (takeover) {
      // A shot can cross unloaded ground. Hold the eye still until FTE can
      // check the player's hull at that exact position, even mid-flight.
      if (!Module._SF_TakeView) throw Error('Rebuild the city engine for Tour takeover.');
      if (!await sf.prepareLanding(from[0], from[1]) || !Module._SF_TakeView(...from))
        throw Error('No room to explore here. Resume the Tour and try again.');
      flying = true;
      target = from;
    } else {
      target = touring ? await tour.destination(mode === 'explore' ? from : null) : combat ? combatEye : from;
      if (target !== from && !await sf.prepareLanding(target[0], target[1]))
        throw Error('Could not prepare the view.');
    }
    if (mode === 'tour') tour.stop();
    if (target !== from && flightPace.enabled()) await glideToMode(from, target);
    if (failed) return;
    // Restore the actors only when the eye has arrived, so teleport
    // particles appear at street level and enemies cannot shoot mid-trip.
    if (!Module._SF_SetCombat(Number(combat), Number(!touring)))
      throw Error('Player unavailable. Resume and try again.');
    // Keep the landing eye until FTE has received the restored player pose.
    if (!touring && (takeover || target !== from)) Module._SF_TourView(2, ...target);
  } catch (error) {
    if (failed) return;
    modes.hidden = mapButton.hidden = false;
    hint.textContent = error.message;
    return;
  } finally {
    loader.classList.remove('switching');
    switchingMode = false;
  }
  mode = next;
  if (combat) flying = false;
  updateControls();
  FTEC.cbufadd([
    '-moveup', '-movedown', 'set dale_combat ' + Number(combat),
    'sv_nqplayerphysics ' + (flying || mode === 'tour' ? '0' : 'auto'),
    ...(combat && cityEncounters ? combatConfig() : []),
    ...movementConfig(), ...flightControls(flying || mode === 'tour')
  ].join('\n') + '\n');
  resume(touring ? target : undefined);
  if (combat) Module._Dale_MapAssets?.();
}

async function choose(next) {
  if (!mode && packReady) {
    await packReady;
    if (mode || packDialog.open) return;
  }
  if (next === mode) return resume();
  if (mode && sharedWorld) return switchMode(next);
  loader.hidden = false;
  mapButton.hidden = true;

  const first = !mode;
  if (packButton) packButton.hidden = true;
  mode = next;
  flying = false;
  updateControls();
  modes.hidden = true;
  loading.hidden = false;
  document.querySelector('#title').textContent = window.sf ? 'San Francisco' : 'Dalewood';
  statusText.textContent = 'Starting ' + mode + '…';
  await assets;
  if (failed) return;
  pak.reset();
  if (first && localPaks) {
    pak.useLocal(localPaks);
    localPaks = null;
  }
  // A tile from the previous run must not finish the new loading screen.
  for (const queue of [pending, details]) {
    for (const tile of queue.values()) scenery.release(tile);
    queue.clear();
  }
  notice.hidden = true;
  uploaded = 0;
  progress.value = 60;
  loadingMap = true;
  if (first) start();
  else FTEC.cbufadd(launchConfig());
}

for (const button of buttons) {
  button.onclick = () => choose(button.value).catch(error => fail(error.message));
}

// Count payload bytes before decoding. The initial download has a fixed
// file list. During play the scenery and asset queues own retries and aborts.
function downloadMeter() {
  const panel = document.querySelector('#download');
  const bar = document.querySelector('#file-progress');
  const filename = document.querySelector('#file-name');
  const percent = document.querySelector('#file-percent');
  const size = document.querySelector('#file-size');
  const speed = document.querySelector('#download-speed');
  const summary = document.createElement('span');
  summary.id = 'stream-summary';
  panel.append(summary);
  const seen = new Set();
  let cache;
  const cacheSummary = document.createElement('span');
  cacheSummary.id = 'cache-summary';
  let hits = 0, reads = 0;
  const initialHint = hint.textContent;
  const active = new Set();
  const samples = [];
  let received = 0, complete = 0, total = 0, timer, rateLabel;
  let lastError, errorUntil = 0;
  const mb = bytes => (bytes / 1e6).toFixed(1);
  const storage = bytes => bytes < 1e9 ? Math.round(bytes / 1e6) + ' MB' :
    Number((bytes / 1e9).toFixed(2)) + ' GB';
  const hitRate = () => reads ? Math.round(hits * 100 / reads) + '%' : '—';

  function amount(file) {
    if (!file.total && !file.loaded) return 'Waiting for data';
    if (file.total && file.total < 1e6)
      return Math.round(file.loaded / 1000) + ' / ' + Math.ceil(file.total / 1000) + ' kB';
    return mb(file.loaded) + (file.total ? ' / ' + mb(file.total) : '') + ' MB';
  }

  function fileLabel(file) {
    return file.name + (file.attempt ? ' · Retry ' + file.attempt + '/2' : '');
  }

  function render() {
    const now = performance.now();
    if (cache && !total) {
      const label = cache.state === 'memory' ? 'RAM cache ' : 'Cache ';
      cacheSummary.textContent = cache.state === 'off' ? 'Cache unavailable' :
        label + storage(cache.used) + '/' + storage(cache.limit) + ' · ' +
        (cache.state === 'read only' ? cache.state : hitRate() + ' hits');
    }
    if (!total && !active.size && !cache?.writing && now >= errorUntil) {
      stop();
      return;
    }
    samples.push({now, received});
    while (samples.length > 1 && now - samples[1].now >= 1500) samples.shift();
    const first = samples[0];
    const rate = (received - first.received) * 1000 / Math.max(1, now - first.now);
    rateLabel = rate >= 1e6 ? mb(rate) + ' MB/s' : Math.round(rate / 1000) + ' kB/s';
    if (total) {
      const status = 'Loading · ' + complete + ' / ' + total + ' files' +
        (hits ? ' · ' + hits + ' cached' : '');
      if (!modes.hidden) {
        const last = active.size === 1 && complete + 1 === total ? active.values().next().value : null;
        hint.textContent = status + ' · ' + rateLabel +
          (last ? ' · ' + fileLabel(last) + ' · ' + amount(last) : '');
        return;
      }
      if (statusText.textContent !== status) statusText.textContent = status;
    } else {
      summary.textContent = active.size + ' active · ' + mb(received) + ' MB in game';
      summary.dataset.error = now < errorUntil ? lastError.message : '';
    }
    // Prefer the largest pending transfer without sorting the tile queue.
    let file;
    for (const next of active) {
      if (next.report) next.report(amount(next), next.total ? Math.floor(100 * next.loaded / next.total) + '%' : '');
      if (!file || next.attempt > file.attempt ||
          (next.attempt === file.attempt && next.total > file.total)) file = next;
    }
    panel.hidden = false;
    panel.classList.toggle('idle', !file);
    if (!file) return;
    filename.textContent = (file.prefetch ? 'Ahead · ' : file.hit ? 'Cache · ' :
      file.resumed ? 'Resumed · ' : '') + fileLabel(file);
    const fraction = file.total ? Math.min(1, file.loaded / file.total) : null;
    if (fraction === null) bar.removeAttribute('value');
    else bar.value = fraction;
    percent.textContent = fraction === null ? '' : Math.floor(fraction * 100) + '%';
    size.textContent = amount(file);
    speed.textContent = rateLabel;
  }

  function watch() {
    rateLabel = '';
    samples.push({now: performance.now(), received});
    timer = setInterval(render, 250);
  }

  const headers = typeof DecompressionStream === 'function' ? {Accept: 'application/gzip'} : {};
  const deltaGzip = {Accept: 'application/gzip; profile=sf-delta1'};
  const release = window.sf?.release;
  const formats = terrain && (release || sf.sceneryVersion) && negotiate();

  // Confirm the worker can decode before advertising Brotli. A missing or
  // stalled optional module must not hold every startup file behind it.
  async function prepareBrotli() {
    if (nativeBrotli) return true;
    let timer;
    try {
      return await Promise.race([
        unpackScenery(null, 'prepare-brotli'),
        new Promise(resolve => { timer = setTimeout(() => resolve(false), 5000); })
      ]);
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  async function negotiate() {
    let geometry = headers, texture = headers, map = headers, variant = 'raw';
    const brotli = await prepareBrotli();
    if (brotli) {
      geometry = {Accept: 'application/x-brotli; profile=sf-delta1, ' + deltaGzip.Accept};
      map = {Accept: 'application/x-brotli, application/gzip'};
      variant = 'br';
    } else if (headers.Accept) {
      geometry = deltaGzip;
      variant = 'gzip';
    }
    if (!release && sf.webp === true) {
      // Probe lossless decoding with a 1 × 1 transparent WebP. Canvas export
      // tests the encoder, which some browsers omit even when they can decode.
      const image = new Image();
      image.src = 'data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';
      try {
        await image.decode();
        texture = {Accept: 'image/webp, image/png'};
        variant += '-webp';
      } catch {} // Keep PNG.
    }
    cache = sf.sceneryCache?.(touch ? 2e9 : 5e9, seen,
      () => tour?.eye ?? (Module._Dale_Position?.() ? dale.position : undefined), variant);
    return {geometry, texture, map, brotli};
  }

  async function transfer(path, file, signal, priority) {
    const version = release || window.sf?.sceneryVersion;
    const versioned = version && !path.startsWith('assets/') &&
      (/\.(geo|png)$/.test(path) || /^height\/height_.*\.pak$/.test(path));
    // The startup map, collision data and starter pack have independent
    // validators. Keep their original URLs so every reuse checks the server.
    const cacheable = versioned || (version && (path === 'blocks.bin' || path === 'sf-map.bin' ||
      path === 'start.pak' || /^sniper\/maps\/dale\/sect_[0-9a-f]{3}_[0-9a-f]{3}\.hms$/.test(path)));
    if (release) {
      const {brotli} = await formats;
      const result = await release.transfer(path, {signal, priority}, brotli, cacheable ? cache : null,
        (response, ...args) => unpack(response, file, signal, ...args));
      if (cacheable) recordRead(file);
      return result;
    }
    const url = versioned ? path + '?v=' + version : path;
    // Prefer a verified prefix on retry. Otherwise retry from the original
    // asset, bypassing the optional precompressed file and delta decoder.
    if (file.attempt && !cache?.hasPartial(url))
      return unpack(await fetch(url, {signal, priority, cache: 'no-store'}), file, signal);
    const options = {headers, signal, priority};
    if (formats && cacheable) {
      const {geometry, texture, map} = await formats;
      if (path.endsWith('.png')) options.headers = texture;
      else if (path === 'sf-map.bin') options.headers = map;
      else if (path === 'blocks.bin' || path.endsWith('.geo')) options.headers = geometry;
    }
    async function consume(response, hit, save, partial) {
      // A preview without a prepared variant sends explicit gzip. Older
      // browsers without any DecompressionStream need HTTP decoding.
      if (!headers.Accept && response.ok && response.headers.get('Content-Type') === 'application/gzip') {
        await response.body?.cancel();
        return unpack(await fetch(url, {signal, priority}), file, signal);
      }
      try {
        return await unpack(response, file, signal, hit, save, partial);
      } catch (error) {
        // The cache evicts unreadable hits itself. If a fresh Brotli stream
        // fails, retry once from the original source without storing it.
        if (hit || !response.ok || (partial && file.loaded < partial.total) ||
            response.headers.get('Content-Type') !== 'application/x-brotli')
          throw error;
        signal?.throwIfAborted();
        const fallback = path === 'sf-map.bin' || !headers.Accept ? headers : deltaGzip;
        return unpack(await fetch(url, {...options, headers: fallback}), file, signal);
      }
    }
    if (!cache || !cacheable) return consume(await fetch(url, options));
    const result = await cache.read(path, url, options, consume);
    recordRead(file);
    return result;
  }

  function recordRead(file) {
    if (!file.prefetch) {
      reads++;
      if (file.hit) hits++;
    }
  }

  async function unpack(response, file, signal, hit = false, save, partial) {
    if (!response.ok) throw Error(file.path + ' (' + response.status + ')');
    signal?.throwIfAborted();
    file.hit = hit;
    file.resumed = !!partial?.prefix;
    file.loaded = partial?.prefix?.size ?? 0;
    file.finished = false;
    const delta = response.headers.get('X-CityQuake-Encoding') === 'sf-delta1';
    const type = response.headers.get('Content-Type');
    const wasmMap = !delta && type === 'application/x-brotli' && !nativeBrotli;
    // Fetch decodes Content-Encoding itself on older servers. Avoid comparing
    // those expanded bytes with the compressed Content-Length.
    file.total = partial?.total ?? (response.headers.has('Content-Encoding') ? 0 :
      Number(response.headers.get('Content-Length')));
    // The cache keeps these same wire chunks only on interruption. Never
    // send a suffix on its own to the worker or the completed-file cache.
    const buffer = file.prefetch || delta || wasmMap || file.resumed;
    const chunks = save && !buffer ? (partial?.chunks ?? []) : null;
    let stream = response.body.pipeThrough(new TransformStream({
      transform(chunk, controller) {
        signal?.throwIfAborted();
        file.loaded += chunk.byteLength;
        if (file.lastProgress !== undefined) file.lastProgress = performance.now();
        if (!hit) received += chunk.byteLength;
        (chunks ?? partial?.chunks)?.push(chunk);
        controller.enqueue(chunk);
      },
      flush() {
        if (partial && file.loaded !== file.total) throw TypeError('Incomplete scenery transfer');
        if (partial) partial.chunks = null;
        file.finished = true;
      }
    }));
    let packed;
    if (buffer) {
      packed = await new Response(stream).blob();
      signal?.throwIfAborted();
      if (partial?.prefix) packed = new Blob([partial.prefix, packed]);
      if (file.prefetch) {
        file.storing = !!save;
        save?.(packed, true);
        return;
      }
    }
    const format = type === 'application/gzip' ? 'gzip' : type === 'application/x-brotli' ? 'brotli' : null;
    let bytes;
    if (wasmMap) {
      bytes = await unpackScenery(packed, 'brotli-bsp', signal);
    } else if (delta) {
      bytes = await unpackScenery(packed, format, signal);
    } else {
      if (packed) stream = packed.stream();
      if (format) stream = stream.pipeThrough(new DecompressionStream(format));
      bytes = await new Response(stream).arrayBuffer();
    }
    signal?.throwIfAborted();
    save?.(packed ?? new Blob(chunks), false);
    return bytes;
  }

  let ahead, idleAfter = 0;

  function canYield(path) {
    for (const file of active) {
      if (file.path === path)
        return !file.hit && !file.finished && (!file.total || file.loaded < 0.9 * file.total);
    }
    return false;
  }

  function cancelAhead() {
    if (!ahead) return;
    ahead.controller.abort();
    ahead = null;
  }

  function prefetch() {
    if (document.hidden || failed || loadingMap || !loader.hidden || consoleOpen ||
        options.open || document.querySelector('#travel').open) {
      cancelAhead();
      return;
    }
    if (active.size || pending.size || details.size || !notice.hidden ||
        performance.now() < idleAfter ||
        !Module._Dale_Position?.()) return;
    if (!cache?.canPrefetch(tour?.eye ?? dale.position)) return;
    const path = terrain.nextAsset(tour?.ahead ?? dale.position, seen);
    if (!path) return;

    const controller = new AbortController();
    const file = ahead = {path, controller, prefetch: true};
    file.timeout = setTimeout(() => controller.abort(new DOMException('Prefetch timed out', 'TimeoutError')), 20000);
    file.promise = run(file, controller.signal, 'low').finally(() => {
      clearTimeout(file.timeout);
      if (ahead === file) {
        ahead = null;
        requestAnimationFrame(prefetch);
      }
    });
    // A speculative miss never fails gameplay or spins on a missing file.
    // A later real request always goes through the normal retry policy.
    file.promise.catch(() => {
      if (controller.signal.reason?.name !== 'AbortError') seen.add(path);
    });
  }

  function download(path, signal, priority, report) {
    if (ahead?.path === path) {
      const file = ahead;
      ahead = null;
      file.prefetch = false;
      clearTimeout(file.timeout);
      const abort = () => file.controller.abort(signal.reason);
      if (signal?.aborted) abort();
      else signal?.addEventListener('abort', abort, {once: true});
      return file.promise.finally(() => signal?.removeEventListener('abort', abort));
    }
    // A tile's mesh and texture arrive in the same turn. Give either half
    // a chance to claim the in-flight request before yielding its slot.
    if (ahead) queueMicrotask(() => {
      if (ahead && canYield(ahead.path)) cancelAhead();
    });
    return run({path, report}, signal, priority);
  }

  // Queue-owned transfers supply their own cancellation and retry policy.
  // At startup a 200 can arrive with no body. Bound inactivity, not the
  // download duration, and race even work that cannot observe an abort.
  async function startupTransfer(file, priority) {
    const controller = new AbortController();
    const idle = 10000;
    let timer;
    file.lastProgress = performance.now();
    const stalled = new Promise((_, reject) => {
      function check() {
        const left = idle - (performance.now() - file.lastProgress);
        if (left > 0) {
          timer = setTimeout(check, left);
          return;
        }
        reject(TypeError('No progress for ' + idle / 1000 + ' seconds'));
        controller.abort();
      }
      timer = setTimeout(check, idle);
    });
    try {
      return await Promise.race([transfer(file.path, file, controller.signal, priority), stalled]);
    } finally {
      clearTimeout(timer);
    }
  }

  async function run(file, signal, priority) {
    const {path} = file;
    Object.assign(file, {name: path.split('/').pop(), total: 0, loaded: 0, attempt: 0});
    active.add(file);
    if (!timer) watch();
    priority ??= path.startsWith('sniper/maps/dale/sky_') ? 'low' : 'auto';
    try {
      for (;;) {
        try {
          const bytes = signal ? await transfer(path, file, signal, priority) :
            await startupTransfer(file, priority);
          // A speculative write can still lose admission to a nearer tile.
          // The cache itself marks those files seen after a successful put.
          if (terrain && !file.storing) seen.add(path);
          if (total) complete++;
          if (lastError?.path === path) errorUntil = 0;
          return bytes;
        } catch (error) {
          if (signal) {
            // Eviction cancels requests as the player moves. Only real
            // failures and timeouts belong in the download display.
            if (!file.prefetch && signal.reason?.name !== 'AbortError') {
              const reason = signal.reason?.name === 'TimeoutError' ? 'Timed out' : 'Failed';
              lastError = {path, message: reason + ' · ' + file.name};
              errorUntil = performance.now() + 4000;
            }
            throw error;
          }
          if (!(error instanceof TypeError)) throw error;
          if (file.attempt === 2)
            throw Error(path + ' — ' + error.message + ' after 3 attempts. Last attempt: ' +
              (file.loaded ? amount(file) : 'no data received'));
          file.loaded = file.total = 0;
          file.hit = false;
          await new Promise(resolve => setTimeout(resolve, 500 * ++file.attempt));
        }
      }
    } finally {
      active.delete(file);
      // The engine issues requests in batches across several frames.
      if (!file.prefetch) idleAfter = performance.now() + 300;
    }
  }

  // Only the queues that stop simulation report here. The largest transfer
  // in the corner (often the horizon) need not be holding up movement.
  const heading = document.createElement('strong');
  const elapsed = document.createElement('span');
  const rows = document.createElement('div');
  notice.setAttribute('role', 'status');
  elapsed.setAttribute('aria-hidden', 'true');
  rows.setAttribute('aria-live', 'off');
  notice.append(heading, elapsed, rows);
  const lines = [];
  let sampleTime, since, nextUpdate = 0, count = 0;
  const seconds = ms => (Math.max(0, ms) / 1000).toFixed(1) + ' s';

  function report(path, retries, retryAt) {
    let file;
    for (const item of active) if (item.path === path) file = item;
    if (++count > 3) return;
    let state;
    const backoff = retryAt > sampleTime;
    if (backoff) state = 'Retry in ' + seconds(retryAt - sampleTime);
    else if (!file) state = 'Queued';
    else if (!file.loaded) state = 'Waiting for data';
    else if (file.total && file.loaded >= file.total) state = 'Processing';
    else {
      state = amount(file).replace(' / ', '/');
      if (file.total) state += ' · ' + Math.floor(100 * file.loaded / file.total) + '%';
    }
    if (retries && !backoff) state = 'Retry ' + retries + ' · ' + state;
    lines.push([path.slice(path.lastIndexOf('/') + 1), state]);
  }

  function sample() {
    sampleTime = performance.now();
    if (!notice.hidden && sampleTime < nextUpdate) return null;
    count = lines.length = 0;
    return report;
  }

  function showWait() {
    if (notice.hidden) since = sampleTime;
    nextUpdate = sampleTime + 250;
    const title = count ? 'Loading nearby · ' + count + (count === 1 ? ' file' : ' files')
      : 'Processing nearby terrain…';
    if (heading.textContent !== title) heading.textContent = title;
    elapsed.textContent = seconds(sampleTime - since);
    if (count > lines.length) lines.push(['+' + (count - lines.length) + ' more', '']);
    rows.replaceChildren(...lines.map(([name, state]) => {
      const line = document.createElement('div');
      const label = document.createElement('span');
      label.textContent = name;
      line.append(label, state);
      return line;
    }));
    notice.hidden = false;
  }

  function start(count) {
    total = count;
    render();
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
    samples.length = 0;
    panel.hidden = true;
    if (total) {
      if (!modes.hidden) hint.textContent = initialHint;
      total = received = complete = 0;
      const hud = document.createElement('div');
      hud.id = 'stream';
      hud.append(panel);
      if (cache && !probe) hud.append(cacheSummary);
      document.body.append(hud);
    }
  }
  return {
    download, start, stop, sample, showWait, prefetch, cancelAhead, canYield,
    get cacheStats() {
      if (!cache || cache.state === 'off') return null;
      const {used, limit, state} = cache;
      return {used, limit, state, size: storage(used) + ' / ' + storage(limit), hits: hitRate()};
    },
    get activity() { return active.size && rateLabel ? active.size + ' active · ' + rateLabel : ''; }
  };
}

const downloads = downloadMeter();
const read = downloads.download;
const scenery = sceneryQueue(read, downloads.canYield);

// The city textures are opaque. Decode before texImage2D, which can otherwise
// synchronously decode even an HTMLImageElement that has finished loading.
async function sceneryImage(blob) {
  try {
    return await unpackScenery(blob, 'image');
  } catch {
    // Some browsers can display an image but cannot transfer its bitmap.
    const image = new Image();
    image.src = URL.createObjectURL(blob);
    try {
      await image.decode();
      return image;
    } finally {
      URL.revokeObjectURL(image.src);
    }
  }
}

// texImage2D is indivisible. A cheap first upload mustn't admit a large
// second one just because the driver hasn't charged the first to JS yet.
const textureUploads = [];
let decodingTextures = 0;
function flushTextures(frameTime) {
  const start = performance.now();
  const deadline = Math.min(start + 2, frameTime + 12);
  let pixels = 1024 * 1024;
  const first = textureUploads[0];
  // A single large bitmap can cost over 10 ms on WebKit. Give a busy
  // frame a break once, but never hold up a backlog or starve a tile.
  if (start >= deadline && first.pixels >= pixels && textureUploads.length === 1 && !first.deferred) {
    first.deferred = true;
  } else {
    do {
      const job = textureUploads.shift();
      pixels -= job.pixels;
      job.draw();
    } while (textureUploads.length && textureUploads[0].pixels <= pixels && performance.now() < deadline);
  }
  if (textureUploads.length) requestAnimationFrame(flushTextures);
}

function uploadTexture(blob, upload, failed) {
  decodingTextures++;
  sceneryImage(blob).then(image => {
    decodingTextures--;
    const draw = () => {
      try { upload(image); }
      catch (error) { failed(error); }
      finally { image.close?.(); }
    };
    if (loadingMap) return draw();
    if (!textureUploads.length) requestAnimationFrame(flushTextures);
    textureUploads.push({draw, pixels: image.width * image.height});
  }, error => {
    decodingTextures--;
    failed(error);
  });
}

// Load the shared RGB lightmap only when a section uses it. The original
// surface tint is a complete fallback while the optional image is in flight.
let lightmapRequest;
function requestLightmap(mesh) {
  if (!window.sf?.lightmap?.includes(mesh) || lightmapRequest) return;
  lightmapRequest = read('sf-lightmap.png', undefined, 'low').then(async bytes => {
    const image = await sceneryImage(new Blob([bytes]));
    if (image.width !== 2048 || image.height !== 2048) {
      image.close?.();
      throw Error('Unexpected lightmap dimensions');
    }
    dale.lightmap = image;
  }).catch(error => {
    lightmapRequest = null;
    console.warn('Indoor lighting unavailable', error);
  });
}

// Sample the main eye once per draw. A turn can expose a whole new skyline
// even while hovering. Never extrapolate across a cut, pause or mode switch.
const flyViews = new Float32Array(4 * 5);
let lastEye;
function skylineViews(fixed, x, y, z, pitch, yaw) {
  const path = fixed ? this.flightViews : null;
  if (detailPaused()) {
    lastEye = null;
    return path;
  }
  const now = performance.now();
  const prev = lastEye;
  lastEye = {now, fixed, flying, x, y, z, pitch, yaw, views: path};
  if (!prev || fixed !== prev.fixed || flying !== prev.flying) return path;
  const ms = now - prev.now;
  if (ms <= 0 || ms > 200) return path;
  const dp = pitch - prev.pitch;
  let dyaw = yaw - prev.yaw;
  dyaw -= 360 * Math.round(dyaw / 360);
  const turn = Math.hypot(dp, dyaw);
  advanceObjects(ms);
  if (fixed || !flying || !fullMap.checked || turn > 35) return path;

  const dx = x - prev.x, dy = y - prev.y, dz = z - prev.z;
  const travel = Math.hypot(dx, dy, dz);
  // Allow some jitter above 5x flight speed (6 Quake units/ms).
  if (travel > 10 * ms || (travel < 0.08 * ms && turn < 0.008 * ms)) return null;
  // Lead by up to 600 ms, shortening the horizon on fast spins.
  const step = Math.min(150 / ms, 18 / turn);
  for (let i = 0; i < 4; i++) {
    const t = (i + 1) * step;
    const offset = i * 5;
    flyViews[offset] = x + t * dx;
    flyViews[offset + 1] = y + t * dy;
    flyViews[offset + 2] = z + t * dz;
    flyViews[offset + 3] = Math.max(-89, Math.min(89, pitch + t * dp));
    flyViews[offset + 4] = yaw + t * dyaw;
  }
  lastEye.views = flyViews;
  return flyViews;
}

// The request object owns only pending bytes. FTE consumes them on its next
// draw, or aborts the pair if the terrain section has already been reclaimed.
const dale = {
  get combat() { return sharedWorld ? mode === 'combat' : undefined; },
  consoleChanged, terrain, uploadTexture, skylineViews,
  // The first Tour camera waits for its height pack after the player spawns.
  // Keep the small spawn square until the renderer has the real destination.
  starting: () => !!terrain && (loadingMap || (mode === 'tour' && !tour?.eye)),
  cityStyle: () => cityStyle,
  enemyPercent: () => enemyPercent,
  lighting: () => lightingFlags,
  detailMetres: () => detailChoice || autoMetres,
  get objectMetres() {
    return probe || unlimited.disabled ? 0 : objectSetting || Math.floor(autoObjects);
  },
  skylineReserve(active, bytes, sections = false, pinned = 0) {
    // A skyline buffer costs GPU bytes, but releasing it can't free a tile.
    return streamHeadroom(bytes + pinned, this.approach, sections ? active : 0);
  },
  sectionLimit(active, bytes, pinned = 0) {
    // Throttle new requests independently of the FPS-based draw distance.
    sectionPressure = sectionUsage(active, bytes + pinned);
    if (sectionPressure < streamTarget() || detailChoice === -1 || objectSetting === -1) return 0;
    return Math.max(192, detailChoice, objectSetting);
  },
  pendingSections() {
    // FTE drops a tile's source buffers before its image is ready. Keep
    // counting that work against the distant ring's 16 outstanding slots.
    let count = decodingTextures + textureUploads.length;
    for (const tile of pending.values()) if (!tile.error) count++;
    return count;
  },
  // Let the current FTE draw finish before sending player commands.
  spawnReady: () => queueMicrotask(finishSpawn),
  tourFrame: ready => tour?.drawn(ready),
  asset: pak.asset, available: pak.available, nearby: pak.nearby, mapAsset: pak.mapAsset,
  // SCR_DrawFPS supplies the engine's rendered frame rate once per second.
  fps: fpsBadge && (value => {
    adaptDetail(value);
    fpsBadge.hidden = value === null;
    if (fpsBadge.hidden) return;
    fpsBadge.firstElementChild.textContent = value.toFixed(1);
    // Report the actual buffer, even if the browser clamped the requested size.
    const gl = canvas.getContext('webgl2');
    fpsBadge.dataset.resolution = gl.drawingBufferWidth + ' × ' + gl.drawingBufferHeight;
  }),
  waiting(x, y, inFlight, grounded) {
    if (failed) return true;
    // Stream the destination during flights and the current eye during shots.
    if (dale.approach) [x, y] = dale.approach;
    else if (tour?.eye) [x, y] = tour.eye;
    scenery.focus(x, y, dale.approach || loadingMap ? null : lastEye?.views);
    const report = downloads.sample();
    let missing = pak.waiting(report) + (terrain?.waiting(x, y, dale.detailMetres(), report) ?? 0);
    if (failed) return true;
    // Terrain begins downloading much further out. Only wait within 40 m
    // of an unfinished section. Ready pairs need a frame to upload to WebGL.
    for (const tile of pending.values()) {
      if (!tile.pair && scenery.blocks(tile, x, y)) {
        if (tile.error) {
          fail(tile.error);
          return true;
        }
        missing++;
        if (report) {
          for (const part of tile.files)
            if (!part.bytes) report(part.path, part.attempts, part.retry);
        }
      }
    }
    if (missing) {
      if (report) downloads.showWait();
    } else if (!notice.hidden) notice.hidden = true;
    if (tour?.eye) tour.advance(missing > 0);
    if (!missing && flying && inFlight && grounded && loader.hidden)
      queueMicrotask(() => switchFlight(false));
    return missing > 0;
  },
  request(key, mesh, ground) {
    const queue = ground ? pending : details;
    if (queue.has(key)) return;
    if (ground) {
      requestLightmap(mesh);
      clearTimeout(settle);
    }
    queue.set(key, scenery.add('sniper/' + mesh, ground ? 'sniper/' + ground + '.png' : null,
      window.sf?.modelHints));
  },
  releaseModel(id) { scenery.releaseModel(id); },
  skylineVisible(key, visible) {
    scenery.setVisible(details.get(key), visible);
  },
  ready(key) {
    if (!key) return terrain?.ready();
    return (pending.get(key) || details.get(key))?.pair;
  },
  drop(key) {
    const queue = details.has(key) ? details : pending;
    const request = queue.get(key);
    if (!request) return;
    queue.delete(key);
    scenery.release(request);
    if (queue === details) return;
    if (request.pair) uploaded++;
    if (!pending.size) notice.hidden = true;
    if (loadingMap && !failed) {
      statusText.textContent = 'Loading nearby scenery…';
      progress.value = 60 + 40 * uploaded / (uploaded + pending.size || 1);
      // Older engines do not report when the browser has uploaded the PNGs.
      if (!terrain && uploaded && !pending.size) settle = setTimeout(finishSpawn, 180);
    }
  }
};

const args = ['-quake','-nohome','-nojoy','-noupdates','-noplugins','-nocdaudio',
              '-nolan','-game','sniper','+set','fs_cache','0','+set','vid_fullscreen','0','+exec','web.cfg'];
if (probe) args.splice(1, 0, '-nosound');
var Module = {
  canvas, arguments: args, files: {}, autostart: true, streamTrace: probe, dale, antialias: false,
  print: console.log, printErr: console.warn, onAbort: reason => fail(String(reason)),
  setStatus: () => {}
};

// The renderer reads this multiplier on every resize, including rotation.
// Keep the HUD and menus at CSS size and don't reallocate while dragging.
const options = document.querySelector('#options');
const resolution = document.querySelector('#resolution');
const smoothing = document.querySelector('#smoothing');
const lightingControls = document.querySelector('#lighting-controls');
const weaponLights = document.querySelector('#weapon-lights');
const bakedLighting = document.querySelector('#baked-lighting');
lightingControls.hidden = !window.sf?.lighting;
// Match FTE's lighting bits. Only Apply publishes the draft to the renderer.
let lightingFlags = lightingControls.hidden ? 0 : 3;
const applyOptions = document.querySelector('#apply-options');
const choices = options.querySelectorAll('[data-scale]');
const speedKey = 'cityquake.speed';
const scaleKey = 'cityquake.resolution';
// The old edge-only preference didn't opt in to texture or display filtering.
const smoothingKey = 'cityquake.smoothRendering';
const lightingKey = 'cityquake.lighting';
const lodKey = 'cityquake.terrainDistance';
const objectKey = 'cityquake.objectDistance';
const streamBudgetKey = 'cityquake.streamBudgetMiB';
const metricsKey = 'cityquake.metrics';
const styleKey = 'cityquake.cityStyle';
const countKey = 'cityquake.enemyPercent';
const tabList = options.querySelector('[role="tablist"]');
const cityEncounters = typeof window.sf?.encounters === 'string';
document.querySelector('#difficulty-tab').hidden = !cityEncounters;
const tabs = [...tabList.querySelectorAll('[role="tab"]:not([hidden])')];

function showTab(active) {
  // Keep the tabs under the pointer when switching to a shorter panel.
  options.style.marginTop = active === tabs[0] ? '' : options.getBoundingClientRect().top + 'px';
  for (const tab of tabs) {
    const selected = tab === active;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  }
}
for (const tab of tabs) tab.onclick = () => showTab(tab);

const fields = options.querySelector('form').elements;
const speedChoice = fields.namedItem('speed');
let speed = Number(speedChoice.value);
if (touch) document.querySelector('#speed-hint').textContent =
  'Speed applies to running and flying, including climbing and descending in Explore.';
document.querySelector('#move-speed').onchange = previewOptions;
const enemyCount = fields.namedItem('enemies');
const styleChoice = document.querySelector('#city-style');
let cityStyle = styleChoice.value, enemyPercent = Number(enemyCount.value);

function previewCount() {
  // Preserve the saved density and the QuakeC setting. Show the player
  // the corresponding number of enemies for the selected style.
  const classic = styleChoice.value === 'classic';
  const percent = Number(enemyCount.value);
  const original = Math.round(21 * percent / 100);
  const nearby = 16 * percent / 100;
  document.querySelector('#enemy-count legend').textContent = classic ? 'Nearby city enemies' : 'Enemy count';
  for (const input of enemyCount)
    input.nextElementSibling.textContent = Math.round((classic ? 16 : 21) * Number(input.value) / 100);
  document.querySelector('#count-preview').textContent =
    (classic ? 'Up to ' + nearby + ' nearby city enemies · ' + original : original + ' enemies') +
    ' in Dalewood and Juanita Way.';
}
document.querySelector('#enemy-count').onchange = styleChoice.onchange = previewOptions;

const objectDistance = document.querySelector('#object-distance');
const streamBudget = document.querySelector('#stream-budget');
let streamBudgetMiB = touch ? 768 : 1536;
streamBudget.value = String(streamBudgetMiB);
const lod = document.querySelector('#lod');
const distances = fields.namedItem('lod');
const objectPresets = fields.namedItem('objects');
let detailChoice = 0, objectSetting = 0;
lod.hidden = !terrain;

// Older city bakes have no bounds for selecting distant terrain.
const unlimited = lod.querySelector('[value="-1"]');
unlimited.disabled = !terrain || !window.sf.sections;
document.querySelector('#object-lod').hidden = unlimited.disabled;
document.querySelector('#stream-budget-row').hidden = unlimited.disabled;
const metrics = document.querySelector('#metrics');
const showMetrics = document.querySelector('#show-metrics');
const tourMetrics = document.querySelector('#tour-metrics');
document.querySelector('#metrics-row').hidden = tourMetrics.parentElement.hidden = unlimited.disabled;

function setMetrics(enabled, save = true) {
  metrics.hidden = !enabled;
  showMetrics.checked = tourMetrics.checked = enabled;
  dale.metrics = enabled ? drawMetrics : null;
  if (save) {
    try { localStorage.setItem(metricsKey, enabled ? 'on' : 'off'); } catch {}
  }
}
tourMetrics.onchange = () => setMetrics(tourMetrics.checked);

// The renderer samples the same residency scan used for eviction, at most
// four times per second. No GPU readbacks or browser storage scans.
function drawMetrics(retained, cap, resident, pendingSky, sections, sectionBytes, full) {
  if (!loader.hidden || document.hidden) return;
  const mib = bytes => Number((bytes / 2 ** 20).toFixed(1));
  const tiles = n => n + (n === 1 ? ' tile' : ' tiles');
  function text(id, value) {
    const label = document.getElementById('metrics-' + id);
    if (label.textContent !== value) label.textContent = value;
  }
  function meter(id, bytes, limit, value) {
    const bar = document.getElementById('metrics-' + id);
    if (bar.max !== (limit || 1)) bar.max = limit || 1;
    if (bar.value !== Math.min(bytes, bar.max)) bar.value = bytes;
    text(id + '-value', value);
  }
  text('fps', fpsBadge.hidden ? '' : fpsBadge.firstElementChild.textContent + ' FPS');
  // Tour flights can override Nearby and temporarily draw only the skyline.
  function range(metres, setting) {
    if (dale.cruising) return '—';
    if (metres === -1) return 'All';
    return (setting ? '' : 'Auto · ') + metres + ' m';
  }
  text('draw', dale.cruising ? 'Skyline only' : full ? 'Full map' : 'Nearby · 1 km');
  text('terrain-range', range(dale.detailMetres(), detailChoice));
  text('object-range', range(dale.objectMetres, objectSetting));

  // Resident already includes the cached subset. Keep reporting actual
  // bytes even if visible demand pushes the meter past its soft target.
  const used = sectionBytes + resident;
  meter('gpu', used, streamBudgetMiB * 2 ** 20, mib(used) + ' / ' + streamBudgetMiB + ' MiB');
  text('headroom', mib(streamHeadroom(used, dale.approach)) + ' MiB');
  text('skyline', mib(resident) + ' MiB');
  text('retained', mib(retained) + ' MiB');

  const cache = downloads.cacheStats;
  text('cache-label', cache?.state === 'memory' ? 'RAM cache' : 'File cache');
  meter('cache', cache?.used ?? 0, cache?.limit ?? 0, cache?.size ?? 'Unavailable');
  text('hits', (cache?.state === 'read only' ? 'Read only · ' : '') + (cache?.hits ?? '—'));
  text('terrain', tiles(sections) + ' · ~' + Math.round(sectionBytes / 2 ** 20) + ' MiB');
  text('pending', pendingSky + ' sky · ' + tiles(dale.pendingSections()));
}

// Edit a draft in the dialog. Only Apply changes the value FTE reads per view.
function showObjectDistance(metres) {
  for (const preset of objectPresets) preset.checked = Number(preset.value) === metres;
  objectDistance.value = objectPresets.value ? '' : metres;
}

function objectChoice() {
  return Number(objectPresets.value || objectDistance.value);
}

// Nearby clips the scene at 40,000 Quake units (1,000 m).
function requiresFullMap(objects) {
  return distances.value === '-1' || objects === -1 || objects > 1000;
}

function applyDetail() {
  if (streamBudget.value !== '') streamBudgetMiB = Number(streamBudget.value);
  detailChoice = distances.value === '-1' && unlimited.disabled ? 0 : Number(distances.value);
  objectSetting = unlimited.disabled ? 0 : objectChoice();
  const full = requiresFullMap(objectSetting);
  document.querySelector('#nearby').disabled = full;
  if (full && !fullMap.checked) {
    fullMap.checked = true;
    if (mode) FTEC.cbufadd(distanceConfig().join('\n') + '\n');
  }
}

// Keep the ordinary presets for Nearby. With spare frame time in Full map,
// grow the visible radius in whole 128 m tiles up to the map diagonal.
const autoSteps = Array.from(distances, input => Number(input.value)).filter(m => m > 0);
const localLimit = autoSteps.at(-1);
if (!unlimited.disabled) {
  const [west, south, east, north] = window.sf.bounds;
  const edge = 128 * (2 + Math.ceil(Math.hypot(east - west, north - south)));
  for (let radius = localLimit; radius < edge; ) {
    radius = Math.min(edge, radius + Math.round(radius / (3 * 128)) * 128);
    autoSteps.push(radius);
  }
}
// Scale from the existing desktop and touch defaults. Even a sparse tile
// keeps terrain arrays in the WASM heap, independently of its GPU bytes.
function maxSections() {
  const tiles = touch ? Math.max(384, streamBudgetMiB / 2) : Math.max(1536, streamBudgetMiB);
  return Math.min(8192, tiles);
}
function streamTarget(approach) {
  return approach || streamBudgetMiB >= 4096 ? 0.95 : 0.85;
}
function streamHeadroom(used, approach, sections = 0) {
  const target = streamTarget(approach);
  if (sections >= target * maxSections()) return 0;
  return Math.max(0, target * streamBudgetMiB * 2 ** 20 - used);
}
function sectionUsage(active, bytes) {
  return Math.max(active / maxSections(), bytes / (streamBudgetMiB * 2 ** 20));
}
let sectionPressure = 0;

function autoTargetFps() {
  return mode === 'combat' ? 60 : 30;
}

let autoMetres = probe || !fullMap.checked ? 192 : 320;
let autoObjects = autoMetres;
let wasSlow = false, skipSample = true;

// Terrain expands by whole tiles. Spread the corresponding object upgrades
// over about a second, even for meshes already on the GPU.
function advanceObjects(ms) {
  autoObjects = Math.min(autoMetres, autoObjects + ms * Math.max(128, autoMetres / 4) / 1000);
}

function resetFpsSamples() {
  wasSlow = false;
  lastEye = null;
  skipSample = true; // The next one-second sample can include time in a menu.
}
document.addEventListener('visibilitychange', resetFpsSamples);

function detailPaused() {
  return !loader.hidden || document.hidden || consoleOpen || loadingMap;
}

function adaptDetail(fps) {
  if (!terrain || probe || (detailChoice && objectSetting)) return;
  if (!Number.isFinite(fps) || fps <= 0 || detailPaused()) return resetFpsSamples();
  if (skipSample) {
    skipSample = false;
    return;
  }

  // Try one ring per rendered second, including at a vsync ceiling. A
  // fractional refresh rate such as 59.94 Hz still meets a 60 FPS target.
  const target = autoTargetFps();
  const slow = Math.round(fps) < target;
  // Hold on a crossing so a hitch or alternating samples cannot walk the
  // range in either direction. Sustained FPS gets a step every second.
  if (slow !== wasSlow) {
    wasSlow = slow;
    return;
  }

  const farther = autoMetres >= localLimit;
  if (!slow && farther && !fullMap.checked) return;
  const index = autoSteps.indexOf(autoMetres);
  const drop = farther && fps < 0.75 * target ? 2 : 1;
  const next = autoSteps[slow ? Math.max(0, index - drop) : index + 1];
  if (next === undefined || next === autoMetres) return;
  autoMetres = next;
  // Older engines never sample the eye. Keep their synchronous Auto steps.
  autoObjects = objectSetting || !lastEye ? next : Math.min(autoObjects, next);
}

let returnToGame = false;

if (!probe) {
  try {
    speedChoice.value = localStorage.getItem(speedKey) || '1';
    speed = Number(speedChoice.value) || 1;
    if (cityEncounters) {
      // Ignore saved values outside the current menu choices.
      styleChoice.value = localStorage.getItem(styleKey);
      enemyCount.value = localStorage.getItem(countKey);
      cityStyle = styleChoice.value || cityStyle;
      enemyPercent = Number(enemyCount.value) || enemyPercent;
    }
    if (terrain) {
      // Only values offered in the menu are valid streaming distances.
      distances.value = localStorage.getItem(lodKey) || '0';
      streamBudget.value = localStorage.getItem(streamBudgetKey) ?? String(streamBudgetMiB);
      if (!unlimited.disabled) setMetrics(localStorage.getItem(metricsKey) === 'on', false);
      const metres = Number(localStorage.getItem(objectKey));
      if (!unlimited.disabled && Number.isInteger(metres) && metres >= -1 && metres <= Number(objectDistance.max))
        showObjectDistance(metres);
      applyDetail();
    }
    Module.antialias = localStorage.getItem(smoothingKey) === 'on';
    if (!lightingControls.hidden) {
      const saved = localStorage.getItem(lightingKey);
      if (/^[0-3]$/.test(saved)) lightingFlags = Number(saved);
    }
    const value = Number(localStorage.getItem(scaleKey));
    if (value >= Number(resolution.min) && value <= Number(resolution.max)) {
      resolution.value = value;
      Module.renderScale = resolution.valueAsNumber / 100;
    }
  } catch { /* Storage can be unavailable in private browsing. */ }
}

// WebGL fixes multisampling when the context is created. Never discard a run
// on a plain resolution change, or when the user toggles back before applying.
function needsReload() {
  return mode && smoothing.checked !== Module.antialias;
}

function previewOptions() {
  const multiplier = Number(speedChoice.value);
  document.querySelector('#speed-preview').textContent =
    'Run ' + runSpeed * multiplier / 40 + ' m/s · Fly ' + flySpeed * multiplier / 40 + ' m/s';
  if (terrain) {
    const objects = objectChoice();
    const metres = Number(distances.value);
    const target = mode ? autoTargetFps() + ' FPS target' : '30 FPS · 60 in Combat';
    const automatic = range => target + ' · ' + range.toLocaleString() + ' m' +
      (sectionPressure >= streamTarget() ? ' · Memory limit' : '');
    const hint = document.querySelector('#lod-hint');
    if (metres === -1) {
      hint.textContent = 'Unlimited · Full map, high GPU and memory use.';
    } else if (!metres) {
      hint.textContent = automatic(autoMetres);
    } else {
      const side = 1 + 2 * metres / 128;
      hint.textContent = side + ' × ' + side + ' tiles · More detail can lower FPS.';
    }
    const objectHint = document.querySelector('#object-hint');
    if (!objectDistance.validity.valid) objectHint.textContent = 'Use whole metres from 1 to 25,000.';
    else if (objects === -1) objectHint.textContent = 'Full map · All detail. High GPU use.';
    else if (objects > 0) objectHint.textContent = 'High detail to ' + objects + ' m' + (objects > 1000 ? ' · Full map.' : '.');
    else objectHint.textContent = automatic(Math.floor(autoObjects));
  }
  const pc = resolution.valueAsNumber;
  const scale = (window.devicePixelRatio || 1) * (pc / 100);
  const box = canvas.getBoundingClientRect();
  const width = Math.floor(box.width * scale), height = Math.floor(box.height * scale);
  document.querySelector('#pixels').textContent = width + ' × ' + height;
  document.querySelector('#percent').textContent = pc + '%';
  resolution.style.setProperty('--fill', (pc - resolution.min) / (resolution.max - resolution.min) * 100 + '%');
  resolution.setAttribute('aria-valuetext', pc + ' percent, ' + width + ' by ' + height + ' pixels');
  for (const choice of choices) choice.setAttribute('aria-pressed', Number(choice.dataset.scale) === pc);
  previewCount();
  const reloadWarning = 'Changing smoothing reloads the page and ends this run.';
  document.querySelector('#combat-hint').textContent = needsReload() ? reloadWarning
    : styleChoice.value === 'original' ? 'Only Dalewood and Juanita Way have enemies. Choose Classic Quake for citywide Combat.'
    : mode === 'combat' ? 'On resume, reinforcements teleport in and excess enemies burst into gibs. Difficulty stays on Normal.'
    : 'Applies when you return to Combat. Difficulty stays on Normal.';
  applyOptions.textContent = needsReload() ? 'Apply & reload' : returnToGame ? 'Apply & resume' : 'Apply';
  document.querySelector('#scale-hint').textContent = needsReload() ? reloadWarning
    : pc === 100 ? 'Full resolution. Lower the scale for faster play.'
    : Math.round(100 - pc * pc / 100) + '% fewer pixels than native. Menus stay sharp.';
}

function openOptions() {
  if (failed || probe || options.open || (!loader.hidden && modes.hidden)) return;
  returnToGame = loader.hidden;
  if (returnToGame) pause();
  resolution.value = Math.round((Module.renderScale || 1) * 100);
  smoothing.checked = Module.antialias;
  weaponLights.checked = !!(lightingFlags & 1);
  bakedLighting.checked = !!(lightingFlags & 2);
  speedChoice.value = String(speed);
  styleChoice.value = cityStyle;
  enemyCount.value = String(enemyPercent);
  showTab(tabs[0]);
  distances.value = String(detailChoice);
  streamBudget.value = String(streamBudgetMiB);
  showMetrics.checked = !metrics.hidden;
  showObjectDistance(objectSetting);
  previewOptions();
  options.showModal();
  document.querySelector('#graphics-panel').scrollTop = 0;
}

document.querySelector('#open-options').onclick = openOptions;
document.querySelector('#play-options').onclick = openOptions;
document.querySelector('#tour-game-options').onclick = openOptions;
document.querySelector('#close-options').onclick =
  document.querySelector('#cancel-options').onclick = () => options.close();
resolution.oninput = smoothing.onchange = lod.onchange = previewOptions;
for (const preset of objectPresets) {
  preset.onchange = () => {
    objectDistance.value = '';
    previewOptions();
  };
}
// Reveal the invalid field even when Apply came from Difficulty.
objectDistance.oninvalid = () => showTab(tabs[0]);
objectDistance.oninput = () => {
  for (const preset of objectPresets)
    preset.checked = !objectDistance.value && objectDistance.validity.valid && preset.value === '0';
  previewOptions();
};
for (const choice of choices) {
  choice.onclick = () => {
    resolution.value = choice.dataset.scale;
    previewOptions();
  };
}
window.addEventListener('resize', () => {
  if (!options.open) return;
  options.style.marginTop = '';
  previewOptions();
});
options.querySelector('form').onsubmit = event => {
  event.preventDefault();
  const lighting = (weaponLights.checked ? 1 : 0) | (bakedLighting.checked ? 2 : 0);
  try {
    localStorage.setItem(speedKey, speedChoice.value);
    localStorage.setItem(scaleKey, resolution.value);
    localStorage.setItem(smoothingKey, smoothing.checked ? 'on' : 'off');
    if (!lightingControls.hidden) localStorage.setItem(lightingKey, lighting);
    if (terrain) localStorage.setItem(lodKey, distances.value);
    if (!unlimited.disabled) {
      localStorage.setItem(objectKey, objectChoice());
      localStorage.setItem(streamBudgetKey, streamBudget.value);
    }
    if (cityEncounters) {
      localStorage.setItem(styleKey, styleChoice.value);
      localStorage.setItem(countKey, enemyCount.value);
    }
  } catch {
    if (needsReload()) {
      showTab(tabs[0]);
      document.querySelector('#scale-hint').textContent = 'Storage unavailable. Choose smoothing before starting a game.';
      return;
    }
  }
  if (!unlimited.disabled) setMetrics(showMetrics.checked);
  if (needsReload()) return location.reload();
  if (speed !== Number(speedChoice.value)) {
    speed = Number(speedChoice.value);
    if (mode) FTEC.cbufadd(movementConfig().join('\n') + '\n');
  }
  if (cityEncounters && (cityStyle !== styleChoice.value || enemyPercent !== Number(enemyCount.value))) {
    cityStyle = styleChoice.value;
    enemyPercent = Number(enemyCount.value);
    if (mode === 'combat') FTEC.cbufadd(combatConfig().join('\n') + '\n');
  }
  applyDetail();
  Module.antialias = smoothing.checked;
  lightingFlags = lighting;
  const scale = resolution.valueAsNumber / 100;
  if (scale !== (Module.renderScale || 1)) {
    Module.renderScale = scale;
    if (mode) window.onresize(); // FTE updates both the WebGL buffer and the game viewport.
  }
  options.close();
};
options.onclose = () => {
  if (returnToGame && !failed) resume();
  returnToGame = false;
};

async function preload() {
  if (typeof WebGL2RenderingContext === 'undefined') throw Error('WebGL 2 is required.');
  const inputs = ['id1/pak0.pak','id1/pak1.pak','sniper/pak0.pak',
                  'sniper/controls.cfg','sniper/dale.cfg','sniper/maps/dale.bsp'];
  // Older release inventories still use the sky embedded in the BSP.
  const sky = ['sniper/scripts/skyday.shader', 'sniper/env/pacific.jpg', 'sniper/env/cirrus.jpg'];
  if (!window.sf?.release || sky.every(name => Object.hasOwn(sf.release.files, name)))
    inputs.push(...sky);
  if (window.sf) inputs.push('sniper/pak1.pak', 'maps/dale/blocks.bin');
  if (window.sf && !terrain) inputs.push('maps/dale/horizon.geo', 'textures/dale/region.png');
  const files = Module.files;
  // Both the menu and FTE use the same mesh and texture. Give these and
  // the actual nearby collision grids first access to the HTTP connections.
  const starter = terrain && Promise.all([read('starter.geo'), read('starter.png')]);
  const preview = starter && starter.then(([geometry, image]) => {
    files['sniper/maps/dale/horizon.geo'] = geometry;
    files['sniper/textures/dale/region.png'] = image;
    // The terrain upgrade replaces region.png. Keep the small starter for
    // travel even if the player first opens the map much later.
    sf.mapPreview = image;
    // The menu is optional. A slow preview must never delay starting FTE.
    drawCityPreview(geometry, image).then(() => performance.mark('city-preview'))
      .catch(error => console.warn('City preview unavailable', error));
  });
  const core = Promise.all(inputs.map(async name => {
    if (starter && name !== 'sniper/pak1.pak') await starter;
    const region = name.startsWith('maps/') || name.startsWith('textures/');
    const src = region ? name.split('/').pop() : name.endsWith('.pak') ? 'bootstrap/' + name : name;
    if (terrain && name === 'sniper/maps/dale.bsp') {
      files[name] = decodeCityBsp(await read('sf-map.bin'));
      if (sf.release) files['sniper/maps/dale.ent'] = sf.release.entities(files[name]);
    } else if (terrain && name === 'sniper/pak1.pak')
      files[name] = await read('start.pak');
    else files[region ? 'sniper/' + name : name] = await read(src);
  }));
  const hex = n => (n & 4095).toString(16).padStart(3, '0');
  const heights = [];
  const samples = window.sf?.heightSamples ?? 17;
  for (let y = -3; y < 2; y++) for (let x = -3; x < 3; x++) {
    const name = 'sniper/maps/dale/sect_' + hex(x) + '_' + hex(y) + '.hms';
    heights.push(read(name).then(data => {
      files[name] = data;
      return new Float32Array(data, 12, samples * samples);
    }));
  }
  // Include the package directory and the optional preview mesh/image pair.
  downloads.start(inputs.length + heights.length + 1 + (starter ? 2 : 0));
  const grids = Promise.all(heights);
  await Promise.all([core, pak.init(), preview, terrain ? grids : grids.then(drawTerrain)]);
}

function start() {
  if (terrain && sf.sections && !probe) {
    setInterval(downloads.prefetch, 250);
    document.addEventListener('visibilitychange', downloads.cancelAhead);
  }
  // Match canvas upscaling to the texture sampler at sub-native resolutions.
  canvas.style.imageRendering = Module.antialias ? 'auto' : 'pixelated';
  args.push('+set', 'r_font_linear', Module.antialias ? '1' : '0');
  let cfg = launchConfig();
  // Prevent FTE from drawing its built-in controls over our pad on first touch.
  if (touch) Module.files['sniper/touch.cfg'] = new TextEncoder().encode('showpic_removeall\n').buffer;
  if (probe) cfg +=
      'bind j "setpos -11000 -10000 2500 25 45 0"\n' +
      'bind k "setpos 11000 -10500 3000 42 135 0"\n' +
      'bind i "setpos 11000 8100 2200 30 225 0"\n' +
      'bind o "setpos -11000 8100 2500 30 315 0"\n' +
      'bind l "setpos 280 -360 -74 0 -14 0"\n' +
      'bind u "setpos 280 -360 -74 0 166 0"\n';
  Module.files['sniper/web.cfg'] = new TextEncoder().encode(cfg).buffer;
  statusText.textContent = 'Starting FTE…';
  const engine = document.createElement('script');
  engine.src = window.sf?.release?.engine ?? 'ftewebgl.js';
  engine.onerror = () => fail('Could not load the engine.');
  document.head.append(engine);
}

// Draw a stylized elevation profile from the same survey grid used for collision.
function drawTerrain(heights) {
  const g = document.querySelector('#terrain').getContext('2d');
  const samples = Math.sqrt(heights[0].length);
  const stride = (samples - 1) / 16;
  const sun = g.createLinearGradient(0, 224, 0, 540);
  sun.addColorStop(0, '#ffce85');
  sun.addColorStop(1, '#e27b48');
  g.fillStyle = sun;
  g.beginPath();
  g.arc(1430, 382, 158, 0, 2 * Math.PI);
  g.fill();
  for (let y = 0; y < 80; y++) {
    g.beginPath();
    for (let x = 0; x < 96; x++) {
      const z = heights[(y >> 4) * 6 + (x >> 4)][((y % 16) * samples + x % 16) * stride];
      g.lineTo(2360 - x * 27, 507 + y * 6.8 - z / 8.6);
    }
    g.lineTo(-205, 1300);
    g.lineTo(2360, 1300);
    const depth = y / 80;
    g.fillStyle = 'hsl(171, 28%, ' + (34 - 26 * depth) + '%)';
    g.fill();
    g.strokeStyle = y % 5 ? '#cae6d66e' : '#fed792ce';
    g.lineWidth = y % 5 ? 1.25 : 2;
    g.stroke();
  }
}

const assets = preload().finally(downloads.stop).catch(error => fail(error.message));
if (probe) choose('explore').catch(error => fail(error.message));
else if (sharedWorld && !query.has('menu')) choose('tour').catch(error => fail(error.message));
else buttons[0].focus();
