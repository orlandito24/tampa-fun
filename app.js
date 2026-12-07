/* Tampa Fun — application logic. No build step, no framework. */
(function () {
  'use strict';

  const D = window.TAMPA_FUN_DATA;
  const el = (id) => document.getElementById(id);
  const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const catById = Object.fromEntries(D.categories.map((c) => [c.id, c]));
  const placeById = Object.fromEntries(D.places.map((p) => [p.id, p]));

  /* Theme families — every family works in both dark and light mode.
     aD/aS = accent + accent-hover in dark mode; aL/aX = accent + hover in light mode.
     sD/sL = secondary color per mode. dark/light override the neutral base palette. */
  const DARK_BASE = {
    ink: '#eaf3f3', inkSoft: '#c2d3d5', muted: '#8ba4a8',
    paper: '#0d1b21', surface: '#15272e', surface2: '#1d353d', line: '#2c464e',
    mapBg: '#14252b', grid: 'rgba(255,255,255,.06)', track: '#3a555d'
  };
  const LIGHT_BASE = {
    ink: '#143039', inkSoft: '#3a545b', muted: '#72868a',
    paper: '#f7f4ee', surface: '#ffffff', surface2: '#f1ede6', line: '#e5ded4',
    mapBg: '#dfe9e4', grid: 'rgba(255,255,255,.5)', track: '#d8d2c9'
  };
  const THEME_FAMILIES = [
    { id: 'coral', label: 'Coral', icon: '🪸', aD: '#ff8168', aS: '#ff9b86', aL: '#ee6a52', aX: '#cf4c36', sD: '#55d2c6', sL: '#0a8d8b', gold: '#f5c46a',
      dark: {}, light: {} },
    { id: 'sunset', label: 'Sunset', icon: '🌅', aD: '#ff9c6e', aS: '#ffb58e', aL: '#e4572e', aX: '#b93d19', sD: '#ff8fa8', sL: '#b24d6c', gold: '#ffcc66',
      dark: { paper: '#1a1416', surface: '#261c20', surface2: '#33252a', line: '#49353b', mapBg: '#201619' },
      light: { paper: '#fdf1e9', surface: '#fffaf6', surface2: '#f8e7db', line: '#eed6c7', mapBg: '#e9d9cd' } },
    { id: 'ocean', label: 'Ocean', icon: '🌊', aD: '#5cc9f0', aS: '#8bdaf7', aL: '#0b7fa6', aX: '#075e80', sD: '#55d2c6', sL: '#0a8d8b', gold: '#ffd268',
      dark: { paper: '#0a1721', surface: '#102431', surface2: '#17303f', line: '#264657', mapBg: '#0e1e28' },
      light: { paper: '#eef6fa', surface: '#ffffff', surface2: '#e2eff6', line: '#cfe2ec', mapBg: '#dcecf3' } },
    { id: 'lagoon', label: 'Lagoon', icon: '🏝️', aD: '#4fe0c0', aS: '#7ce9d0', aL: '#0d9c85', aX: '#087765', sD: '#69d2ff', sL: '#0b7296', gold: '#ffd36e',
      dark: { paper: '#0a1a1c', surface: '#102b2d', surface2: '#173a3c', line: '#255254', mapBg: '#0d2123' },
      light: { paper: '#eefaf6', surface: '#ffffff', surface2: '#dff3ec', line: '#c6e9dd', mapBg: '#dcf1ea' } },
    { id: 'forest', label: 'Forest', icon: '🌲', aD: '#9fd66f', aS: '#b9e68d', aL: '#4a8b31', aX: '#356a23', sD: '#e8c56a', sL: '#9a7620', gold: '#f2c14e',
      dark: { paper: '#101a14', surface: '#18271d', surface2: '#213528', line: '#35513d', mapBg: '#131f17' },
      light: { paper: '#f4f7ea', surface: '#fffdf6', surface2: '#e8efd8', line: '#d6e2c1', mapBg: '#e5eed9' } },
    { id: 'lavender', label: 'Lavender', icon: '💜', aD: '#c6a5ff', aS: '#d8c0ff', aL: '#8b5cf6', aX: '#6d3fd4', sD: '#ff9ec4', sL: '#b85086', gold: '#ffd97d',
      dark: { paper: '#151222', surface: '#1e1a30', surface2: '#2a2440', line: '#403757', mapBg: '#171329' },
      light: { paper: '#f6f2ff', surface: '#ffffff', surface2: '#ece5fb', line: '#ded2f2', mapBg: '#eae2f6' } },
    { id: 'neon', label: 'Neon', icon: '✨', aD: '#e6ff5c', aS: '#f0ff96', aL: '#7c3aed', aX: '#5b21b6', sD: '#ff5cd6', sL: '#b51b8e', gold: '#ffe14d', onDark: '#100e1c',
      dark: { paper: '#100e1c', surface: '#1a162a', surface2: '#27203c', line: '#3b2f57', mapBg: '#120f22' },
      light: { paper: '#f7f3ff', surface: '#ffffff', surface2: '#eee6ff', line: '#ddd0f7', mapBg: '#e8e0f5' } },
    { id: 'citrus', label: 'Citrus', icon: '🍊', aD: '#ffc44d', aS: '#ffd87b', aL: '#e07b13', aX: '#b85f08', sD: '#ff8e6e', sL: '#c9532e', gold: '#ffe08a', onDark: '#1a170f',
      dark: { paper: '#1a170f', surface: '#27220f', surface2: '#352d14', line: '#4e4320', mapBg: '#1c180f' },
      light: { paper: '#fff9e9', surface: '#fffdf5', surface2: '#f8edcc', line: '#ecdcae', mapBg: '#f3ead2' } },
    { id: 'rose', label: 'Rose', icon: '🌸', aD: '#ff8fb1', aS: '#ffabc6', aL: '#d64f7e', aX: '#ad3260', sD: '#ffc0a8', sL: '#c46d4f', gold: '#ffcf8a',
      dark: { paper: '#1d1219', surface: '#2a1c25', surface2: '#382632', line: '#523a48', mapBg: '#20141b' },
      light: { paper: '#fff2f5', surface: '#ffffff', surface2: '#fbe3ea', line: '#f0ccd8', mapBg: '#f4e2e8' } },
    { id: 'coffee', label: 'Coffee', icon: '☕', aD: '#d9a06b', aS: '#e6b98e', aL: '#9c6237', aX: '#7a4828', sD: '#a8c49c', sL: '#5c7b52', gold: '#e8c27a',
      dark: { paper: '#171310', surface: '#231d18', surface2: '#302820', line: '#4a3d31', mapBg: '#191510' },
      light: { paper: '#faf5ec', surface: '#fffdf8', surface2: '#f0e6d5', line: '#e2d2ba', mapBg: '#eae0cf' } },
    { id: 'slate', label: 'Slate', icon: '🪨', aD: '#9bb8c9', aS: '#b8ced9', aL: '#3f6d85', aX: '#2d5268', sD: '#78c1c9', sL: '#2a7c86', gold: '#d7bb7c',
      dark: { paper: '#11171b', surface: '#1a242a', surface2: '#253139', line: '#3b4b54', mapBg: '#131a1f' },
      light: { paper: '#f2f5f7', surface: '#ffffff', surface2: '#e5ebef', line: '#d2dce2', mapBg: '#e0e8ed' } },
    { id: 'aurora', label: 'Aurora', icon: '🌌', aD: '#8fd8ff', aS: '#b5e7ff', aL: '#2f7fb5', aX: '#1e5d8a', sD: '#ad8cff', sL: '#7451c7', gold: '#ffd166',
      dark: { paper: '#0e1720', surface: '#16232f', surface2: '#20303e', line: '#344a5a', mapBg: '#101b25' },
      light: { paper: '#f0f7fc', surface: '#ffffff', surface2: '#e2eef7', line: '#ccdfec', mapBg: '#deeaf4' } }
  ];

  const BASEMAPS = [
    { id: 'dark', label: 'Dark', icon: '🌙', sub: 'Low-light city map',
      swatch: 'linear-gradient(135deg,#263238,#0f1b21)',
      base: 'Canvas/World_Dark_Gray_Base', labels: 'Canvas/World_Dark_Gray_Reference', labelsOn: true, maxNative: 16 },
    { id: 'street', label: 'Street', icon: '🗺️', sub: 'Classic colorful map',
      swatch: 'linear-gradient(135deg,#f2ead9,#c9dfc2 55%,#f4b39d)',
      base: 'World_Street_Map', labels: null, labelsOn: false, maxNative: 19 },
    { id: 'satellite', label: 'Satellite', icon: '🛰️', sub: 'Aerial imagery',
      swatch: 'linear-gradient(135deg,#2f5b45,#829b6a 55%,#456b8a)',
      base: 'World_Imagery', labels: 'Reference/World_Boundaries_and_Places', labelsOn: true, maxNative: 19 },
    { id: 'topo', label: 'Topo', icon: '⛰️', sub: 'Terrain and trails',
      swatch: 'linear-gradient(135deg,#e7e2cd,#b9c9a4 55%,#8aa8bd)',
      base: 'World_Topo_Map', labels: null, labelsOn: false, maxNative: 19 },
    { id: 'light', label: 'Light', icon: '☀️', sub: 'Minimal and clean',
      swatch: 'linear-gradient(135deg,#ffffff,#e8edf0)',
      base: 'Canvas/World_Light_Gray_Base', labels: 'Canvas/World_Light_Gray_Reference', labelsOn: true, maxNative: 16 }
  ];
  const ESRI_ATTRIB = 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> and its data contributors';

  function readPref(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : v; }
    catch (_) { return fallback; }
  }
  function readJSONPref(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (_) { return fallback; }
  }
  function savePref(key, value) {
    try { localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value)); }
    catch (_) { /* storage unavailable — preferences still apply this session */ }
  }
  const familyPref = readPref('tampa-fun-theme-family', 'coral');
  const modePref = readPref('tampa-fun-theme-mode', 'dark');
  const basemapPref = readPref('tampa-fun-basemap', 'dark');
  const defaultBasemap = BASEMAPS.find((b) => b.id === basemapPref) || BASEMAPS[0];
  const overlayPref = readJSONPref('tampa-fun-overlays', null);

  const state = {
    q: '',
    categories: new Set(),
    minRating: 0,
    price: 0,
    maxDistance: 0,
    openNow: false,
    savedOnly: false,
    type: 'all',
    sort: 'recommended',
    selectedId: null,
    view: 'split',
    filtersUserSet: false,
    userOnly: false,
    userItems: readJSONPref('tampa-fun-user-items', []),
    favorites: new Set(readSaved()),
    themeFamily: THEME_FAMILIES.some((t) => t.id === familyPref) ? familyPref : 'coral',
    themeMode: modePref === 'light' ? 'light' : 'dark',
    basemap: defaultBasemap.id,
    overlays: overlayPref && typeof overlayPref === 'object'
      ? { labels: !!overlayPref.labels, roads: !!overlayPref.roads }
      : { labels: defaultBasemap.labelsOn, roads: false }
  };

  // ---------------- Utilities ----------------
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function readSaved() {
    try {
      const raw = localStorage.getItem('tampa-fun-saved');
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function writeSaved() {
    try { localStorage.setItem('tampa-fun-saved', JSON.stringify([...state.favorites])); }
    catch (_) { /* private mode or file:// restrictions — favorites still work this session */ }
  }

  function haversineMiles(a, b) {
    const R = 3958.8;
    const dLat = (b[0] - a[0]) * Math.PI / 180;
    const dLng = (b[1] - a[1]) * Math.PI / 180;
    const s = Math.sin(dLat / 2) ** 2 +
      Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(s));
  }

  function parseHours(str) {
    if (!str || /closed/i.test(str)) return [];
    return str.split(',').map((part) => {
      const m = part.trim().match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
      if (!m) return null;
      return { open: (+m[1] * 60) + (+m[2]), close: (+m[3] * 60) + (+m[4]) };
    }).filter(Boolean);
  }

  function isOpenNow(place) {
    if (!place || !place.hours) return false;
    const now = new Date();
    let minutes = now.getHours() * 60 + now.getMinutes();
    const ranges = parseHours(place.hours[DAY_KEYS[now.getDay()]]);
    return ranges.some((r) => {
      const close = r.close <= r.open ? r.close + 1440 : r.close;
      const t = minutes < 360 ? minutes + 1440 : minutes;
      return t >= r.open && t < close;
    });
  }

  function clock12(hour, minute) {
    const h = hour % 24;
    const suffix = h >= 12 ? 'pm' : 'am';
    const shown = h % 12 === 0 ? 12 : h % 12;
    return minute ? `${shown}:${String(minute).padStart(2, '0')}${suffix}` : `${shown}${suffix}`;
  }

  function prettyHours(str) {
    if (!str || /closed/i.test(str)) return 'Closed';
    return str.split(',').map((part) => {
      const m = part.trim().match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
      if (!m) return part.trim();
      return `${clock12(+m[1], +m[2])} – ${clock12(+m[3], +m[4])}`;
    }).join(', ');
  }

  function eventDate(ev) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (ev.date instanceof Date) return new Date(ev.date.getTime());
    if (ev.date) {
      const [y, m, d] = ev.date.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
    const d = new Date(today);
    if (ev.weekday != null) {
      const delta = (ev.weekday - today.getDay() + 7) % 7 || 7;
      d.setDate(d.getDate() + delta);
    } else {
      d.setDate(d.getDate() + (ev.dayOffset || 0));
    }
    return d;
  }

  function eventStart(ev) {
    const d = eventDate(ev);
    const [h, m] = (ev.time || '19:00').split(':').map(Number);
    d.setHours(h, m, 0, 0);
    return d;
  }

  function eventEnd(ev) {
    const m = String(ev.duration || '2 hours').match(/(\d+)/);
    const minutes = m ? (+m[1] * (/hour/i.test(ev.duration) ? 60 : 1)) : 120;
    return new Date(eventStart(ev).getTime() + minutes * 60000);
  }

  function priceLabel(p) { return p > 0 ? '$'.repeat(p) : '—'; }
  function ratingText(item) { return item.rating ? item.rating.toFixed(1) : 'New'; }
  function hoursKnown(place) { return !!(place && place.hours); }
  function prettyTime(value) {
    const m = String(value || '').match(/^(\d{1,2}):(\d{2})/);
    return m ? clock12(+m[1], +m[2]) : (value || '');
  }
  function webSearchUrl(item) {
    return 'https://www.google.com/search?q=' +
      encodeURIComponent(`${item.name} ${item.neighborhood || ''} Tampa Bay`);
  }
  function distanceOf(item) {
    if (item.distance == null) item.distance = haversineMiles(D.center, [item.lat, item.lng]);
    return item.distance;
  }
  function venueOf(item) { return item.kind === 'event' ? (placeById[item.placeId] || item) : item; }

  // ---------------- Build unified item list ----------------
  let items = [];
  let itemById = {};

  function buildItems() {
    const userItems = (Array.isArray(state.userItems) ? state.userItems : []).filter((u) =>
      u && u.id && u.name && u.category && Number.isFinite(+u.lat) && Number.isFinite(+u.lng));
    items = [
      ...D.places.map((p) => ({ ...p, kind: 'place', distance: haversineMiles(D.center, [p.lat, p.lng]) })),
      ...D.events.map((e) => {
        const venue = placeById[e.placeId] || {};
        return {
          ...venue, ...e, kind: 'event', venueName: venue.name || 'Tampa area', date: eventDate(e),
          distance: Number.isFinite(+venue.lat) && Number.isFinite(+venue.lng)
            ? haversineMiles(D.center, [+venue.lat, +venue.lng]) : 0
        };
      }),
      ...userItems.map((u) => ({
        ...u,
        kind: u.kind === 'event' ? 'event' : 'place',
        lat: +u.lat,
        lng: +u.lng,
        rating: 0,
        reviews: 0,
        price: +u.price || 0,
        user: true,
        source: ['User submitted'],
        date: u.kind === 'event' ? eventDate(u) : undefined
      }))
    ];
    itemById = Object.fromEntries(items.map((i) => [i.id, i]));
  }

  function saveUserItems() {
    savePref('tampa-fun-user-items', state.userItems);
  }
  buildItems();

  // ---------------- Filtering & sorting ----------------
  function visibleItems() {
    const q = state.q.trim().toLowerCase();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const result = items.filter((item) => {
      if (item.closed) return false;
      if (item.kind === 'event' && item.date && item.date < today) return false;
      if (state.type !== 'all' && item.kind !== state.type) return false;
      if (state.categories.size && !state.categories.has(item.category)) return false;
      if (item.rating < state.minRating) return false;
      if (state.price && item.price > state.price) return false;
      if (state.maxDistance && distanceOf(item) > state.maxDistance) return false;
      if (state.openNow && !isOpenNow(venueOf(item))) return false;
      if (state.savedOnly && !state.favorites.has(item.id)) return false;
      if (state.userOnly && !item.user) return false;
      if (q) {
        const cat = catById[item.category];
        const blob = [item.name, item.venueName, cat && cat.label, item.neighborhood,
          item.address, item.description, (item.tags || []).join(' ')].join(' ').toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    const byRating = (a, b) => b.rating - a.rating || b.reviews - a.reviews;
    switch (state.sort) {
      case 'rating': result.sort(byRating); break;
      case 'reviews': result.sort((a, b) => b.reviews - a.reviews); break;
      case 'distance': result.sort((a, b) => distanceOf(a) - distanceOf(b)); break;
      case 'price-low': result.sort((a, b) => a.price - b.price || byRating(a, b)); break;
      case 'price-high': result.sort((a, b) => b.price - a.price || byRating(a, b)); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'upcoming':
        result.sort((a, b) => {
          const ad = a.date ? a.date.getTime() : Infinity;
          const bd = b.date ? b.date.getTime() : Infinity;
          return ad - bd || byRating(a, b);
        });
        break;
      default:
        result.sort((a, b) => {
          const score = (i) => (i.featured ? 12 : 0) + i.rating + Math.log10(i.reviews + 1) +
            (i.kind === 'event' && i.dayOffset <= 3 ? 4 : 0);
          return score(b) - score(a);
        });
    }
    return result;
  }

  // ---------------- Cards ----------------
  function todayHoursLabel(place) {
    if (!place || !place.hours) return 'Hours n/a';
    return prettyHours(place.hours[DAY_KEYS[new Date().getDay()]]);
  }

  function cardHTML(item) {
    const cat = catById[item.category] || { label: 'Activity', icon: '★', color: '#0a8d8b' };
    const isEvent = item.kind === 'event';
    const open = isOpenNow(venueOf(item));
    const saved = state.favorites.has(item.id);
    const date = isEvent ? eventDate(item) : null;
    const dateBadge = isEvent
      ? `<div class="event-date"><span class="m">${esc(date.toLocaleDateString('en-US', { month: 'short' }))}</span><span class="d">${date.getDate()}</span></div>`
      : `<div class="card-icon" aria-hidden="true">${esc(cat.icon)}</div>`;

    // The three essentials every header should answer: what, when and where.
    const what = cat.label;
    const when = isEvent
      ? `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${prettyTime(item.time)}`
      : todayHoursLabel(item);
    const where = isEvent
      ? item.venueName
      : `${item.neighborhood} · ${distanceOf(item).toFixed(1)} mi`;
    const flags = [...new Set([...(venueOf(item).flags || []), ...(item.flags || [])])];
    const meta = `
      ${item.user ? '<span class="user-badge">✍ Yours</span>' : ''}
      <span class="meta-item" title="What: ${esc(what)}"><span class="meta-icon" aria-hidden="true">🎯</span><span class="sr-only">What: </span>${esc(what)}</span>
      <span class="meta-item" title="When: ${esc(when)}"><span class="meta-icon" aria-hidden="true">🕒</span><span class="sr-only">When: </span>${esc(when)}</span>
      <span class="meta-item" title="Where: ${esc(where)}"><span class="meta-icon" aria-hidden="true">📍</span><span class="sr-only">Where: </span>${esc(where)}</span>`;
    const tags = (item.tags || []).slice(0, 2).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
    const rating = `<span class="rating${item.rating ? '' : ' unrated'}"><span class="star" aria-hidden="true">★</span>${ratingText(item)}${item.rating ? ` <span class="reviews">(${item.reviews})</span>` : ''}</span>`;

    return `<article class="card${isEvent ? ' is-event' : ''}${state.selectedId === item.id ? ' is-selected' : ''}"
        role="listitem" data-id="${esc(item.id)}" style="--cat:${esc(cat.color)}" tabindex="0"
        aria-label="${esc(item.name)}. What: ${esc(what)}. When: ${esc(when)}. Where: ${esc(where)}.">
      ${dateBadge}
      <div class="card-body">
        <div class="card-title"><h3>${esc(item.name)}</h3></div>
        ${flags.length ? `<div class="flag-badges">${flags.slice(0, 2).map((f) => `<span class="flag-badge">⚠ ${esc(f)}</span>`).join('')}</div>` : ''}
        <div class="card-meta">${meta}</div>
        <p class="card-desc">${esc(item.description)}</p>
        <div class="card-tags">${tags}</div>
      </div>
      <div class="card-side">
        ${rating}
        <span class="price">${esc(priceLabel(item.price))}</span>
        <span class="open-pill ${!item.hours ? 'unknown' : (open ? 'yes' : 'no')}">${!item.hours ? 'Hours n/a' : (open ? 'Open now' : 'Closed')}</span>
      </div>
      <button class="card-search" type="button" data-search-id="${esc(item.id)}"
        title="Google search this listing" aria-label="Google search ${esc(item.name)}">🔎</button>
      <button class="save-btn" type="button" data-save="${esc(item.id)}" aria-pressed="${saved}"
        aria-label="${saved ? 'Remove' : 'Save'} ${esc(item.name)} ${saved ? 'from' : 'to'} saved">${saved ? '♥' : '♡'}</button>
    </article>`;
  }

  function renderList(list) {
    const host = el('results');
    const plural = list.length === 1 ? 'result' : 'results';
    el('result-count').textContent = `${list.length} ${plural}`;
    el('results-title').textContent = state.userOnly
      ? 'Your submissions'
      : (state.savedOnly ? 'Saved activities' : 'Things to do');

    if (!list.length) {
      host.innerHTML = `<div class="empty"><span class="empty-icon" aria-hidden="true">🗺️</span>
        <h2>No activities found</h2><p>Try clearing a filter or searching for something else.</p>
        <button class="btn primary" type="button" id="empty-reset">Reset filters</button></div>`;
      return;
    }
    host.innerHTML = list.map(cardHTML).join('');
  }

  // ---------------- Map ----------------
  let map = null;
  let markers = new Map();
  let markerDefs = [];
  let activeMarkerId = null;
  let markerSignature = '';
  let markerGroup = null;
  let tileLayers = [];
  let tileErrors = 0;

  function iconHTML(item, active) {
    const cat = catById[item.category] || { icon: '★', color: '#0a8d8b' };
    return `<div class="pin${item.kind === 'event' ? ' is-event' : ''}${active ? ' is-active' : ''}" style="--pin:${esc(cat.color)}">
      <div class="pin-shape"><span class="pin-icon">${esc(cat.icon)}</span></div>
      ${item.rating ? `<span class="pin-score">${item.rating.toFixed(1)}</span>` : ''}</div>`;
  }

  function makeIcon(item) {
    return L.divIcon({
      className: '',
      html: iconHTML(item, state.selectedId === item.id),
      iconSize: [42, 50],
      iconAnchor: [21, 47],
      popupAnchor: [0, -42]
    });
  }

  // Only listings at the exact same coordinates share a numbered pin.
  function makeGroupIcon(items) {
    const cat = catById[items[0].category] || { icon: '★', color: '#0a8d8b' };
    const active = items.some((i) => i.id === state.selectedId);
    return L.divIcon({
      className: '',
      html: `<div class="pin is-group${active ? ' is-active' : ''}" style="--pin:${esc(cat.color)}">
        <div class="pin-shape"><span class="pin-icon">${esc(cat.icon)}</span></div>
        <span class="pin-score">${items.length}</span></div>`,
      iconSize: [42, 50],
      iconAnchor: [21, 47],
      popupAnchor: [0, -42]
    });
  }

  function popupHTML(item) {
    const cat = catById[item.category] || { label: 'Activity', color: '#0a8d8b' };
    const when = item.kind === 'event'
      ? `${esc(eventDate(item).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }))} · ${esc(item.time)}`
      : `${esc(item.neighborhood)} · ${distanceOf(item).toFixed(1)} mi`;
    return `<div class="popup-cat" style="color:${esc(cat.color)}">${item.kind === 'event' ? 'UPCOMING EVENT · ' : ''}${esc(cat.label)}</div>
      <span class="popup-title">${esc(item.name)}</span>
      <div class="popup-meta">★ ${ratingText(item)}${item.rating ? ` (${item.reviews})` : ''} · ${esc(priceLabel(item.price))}<br>${when}</div>
      <button class="popup-btn" type="button" data-popup-id="${esc(item.id)}">View details →</button>`;
  }

  function groupPopupHTML(items) {
    return `<div class="popup-cat">${items.length} listings at this exact location</div>
      <div class="popup-item-list">${items.map((i) =>
        `<button class="popup-item" type="button" data-popup-id="${esc(i.id)}">${esc(i.name)}</button>`).join('')}</div>`;
  }

  function initMap() {
    if (typeof L === 'undefined') {
      const note = el('tile-note');
      note.hidden = false;
      note.textContent = 'The map library could not load. Check your connection — filters and the list view still work.';
      return;
    }
    map = L.map('map', { zoomControl: true, preferCanvas: false, maxZoom: 19 }).setView(D.center, D.homeZoom || 12);
    applyBasemap();
    map.on('click', deselect);
    map.on('popupopen', (e) => {
      const root = e.popup.getElement();
      if (!root) return;
      root.querySelectorAll('[data-popup-id]').forEach((btn) => {
        btn.addEventListener('click', () => select(btn.dataset.popupId, { pan: false }));
      });
    });
    setTimeout(() => map.invalidateSize(), 80);
  }

  function watchTileErrors(layer) {
    layer.on('load', () => { el('tile-note').hidden = true; });
    layer.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors === 4) {
        const note = el('tile-note');
        note.hidden = false;
        note.textContent = 'Map tiles need an internet connection. Filters, saved places and the list view still work offline.';
      }
    });
  }

  function applyBasemap() {
    const cfg = BASEMAPS.find((b) => b.id === state.basemap) || BASEMAPS[0];
    document.querySelectorAll('[data-basemap-option]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.basemapOption === cfg.id)));
    el('overlay-labels').checked = !!state.overlays.labels;
    el('overlay-roads').checked = !!state.overlays.roads;
    el('overlay-labels').disabled = !cfg.labels;
    savePref('tampa-fun-basemap', cfg.id);
    savePref('tampa-fun-overlays', state.overlays);
    if (!map) return;

    tileLayers.forEach((layer) => map.removeLayer(layer));
    tileLayers = [];
    const addLayer = (path, opacity = 1, maxNativeZoom = 19) => {
      const layer = L.tileLayer(
        `https://server.arcgisonline.com/ArcGIS/rest/services/${path}/MapServer/tile/{z}/{y}/{x}`,
        {
          maxZoom: 19,
          // Zoom past the provider's cache by scaling real tiles; Esri otherwise
          // returns a grey "Map data not yet available" placeholder image.
          maxNativeZoom,
          attribution: ESRI_ATTRIB,
          opacity
        }
      );
      watchTileErrors(layer);
      layer.addTo(map);
      tileLayers.push(layer);
    };

    const native = cfg.maxNative || 19;
    addLayer(cfg.base, 1, native);
    if (state.overlays.labels && cfg.labels) addLayer(cfg.labels, 1, Math.min(native, 16));
    if (state.overlays.roads) addLayer('Reference/World_Transportation', 0.62, 19);
  }

  function renderMarkers(list) {
    if (!map) return;
    if (markerGroup) map.removeLayer(markerGroup);
    markers.clear();
    markerDefs = [];
    markerGroup = L.featureGroup();

    const groups = new Map();
    list.forEach((item) => {
      const key = `${Number(item.lat).toFixed(5)},${Number(item.lng).toFixed(5)}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    groups.forEach((items) => {
      const first = items[0];
      const grouped = items.length > 1;
      const marker = L.marker([first.lat, first.lng], {
        icon: grouped ? makeGroupIcon(items) : makeIcon(first),
        title: grouped ? `${items.length} activities at this location` : first.name,
        alt: grouped ? `${items.length} activities` : first.name,
        keyboard: true,
        riseOnHover: true,
        zIndexOffset: grouped ? 1000 : 0
      });
      marker.bindPopup(grouped ? groupPopupHTML(items) : popupHTML(first), { maxWidth: 260, closeButton: true });
      marker.on('click', () => select(first.id, { fromMap: true }));
      items.forEach((item) => markers.set(item.id, marker));
      markerDefs.push({ marker, items, grouped });
      markerGroup.addLayer(marker);
    });
    map.addLayer(markerGroup);
    activeMarkerId = state.selectedId;
  }

  // Only repaint the marker that lost focus and the one that gained it.
  // Repainting all ~300 icons on every selection was the main jank source.
  function updateActiveMarkerIcons() {
    const ids = [activeMarkerId, state.selectedId].filter(Boolean);
    const seen = new Set();
    ids.forEach((id) => {
      const marker = markers.get(id);
      if (!marker || seen.has(marker)) return;
      seen.add(marker);
      const def = markerDefs.find((d) => d.marker === marker);
      if (def) marker.setIcon(def.grouped ? makeGroupIcon(def.items) : makeIcon(def.items[0]));
    });
    activeMarkerId = state.selectedId;
  }

  function fitResults() {
    if (!map) return;
    if (markerGroup && markerGroup.getLayers().length) {
      map.fitBounds(markerGroup.getBounds(), { padding: [46, 46], maxZoom: 14, animate: true });
    } else {
      map.setView(D.center, D.homeZoom || 12);
    }
  }

  // ---------------- Detail panel ----------------
  function detailHTML(item) {
    const cat = catById[item.category] || { label: 'Activity', icon: '★', color: '#0a8d8b' };
    const venue = venueOf(item);
    const isEvent = item.kind === 'event';
    const open = isOpenNow(venue);
    const saved = state.favorites.has(item.id);
    const phoneHref = 'tel:' + String(venue.phone || '').replace(/[^\d+]/g, '');
    const directions = 'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent(item.name + ', ' + item.address);
    const website = item.website || venue.website;
    const webSearch = webSearchUrl(item);
    const source = (item.source || venue.source || [])[0];
    const note = item.note || venue.note;
    const booking = item.booking || venue.booking;
    const flags = [...new Set([...(venue.flags || []), ...(item.flags || [])])];
    const today = DAY_KEYS[new Date().getDay()];

    const hours = hoursKnown(venue)
      ? `<div class="hours-grid">${DAY_KEYS.map((key, i) => `<div><span class="day ${key === today ? 'today' : ''}">${DAY_NAMES[i].slice(0, 3)}</span>
          <span class="${/closed/i.test(venue.hours[key]) ? 'closed' : ''}">${esc(prettyHours(venue.hours[key]))}</span></div>`).join('')}</div>
          ${venue.hoursNote ? `<p class="detail-sub" style="margin:8px 0 0">${esc(venue.hoursNote)}</p>` : ''}`
      : '<p class="detail-sub">Hours not published — check the official site before going.</p>';

    const eventRows = isEvent ? `
      <div class="info-row"><span class="ico" aria-hidden="true">📅</span><span>${esc(eventDate(item).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }))}</span></div>
      <div class="info-row"><span class="ico" aria-hidden="true">🕗</span><span>${esc(prettyTime(item.time))}${item.duration ? ' · ' + esc(item.duration) : ''}${item.recurring ? ' · ' + esc(item.recurring) : ''}</span></div>
      <div class="info-row"><span class="ico" aria-hidden="true">📍</span><span>Hosted at ${esc(item.venueName)}</span></div>` : '';

    return `<div class="detail-hero" style="--cat:${esc(cat.color)}">
        <span class="hero-icon" aria-hidden="true">${esc(cat.icon)}</span>
        <span class="hero-cat">${esc(cat.label)}</span>
      </div>
      <h2 id="detail-title">${esc(item.name)}</h2>
      <p class="detail-sub">${esc(item.neighborhood)} · ${distanceOf(item).toFixed(1)} mi from central Tampa${isEvent ? ' · Upcoming event' : ''}</p>
      <div class="rating-line">
        <span class="rating${item.rating ? '' : ' unrated'}"><span class="star" aria-hidden="true">★</span> ${ratingText(item)}${item.rating ? ` <span class="reviews">(${item.reviews} reviews)</span>` : ' <span class="reviews">not yet rated</span>'}</span>
        <span>·</span><span>${item.price ? esc(priceLabel(item.price)) : 'Price n/a'}</span>
        <span>·</span><span class="open-pill ${!item.hours ? 'unknown' : (open ? 'yes' : 'no')}">${!item.hours ? 'Hours n/a' : (open ? 'Open now' : 'Closed now')}</span>
      </div>
      <p class="desc">${esc(item.description)}</p>
      <div class="detail-actions">
        <a class="btn primary" href="${esc(directions)}" target="_blank" rel="noopener">↗ Directions</a>
        <button class="btn" type="button" data-detail-save aria-pressed="${saved}">${saved ? '♥ Saved' : '♡ Save'}</button>
        <button class="btn" type="button" data-detail-copy>🔗 Copy link</button>
        ${website ? `<a class="btn" href="${esc(website)}" target="_blank" rel="noopener">↗ Official site</a>` : ''}
        ${booking ? `<a class="btn" href="${esc(booking)}" target="_blank" rel="noopener" title="Complete booking, registration or waiver on the provider’s website">↗ Book / register</a>` : ''}
        <a class="btn" href="${esc(webSearch)}" target="_blank" rel="noopener" title="Check whether this place still exists if the site is stale">🔎 Google search</a>
        ${source && source !== website ? `<a class="btn" href="${esc(source)}" target="_blank" rel="noopener">📄 Source</a>` : ''}
        ${isEvent ? '<button class="btn" type="button" data-detail-ics>＋ Add to calendar</button>' : ''}
        ${item.user ? '<button class="btn danger" type="button" data-detail-delete>🗑 Delete mine</button>' : ''}
      </div>
      ${flags.length ? `<section class="detail-section">
        <h3>Before you go</h3>
        <div class="flag-badges">${flags.map((f) => `<span class="flag-badge">⚠ ${esc(f)}</span>`).join('')}</div>
        <p class="detail-sub" style="margin:9px 0 0">Use the Book / register button above for the provider’s own booking or waiver page. If a link looks out of date, Google search it to check the venue still exists.</p>
      </section>` : ''}
      <section class="detail-section">
        <h3>${isEvent ? 'Event details' : 'Location'}</h3>
        ${eventRows}
        <div class="info-row"><span class="ico" aria-hidden="true">📍</span><span>${esc(item.address)}</span></div>
        ${venue.phone ? `<div class="info-row"><span class="ico" aria-hidden="true">☎</span><a href="${esc(phoneHref)}">${esc(venue.phone)}</a></div>` : ''}
      </section>
      <section class="detail-section">
        <h3>${isEvent ? 'Venue hours' : 'Hours'}</h3>
        ${hours}
      </section>
      <section class="detail-section">
        <h3>Good to know</h3>
        ${note ? `<p class="detail-sub" style="margin:0 0 9px">${esc(note)}</p>` : ''}
        <div class="detail-tags">${(item.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </section>`;
  }

  function openDetail(item) {
    el('detail-content').innerHTML = detailHTML(item);
    el('detail').hidden = false;
    el('detail-backdrop').hidden = false;
    document.body.style.overflow = 'hidden';
    el('detail-close').focus();
  }

  function closeDetail() {
    el('detail').hidden = true;
    el('detail-backdrop').hidden = true;
    document.body.style.overflow = '';
  }

  // ---------------- Selection ----------------
  function select(id, opts = {}) {
    const item = itemById[id];
    if (!item) return;
    state.selectedId = id;
    document.querySelectorAll('.card').forEach((c) => c.classList.toggle('is-selected', c.dataset.id === id));
    updateActiveMarkerIcons();
    openDetail(item);

    if (map && opts.fromMap !== true && opts.pan !== false) {
      const marker = markers.get(id);
      if (marker && markerGroup && typeof markerGroup.zoomToShowLayer === 'function') {
        markerGroup.zoomToShowLayer(marker, () => marker.openPopup());
      } else if (marker) {
        map.panTo([item.lat, item.lng], { animate: true });
        marker.openPopup();
      }
    }
    if (opts.fromList) {
      const card = document.querySelector(`.card[data-id="${CSS.escape(id)}"]`);
      if (card) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    if (!opts.noHash) {
      try { history.replaceState(null, '', '#item/' + encodeURIComponent(id)); } catch (_) { /* file:// */ }
    }
  }

  function deselect() {
    state.selectedId = null;
    document.querySelectorAll('.card.is-selected').forEach((c) => c.classList.remove('is-selected'));
    updateActiveMarkerIcons();
    closeDetail();
    if (map) map.closePopup();
    if (location.hash.startsWith('#item/')) {
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) { /* ignore */ }
    }
  }

  // ---------------- Rendering pipeline ----------------
  function activeFilterCount() {
    return state.categories.size + (state.minRating ? 1 : 0) + (state.price ? 1 : 0) +
      (state.maxDistance ? 1 : 0) + (state.openNow ? 1 : 0) + (state.savedOnly ? 1 : 0) +
      (state.userOnly ? 1 : 0) + (state.type !== 'all' ? 1 : 0) + (state.q.trim() ? 1 : 0);
  }

  function syncFilterUI() {
    document.querySelectorAll('#category-chips .chip').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(
        chip.dataset.cat ? state.categories.has(chip.dataset.cat) : state.categories.size === 0
      ));
    });
    document.querySelectorAll('#type-tabs button').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.type === state.type)));
    document.querySelectorAll('.legend-item').forEach((b) =>
      b.setAttribute('aria-pressed', String(state.categories.has(b.dataset.cat))));
    el('open-now').checked = state.openNow;
    el('min-rating').value = String(state.minRating);
    el('price').value = String(state.price);
    el('distance').value = String(state.maxDistance);
    el('sort').value = state.sort;
    el('saved-toggle').setAttribute('aria-pressed', String(state.savedOnly));
    el('saved-count').textContent = String(state.favorites.size);
    el('user-toggle').setAttribute('aria-pressed', String(state.userOnly));
    el('user-count').textContent = String(state.userItems.length);
    const count = activeFilterCount();
    el('active-filter-count').hidden = count === 0;
    el('active-filter-count').textContent = String(count);
  }

  function render() {
    const list = visibleItems();
    renderList(list);
    // Sorting changes the card order but not the pins — skip the expensive
    // teardown/rebuild of hundreds of Leaflet markers in that case.
    const signature = list.map((i) => i.id).join('|');
    if (signature !== markerSignature) {
      renderMarkers(list);
      if (map) markerSignature = signature;
    }
    syncFilterUI();
    return list;
  }

  // ---------------- Toast & favorites ----------------
  let toastTimer;
  function toast(message) {
    const node = el('toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2200);
  }

  function toggleSave(id) {
    const item = itemById[id];
    if (!item) return;
    const isSaved = state.favorites.has(id);
    if (isSaved) state.favorites.delete(id);
    else state.favorites.add(id);
    writeSaved();

    document.querySelectorAll(`[data-save="${CSS.escape(id)}"]`).forEach((b) => {
      b.setAttribute('aria-pressed', String(!isSaved));
      b.textContent = isSaved ? '♡' : '♥';
      b.setAttribute('aria-label', `${!isSaved ? 'Remove' : 'Save'} ${item.name} ${!isSaved ? 'from' : 'to'} saved`);
    });
    const detailSave = el('detail-content').querySelector('[data-detail-save]');
    if (detailSave && state.selectedId === id) {
      detailSave.setAttribute('aria-pressed', String(!isSaved));
      detailSave.textContent = isSaved ? '♡ Save' : '♥ Saved';
    }
    syncFilterUI();
    if (state.savedOnly) render();
    toast(isSaved ? `Removed ${item.name} from saved` : `Saved ${item.name}`);
  }

  // ---------------- Calendar (.ics) ----------------
  function icsStamp(d) {
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  }

  function addToCalendar(item) {
    const lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tampa Fun//Demo//EN',
      'BEGIN:VEVENT',
      `UID:${item.id}@tampa-fun.local`,
      `DTSTAMP:${icsStamp(new Date())}`,
      `DTSTART:${icsStamp(eventStart(item))}`,
      `DTEND:${icsStamp(eventEnd(item))}`,
      `SUMMARY:${item.name.replace(/([,;\\])/g, '\\$1')}`,
      `LOCATION:${(item.venueName + ', ' + item.address).replace(/([,;\\])/g, '\\$1')}`,
      `DESCRIPTION:${item.description.replace(/([,;\\])/g, '\\$1')}`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([lines], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = item.name.replace(/[^\w-]+/g, '-').toLowerCase() + '.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Calendar event downloaded');
  }

  // ---------------- Appearance & map layers ----------------
  function rgba(hex, alpha) {
    const raw = hex.replace('#', '');
    const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw;
    const n = parseInt(full, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function swatchFor(family) {
    const darkSurface = (family.dark && family.dark.surface) || DARK_BASE.surface;
    const lightSurface = (family.light && family.light.surface) || LIGHT_BASE.surface;
    return `linear-gradient(135deg, ${darkSurface} 0 46%, ${family.aD} 46% 54%, ${lightSurface} 54% 100%)`;
  }

  function buildPickers() {
    el('sub-category').innerHTML = D.categories.map((c) =>
      `<option value="${esc(c.id)}">${esc(c.icon)} ${esc(c.label)}</option>`).join('');
    el('theme-options').innerHTML = THEME_FAMILIES.map((f) => `
      <button class="theme-option" type="button" data-theme-option="${esc(f.id)}" aria-pressed="false"
        title="${esc(f.label)} — available in dark and light mode">
        <span class="swatch" style="--swatch:${esc(swatchFor(f))}" aria-hidden="true"></span>
        <span class="name">${esc(f.icon)} ${esc(f.label)}<span class="tick" aria-hidden="true">✓</span></span>
      </button>`).join('');

    el('basemap-options').innerHTML = BASEMAPS.map((b) => `
      <button class="basemap-option" type="button" data-basemap-option="${esc(b.id)}" aria-pressed="false">
        <span class="swatch" style="--swatch:${esc(b.swatch)}" aria-hidden="true"></span>
        <span class="name">${esc(b.icon)} ${esc(b.label)}<span class="tick" aria-hidden="true">✓</span></span>
        <span class="sub">${esc(b.sub)}</span>
      </button>`).join('');
  }

  function applyTheme() {
    const family = THEME_FAMILIES.find((f) => f.id === state.themeFamily) || THEME_FAMILIES[0];
    const mode = state.themeMode;
    const base = mode === 'dark' ? DARK_BASE : LIGHT_BASE;
    const pal = { ...base, ...(family[mode] || {}) };
    const root = document.documentElement;
    const set = (name, value) => root.style.setProperty(name, value);

    root.setAttribute('data-theme', mode);
    set('--ink', pal.ink);
    set('--ink-soft', pal.inkSoft);
    set('--muted', pal.muted);
    set('--paper', pal.paper);
    set('--surface', pal.surface);
    set('--surface-2', pal.surface2);
    set('--line', pal.line);
    set('--coral', mode === 'dark' ? family.aD : family.aL);
    set('--coral-dark', mode === 'dark' ? family.aS : family.aX);
    set('--teal', mode === 'dark' ? family.sD : family.sL);
    set('--gold', family.gold);
    set('--on-accent', mode === 'dark' ? (family.onDark || '#14252b') : '#ffffff');
    set('--accent-tint', rgba(mode === 'dark' ? family.aD : family.aL, mode === 'dark' ? .17 : .10));
    set('--track', pal.track);
    set('--good-bg', mode === 'dark' ? 'rgba(80,200,150,.16)' : '#e3f5ee');
    set('--good-fg', mode === 'dark' ? '#79e2b5' : '#16724f');
    set('--bad-bg', mode === 'dark' ? 'rgba(255,135,120,.13)' : '#f4ecea');
    set('--bad-fg', mode === 'dark' ? '#ffab9c' : '#9a4c40');
    set('--save-idle', pal.muted);
    set('--map-bg', pal.mapBg);
    set('--map-grid', pal.grid);
    set('--toast-bg', pal.ink);
    set('--toast-fg', mode === 'dark' ? '#10242a' : '#ffffff');
    set('--shadow', mode === 'dark' ? '0 10px 30px rgba(0,0,0,.38)' : '0 8px 28px rgba(20,48,57,.10)');
    set('--shadow-sm', mode === 'dark' ? '0 2px 12px rgba(0,0,0,.24)' : '0 2px 10px rgba(20,48,57,.08)');

    document.querySelectorAll('[data-theme-option]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.themeOption === family.id)));
    document.querySelectorAll('[data-mode]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    el('theme-icon').textContent = mode === 'dark' ? '🌙' : '☀️';
    el('theme-label').textContent = family.label;
    el('theme-toggle').title = `${family.label} · ${mode === 'dark' ? 'Dark' : 'Light'} theme (click to change)`;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = pal.paper;
    savePref('tampa-fun-theme-family', family.id);
    savePref('tampa-fun-theme-mode', mode);
  }

  function openSubmit() {
    closePopovers();
    el('submit-backdrop').hidden = false;
    el('submit-modal').hidden = false;
    setTimeout(() => el('sub-name').focus(), 30);
  }

  function closeSubmit() {
    el('submit-modal').hidden = true;
    el('submit-backdrop').hidden = true;
  }

  function closePopovers() {
    el('theme-menu').hidden = true;
    el('layers-menu').hidden = true;
    el('theme-toggle').setAttribute('aria-expanded', 'false');
    el('layers-toggle').setAttribute('aria-expanded', 'false');
  }

  function togglePopover(menuId, buttonId) {
    const menu = el(menuId);
    const button = el(buttonId);
    const shouldOpen = menu.hidden;
    closePopovers();
    if (shouldOpen) {
      menu.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    }
  }

  // ---------------- UI setup ----------------
  function setView(view) {
    state.view = view;
    document.body.dataset.view = view;
    document.querySelectorAll('[data-view-btn]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.viewBtn === view)));
    if (map) setTimeout(() => map.invalidateSize(), 60);
  }

  function buildChips() {
    const all = `<button class="chip" type="button" data-cat="" aria-pressed="true">All activities</button>`;
    const chips = D.categories.map((c) =>
      `<button class="chip" type="button" data-cat="${esc(c.id)}" aria-pressed="false" style="--cat:${esc(c.color)}">
        <span class="dot" aria-hidden="true"></span><span>${esc(c.icon)}</span>${esc(c.label)}</button>`).join('');
    el('category-chips').innerHTML = all + chips;

    el('legend').innerHTML = `<h2>Map key · ${D.categories.length} categories</h2><div class="legend-list">` +
      D.categories.map((c) => {
        const total = items.filter((i) => i.category === c.id).length;
        return `<button class="legend-item" type="button" data-cat="${esc(c.id)}" aria-pressed="false" style="--cat:${esc(c.color)}">
          <span class="dot" aria-hidden="true"></span><span>${esc(c.label)}</span><span class="count">${total}</span></button>`;
      }).join('') + '</div>';
  }

  let searchTimer;
  function setQuery(value, immediate) {
    state.q = value;
    ['search', 'search-side'].forEach((id) => { if (el(id)) el(id).value = value; });
    ['clear-search', 'clear-search-side'].forEach((id) => { if (el(id)) el(id).hidden = !value; });
    clearTimeout(searchTimer);
    if (immediate) render();
    else searchTimer = setTimeout(render, 160);
  }

  function clearFilters() {
    setQuery('', true);
    state.categories.clear();
    state.minRating = 0;
    state.price = 0;
    state.maxDistance = 0;
    state.openNow = false;
    state.savedOnly = false;
    state.type = 'all';
    state.sort = 'recommended';
    state.userOnly = false;
    render();
  }

  function bindEvents() {
    [['search', 'clear-search'], ['search-side', 'clear-search-side']].forEach(([inputId, clearId]) => {
      el(inputId).addEventListener('input', (e) => setQuery(e.target.value));
      el(clearId).addEventListener('click', () => {
        setQuery('', true);
        el(inputId).focus();
      });
    });

    el('category-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (!chip) return;
      const id = chip.dataset.cat;
      if (!id) state.categories.clear();
      else if (state.categories.has(id)) state.categories.delete(id);
      else state.categories.add(id);
      render();
    });
    el('legend').addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      if (state.categories.has(b.dataset.cat)) state.categories.delete(b.dataset.cat);
      else state.categories.add(b.dataset.cat);
      render();
    });
    el('type-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-type]');
      if (!b) return;
      state.type = b.dataset.type;
      render();
    });

    el('min-rating').addEventListener('change', (e) => { state.minRating = +e.target.value; render(); });
    el('price').addEventListener('change', (e) => { state.price = +e.target.value; render(); });
    el('distance').addEventListener('change', (e) => { state.maxDistance = +e.target.value; render(); });
    el('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
    el('open-now').addEventListener('change', (e) => { state.openNow = e.target.checked; render(); });
    el('saved-toggle').addEventListener('click', () => { state.savedOnly = !state.savedOnly; render(); });
    el('reset-filters').addEventListener('click', clearFilters);

    el('filters-toggle').addEventListener('click', () => {
      state.filtersUserSet = true;
      const open = el('filters-toggle').getAttribute('aria-expanded') === 'true';
      el('filters-toggle').setAttribute('aria-expanded', String(!open));
      el('filters-body').hidden = open;
    });
    if (window.matchMedia) {
      const narrow = window.matchMedia('(max-width: 900px)');
      const collapseForMobile = (e) => {
        if (e.matches && !state.filtersUserSet) {
          el('filters-toggle').setAttribute('aria-expanded', 'false');
          el('filters-body').hidden = true;
        }
      };
      if (narrow.addEventListener) narrow.addEventListener('change', collapseForMobile);
    }

    document.querySelectorAll('[data-view-btn]').forEach((b) =>
      b.addEventListener('click', () => setView(b.dataset.viewBtn)));
    el('map-peek').addEventListener('click', () => setView('map'));
    el('fit-all').addEventListener('click', fitResults);

    // Mobile bottom sheet: drag or tap the handle to reveal more of the list.
    const layout = document.querySelector('.layout');
    const handle = el('sheet-handle');
    const sheetVh = () => parseFloat(layout.style.getPropertyValue('--sheet-h')) || 50;
    const setSheetVh = (value) => {
      const v = Math.max(16, Math.min(90, value));
      layout.style.setProperty('--sheet-h', v + '%');
      handle.querySelector('.sheet-label').textContent = v > 60
        ? 'Pull down for map ↓' : 'Pull up the list ↑';
      if (map) setTimeout(() => map.invalidateSize(), 40);
    };
    let sheetDrag = null;
    let suppressSheetClick = false;
    handle.addEventListener('pointerdown', (e) => {
      if (document.body.dataset.view !== 'split') return;
      sheetDrag = { y: e.clientY, h: sheetVh(), moved: false };
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (!sheetDrag) return;
      const dy = e.clientY - sheetDrag.y;
      if (Math.abs(dy) > 4) sheetDrag.moved = true;
      setSheetVh(sheetDrag.h - (dy / layout.clientHeight) * 100);
    });
    handle.addEventListener('pointerup', () => {
      if (!sheetDrag) return;
      const moved = sheetDrag.moved;
      const current = sheetVh();
      sheetDrag = null;
      if (moved) {
        suppressSheetClick = true;
        setTimeout(() => { suppressSheetClick = false; }, 80);
        setSheetVh(current > 64 ? 88 : (current > 30 ? 50 : 22));
      }
    });
    handle.addEventListener('click', () => {
      if (suppressSheetClick) return;
      setSheetVh(sheetVh() > 60 ? 50 : 88);
    });

    // ---- User submissions ----
    el('add-toggle').addEventListener('click', openSubmit);
    el('submit-close').addEventListener('click', closeSubmit);
    el('submit-cancel').addEventListener('click', closeSubmit);
    el('submit-backdrop').addEventListener('click', closeSubmit);
    el('sub-kind').addEventListener('change', (e) => {
      const isEvent = e.target.value === 'event';
      el('sub-hours').closest('.form-field').hidden = isEvent;
      el('sub-hours').required = false;
      document.querySelectorAll('.when-event').forEach((n) => { n.hidden = !isEvent; });
    });
    el('sub-use-center').addEventListener('click', () => {
      if (!map) { toast('Open the map view to use its centre'); return; }
      const c = map.getCenter();
      el('sub-lat').value = c.lat.toFixed(4);
      el('sub-lng').value = c.lng.toFixed(4);
      toast('Map centre copied — adjust if needed');
    });
    el('user-toggle').addEventListener('click', () => { state.userOnly = !state.userOnly; render(); });
    el('submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = el('sub-kind').value;
      const name = el('sub-name').value.trim();
      const where = el('sub-where').value.trim();
      const lat = parseFloat(el('sub-lat').value);
      const lng = parseFloat(el('sub-lng').value);
      if (!name || !where || !Number.isFinite(lat) || !Number.isFinite(lng)) {
        toast('Add a name, location and coordinates');
        return;
      }
      const weekdayRaw = el('sub-weekday').value;
      const weekday = weekdayRaw === '' ? undefined : +weekdayRaw;
      const dateStr = el('sub-date').value;
      if (kind === 'event' && !dateStr && weekday === undefined) {
        toast('Pick an event date or a weekly day');
        return;
      }
      const hoursText = el('sub-hours').value.trim();
      const raw = {
        id: 'user-' + Date.now(),
        name, category: el('sub-category').value, kind,
        neighborhood: where, address: where, lat, lng,
        price: +el('sub-price').value || 0,
        website: el('sub-website').value.trim(),
        description: el('sub-desc').value.trim() || 'Added by a user of Tampa Fun.',
        tags: el('sub-tags').value.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 5),
        hours: kind === 'place' && hoursText
          ? Object.fromEntries(DAY_KEYS.map((k) => [k, hoursText])) : undefined,
        date: kind === 'event' && dateStr ? dateStr : undefined,
        weekday: kind === 'event' ? weekday : undefined,
        time: kind === 'event' ? el('sub-time').value || '19:00' : undefined,
        duration: '2 hours',
        recurring: weekday !== undefined ? 'Weekly' : null,
        user: true
      };
      state.userItems.push(raw);
      saveUserItems();
      buildItems();
      closeSubmit();
      render();
      select(raw.id);
      toast('Added to your map');
      e.target.reset();
      el('sub-time').value = '19:00';
      document.querySelectorAll('.when-event').forEach((n) => { n.hidden = true; });
    });
    el('legend-toggle').addEventListener('click', () => {
      const hidden = el('legend').hidden;
      el('legend').hidden = !hidden;
      el('legend-toggle').setAttribute('aria-expanded', String(hidden));
    });

    el('theme-toggle').addEventListener('click', (e) => {
      e.stopPropagation();
      togglePopover('theme-menu', 'theme-toggle');
    });
    el('layers-toggle').addEventListener('click', (e) => {
      e.stopPropagation();
      togglePopover('layers-menu', 'layers-toggle');
    });
    document.querySelectorAll('[data-close-popover]').forEach((b) =>
      b.addEventListener('click', closePopovers));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.popover') && !e.target.closest('#theme-toggle') && !e.target.closest('#layers-toggle')) {
        closePopovers();
      }
    });

    el('theme-options').addEventListener('click', (e) => {
      const option = e.target.closest('[data-theme-option]');
      if (!option) return;
      state.themeFamily = option.dataset.themeOption;
      applyTheme();
      const family = THEME_FAMILIES.find((f) => f.id === state.themeFamily);
      toast(family.label + ' · ' + (state.themeMode === 'dark' ? 'dark' : 'light') + ' applied');
    });
    el('mode-seg').addEventListener('click', (e) => {
      const option = e.target.closest('[data-mode]');
      if (!option) return;
      state.themeMode = option.dataset.mode === 'light' ? 'light' : 'dark';
      applyTheme();
      const family = THEME_FAMILIES.find((f) => f.id === state.themeFamily);
      toast(family.label + ' · ' + (state.themeMode === 'dark' ? 'dark' : 'light') + ' applied');
    });
    el('basemap-options').addEventListener('click', (e) => {
      const option = e.target.closest('[data-basemap-option]');
      if (!option) return;
      state.basemap = option.dataset.basemapOption;
      const cfg = BASEMAPS.find((b) => b.id === state.basemap) || BASEMAPS[0];
      state.overlays.labels = !!cfg.labelsOn;
      applyBasemap();
      toast(cfg.label + ' basemap loaded');
    });
    el('overlay-labels').addEventListener('change', (e) => {
      state.overlays.labels = e.target.checked;
      applyBasemap();
    });
    el('overlay-roads').addEventListener('change', (e) => {
      state.overlays.roads = e.target.checked;
      applyBasemap();
    });

    el('results').addEventListener('click', (e) => {
      if (e.target.closest('#empty-reset')) { clearFilters(); return; }
      const save = e.target.closest('[data-save]');
      if (save) { e.stopPropagation(); toggleSave(save.dataset.save); return; }
      const search = e.target.closest('[data-search-id]');
      if (search) {
        e.stopPropagation();
        const found = itemById[search.dataset.searchId];
        if (found) window.open(webSearchUrl(found), '_blank', 'noopener');
        return;
      }
      const card = e.target.closest('.card');
      if (card) select(card.dataset.id, { fromList: true });
    });
    el('results').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.card');
      if (card && e.target === card) { e.preventDefault(); select(card.dataset.id, { fromList: true }); }
    });

    el('detail-close').addEventListener('click', deselect);
    el('detail-backdrop').addEventListener('click', deselect);
    el('detail-content').addEventListener('click', async (e) => {
      const item = itemById[state.selectedId];
      if (!item) return;
      if (e.target.closest('[data-detail-save]')) { toggleSave(item.id); return; }
      if (e.target.closest('[data-detail-copy]')) {
        const url = location.origin + location.pathname + '#item/' + encodeURIComponent(item.id);
        try {
          await navigator.clipboard.writeText(url);
          toast('Link copied to clipboard');
        } catch (_) {
          toast('Link: ' + url);
        }
        return;
      }
      if (e.target.closest('[data-detail-ics]')) { addToCalendar(item); return; }
      if (e.target.closest('[data-detail-delete]')) {
        if (!confirm('Delete your submission: ' + item.name + '?')) return;
        deselect();
        state.userItems = state.userItems.filter((u) => u.id !== item.id);
        saveUserItems();
        buildItems();
        render();
        toast('Submission deleted');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el('detail').hidden) deselect();
      if (!el('submit-modal').hidden) closeSubmit();
      closePopovers();
    });

    window.addEventListener('hashchange', () => {
      const match = location.hash.match(/^#item\/(.+)$/);
      if (!match) return;
      const id = decodeURIComponent(match[1]);
      if (itemById[id]) select(id, { noHash: true });
    });
  }

  // ---------------- Start ----------------
  buildChips();
  buildPickers();
  applyTheme();
  bindEvents();
  // On phones the filters start collapsed so the results sheet is useful right away.
  if (state.view === 'list' || (window.matchMedia && window.matchMedia('(max-width: 900px)').matches)) {
    el('filters-toggle').setAttribute('aria-expanded', 'false');
    el('filters-body').hidden = true;
  }
  initMap();
  render();
  if (map) map.setView(D.center, D.homeZoom || 10);

  const hashMatch = location.hash.match(/^#item\/(.+)$/);
  if (hashMatch && itemById[decodeURIComponent(hashMatch[1])]) {
    select(decodeURIComponent(hashMatch[1]), { noHash: true, pan: false });
  }
})();
