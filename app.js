(() => {
  'use strict';

  // ---------- regions (north → south). wx = the point Open-Meteo is asked about for the conditions card.
  const REGIONS = [
    { id: 'northland', name: 'Northland', short: 'Northland', wx: [-35.73, 174.32, 'Whangārei'],
      anchors: [[-35.73, 174.32], [-35.11, 173.26], [-35.23, 173.95], [-35.94, 173.87], [-36.13, 174.57], [-35.41, 173.8], [-35.28, 174.09]] },
    { id: 'auckland', name: 'Auckland', short: 'Auckland', wx: [-36.85, 174.76, 'Auckland'],
      anchors: [[-36.85, 174.76], [-36.73, 174.7], [-37.0, 174.88], [-37.2, 174.9], [-36.4, 174.66], [-36.29, 174.52], [-36.95, 174.47], [-36.8, 175.1], [-37.18, 175.0], [-36.68, 174.45], [-36.6, 174.69]] },
    { id: 'waikato', name: 'Waikato & Coromandel', short: 'Waikato', wx: [-37.79, 175.28, 'Hamilton'],
      anchors: [[-37.79, 175.28], [-37.14, 175.54], [-36.83, 175.7], [-37.21, 175.87], [-37.8, 174.87], [-38.33, 175.16], [-38.22, 175.87], [-37.56, 175.16], [-37.28, 175.05], [-37.89, 175.47], [-37.81, 175.77], [-37.39, 175.84], [-36.76, 175.5]] },
    { id: 'bop', name: 'Bay of Plenty & Rotorua', short: 'Bay of Plenty', wx: [-37.69, 176.17, 'Tauranga'],
      anchors: [[-37.69, 176.17], [-37.63, 176.18], [-38.14, 176.25], [-37.95, 176.99], [-38.0, 177.29], [-37.78, 176.33], [-37.55, 175.92], [-37.41, 175.94], [-37.88, 175.95], [-37.74, 177.68]] },
    { id: 'east', name: 'Gisborne & Hawke’s Bay', short: 'East Coast', wx: [-39.49, 176.91, 'Napier'],
      anchors: [[-38.66, 178.02], [-39.49, 176.91], [-39.64, 176.84], [-39.03, 177.42], [-40.0, 176.55], [-38.37, 178.3], [-37.63, 178.37], [-39.08, 177.9]] },
    { id: 'central', name: 'Taupō, Ruapehu & Taranaki', short: 'Central', wx: [-38.69, 176.07, 'Taupō'],
      anchors: [[-38.69, 176.07], [-38.99, 175.81], [-39.2, 175.54], [-39.42, 175.4], [-39.48, 175.67], [-39.06, 174.08], [-39.59, 174.28], [-39.3, 174.06], [-38.88, 175.26], [-39.68, 175.8], [-39.34, 174.28], [-39.17, 175.4]] },
    { id: 'wellington', name: 'Wellington & Lower North', short: 'Wellington', wx: [-41.29, 174.78, 'Wellington'],
      anchors: [[-41.29, 174.78], [-41.21, 174.9], [-41.13, 174.84], [-40.91, 175.0], [-40.62, 175.28], [-40.35, 175.61], [-39.93, 175.05], [-40.95, 175.66], [-41.12, 175.32], [-40.76, 175.15], [-40.17, 175.38], [-40.21, 176.1], [-40.9, 176.22], [-41.22, 175.46]] },
    { id: 'top', name: 'Nelson, Marlborough & Kaikōura', short: 'Top of South', wx: [-41.27, 173.28, 'Nelson'],
      anchors: [[-41.27, 173.28], [-41.11, 173.01], [-40.86, 172.81], [-41.51, 173.95], [-41.29, 174.0], [-42.4, 173.68], [-41.8, 172.33], [-41.8, 172.85], [-41.28, 173.77], [-41.67, 174.07], [-40.68, 172.68]] },
    { id: 'westcoast', name: 'West Coast', short: 'West Coast', wx: [-42.45, 171.21, 'Greymouth'],
      anchors: [[-41.75, 171.6], [-42.45, 171.21], [-42.72, 170.97], [-43.39, 170.18], [-43.46, 170.02], [-43.88, 169.04], [-42.12, 171.86], [-41.25, 172.11], [-42.83, 171.56], [-42.11, 171.33]] },
    { id: 'canterbury', name: 'Canterbury & Mackenzie', short: 'Canterbury', wx: [-43.53, 172.63, 'Christchurch'],
      anchors: [[-43.53, 172.63], [-43.3, 172.6], [-43.9, 171.75], [-44.4, 171.25], [-44.0, 170.48], [-43.73, 170.1], [-44.26, 170.1], [-42.52, 172.83], [-42.94, 171.56], [-43.5, 171.55], [-43.8, 172.97], [-42.38, 172.4], [-42.81, 173.27], [-44.73, 171.05], [-43.27, 171.63], [-44.23, 169.78], [-44.49, 169.97], [-44.1, 170.83], [-43.49, 172.11]] },
    { id: 'otago', name: 'Otago & Queenstown Lakes', short: 'Otago', wx: [-45.03, 168.66, 'Queenstown'],
      anchors: [[-45.87, 170.5], [-45.03, 168.66], [-44.7, 169.13], [-45.04, 169.2], [-45.25, 169.38], [-45.1, 170.97], [-46.24, 169.74], [-44.87, 168.95], [-44.85, 168.39], [-44.59, 169.64], [-45.5, 170.12], [-45.48, 170.72], [-46.12, 169.96], [-45.54, 169.31], [-44.23, 169.23], [-45.33, 168.72]] },
    { id: 'southland', name: 'Southland & Fiordland', short: 'Southland', wx: [-46.41, 168.35, 'Invercargill'],
      anchors: [[-46.41, 168.35], [-46.6, 168.34], [-45.41, 167.72], [-44.67, 167.93], [-46.1, 168.94], [-46.9, 168.13], [-45.74, 168.44], [-45.56, 167.61], [-46.13, 167.69], [-44.76, 167.98], [-46.6, 169.0]] },
  ];
  const REGION_BY_ID = Object.fromEntries(REGIONS.map(r => [r.id, r]));
  const NZ_BOUNDS = [[-47.3, 166.4], [-34.3, 178.6]];
  const SUN_AT = [-41.29, 174.78, 'Wellington'];

  const KIND_GROUPS = [
    { id: 'traffic', label: 'Traffic', match: c => c.kind === 'traffic' },
    { id: 'coast', label: 'Coast', match: c => ['surf', 'beach', 'harbor'].includes(c.kind) },
    { id: 'mountain', label: 'Mountain & ski', match: c => c.kind === 'snow' || c.kind === 'volcano' },
    { id: 'scenic', label: 'Scenic & other', match: c => !['traffic', 'surf', 'beach', 'harbor', 'snow', 'volcano'].includes(c.kind) },
  ];
  const KIND_LABEL = { traffic: 'Traffic', surf: 'Surf', beach: 'Beach', scenic: 'Scenic', harbor: 'Harbour', snow: 'Ski field', volcano: 'Volcano', science: 'Science', weather: 'Weather', other: 'Cam' };

  // Satellite frames come from JMA's Himawari-9 "New Zealand" crops: one file per 10 minutes, named by
  // UTC time of day (…_HHMM.jpg) and overwritten daily, each appearing about 13 minutes after its time.
  const JMA = 'https://www.data.jma.go.jp/mscweb/data/himawari/img/nzl/nzl_';
  const SAT_STEP = 600000, SAT_LAG = 17 * 60000;
  const SKY = {
    sat: { id: 'sky-sat', name: 'Satellite loop · Himawari-9 (New Zealand)', kind: 'weather', type: 'frames',
      page: 'https://www.data.jma.go.jp/mscweb/data/himawari/sat_img.php?area=nzl', source: 'Japan Meteorological Agency', sky: true },
    radar: { id: 'sky-radar', name: 'Rain radar loop · last 2 hours', kind: 'weather', type: 'radar',
      page: 'https://www.rainviewer.com/map.html?loc=-41.2,173.3,5', source: 'RainViewer', sky: true },
  };

  // ---------- storage helpers
  const store = {
    get(k, d) { try { const v = localStorage.getItem('nz-cams:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('nz-cams:' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };

  // ---------- data prep
  const dist2 = (a, b) => { const dy = a[0] - b[0], dx = (a[1] - b[1]) * Math.cos(41 * Math.PI / 180); return dx * dx + dy * dy; };
  function classify(c) {
    if (c.area && REGION_BY_ID[c.area]) return c.area;
    let best = 'auckland', bd = Infinity;
    for (const r of REGIONS) for (const a of r.anchors) { const d = dist2([c.lat, c.lon], a); if (d < bd) { bd = d; best = r.id; } }
    return best;
  }
  const ALL = (window.NZ_CAMS || [])
    .filter(c => c && c.id && Number.isFinite(+c.lat) && Number.isFinite(+c.lon))
    .map(c => ({ ...c, lat: +c.lat, lon: +c.lon }));
  const seen = new Set();
  const CAMS = ALL.filter(c => (seen.has(c.id) ? false : seen.add(c.id)));
  CAMS.forEach(c => { c.region = classify(c); });
  const regionOrder = Object.fromEntries(REGIONS.map((r, i) => [r.id, i]));
  // within a region: scenic/surf views first (better sky), then traffic, each north to south
  // rank: 0 = wide sky/ocean view, 1 = partial, 2 = traffic, 3 = mostly ground-level (refuse-center lines)
  const kindRank = c => (c.rank != null ? c.rank : c.kind === 'traffic' ? 2 : 1);
  CAMS.sort((a, b) => regionOrder[a.region] - regionOrder[b.region] || kindRank(a) - kindRank(b) || b.lat - a.lat);
  const META = window.NZ_CAMS_META || {};

  // ---------- state
  const state = {
    region: store.get('region', 'all'),
    kinds: new Set(store.get('kinds', KIND_GROUPS.map(k => k.id))),
    starredOnly: false,
    q: '',
    refresh: store.get('refresh', 60),
    size: store.get('size', innerWidth < 600 ? 's' : 'm'),
    stars: new Set(store.get('stars', [])),
  };
  if (state.region !== 'all' && !REGION_BY_ID[state.region]) state.region = 'all';

  // ---------- utils
  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') el.setAttribute('style', v);
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  };
  const TZ = 'Pacific/Auckland';
  const nzt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  const fmtTime = d => nzt.format(d).replace(' AM', 'a').replace(' PM', 'p');
  const fmtDay = iso => new Intl.DateTimeFormat('en-NZ', { timeZone: TZ, month: 'short', day: 'numeric' }).format(new Date(iso));
  // NZDT in summer, NZST in winter (read off the zone's current UTC offset)
  const tzName = d => (new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'shortOffset' }).format(d).endsWith('+13') ? 'NZDT' : 'NZST');
  const ago = ms => { const s = Math.round(ms / 1000); if (s < 45) return 'just now'; const m = Math.round(s / 60); if (m < 60) return m + 'm ago'; return Math.round(m / 60) + 'h ago'; };
  const regionColor = id => getComputedStyle(document.documentElement).getPropertyValue('--r-' + id).trim() || '#0b7d70';
  const bust = (url, every) => {
    const t = Math.floor(Date.now() / (Math.max(every, 15) * 1000));
    return url + (url.includes('?') ? '&' : '?') + '_=' + t;
  };
  const camImageUrl = (c, force) => {
    let base = c.img;
    if (!base && c.yt) base = `https://i.ytimg.com/vi/${c.yt}/mqdefault_live.jpg`;
    if (!base) return null;
    if (c.bust === false) return base;
    return bust(base, force ? 1 : (c.refresh || state.refresh || 60));
  };

  // ---------- clock + sun
  const rad = Math.PI / 180, dayMs = 864e5, J1970 = 2440588, J2000 = 2451545, J0 = 0.0009, ecl = rad * 23.4397;
  function sunTimes(date, lat, lng) {
    const lw = rad * -lng, phi = rad * lat;
    const d = date.valueOf() / dayMs - 0.5 + J1970 - J2000;
    const n = Math.round(d - J0 - lw / (2 * Math.PI));
    const ds = J0 + lw / (2 * Math.PI) + n;
    const M = rad * (357.5291 + 0.98560028 * ds);
    const L = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
    const dec = Math.asin(Math.sin(ecl) * Math.sin(L));
    const Jnoon = J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
    const w = Math.acos((Math.sin(-0.833 * rad) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)));
    const a = J0 + (w + lw) / (2 * Math.PI) + n;
    const Jset = J2000 + a + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
    const toDate = j => new Date((j + 0.5 - J1970) * dayMs);
    return { rise: toDate(Jnoon - (Jset - Jnoon)), set: toDate(Jset) };
  }
  const isDark = (when = new Date()) => { const t = sunTimes(when, SUN_AT[0], SUN_AT[1]); return when < t.rise || when > t.set; };
  function tickClock() {
    const now = new Date();
    $('#clock-time').textContent = fmtTime(now);
    const t = sunTimes(now, SUN_AT[0], SUN_AT[1]);
    let label;
    if (now < t.rise) label = `sunrise ${fmtTime(t.rise)}`;
    else if (now < t.set) label = `sunset ${fmtTime(t.set)}`;
    else label = `dark until ${fmtTime(sunTimes(new Date(now.valueOf() + dayMs), SUN_AT[0], SUN_AT[1]).rise)}`;
    $('#clock-sun').textContent = `${tzName(now)} · ${label} in ${SUN_AT[2]}`;
  }

  // ---------- conditions (Open-Meteo: a weather-model estimate for each region's main town, not a station reading)
  const WINDS = ['Northerly', 'Nor’easter', 'Easterly', 'Sou’easter', 'Southerly', 'Sou’wester', 'Westerly', 'Nor’wester'];
  const WMO = { 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Freezing fog',
    51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle', 56: 'Freezing drizzle', 57: 'Freezing drizzle',
    61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain',
    71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains',
    80: 'Light showers', 81: 'Showers', 82: 'Heavy showers', 85: 'Snow showers', 86: 'Heavy snow showers',
    95: 'Thunderstorm', 96: 'Thunderstorm, hail', 99: 'Thunderstorm, hail' };
  const conditions = {};
  async function loadConditions() {
    try {
      const url = 'https://api.open-meteo.com/v1/forecast'
        + `?latitude=${REGIONS.map(r => r.wx[0]).join(',')}&longitude=${REGIONS.map(r => r.wx[1]).join(',')}`
        + '&current=temperature_2m,wind_speed_10m,wind_gusts_10m,wind_direction_10m,weather_code,is_day&wind_speed_unit=kmh&timeformat=unixtime';
      const r = await fetch(url);
      if (!r.ok) throw new Error(r.status);
      const got = [].concat(await r.json());
      REGIONS.forEach((reg, i) => {
        const c = got[i] && got[i].current; if (!c) return;
        let sky = WMO[c.weather_code] || '';
        if (c.is_day && c.weather_code === 0) sky = 'Sunny'; else if (c.is_day && c.weather_code === 1) sky = 'Mostly sunny';
        conditions[reg.id] = { tempC: c.temperature_2m, windKmh: c.wind_speed_10m, gustKmh: c.wind_gusts_10m, windDir: c.wind_direction_10m,
          sky, time: c.time ? new Date(c.time * 1000) : null, place: reg.wx[2] };
      });
    } catch { for (const r of REGIONS) if (!conditions[r.id]) conditions[r.id] = { failed: true }; }
    renderConditions();
    document.querySelectorAll('[data-rcond]').forEach(el => { el.textContent = condLine(el.dataset.rcond); });
  }
  function windWords(c) {
    if (!c || c.windKmh == null) return null;
    const kmh = Math.round(c.windKmh);
    if (kmh < 6) return { text: `Light ${kmh} km/h`, dir: c.windDir };
    const d = c.windDir;
    const name = d == null ? '' : WINDS[Math.round(d / 45) % 8] + ' ';
    const gust = c.gustKmh && c.gustKmh > c.windKmh + 10 ? ` g${Math.round(c.gustKmh)}` : '';
    return { text: `${name}${kmh}${gust} km/h`, dir: d };
  }
  function condLine(id) {
    const c = conditions[id];
    if (!c) return '';
    const parts = [];
    if (c.tempC != null) parts.push(Math.round(c.tempC) + '°C');
    const w = windWords(c); if (w) parts.push(w.text);
    if (c.sky) parts.push(c.sky);
    return parts.join(' · ');
  }
  function renderConditions() {
    const row = $('#conditions');
    row.replaceChildren(...REGIONS.map(r => {
      const c = conditions[r.id];
      const w = windWords(c);
      return h('button', { class: 'cond', type: 'button', style: `--c: var(--r-${r.id})`,
        title: c && c.time ? `Model estimate for ${c.place} at ${fmtTime(c.time)} (Open-Meteo)` : c ? 'Conditions unavailable' : 'Loading',
        onclick: () => { setRegion(r.id); document.getElementById('region-' + r.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
        h('span', { class: 'cond-name' }, h('span', { class: 'dot' }), r.short),
        h('span', { class: 'cond-temp' }, c && c.tempC != null ? Math.round(c.tempC) + '°' : '–'),
        h('span', { class: 'cond-wind' }, w && w.dir != null ? h('span', { class: 'arrow', style: `transform: rotate(${w.dir + 180}deg)`, 'aria-hidden': 'true' }, '↑') : null, w ? w.text : (c ? 'Wind n/a' : '…')),
        h('span', { class: 'cond-sky' }, c ? (c.sky || ' ') : ' '));
    }));
  }

  // ---------- filtering
  const viewable = c => c.type !== 'link';
  function matches(c) {
    if (state.region !== 'all' && c.region !== state.region) return false;
    if (state.starredOnly && !state.stars.has(c.id)) return false;
    if (!KIND_GROUPS.some(k => state.kinds.has(k.id) && k.match(c))) return false;
    if (state.q) {
      const hay = `${c.name} ${c.source || ''} ${REGION_BY_ID[c.region].name} ${(c.tags || []).join(' ')}`.toLowerCase();
      if (!state.q.split(/\s+/).every(t => hay.includes(t))) return false;
    }
    return true;
  }
  const filtered = () => CAMS.filter(matches);
  const viewerList = () => filtered().filter(viewable);

  // ---------- chips
  function renderChips() {
    const live = c => viewable(c) && !c.offline;
    const regionCount = id => CAMS.filter(c => live(c) && (id === 'all' || c.region === id)).length;
    $('#region-chips').replaceChildren(
      h('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.region === 'all'), onclick: () => setRegion('all') },
        'All NZ', h('span', { class: 'n' }, regionCount('all'))),
      ...REGIONS.map(r => h('button', { class: 'chip', type: 'button', style: `--c: var(--r-${r.id})`, 'aria-pressed': String(state.region === r.id), title: r.name, onclick: () => setRegion(r.id) },
        h('span', { class: 'dot' }), r.short, h('span', { class: 'n' }, regionCount(r.id)))));
    $('#kind-chips').replaceChildren(
      ...KIND_GROUPS.map(k => h('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.kinds.has(k.id)), onclick: () => {
        if (state.kinds.has(k.id)) { if (state.kinds.size > 1) state.kinds.delete(k.id); } else state.kinds.add(k.id);
        store.set('kinds', [...state.kinds]); renderChips(); renderRegions();
      } }, k.label, h('span', { class: 'n' }, CAMS.filter(c => live(c) && k.match(c)).length))),
      h('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.starredOnly), onclick: () => { state.starredOnly = !state.starredOnly; renderChips(); renderRegions(); } },
        '★ Starred', h('span', { class: 'n' }, state.stars.size)));
  }
  function setRegion(id) {
    state.region = id; store.set('region', id);
    renderChips(); renderRegions(); fitMap();
  }

  // ---------- tiles + refresh
  const tileState = new WeakMap(); // tile -> { cam, loadedAt, loading }
  const visible = new Set();
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) { visible.add(e.target); const s = tileState.get(e.target); if (s && !s.loadedAt && !s.loading) loadTile(e.target); }
      else visible.delete(e.target);
    }
  }, { rootMargin: '300px 0px' });

  function loadTile(tile, force) {
    const s = tileState.get(tile); if (!s || (s.loading && !force)) return;
    const url = camImageUrl(s.cam, force); if (!url) return;
    const img = tile.querySelector('img'); if (!img) return;
    s.loading = true; img.classList.add('is-loading');
    const pre = new Image();
    if (s.cam.referrer !== 'keep') pre.referrerPolicy = 'no-referrer';
    pre.onload = () => {
      s.loading = false; img.classList.remove('is-loading');
      if (pre.naturalWidth && pre.naturalWidth < 60) return markDown(tile, s);
      img.src = pre.src; s.loadedAt = Date.now(); s.fails = 0; tile.classList.remove('is-down'); updateAge(tile);
    };
    pre.onerror = () => { s.loading = false; img.classList.remove('is-loading'); markDown(tile, s); };
    pre.src = url;
  }
  function markDown(tile, s) {
    s.fails = (s.fails || 0) + 1;
    if (!s.cam.img && s.cam.yt) {
      // a stale YouTube thumbnail id doesn't mean the stream is down; the player may still work
      const img = tile.querySelector('img');
      if (img) img.replaceWith(h('span', { class: 'ph' }, 'Live stream · tap to play'));
      tile.querySelector('.tile-age')?.remove();
      tileState.delete(tile); io.unobserve(tile); visible.delete(tile);
      return;
    }
    tile.classList.add('is-down');
    const age = tile.querySelector('.tile-age'); if (age) age.textContent = 'no image';
    if (!s.loadedAt) s.loadedAt = 0;
  }
  function updateAge(tile) {
    const s = tileState.get(tile); const el = tile.querySelector('.tile-age');
    if (!s || !el || tile.classList.contains('is-down')) return;
    el.textContent = s.loadedAt ? ago(Date.now() - s.loadedAt) : '';
  }

  function toggleStar(id) {
    if (state.stars.has(id)) state.stars.delete(id); else state.stars.add(id);
    store.set('stars', [...state.stars]);
    document.querySelectorAll(`.star[data-id="${CSS.escape(id)}"]`).forEach(b => { const on = state.stars.has(id); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '★' : '☆'; });
    renderChips();
    if (viewer.cam && viewer.cam.id === id) syncViewerStar();
  }

  function makeTile(c) {
    const starred = state.stars.has(c.id);
    const hasImage = !!(c.img || c.yt);
    const badge = c.type === 'youtube' || c.type === 'iframe' ? 'Live video' : (KIND_LABEL[c.kind] || 'Cam');
    const media = h('button', { class: 'tile-media', type: 'button', 'aria-label': `Open ${c.name}`, onclick: () => openViewer(c) },
      hasImage ? h('img', { alt: c.name, decoding: 'async' }) : h('span', { class: 'ph' }, c.source ? `${c.source} stream` : 'Live stream'),
      c.type === 'youtube' || c.type === 'iframe' ? h('span', { class: 'play', 'aria-hidden': 'true' }, '▶') : null,
      h('span', { class: 'tile-badge' }, badge),
      hasImage ? h('span', { class: 'tile-age' }, '') : null);
    const tile = h('article', { class: 'tile', 'data-id': c.id },
      media,
      h('div', { class: 'tile-info' },
        h('div', { class: 'tile-name' }, c.name, h('span', { class: 'tile-src' }, c.source || '')),
        h('button', { class: 'star', type: 'button', 'data-id': c.id, 'aria-pressed': String(starred), 'aria-label': `Star ${c.name}`, onclick: () => toggleStar(c.id) }, starred ? '★' : '☆')));
    if (hasImage) { tileState.set(tile, { cam: c, loadedAt: null, loading: false }); io.observe(tile); }
    return tile;
  }

  function renderRegions() {
    io.disconnect(); visible.clear();
    const list = filtered();
    const wrap = $('#regions');
    const sections = [];
    for (const r of REGIONS) {
      const cams = list.filter(c => c.region === r.id);
      if (!cams.length) continue;
      const tiles = cams.filter(c => viewable(c) && !c.offline);
      const down = cams.filter(c => viewable(c) && c.offline);
      const links = cams.filter(c => c.type === 'link');
      const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
      sections.push(h('section', { class: 'region', id: 'region-' + r.id, style: `--c: var(--r-${r.id})` },
        h('div', { class: 'region-head' },
          h('h2', {}, h('span', { class: 'dot' }), r.name),
          h('span', { class: 'rcount' }, [plural(tiles.length, 'cam'), down.length ? `${down.length} offline` : null, links.length ? plural(links.length, 'link') : null].filter(Boolean).join(' · ')),
          h('span', { class: 'rcond', 'data-rcond': r.id }, condLine(r.id))),
        tiles.length ? h('div', { class: 'grid' }, tiles.map(makeTile)) : null,
        down.length ? h('details', { class: 'offline' },
          h('summary', {}, `${plural(down.length, 'camera')} offline at last check${META.trafficChecked ? ` (${fmtDay(META.trafficChecked)})` : ''}`),
          h('div', { class: 'grid' }, down.map(makeTile))) : null,
        links.length ? h('div', { class: 'links' }, h('span', { class: 'lbl' }, 'View on source site:'),
          links.map(c => h('a', { href: c.page || c.embed || '#', target: '_blank', rel: 'noopener', title: c.notes || c.source || '' }, c.name + ' ↗'))) : null));
    }
    wrap.replaceChildren(...(sections.length ? sections : [h('p', { class: 'empty' }, state.starredOnly ? 'No starred cameras here yet. Tap ☆ on any camera to keep it in this view.' : 'No cameras match. Clear the search or pick another region.')]));
    highlightMap();
  }

  function refreshVisible(force) {
    if (document.hidden) return;
    for (const t of visible) loadTile(t, force);
    refreshSky();
  }
  let timer = null;
  function schedule() {
    clearInterval(timer);
    if (state.refresh > 0) timer = setInterval(() => refreshVisible(false), state.refresh * 1000);
  }
  setInterval(() => { document.querySelectorAll('.tile').forEach(updateAge); updateViewerAge(); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshVisible(false); });

  // ---------- map basics shared by the camera map and the radar maps
  const darkMode = () => document.documentElement.dataset.theme === 'dark' ||
    (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  const baseLayers = () => {
    const shade = darkMode() ? 'Dark' : 'Light';
    const esri = name => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${shade}_Gray_${name}/MapServer/tile/{z}/{y}/{x}`;
    return [
      L.tileLayer(esri('Base'), { maxZoom: 16, attribution: 'Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors' }),
      L.tileLayer(esri('Reference'), { maxZoom: 16 }),
    ];
  };

  // ---------- sky: satellite frames (JMA Himawari-9) and rain radar (RainViewer tiles)
  const pad2 = n => String(n).padStart(2, '0');
  function satFrames(n) {
    const band = isDark() ? 'b13' : 'trm'; // infrared at night, true colour by day
    const latest = Math.floor((Date.now() - SAT_LAG) / SAT_STEP) * SAT_STEP;
    return Array.from({ length: n }, (_, i) => {
      const t = latest - (n - 1 - i) * SAT_STEP, d = new Date(t);
      return { time: d, band, url: `${JMA}${band}_${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}.jpg?_=${t / SAT_STEP}` };
    });
  }
  let rv = null, rvAt = 0, miniRadar = null, miniLayer = null;
  async function loadRadar() {
    if (rv && Date.now() - rvAt < 4 * 60000) return rv;
    const r = await fetch('https://api.rainviewer.com/public/weather-maps.json');
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    rv = { host: j.host, frames: (j.radar && j.radar.past) || [] }; rvAt = Date.now();
    return rv;
  }
  const radarLayer = (f, opacity) => L.tileLayer(`${rv.host}${f.path}/256/{z}/{x}/{y}/2/1_1.png`,
    { opacity, maxNativeZoom: 7, maxZoom: 12, attribution: 'Radar &copy; <a href="https://www.rainviewer.com/">RainViewer</a>' });
  async function refreshMiniRadar() {
    if (!window.L) return;
    if (!miniRadar) {
      miniRadar = L.map('radar-mini', { zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
        boxZoom: false, keyboard: false, touchZoom: false, zoomSnap: 0.25 });
      miniRadar.fitBounds(NZ_BOUNDS);
      baseLayers().forEach(l => l.addTo(miniRadar));
      new ResizeObserver(() => { miniRadar.invalidateSize(); miniRadar.fitBounds(NZ_BOUNDS); }).observe($('#radar-mini'));
    }
    try {
      await loadRadar();
      const f = rv.frames[rv.frames.length - 1]; if (!f) return;
      const next = radarLayer(f, 0.8).addTo(miniRadar);
      if (miniLayer) miniRadar.removeLayer(miniLayer);
      miniLayer = next;
      $('#radar-cap').textContent = `Rain radar · ${fmtTime(new Date(f.time * 1000))} (tap for loop)`;
    } catch { $('#radar-cap').textContent = 'Rain radar · not available right now'; }
  }
  function refreshSky() {
    const f = satFrames(1)[0];
    const img = $('#sat-img');
    if (img.dataset.url !== f.url) { img.dataset.url = f.url; img.src = f.url; }
    $('#sat-cap').textContent = `Satellite · Himawari-9 ${f.band === 'b13' ? 'infrared' : 'true colour'} · ${fmtTime(f.time)} (tap for loop)`;
    refreshMiniRadar();
  }

  // ---------- map
  let map = null; const markers = new Map();
  function fitMap() {
    if (!map) return;
    const pts = state.region === 'all' ? [] : CAMS.filter(c => c.region === state.region).map(c => [c.lat, c.lon]);
    if (pts.length) map.fitBounds(pts, { padding: [28, 28], maxZoom: 12 }); else map.fitBounds(NZ_BOUNDS);
  }
  function initMap() {
    if (!window.L) { $('#map').replaceChildren(h('p', { class: 'empty' }, 'Map library did not load.')); return; }
    map = L.map('map', { zoomControl: true, scrollWheelZoom: false, attributionControl: true, zoomSnap: 0.25 });
    fitMap();
    let layers = [];
    const setTiles = () => {
      layers.forEach(l => map.removeLayer(l));
      layers = baseLayers();
      layers.forEach(l => l.addTo(map));
    };
    setTiles();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { setTiles(); recolorMarkers(); });
    const coarse = matchMedia('(pointer: coarse)').matches;
    for (const c of CAMS) {
      const m = L.circleMarker([c.lat, c.lon],
        { radius: (c.type === 'link' ? 3.5 : 5) + (coarse ? 1.5 : 0), weight: 1.2, color: '#ffffff', fillColor: regionColor(c.region), fillOpacity: 0.95 })
        .bindTooltip(c.name, { direction: 'top', offset: [0, -4] })
        .addTo(map);
      markers.set(c.id, m);
    }
    // One tap handler for the whole map: open the camera nearest the tap, so a finger
    // doesn't have to land exactly on a small dot. Cameras hidden by the filters are skipped.
    map.on('click', e => {
      const reach = coarse ? 30 : 14;
      let best = null, bestD = reach;
      for (const c of filtered()) {
        if (c.lat == null || c.lon == null) continue;
        const d = map.latLngToContainerPoint([c.lat, c.lon]).distanceTo(e.containerPoint);
        if (d < bestD) { best = c; bestD = d; }
      }
      if (!best) return;
      if (viewable(best)) openViewer(best); else window.open(best.page, '_blank', 'noopener');
    });
  }
  function recolorMarkers() {
    for (const c of CAMS) markers.get(c.id)?.setStyle({ fillColor: regionColor(c.region) });
  }
  function highlightMap() {
    if (!map) return;
    const ids = new Set(filtered().map(c => c.id));
    for (const c of CAMS) {
      const m = markers.get(c.id); if (!m) continue;
      const on = ids.has(c.id);
      m.setStyle({ fillOpacity: on ? 0.95 : 0.15, opacity: on ? 1 : 0.25 });
      if (on) m.bringToFront();
    }
  }

  // ---------- viewer
  const dlg = $('#viewer');
  const viewer = { cam: null, timer: null, loadedAt: null, dispose: null };
  function syncViewerStar() {
    const on = viewer.cam && state.stars.has(viewer.cam.id);
    const b = $('#v-star'); b.setAttribute('aria-pressed', String(!!on)); b.textContent = on ? '★' : '☆';
    b.hidden = !!(viewer.cam && viewer.cam.sky);
  }
  function updateViewerAge() {
    if (!viewer.cam || viewer.cam.type === 'frames' || viewer.cam.type === 'radar') return;
    const el = $('#v-age');
    if (viewer.mode === 'video') el.textContent = 'Live video from the camera';
    else if (viewer.cam.type === 'image') el.textContent = viewer.loadedAt ? `Fetched ${ago(Date.now() - viewer.loadedAt)} · re-checks every 30 s while open` : 'Loading…';
    else el.textContent = 'Live stream from the source';
  }
  function loadViewerImage() {
    const c = viewer.cam; if (!c) return;
    const img = $('#v-stage img'); if (!img) return;
    const pre = new Image();
    if (c.referrer !== 'keep') pre.referrerPolicy = 'no-referrer';
    pre.onload = () => { if (viewer.cam !== c) return; img.src = pre.src; viewer.loadedAt = Date.now(); updateViewerAge(); };
    pre.onerror = () => { if (viewer.cam !== c) return; $('#v-stage').replaceChildren(h('p', { class: 'ph' }, 'This camera is not sending an image right now. ', c.page ? h('a', { href: c.page, target: '_blank', rel: 'noopener' }, 'Try the source site ↗') : '')); };
    const base = c.big || c.img || (c.yt ? `https://i.ytimg.com/vi/${c.yt}/maxresdefault_live.jpg` : null);
    pre.src = c.bust === false ? base : bust(base, 1);
  }
  // live HLS video for traffic cams that have a working stream (hls.js loads only when first needed)
  let hlsReady = null, hls = null;
  const loadHls = () => hlsReady || (hlsReady = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js';
    s.onload = () => res(window.Hls); s.onerror = () => { hlsReady = null; rej(new Error('hls.js failed to load')); };
    document.head.append(s);
  }));
  const stopVideo = () => { if (hls) { hls.destroy(); hls = null; } };
  function streamFailed(c) {
    if (viewer.cam !== c) return;
    stopVideo();
    $('#v-stage').replaceChildren(h('p', { class: 'ph' }, 'The live video for this camera is not running right now. Switch back to the snapshot.'));
  }
  async function playStream(c) {
    clearInterval(viewer.timer); stopVideo();
    viewer.mode = 'video'; syncVideoBtn();
    if (c.liveEmbed) {
      $('#v-stage').replaceChildren(h('iframe', { src: c.liveEmbed, title: `${c.name} live video`, allow: 'autoplay; fullscreen', allowfullscreen: true }));
      $('#v-age').textContent = 'Live video from the camera';
      return;
    }
    const video = h('video', { autoplay: true, playsinline: true, controls: true });
    video.muted = true;
    $('#v-stage').replaceChildren(video);
    $('#v-age').textContent = 'Live video from the camera';
    if (!window.MediaSource && video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = c.stream; video.addEventListener('error', () => streamFailed(c));
    } else {
      try {
        const Hls = await loadHls();
        if (viewer.cam !== c || viewer.mode !== 'video') return;
        if (!Hls.isSupported()) { video.src = c.stream; }
        else {
          hls = new Hls({ maxBufferLength: 10 });
          hls.on(Hls.Events.ERROR, (_, d) => { if (d.fatal) streamFailed(c); });
          hls.loadSource(c.stream); hls.attachMedia(video);
        }
      } catch { return streamFailed(c); }
    }
    video.play().catch(() => {});
  }
  function showSnapshot(c) {
    stopVideo(); viewer.mode = 'image'; syncVideoBtn();
    $('#v-stage').replaceChildren(h('img', { alt: c.name }));
    loadViewerImage(); updateViewerAge();
    clearInterval(viewer.timer);
    viewer.timer = setInterval(loadViewerImage, 30 * 1000);
  }
  function syncVideoBtn() {
    const b = $('#v-video'), c = viewer.cam;
    b.hidden = !(c && (c.stream || c.liveEmbed));
    b.textContent = viewer.mode === 'video' ? '▣ Snapshot' : '▶ Live video';
  }
  $('#v-video').addEventListener('click', () => {
    const c = viewer.cam; if (!c || !(c.stream || c.liveEmbed)) return;
    if (viewer.mode === 'video') showSnapshot(c); else playStream(c);
  });

  // satellite: step through the last 3 hours of 10-minute frames
  function showSatLoop(c) {
    const img = h('img', { alt: c.name, referrerpolicy: 'no-referrer' });
    $('#v-stage').replaceChildren(img);
    $('#v-age').textContent = 'Loading frames…';
    let frames = [], i = 0, hold = 0, builtAt = 0;
    const build = () => {
      builtAt = Date.now();
      const want = satFrames(18);
      want.forEach(f => { const pre = new Image(); pre.referrerPolicy = 'no-referrer'; pre.onload = () => { f.ok = true; }; pre.src = f.url; });
      frames = want; i = 0;
    };
    build();
    viewer.timer = setInterval(() => {
      if (viewer.cam !== c) return;
      const ready = frames.filter(f => f.ok); if (!ready.length) return;
      if (hold > 0) { hold--; return; }
      i = (i + 1) % ready.length;
      const f = ready[i];
      img.src = f.url;
      $('#v-age').textContent = `${f.band === 'b13' ? 'Infrared' : 'True colour'} · ${fmtTime(f.time)} ${tzName(f.time)} · frame ${i + 1} of ${ready.length}`;
      if (i === ready.length - 1) { hold = 4; if (Date.now() - builtAt > SAT_STEP) build(); }
    }, 350);
  }
  // radar: an interactive map with the last two hours of RainViewer frames
  async function showRadarLoop(c) {
    const box = h('div', { class: 'radar-map' });
    $('#v-stage').replaceChildren(box);
    $('#v-age').textContent = 'Loading radar…';
    if (!window.L) { box.replaceWith(h('p', { class: 'ph' }, 'Map library did not load.')); return; }
    const m = L.map(box, { zoomControl: true, scrollWheelZoom: true, zoomSnap: 0.25, minZoom: 4, maxZoom: 10 });
    viewer.dispose = () => m.remove();
    baseLayers().forEach(l => l.addTo(m));
    m.fitBounds(NZ_BOUNDS);
    setTimeout(() => { if (viewer.cam === c) { m.invalidateSize(); m.fitBounds(NZ_BOUNDS); } }, 60);
    try { await loadRadar(); } catch { $('#v-age').textContent = 'Radar is not available right now.'; return; }
    if (viewer.cam !== c) return;
    const layers = rv.frames.map(f => ({ f, layer: radarLayer(f, 0).addTo(m) }));
    if (!layers.length) { $('#v-age').textContent = 'Radar is not available right now.'; return; }
    let i = layers.length - 1, hold = 4;
    const show = n => {
      layers[i].layer.setOpacity(0); i = n; layers[i].layer.setOpacity(0.8);
      $('#v-age').textContent = `Radar · ${fmtTime(new Date(layers[i].f.time * 1000))} ${tzName(new Date())} · frame ${i + 1} of ${layers.length} · no colour means no rain`;
    };
    show(i);
    viewer.timer = setInterval(() => {
      if (viewer.cam !== c) return;
      if (hold > 0) { hold--; return; }
      show((i + 1) % layers.length);
      if (i === layers.length - 1) hold = 4;
    }, 500);
  }

  function disposeViewer() { clearInterval(viewer.timer); stopVideo(); if (viewer.dispose) { viewer.dispose(); viewer.dispose = null; } }
  function openViewer(c) {
    disposeViewer();
    viewer.cam = c; viewer.loadedAt = null; viewer.mode = 'image';
    const r = REGION_BY_ID[c.region];
    $('#v-dot').style.setProperty('--c', r ? `var(--r-${r.id})` : 'var(--accent)');
    $('#v-name').textContent = c.name;
    $('#v-meta').textContent = [r && r.name, c.sky ? null : (KIND_LABEL[c.kind] || ''), c.source, c.sky ? null : `${c.lat.toFixed(3)}, ${c.lon.toFixed(3)}`].filter(Boolean).join(' · ');
    const stage = $('#v-stage');
    if (c.type === 'youtube') {
      const byChannel = c.ytChannel && (c.ytPreferChannel || !c.yt);
      const src = byChannel
        ? `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(c.ytChannel)}&autoplay=1&mute=1&playsinline=1`
        : `https://www.youtube-nocookie.com/embed/${c.yt}?autoplay=1&mute=1&playsinline=1&rel=0`;
      stage.replaceChildren(h('iframe', { src, title: c.name, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
    } else if (c.type === 'iframe') {
      stage.replaceChildren(h('iframe', { src: c.embed, title: c.name, allow: 'autoplay; fullscreen', allowfullscreen: true }));
    } else if (c.type === 'frames') {
      showSatLoop(c);
    } else if (c.type === 'radar') {
      showRadarLoop(c);
    } else {
      showSnapshot(c);
    }
    syncVideoBtn();
    const src = $('#v-source');
    src.href = c.page || c.embed || c.img || '#'; src.hidden = !(c.page || c.embed || c.img);
    $('#v-maps').hidden = !!c.sky;
    if (!c.sky) $('#v-maps').href = `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lon}`;
    const nav = !c.sky;
    $('#v-prev').hidden = !nav; $('#v-next').hidden = !nav;
    syncViewerStar(); updateViewerAge();
    if (!dlg.open) dlg.showModal();
    if (!c.sky) history.replaceState(null, '', '#cam-' + c.id);
  }
  function step(dir) {
    if (!viewer.cam || viewer.cam.sky) return;
    const list = viewerList(); if (!list.length) return;
    let i = list.findIndex(c => c.id === viewer.cam.id);
    i = i < 0 ? 0 : (i + dir + list.length) % list.length;
    openViewer(list[i]);
  }
  function closeViewer() { dlg.close(); }
  dlg.addEventListener('close', () => {
    disposeViewer(); viewer.cam = null; $('#v-stage').replaceChildren();
    if (location.hash.startsWith('#cam-')) history.replaceState(null, '', location.pathname + location.search);
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) closeViewer(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  $('#v-close').addEventListener('click', closeViewer);
  $('#v-prev').addEventListener('click', () => step(-1));
  $('#v-next').addEventListener('click', () => step(1));
  $('#v-star').addEventListener('click', () => viewer.cam && toggleStar(viewer.cam.id));
  document.querySelectorAll('.sky-btn').forEach(b => b.addEventListener('click', () => openViewer(SKY[b.dataset.sky])));

  // ---------- controls
  const search = $('#search');
  let qTimer = null;
  search.addEventListener('input', () => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = search.value.trim().toLowerCase(); renderRegions(); }, 150); });
  const sel = $('#refresh');
  sel.value = String(state.refresh);
  if (sel.value !== String(state.refresh)) { state.refresh = 60; sel.value = '60'; }
  sel.addEventListener('change', () => { state.refresh = +sel.value; store.set('refresh', state.refresh); schedule(); });
  $('#refresh-now').addEventListener('click', () => refreshVisible(true));
  const applySize = () => {
    document.documentElement.dataset.size = state.size;
    document.querySelectorAll('.seg [data-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === state.size)));
  };
  document.querySelectorAll('.seg [data-size]').forEach(b => b.addEventListener('click', () => { state.size = b.dataset.size; store.set('size', state.size); applySize(); }));

  // ---------- boot
  const topbar = $('.topbar');
  const controls = $('.controls');
  const setTopbarH = () => {
    const root = document.documentElement.style;
    root.setProperty('--topbar-h', topbar.offsetHeight + 'px');
    root.setProperty('--controls-h', (getComputedStyle(controls).position === 'sticky' ? controls.offsetHeight : 0) + 'px');
  };
  const sizeWatch = new ResizeObserver(setTopbarH);
  sizeWatch.observe(topbar); sizeWatch.observe(controls); setTopbarH();
  const nView = CAMS.filter(c => viewable(c) && !c.offline).length;
  const nDown = CAMS.filter(c => viewable(c) && c.offline).length;
  const nLink = CAMS.filter(c => c.type === 'link').length;
  $('#cam-count').textContent = [`${nView} live`, nDown ? `${nDown} offline` : null, nLink ? `${nLink} links` : null].filter(Boolean).join(' · ');
  applySize();
  tickClock(); setInterval(tickClock, 15000);
  renderConditions();
  renderChips();
  initMap();
  renderRegions();
  refreshSky();
  schedule();
  loadConditions(); setInterval(loadConditions, 10 * 60 * 1000);
  const openFromHash = () => {
    if (!location.hash.startsWith('#cam-')) return;
    const c = CAMS.find(x => x.id === decodeURIComponent(location.hash.slice(5)));
    if (c && viewable(c) && (!viewer.cam || viewer.cam.id !== c.id)) openViewer(c);
  };
  openFromHash();
  addEventListener('hashchange', openFromHash);
})();
