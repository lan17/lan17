'use strict';

// Both terrain grids follow the original house axes. Keep the gameplay
// coordinates intact and apply the survey rotation only in the travel map.
(() => {
  const city = window.sf;
  // The public catalogue omits slot 1. Keep the other numbers and keys stable.
  const firstNumber = city?.release?.firstNumber ?? 1;
  const [left, bottom, right, top] = (city?.bounds ?? [-3, -3, 3, 2]).map(v => v * 5120);
  const width = right - left, height = top - bottom;
  // Seamless/terrain.py B, with screen Y increasing downwards. Project
  // world coordinates into fractions of the north-up bounding rectangle.
  const bearing = Math.atan2(0.656, -0.755) * 180 / Math.PI;
  const northUp = new DOMMatrix().rotate(-bearing).scale(1, -1);
  const spanX = Math.abs(northUp.a) * width + Math.abs(northUp.c) * height;
  const spanY = Math.abs(northUp.b) * width + Math.abs(northUp.d) * height;
  const survey = new DOMMatrix().translate(0.5, 0.5).scale(1 / spanX, 1 / spanY)
    .multiply(northUp).translate(-(left + right) / 2, -(bottom + top) / 2);
  const places = city?.places ?? window.dalewoodPlaces;
  // Arrival pitch, yaw and optional aerial pitch. Free map clicks preserve the view.
  const downtown = {
    'Union Square': [-17, 39, 21],
    'Powell & Market': [-2, -76, 55],
    'Dragon Gate': [-18, -39.74, 65],
    'Salesforce Park': [-29, -94],
    'Ferry Building': [-14, -103, 3],
    'SFMOMA': [-18, -98, 5],
    'Ferry Marketplace': [-8, 167.18],
    'Coit Tower': [-29, 145],
    'Coit Tower Lobby': [-7, 145],
    'Coit Observation Deck': [5, 145],
    'Filbert Steps': [-9, 52],
    'Grace Cathedral': [-23, 50.13, -6],
    'Grace Cathedral Nave': [-13, 50.13],
    'Huntington Park': [-3, 53.9, 62]
  };
  const districts = [
    ['Park', 'Golden Gate Park', city?.parkViews, 'Choose a stop or zoom in to follow the trails.'],
    ['Wharf', 'Northern waterfront', city?.waterfrontViews, 'Choose a pier or a stop along the shore.'],
    ['North', 'Northern neighborhoods', city?.northViews, 'Choose a landmark from Russian Hill to Chinatown.'],
    ['Piers', 'Embarcadero and downtown', city?.embarcaderoViews, 'Choose a pier, plaza or tower.'],
    ['Civic', 'Civic Center and nearby landmarks', city?.civicViews, 'Visit a public building, hotel or park.'],
    ['Bay', 'Bay Bridge and islands', city?.bayViews, 'Visit the bridge, Yerba Buena, Treasure Island or Alcatraz.'],
    ['Presidio', 'Presidio and Marina', city?.presidioViews, 'Walk from the Palace of Fine Arts to Fort Point.'],
    ['Coast', 'Pacific coast', city?.coastViews, 'Choose a beach, overlook or coastal trail.'],
    ['Culture', 'Arts and culture', city?.cultureViews, 'Visit a music venue, garden or mosaic stairway.'],
    ['Central', 'Haight, Castro and Mission', city?.centralViews, 'Visit the neighborhoods from Haight Street to Noe Valley.'],
    ['Mission Bay', 'Mission Bay waterfront', city?.missionBayViews, 'Walk from the ballpark to the arena and Bayfront Park.'],
    ['Southern', 'Southern parks', city?.southernViews, 'Follow a trail through Bernal Heights, Glen Canyon or McLaren Park.'],
    ['Southwest', 'Southwest and Lake Merced', city?.southwestViews, 'Visit the lake, the zoo, Fort Funston or Stern Grove.'],
    ['Campuses', 'University campuses', city?.campusesViews, 'Visit USF, UCSF Parnassus Heights or San Francisco State.'],
    ['Southeast', 'Southeast waterfront', city?.southeastViews, 'Explore the shore from Crane Cove to Candlestick Point.'],
    ['Harbor', 'Fishing harbor and museums', city?.harborViews, 'Explore the aquarium, the fishing fleet or the museum at the Main Post.'],
    ['SoMa', 'SoMa museums and Mint Plaza', city?.somaViews, 'Visit the galleries and sculpture terrace, then walk to the Old Mint.'],
    ['Heritage', 'Historic San Francisco', city?.heritageViews, 'Step inside a theatre or explore Cathedral Hill and the avenues.'],
    ['Hills', 'Hill walks and gardens', city?.hillsViews, 'Climb a rocky summit, follow the switchbacks or visit a conservatory.'],
    ['Bayside', 'Aquatic Park and historic piers', city?.baysideViews, 'Visit the maritime galleries, rowing docks and chocolate shop.'],
    ['Uptown', 'Russian Hill, North Beach and Chinatown', city?.uptownViews, 'Walk Macondray Lane, explore the markets or step inside a café.'],
    ['Historic', 'Historic houses, piers and museums', city?.historicViews, 'Climb the Octagon House stairs or explore the old post office.'],
    ['Westside', 'Richmond, Sunset and Forest Hill', city?.westsideViews, 'Walk through Sutro Heights, browse a bookshop or visit Forest Hill Station.'],
    ['Southside', 'Mission, Bayview and Ingleside', city?.southsideViews, 'Explore theaters, gardens, the skatepark and Alemany Farmers Market.'],
    ['Playhouses', 'Theaters, music and downtown stops', city?.playhousesViews, 'Visit a theater, walk onto a stage or head down to the Tonga Room.'],
    ['Outings', 'Galleries, shops and open spaces', city?.outingsViews, 'Browse records on Haight, visit a gallery or try the Seward Street slides.'],
    ['City Life', 'Parks, halls and the waterfront', city?.cityLifeViews, 'Climb Alta Plaza, enter the Hyatt atrium or visit Fourth and King.'],
    ['Food & Shops', 'Restaurants, bakeries and specialty shops', city?.foodShopsViews, 'Find the counter at Swan Oyster Depot or the spiral gallery off Maiden Lane.']
  ];
  const districtViews = Object.assign({}, ...districts.map(([, , group]) => group));
  const views = {
    'Noe Peak': [-8, -2],
    'Eureka Peak': [-8, 16],
    'Christmas Tree Point': [4, -95],
    'Sutro Tower': [-34, -31],
    'Sutro Tower Court': [-22, 116, -10],
    'Twin Peaks Reservoir': [8, 5, 24],
    'Golden Gate Bridge': [-15, -43.79, -9],
    'Bridge Midspan': [-6, -43, -3],
    'Vista Point': [4, 138, 13],
    'Golden Gate Plaza': [-6, 36.6, 22],
    'Fort Point': [-7, -15.36, 18],
    'Crissy Field': [-6, -2, 0],
    'Presidio Tunnel Tops': [-2, -40.6, 14],
    'Music Concourse': [-9, 82.84, 29],
    'Irving & 9th': [-4, -46, 53],
    ...downtown,
    ...districtViews
  };
  const dialog = document.querySelector('#travel');
  const chart = dialog.querySelector('#chart');
  const list = dialog.querySelector('#places');
  const search = dialog.querySelector('#place-search');
  const clearSearch = dialog.querySelector('#clear-search');
  const resultCount = dialog.querySelector('#place-count');
  const empty = dialog.querySelector('#no-places');
  const player = dialog.querySelector('#player');
  const message = dialog.querySelector('#map-status');
  const filmedFilter = dialog.querySelector('#tour-filmed-filter');
  const filmed = new Set(city?.tourShots?.map(shot => shot.name));
  const touring = () => mode === 'tour';
  const mapPosition = () => city?.tour?.eye ?? dale.position;
  const image = chart.querySelector('img');
  let preview;
  const mapDownload = document.createElement('button');
  mapDownload.id = 'map-download';
  mapDownload.hidden = true;
  mapDownload.onclick = loadOverview;
  message.after(mapDownload);
  // Keep shortcuts and map numbers in the original survey order even when
  // the city list puts downtown first.
  const pins = [], rows = [];
  const points = places.map(([, x, y]) => survey.transformPoint({x, y}));
  let resumeOnClose, dragged;
  let destination = 0;
  let zoom = 1, u = 0, v = 0; // View origin in north-up map fractions.
  let worldToScreen, areas, centerButton;
  const pinOrder = places.map((_, i) => i);
  // Claim space for the gold pins first, keeping the travel map's numbers.
  const tourOrder = pinOrder.slice().sort((a, b) =>
    Number(filmed.has(places[b][0])) - Number(filmed.has(places[a][0])));
  let priority = pinOrder;
  function resetArea() {
    priority = touring() ? tourOrder : pinOrder;
    if (areas) areas.selectedIndex = 0;
  }
  chart.style.setProperty('--ratio', spanX / spanY);

  // Keep the walk in survey coordinates so its stops, image and player
  // all use exactly the same north-up transform through zoom and pan.
  let track;
  if (city?.route?.length) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    track = document.createElementNS(ns, 'g');
    const points = city.route.join(' ');
    for (const [color, thickness] of [['#422c16', 5], ['#ffb04e', 3]]) {
      const line = document.createElementNS(ns, 'polyline');
      line.setAttribute('points', points);
      line.setAttribute('fill', 'none');
      line.setAttribute('stroke', color);
      line.setAttribute('stroke-width', thickness);
      line.setAttribute('stroke-linejoin', 'round');
      line.setAttribute('vector-effect', 'non-scaling-stroke');
      track.append(line);
    }
    svg.append(track);
    image.after(svg);
  }

  function showMapHint() {
    if (touring()) {
      message.textContent = 'Gold pins are filmed. Other stops get an automatic pan.';
      return;
    }
    if (!touch && (document.activeElement === search || search.value.trim())) {
      message.textContent = search.value.trim()
        ? '↑ ↓ Select a match · Enter to teleport · Esc to clear'
        : 'Type a place · ↑ ↓ Select · Enter to teleport · Tab for shortcuts';
      return;
    }
    if (search.value.trim()) {
      message.textContent = 'Tap a result to travel. Clear the search to show all stops.';
      return;
    }
    if (animateTravel()) {
      message.textContent = touch ? 'Tap a group to zoom · Tap a destination to fly there'
        : 'Click a group to zoom or a destination to fly there. G flies to the bridge.';
      return;
    }
    message.textContent = city
      ? touch ? 'Tap a group to zoom · Tap a pin to travel'
        : 'Click a group to zoom or a pin to travel. G jumps to the bridge.'
      : `Click the map to teleport or press 1–${places.length} for a landmark.`;
  }

  function overview() {
    resetArea();
    showMapHint();
    // Fit the 13.9 × 11.5 km mainland inside the larger ocean grid.
    // Zooming out still exposes the full rotated survey rectangle.
    const [x, y] = mapPosition();
    const point = survey.transformPoint({x, y});
    const scale = 1.5, west = 0.19, north = 0.11;
    if (city && point.x >= west && point.x <= west + 1 / scale &&
        point.y >= north && point.y <= north + 1 / scale) view(scale, west, north);
    else view(1, 0, 0);
  }

  function prepareOverview() {
    // Keep the starter underneath the street layer even after decode. A
    // browser may discard a large decoded image while the map is closed.
    if (!preview && city?.mapPreview) {
      preview = new Image();
      preview.alt = '';
      preview.draggable = false;
      preview.dataset.preview = 'true';
      preview.src = URL.createObjectURL(new Blob([city.mapPreview]));
      image.before(preview);
    }
    // At phone scale the starter covers the whole chart. Fetch the street
    // layer on zoom without blocking search or travel while it decodes.
    if (image.src) return;
    image.hidden = true;
    if (!touch || !preview) loadOverview();
  }

  async function loadOverview() {
    if (mapDownload.disabled || image.src) return;
    mapDownload.hidden = false;
    mapDownload.disabled = true;
    mapDownload.textContent = 'Loading map detail…';
    try {
      const bytes = await read(image.dataset.src, AbortSignal.timeout(60000), 'high', (size, percent) => {
        mapDownload.textContent = 'Map · ' + size + (percent ? ' · ' + percent : '');
      });
      mapDownload.textContent = 'Drawing map…';
      // Keep the object URL valid for as long as the image is displayed
      // so WebKit can decode it again after reclaiming its backing store.
      image.src = URL.createObjectURL(new Blob([bytes]));
      await image.decode();
      image.hidden = false;
      mapDownload.hidden = true;
      if (dialog.open) layout();
    } catch (error) {
      if (image.src) {
        URL.revokeObjectURL(image.src);
        image.removeAttribute('src');
      }
      console.warn('Map detail unavailable', error);
      mapDownload.textContent = 'Map detail failed · Retry';
    } finally {
      mapDownload.disabled = false;
    }
  }

  function openMap(event) {
    if (dialog.open || !Module._Dale_Position?.()) return;
    prepareOverview();
    resumeOnClose = loader.hidden;
    if (resumeOnClose) pause();
    // Pause alone still draws the entire 3D city under the dialog. Keep
    // processing frames so landing requests and collision can finish.
    FTEC.cbufadd('r_norefresh 1\n');
    const inTour = touring();
    dialog.classList.toggle('tour-map', inTour);
    dialog.querySelector('#map-title').textContent = inTour ? 'Tour map' : city ? 'San Francisco' : 'Dalewood';
    dialog.querySelector('#tour-filter').hidden = !inTour;
    filmedFilter.checked = false;
    const subject = inTour ? 'Camera' : 'Player';
    dialog.querySelector('#legend span').textContent = subject;
    player.setAttribute('aria-label', subject + ' position');
    if (track) track.style.display = inTour ? 'none' : '';
    if (centerButton) {
      centerButton.textContent = subject;
      centerButton.title = 'Zoom to ' + subject.toLowerCase();
      centerButton.setAttribute('aria-label', centerButton.title);
    }
    const position = mapPosition();
    const [x, y] = position;
    const yaw = position.at(-1);
    player.style.rotate = (90 - bearing - yaw) + 'deg';
    for (const [i, [name, tx, ty]] of places.entries()) {
      const label = rows[i].lastElementChild;
      const distance = Math.round(Math.hypot(tx - x, ty - y) / 40);
      const text = inTour ? filmed.has(name) ? 'Filmed' : 'Auto'
        : city && distance >= 1000 ? (distance / 1000).toFixed(1) + ' km' : distance + ' m';
      if (label.textContent !== text) label.textContent = text;
    }
    search.value = '';
    filterPlaces();
    dialog.showModal();
    // M starts a search. Tapping Map should leave the onscreen keyboard closed.
    if (event.type === 'keydown') search.focus({preventScroll: true});
    list.scrollTop = 0;
    fitKeyboard();
    overview();
  }

  function cancelDestination() {
    destination++;
    scenery.landing(null);
  }

  function dismissMap() {
    FTEC.cbufadd('r_norefresh 0\n');
    dialog.close();
  }

  function closeMap() {
    cancelDestination();
    dismissMap();
    if (resumeOnClose) resume();
  }

  const skip = dialog.querySelector('#skip-flight');
  const eta = dialog.querySelector('#flight-eta');
  const progress = dialog.querySelector('#flight-progress');
  function animateTravel() {
    return city?.terrain && mode === 'explore' && Module._SF_PreviewLanding && flightPace.enabled();
  }

  async function flyTo(landmark, view) {
    Module._SF_ReadView();
    const start = dale.eye;
    const end = [...dale.landing, ...(view ?? start.slice(3))];
    const path = mapFlight(start, end, eta);
    let skipped = false;
    skip.onclick = () => { skipped = true; };
    dialog.querySelector('#flight-name').textContent = landmark || 'Map point';
    dialog.setAttribute('aria-labelledby', 'flight-name');
    dialog.classList.add('in-flight');
    skip.focus({preventScroll: true});
    FTEC.cbufadd('r_norefresh 0\nviewsize 120\ncrosshair 0\nr_drawviewmodel 0\n');
    try {
      let last, delta = 0;
      while (!skipped && !failed) {
        const {t, shade} = path.advance(delta);
        dialog.style.setProperty('--shade', shade);
        progress.style.transform = 'scaleX(' + t + ')';
        if (t === 1) break;
        const now = await new Promise(requestAnimationFrame);
        // Ignore suspended tabs and cap the step across a streaming hitch.
        delta = last != null && !document.hidden ? Math.min(64, now - last) : 0;
        last = now;
      }
    } finally {
      path.stop();
      Module._SF_TourView(0, 0, 0, 0, 0, 0);
      skip.onclick = null;
      dialog.classList.remove('in-flight');
      dialog.setAttribute('aria-labelledby', 'map-title');
      dialog.style.removeProperty('--shade');
      FTEC.cbufadd(['r_norefresh 1', ...flightControls(flying)].join('\n') + '\n');
    }
  }

  async function travel(x, y, landmark, animate = animateTravel()) {
    if (touring()) {
      tour.select(landmark, x, y, views[landmark]);
      dismissMap();
      resume();
      return;
    }
    message.textContent = animate ? 'Planning flight…' : 'Loading landing area…';
    try {
      if (!await land(x, y, landmark, animate)) return;
      dismissMap();
      resume();
    } catch (error) {
      message.textContent = error.message;
    }
  }

  if (city) city.prepareLanding = prepareLanding;

  async function prepareLanding(x, y, requireGround = true) {
    if (city?.terrain) {
      // Keep the current player paused until the landing trace and all
      // nearby fallback positions can use the real collision grids.
      const token = ++destination;
      scenery.landing([x, y]);
      try {
        await city.terrain.ensure(x, y);
        // On foot the first frame needs the ground as well as collision.
        // Keep the map cancellable until FTE has the destination tile pairs.
        if (requireGround && Module._SF_LandingReady) {
          const deadline = performance.now() + 20000;
          while (token === destination && !failed && !Module._SF_LandingReady(x, y)) {
            if (performance.now() >= deadline) throw Error('Landing timed out');
            await new Promise(requestAnimationFrame);
          }
        }
      } catch {
        if (token === destination) throw Error('Could not load this area. Try again.');
        return false;
      } finally {
        if (token === destination) scenery.landing(null);
      }
      if (token !== destination || failed) return false;
    }
    return true;
  }

  async function land(x, y, landmark, animate = false) {
    if (!await prepareLanding(x, y, !flying || animate)) return false;
    // FTE tests the player hull and keeps the old position on failure.
    // Keep interior destinations on their floor while flying. For outdoor
    // views with an aerial pitch, start above the deck or roof.
    const aerial = flying && (city?.waterfrontViews?.[landmark] ||
      city?.embarcaderoViews?.[landmark] ||
      (districtViews[landmark]?.length === 3 && !city?.northViews?.[landmark]));
    const floor = aerial ? undefined : city?.floors?.[landmark];
    let view;
    if (city && views[landmark]) {
      const parkExterior = city.parkViews?.[landmark] && city.floors?.[landmark] == null;
      const [pitch, yaw, flyPitch = parkExterior ? 34 : pitch] = views[landmark];
      view = [flying ? flyPitch : pitch, yaw];
    }
    const blocked = 'No clear landing here. Try a nearby road or trail.';
    if (animate) {
      if (!Module._SF_PreviewLanding(x, y, floor)) throw Error(blocked);
      await flyTo(landmark, view);
      if (failed) {
        dismissMap();
        return false;
      }
    }
    if (!Module._Dale_Teleport(x, y, floor)) throw Error(blocked);
    scenery.focus(x, y);
    if (view) Module._SF_View(...view);
    return true;
  }

  // Share the lift's low-frequency position check. Neither the map image
  // nor an additional per-frame engine callback is needed for wayfinding.
  if (city) {
    const hud = document.querySelector('#location-hud');
    const area = hud.querySelector('span'), landmark = hud.querySelector('strong');
    const range = hud.querySelector('.range');
    let lastX, lastY, lastZ, wasFlying;

    // Even-odd rule on closed SF Find rings in the same coordinates as FTE.
    function contains(ring, x, y) {
      let inside = false;
      for (let i = 2; i < ring.length; i += 2) {
        const y0 = ring[i - 1], y1 = ring[i + 1];
        if ((y0 > y) === (y1 > y)) continue;
        if (x < ring[i - 2] + (ring[i] - ring[i - 2]) * (y - y0) / (y1 - y0)) inside = !inside;
      }
      return inside;
    }

    function district(x, y, name) {
      for (const [label, rings] of city.neighborhoods ?? []) {
        if (contains(rings[0], x, y) && !rings.slice(1).some(hole => contains(hole, x, y))) return label;
      }
      // Offshore landmarks fall outside the neighborhood polygons.
      if (name.startsWith('Alcatraz')) return 'Alcatraz Island';
      if (name === 'Golden Gate Bridge' || name === 'Bridge Midspan') return 'Golden Gate Strait';
      if (name === 'Vista Point') return 'Marin Headlands';
      if (name.startsWith('Bay Bridge') || name.startsWith('Pier ')) return 'San Francisco Bay';
      return 'San Francisco';
    }

    function locate([x, y, z]) {
      if (x === lastX && y === lastY && z === lastZ && wasFlying === flying) return;
      lastX = x;
      lastY = y;
      lastZ = z;
      wasFlying = flying;
      let best = Infinity, nearest;
      for (const [name, px, py] of places) {
        // The lobby and observation deck may share a footprint. Surveyed
        // floors disambiguate them when the player is on foot.
        const floor = city.floors?.[name];
        const dz = !flying && Number.isFinite(floor) ? z - 24 - floor : 0;
        const squared = (px - x) ** 2 + (py - y) ** 2 + dz ** 2;
        if (squared < best) {
          best = squared;
          nearest = name;
        }
      }
      const label = district(x, y, nearest);
      const metres = Math.sqrt(best) / 40;
      const distance = metres < 40 ? '' : metres < 1000 ?
        Math.round(metres / 10) * 10 + ' m' : (metres / 1000).toFixed(1) + ' km';
      if (area.textContent !== label) area.textContent = label;
      if (landmark.textContent !== nearest) landmark.textContent = nearest;
      if (range.textContent !== distance) range.textContent = distance;
    }

    const trips = [];
    function addLift(lobby, deck, exitView = views[lobby]) {
      const lower = places.find(([name]) => name === lobby);
      const upper = places.find(([name]) => name === deck);
      // Older city data may omit a tower. Never request a rooftop fallback.
      if (!lower || !upper || !exitView || !views[deck] ||
          !Number.isFinite(city.floors?.[lobby]) || !Number.isFinite(city.floors?.[deck])) return;
      trips.push(
        {from: lower, to: upper, view: views[deck], label: '↑  Lift to deck'},
        {from: upper, to: lower, view: exitView, label: '↓  Lift to lobby'}
      );
    }
    addLift('Coit Tower Lobby', 'Coit Observation Deck', [0, -35]);
    addLift('Hamon Tower Lobby', 'Hamon Tower Observation Deck');

    const lift = document.createElement('button');
    lift.id = 'lift';
    lift.hidden = true;
    lift.setAttribute('aria-keyshortcuts', 'E');
    document.body.append(lift);

    function position() {
      if (window.Module?._Dale_Position && !probe && mode !== 'tour' && !consoleOpen && loader.hidden &&
          !failed && !dialog.open && !options.open && Module._Dale_Position()) return dale.position;
    }

    function otherFloor(at) {
      if (!at) return;
      const [px, py, pz] = at;
      // The standing player origin is 24 units above the walking surface.
      // The 2.6 m radius includes the doors at both towers.
      return trips.find(({from: [name, x, y]}) =>
        Math.abs(pz - 24 - city.floors[name]) < 52 && Math.hypot(px - x, py - y) <= 104);
    }

    function updatePosition() {
      const at = position();
      hud.toggleAttribute('hidden', !at);
      if (at) locate(at);
      const trip = otherFloor(at);
      lift.hidden = !trip;
      if (!trip) return;
      const label = (touch ? '' : 'E  ·  ') + trip.label;
      if (lift.textContent !== label) lift.textContent = label;
    }

    function ride() {
      const trip = otherFloor(position());
      if (!trip) return;
      const [name, x, y] = trip.to;
      if (!Module._Dale_Teleport(x, y, city.floors[name])) return;
      gameControls?.release();
      Module._SF_View(...trip.view);
      lift.blur();
      updatePosition();
    }

    lift.onclick = ride;
    window.addEventListener('keydown', event => {
      if (event.code !== 'KeyE' || event.metaKey || event.ctrlKey || event.altKey || !otherFloor(position())) return;
      event.stopImmediatePropagation();
      event.preventDefault();
      if (!event.repeat) ride();
    }, true);
    setInterval(updatePosition, 180);
  }

  for (const [i, [name, x, y]] of places.entries()) {
    const pin = document.createElement('button');
    const number = i + firstNumber;
    pin.textContent = number;
    pin.setAttribute('aria-label', name);
    pin.title = name;
    pin.tabIndex = -1; // The list provides the same destinations in tab order.
    pin.style.display = 'none';
    chart.append(pin);
    const leader = document.createElement('span');
    leader.className = 'leader';
    leader.style.display = 'none';
    chart.insertBefore(leader, player);
    pins.push({pin, leader});
    const row = document.createElement('button');
    if (filmed.has(name)) {
      pin.classList.add('filmed');
      row.classList.add('filmed');
    }
    const key = document.createElement('b');
    key.textContent = number;
    if (number >= 100) {
      pin.classList.add('three-digit');
      key.className = 'three-digit';
    }
    row.append(key, name, document.createElement('small'));
    rows.push(row);
    list.append(row);
    row.onclick = pin.onclick = () => travel(x, y, name);
    const highlight = on => {
      pin.classList.toggle('active', on);
      row.classList.toggle('active', on);
    };
    for (const button of [row, pin]) {
      button.onpointerenter = button.onfocus = () => highlight(true);
      button.onpointerleave = button.onblur = () => highlight(false);
    }
  }

  const union = city && rows[places.findIndex(([name]) => name === 'Union Square')];
  if (union) {
    union.setAttribute('aria-keyshortcuts', 'U');
    list.prepend(...rows.filter((row, i) => Object.hasOwn(downtown, places[i][0])));
  }

  const bridge = city && rows[places.findIndex(([name]) => name === 'Golden Gate Bridge')];
  if (bridge) {
    bridge.setAttribute('aria-keyshortcuts', 'G');
    list.prepend(bridge);
  }

  // Match the names only. Row numbers, distances and travel targets stay fixed.
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '');
  const names = places.map(([name]) => normalize(name));
  function filterPlaces() {
    resetArea();
    const query = search.value.trim();
    const words = query ? normalize(query).split(/\s+/) : [];
    const filmedOnly = filmedFilter.checked;
    let count = 0;
    rows.forEach((row, i) => {
      const match = (!filmedOnly || filmed.has(places[i][0])) &&
        words.every(word => names[i].includes(word));
      row.toggleAttribute('disabled', !match);
      if (match) count++;
    });
    clearSearch.hidden = !search.value;
    empty.hidden = count !== 0;
    resultCount.textContent = query ? count + (count === 1 ? ' match' : ' matches') : '';
    if (dialog.open) {
      list.scrollTop = 0;
      // Editing cancels a still-loading destination, just like closing the map.
      cancelDestination();
      showMapHint();
      layout();
    }
  }
  search.oninput = filterPlaces;
  filmedFilter.onchange = filterPlaces;
  clearSearch.onclick = () => {
    search.value = '';
    filterPlaces();
    search.focus();
  };

  // Mobile keyboards can cover the list without resizing the layout viewport.
  // Keep taps stable as focus moves from the input to a destination.
  function fitKeyboard() {
    const viewport = window.visualViewport;
    if (!dialog.open || !viewport) return;
    const compact = viewport.scale === 1 && innerHeight - viewport.height > 100;
    dialog.classList.toggle('keyboard', compact);
    if (compact) {
      dialog.style.setProperty('--visible-top', viewport.offsetTop + 'px');
      dialog.style.setProperty('--visible-height', viewport.height + 'px');
    }
  }
  window.visualViewport?.addEventListener('resize', fitKeyboard);
  window.visualViewport?.addEventListener('scroll', fitKeyboard);

  // Group in screen pixels so a narrow phone shows fewer markers. Recompute
  // from the visible matches, never from the displaced badge positions.
  function markers(w, h) {
    const visible = [];
    for (const i of priority) {
      if (rows[i].disabled) continue;
      const x = (points[i].x - u) * w * zoom, y = (points[i].y - v) * h * zoom;
      if (x >= 0 && x <= w && y >= 0 && y <= h) visible.push({i, x, y, count: 1});
    }
    // At maximum zoom even different floors at the same address are selectable.
    if (!city || zoom >= 32 || visible.length <= 8) return visible;

    const selected = districts.find(([label]) => label === areas.value)?.[2];
    const filtering = !!search.value.trim();
    const tourMap = touring();
    const radius = Math.max(96, Math.min(125, Math.min(w, h) * 0.22));
    const singles = [], groups = [];
    for (const point of visible) {
      const name = places[point.i][0];
      // Keep the coast reference, keyboard shortcuts and a few featured
      // stops directly accessible alongside the groups.
      const featured = selected ? selected[name] && singles.length < 3
        : tourMap ? filmed.has(name) && singles.length < 4
        : name === 'Ocean Beach' || (w > 320 && (rows[point.i] === bridge || rows[point.i] === union));
      if (!filtering && featured) {
        singles.push(point);
        continue;
      }
      let closest, distance = radius * radius;
      for (const group of groups) {
        const d = (point.x - group.x) ** 2 + (point.y - group.y) ** 2;
        if (d < distance) { closest = group; distance = d; }
      }
      if (!closest) groups.push(point);
      else {
        closest.count++;
        closest.x += (point.x - closest.x) / closest.count;
        closest.y += (point.y - closest.y) / closest.count;
      }
    }
    return singles.concat(groups);
  }

  // Keep the original touch target attached during a pinch, even if
  // zooming in has already split its group.
  const clusters = [];
  let shownPins = new Set();
  const clusterLayer = document.createElement('div');
  chart.append(clusterLayer);
  function clusterButton(index, count, x, y) {
    let button = clusters[index];
    if (!button) {
      button = document.createElement('button');
      button.className = 'cluster';
      clusterLayer.append(button);
      clusters.push(button);
    }
    if (button.textContent !== String(count)) {
      button.textContent = count;
      button.title = 'Zoom to ' + count + ' places';
      button.setAttribute('aria-label', button.title);
    }
    button.onclick = () => {
      cancelDestination();
      const scale = limitZoom(zoom * 2.5);
      view(scale, x - 0.5 / scale, y - 0.5 / scale);
    };
    return button;
  }

  // Try the anchor first, then short offsets to clear controls or other pins.
  const offsets = [{dx: 0, dy: 0, ring: 0, angle: 0}];
  for (let ring = 1; ring <= 4; ring++) {
    for (let k = 0; k < ring * 6; k++) {
      const angle = 2 * Math.PI * k / (ring * 6);
      offsets.push({dx: ring * Math.cos(angle), dy: ring * Math.sin(angle), ring, angle});
    }
  }

  function layout() {
    const bounds = chart.getBoundingClientRect();
    const {width: w, height: h} = bounds;
    if (!w || !h) return;
    // Area controls and the compact phone layout change the available space.
    const north = chart.querySelector('#north').getBoundingClientRect();
    const toolbar = chart.querySelector('#map-zoom');
    const toolbarRight = toolbar ? toolbar.getBoundingClientRect().right - bounds.left : -Infinity;
    worldToScreen = new DOMMatrix().scale(w * zoom, h * zoom).translate(-u, -v).multiply(survey);
    // Original image corners are (left, top) and (right, bottom) in Quake.
    if (track) {
      const {a, b, c, d, e, f} = worldToScreen;
      track.setAttribute('transform', 'matrix(' + [a, b, c, d, e, f].join(' ') + ')');
    }
    // Terrain textures start at the south edge. The overview starts at the north.
    if (preview) preview.style.transform = worldToScreen.translate(left, bottom)
      .scale(width / w, height / h).toString();
    image.style.transform = worldToScreen.translate(left, top).scale(width / w, -height / h).toString();
    const [x, y] = mapPosition();
    const origin = worldToScreen.transformPoint({x, y});
    player.style.left = origin.x + 'px';
    player.style.top = origin.y + 'px';
    const items = markers(w, h);
    const grouped = items.some(point => point.count > 1);
    const gap = grouped ? 28 : w < 280 ? 29 : 34;
    const occupied = [{x: origin.x, y: origin.y, half: 18}];
    const northBottom = north.bottom - bounds.top;
    const northLeft = north.left - bounds.left;

    function place(px, py, pin, leader) {
      // A group is wider than a round pin. Keep its full tap target clear
      // of the toolbar, scale, player and other markers on small screens.
      const half = leader ? 15 : 29, pad = leader ? 16 : 22;
      if (!leader) {
        px = Math.max(half, Math.min(w - half, px));
        py = Math.max(northBottom + pad, Math.min(h - pad, py));
      }
      candidate: for (const {dx, dy, ring, angle} of offsets) {
        const bx = px + gap * dx, by = py + gap * dy;
        if (bx < half || bx > w - half || by < pad || by > h - pad) continue;
        if (by < northBottom + pad && (bx < toolbarRight + half || bx > northLeft - half)) continue;
        if (by > h * 0.96 - 30 - pad && bx < w * 0.29 + half) continue;
        for (const point of occupied) {
          const dx = bx - point.x, dy = by - point.y;
          if (grouped ? Math.abs(dx) < point.half + half && Math.abs(dy) < 44
            : dx * dx + dy * dy < (gap - 1) ** 2) continue candidate;
        }
        occupied.push({x: bx, y: by, half});
        pin.style.left = bx + 'px';
        pin.style.top = by + 'px';
        if (leader && ring) {
          leader.style.left = px + 'px';
          leader.style.top = py + 'px';
          leader.style.width = gap * ring + 'px';
          leader.style.transform = `rotate(${angle}rad)`;
        }
        return ring;
      }
    }

    let used = 0;
    const shown = new Set();
    for (const {i, x, y, count} of items) {
      if (count > 1) {
        const button = clusterButton(used++, count, u + x / (w * zoom), v + y / (h * zoom));
        button.style.display = place(x, y, button) === undefined ? 'none' : '';
        continue;
      }
      const {pin, leader} = pins[i];
      const ring = place(x, y, pin, leader);
      if (ring === undefined) continue;
      shown.add(i);
      pin.style.display = '';
      leader.style.display = ring ? '' : 'none';
    }
    for (let i = used; i < clusters.length; i++) clusters[i].style.display = 'none';
    for (const i of shownPins) {
      if (!shown.has(i)) pins[i].pin.style.display = pins[i].leader.style.display = 'none';
    }
    shownPins = shown;
  }

  function view(scale, x, y) {
    if (preview && !image.src && mapDownload.hidden && (scale > 1.5 || areas?.value)) loadOverview();
    zoom = scale;
    u = Math.max(0, Math.min(1 - 1 / zoom, x));
    v = Math.max(0, Math.min(1 - 1 / zoom, y));
    layout();
    const visible = spanX / 40 / zoom;
    const bar = [2000, 1000, 500, 250, 200, 100].find(m => m <= visible / 4);
    const scaleBar = chart.querySelector('#scale');
    scaleBar.style.width = 100 * bar / visible + '%';
    scaleBar.textContent = bar >= 1000 ? bar / 1000 + ' km' : bar + ' m';
  }

  const limitZoom = scale => Math.max(1, Math.min(32, scale));
  function magnify(factor, x = 0.5, y = 0.5) {
    const next = limitZoom(zoom * factor);
    view(next, u + x / zoom - x / next, v + y / zoom - y / next);
  }

  if (city) {
    dialog.classList.add('city');
    image.alt = 'San Francisco terrain and streets';
    document.querySelector('#map-title').textContent = 'San Francisco';
    const toolbar = document.createElement('div');
    toolbar.id = 'map-zoom';
    chart.append(toolbar);
    function control(text, label, action) {
      const button = document.createElement('button');
      button.textContent = text;
      button.title = label;
      button.setAttribute('aria-label', label);
      button.onclick = action;
      toolbar.append(button);
      return button;
    }
    control('−', 'Zoom out', () => magnify(0.5));
    control('+', 'Zoom in', () => magnify(2));
    control('City', 'Show entire city', () => {
      cancelDestination();
      overview();
      list.scrollTop = 0;
    });
    // One area picker leaves the map and compass clear at any chart width.
    areas = document.createElement('select');
    areas.setAttribute('aria-label', 'Zoom to area');
    areas.add(new Option('Areas', ''));
    areas.options[0].disabled = true;
    const zoomTo = new Map();
    areas.onchange = () => zoomTo.get(areas.value)?.();
    toolbar.append(areas);
    function district(text, name, group, hint) {
      const stops = places.flatMap(([label], i) =>
        group?.[label] ? [{i, point: points[i]}] : []);
      if (!stops.length) return;
      // Keep earlier pins such as Ocean Beach beside the rest of their
      // district in the list, preserving the numbers on the map.
      list.append(...stops.map(s => rows[s.i]));
      // Let these stops claim space before other districts on narrow maps.
      const order = [...stops.map(s => s.i), ...pinOrder.filter(i => !group[places[i][0]])];
      zoomTo.set(text, () => {
        // A new area supersedes even a still-loading unfiltered map jump.
        cancelDestination();
        if (search.value) {
          search.value = '';
          filterPlaces();
        }
        areas.value = text;
        priority = order;
        const xs = stops.map(s => s.point.x), ys = stops.map(s => s.point.y);
        const x0 = Math.min(...xs), x1 = Math.max(...xs);
        const y0 = Math.min(...ys), y1 = Math.max(...ys);
        const scale = Math.min(32, 0.82 / (x1 - x0), 0.65 / (y1 - y0));
        view(scale, (x0 + x1 - 1 / scale) / 2, (y0 + y1 - 1 / scale) / 2);
        rows[stops[0].i].scrollIntoView({block: 'start'});
        message.textContent = name + ' · ' + hint;
      });
      areas.add(new Option(text, text));
    }
    for (const args of districts) district(...args);
    centerButton = control('Player', 'Zoom to player', () => {
      cancelDestination();
      resetArea();
      showMapHint();
      const [x, y] = mapPosition();
      const point = survey.transformPoint({x, y});
      view(16, point.x - 1 / 32, point.y - 1 / 32);
    });
    chart.addEventListener('wheel', event => {
      event.preventDefault();
      const r = chart.getBoundingClientRect();
      magnify(Math.exp(-event.deltaY / 300),
              (event.clientX - r.left) / r.width, (event.clientY - r.top) / r.height);
    }, {passive: false});

    // A pinch can start on two different pins. Use all fingers that began
    // on the chart, excluding the toolbar, even if they slide off the edge.
    const nativeTouch = 'ontouchstart' in window;
    let gesture;
    function contacts(event) {
      const fingers = Array.from(event.touches).filter(t =>
        chart.contains(t.target) && !toolbar.contains(t.target));
      if (!fingers.length) return null;
      const [a, b = a] = fingers;
      return {
        x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2,
        span: Math.max(1, Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)),
        pinch: fingers.length > 1
      };
    }
    function drawGesture() {
      const {point, rect, anchorX, anchorY, scale} = gesture;
      gesture.frame = null;
      const next = limitZoom(scale * point.span);
      // Keep the original map point under the moving midpoint.
      view(next, anchorX - (point.x - rect.left) / rect.width / next,
                 anchorY - (point.y - rect.top) / rect.height / next);
    }
    function reanchor(event) {
      if (!dialog.open || toolbar.contains(event.target)) return;
      if (gesture?.frame != null) {
        cancelAnimationFrame(gesture.frame);
        drawGesture();
      }
      const point = contacts(event);
      if (event.type === 'touchstart' && !gesture) dragged = false;
      if (point?.pinch || event.type === 'touchcancel') dragged = true;
      if (dragged && event.cancelable) event.preventDefault();
      // Rebase when a finger lands or lifts so one thumb can keep panning.
      gesture = null;
      if (!point) return;
      const rect = chart.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      gesture = {point, rect, scale: zoom / point.span,
        anchorX: u + (point.x - rect.left) / rect.width / zoom,
        anchorY: v + (point.y - rect.top) / rect.height / zoom};
    }
    if (nativeTouch) {
      for (const type of ['touchstart', 'touchend', 'touchcancel'])
        chart.addEventListener(type, reanchor, {passive: false});
      chart.addEventListener('touchmove', event => {
        if (!gesture || !dialog.open) return;
        const point = contacts(event);
        const start = gesture.point;
        if (!point) return;
        if (!dragged && Math.hypot(point.x - start.x, point.y - start.y) < 5) return;
        dragged = true;
        if (event.cancelable) event.preventDefault();
        // Browsers can dispatch a separate move per finger in the same frame.
        gesture.point = point;
        gesture.frame ??= requestAnimationFrame(drawGesture);
      }, {passive: false});
      dialog.addEventListener('close', () => {
        if (gesture?.frame != null) cancelAnimationFrame(gesture.frame);
        gesture = null;
      });
      chart.addEventListener('click', event => {
        if (dragged && event.detail && !toolbar.contains(event.target)) {
          event.preventDefault();
          event.stopPropagation();
        }
      }, true);
    }
    chart.onpointerdown = event => {
      if (nativeTouch && event.pointerType === 'touch') return;
      dragged = false;
      if (event.button || event.target.closest('button, select') || !event.isPrimary) return;
      const x = event.clientX, y = event.clientY, startU = u, startV = v;
      chart.setPointerCapture(event.pointerId);
      chart.onpointermove = move => {
        const dx = move.clientX - x, dy = move.clientY - y;
        if (!dragged && Math.hypot(dx, dy) < 5) return;
        dragged = true;
        view(zoom, startU - dx / chart.clientWidth / zoom, startV - dy / chart.clientHeight / zoom);
      };
    };
    chart.onlostpointercapture = () => { chart.onpointermove = null; };
  }
  new ResizeObserver(() => { if (dialog.open) layout(); }).observe(chart);

  chart.onclick = event => {
    if (dragged || event.target.closest('button, select')) return;
    const rect = chart.getBoundingClientRect();
    const {x, y} = worldToScreen.inverse().transformPoint({
      x: event.clientX - rect.left, y: event.clientY - rect.top
    });
    // The corners exposed by rotation have no terrain or collision grid.
    if (x < left || x >= right || y < bottom || y >= top) {
      message.textContent = 'Choose a point inside the map.';
      return;
    }
    if (touring()) {
      // Empty space picks the nearest matching pin, never an unmarked
      // landing in the bay or a teleport out of the tour.
      let nearest, distance = Infinity;
      for (const [i, [, px, py]] of places.entries()) {
        if (rows[i].disabled) continue;
        const d = Math.hypot(px - x, py - y);
        if (d < distance) { nearest = rows[i]; distance = d; }
      }
      nearest?.click();
    } else travel(x, y);
  };
  dialog.querySelector('#close-map').onclick = closeMap;
  dialog.oncancel = event => {
    event.preventDefault();
    if (dialog.classList.contains('in-flight')) skip.click();
    else closeMap();
  };
  for (const button of document.querySelectorAll('.map-link')) button.onclick = openMap;

  // Handle map shortcuts before FTE's document-level keyboard handler.
  window.addEventListener('keydown', event => {
    if (dialog.classList.contains('in-flight')) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.stopImmediatePropagation();
      if (event.key === 'Tab') return;
      event.preventDefault();
      if (event.repeat) return;
      if (event.key === 'Enter' && event.target.closest?.('#flight-pace')) event.target.click();
      else if (['Space', 'Escape', 'Enter'].includes(event.code)) skip.click();
      else flightPace.key(event.code);
      return;
    }
    if (probe || !mode || failed || loadingMap || consoleOpen || options.open ||
        (!loader.hidden && modes.hidden)) return;
    if (event.metaKey || event.ctrlKey || event.altKey) {
      if (dialog.open && event.target === search) event.stopImmediatePropagation();
      return;
    }
    const toggle = event.code === 'KeyM';
    if (!dialog.open && !toggle) return;
    event.stopImmediatePropagation();
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) search.value ? clearSearch.click() : closeMap();
      return;
    }
    const choosing = event.target === search || list.contains(event.target);
    if (choosing && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const choices = [search, ...list.querySelectorAll('button:enabled')];
      const step = event.key === 'ArrowDown' ? 1 : -1;
      choices[choices.indexOf(event.target) + step]?.focus();
      return;
    }
    if (choosing && event.key === 'Enter') {
      event.preventDefault();
      if (event.repeat) return;
      const row = event.target === search
        ? search.value.trim() && list.querySelector('button:enabled')
        : event.target;
      if (row) {
        // Enter uses the same safe landing as a click but skips the Explore flight.
        const [name, x, y] = places[rows.indexOf(row)];
        travel(x, y, name, false);
      }
      return;
    }
    if (event.target === search) {
      if (toggle && event.repeat && !search.value) event.preventDefault();
      return; // Letters, numbers and spaces belong to the search field.
    }
    if (event.target === areas && !toggle && event.key !== '/') return;
    if (event.key === '/') {
      event.preventDefault();
      search.focus();
    } else if (toggle) {
      event.preventDefault();
      if (!event.repeat) dialog.open ? closeMap() : openMap(event);
    } else if (/^[1-9]$/.test(event.key) && !event.repeat) {
      const row = rows[Number(event.key) - firstNumber];
      if (row && !row.disabled) row.click();
    } else if (bridge && !bridge.disabled && event.code === 'KeyG' && !event.repeat) {
      event.preventDefault();
      bridge.click();
    } else if (union && !union.disabled && event.code === 'KeyU' && !event.repeat) {
      event.preventDefault();
      union.click();
    }
  }, true);
})();
