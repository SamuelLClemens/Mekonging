// MK-P3D PR 4: the visitors world map and the weather forecast map, moved verbatim out of js/map.js.
// js/map.js re-exports both, so no caller changes. Design: docs/SPLIT-MAP-STYLE.md section 1.4.

import { BASEMAP } from './data/basemap.js';
import { controlBoxes } from './map-pins.js';
import { STREET_TILES } from './map-tiles.js';
import { STREET_ATTR, STREET_MAXZOOM, collapseCredits, loadLibs, geoColors, basemapStyle, REGION_BOUNDS } from './map-core.js';

// ---- WORLD MAP OF VISITS ----------------------------------------------------
// A separate, much smaller map than initMap: no places, no pins-as-markers, no GPS
// control, no offline-area tooling. Just the world with dots on it.
//
// The basemap is the Esri street raster already used elsewhere, which is worldwide and
// already named in the CSP, so this adds no new dependency and no new origin. At world
// zoom that is a handful of tiles. When they cannot load — offline, or a firewall — the
// map does NOT go blank: the sea background, a 30° graticule and the self-hosted
// four-country geometry all render from data in the bundle, so the dots still sit on
// something recognisable. That is the same graceful-degradation rule the rest of the
// app's map layers follow.
function graticule(step = 30) {
  const features = [];
  for (let lng = -180; lng <= 180; lng += step) {
    features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[lng, -85], [lng, 85]] } });
  }
  for (let lat = -60; lat <= 60; lat += step) {
    const line = [];
    for (let lng = -180; lng <= 180; lng += 10) line.push([lng, lat]);
    features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: line } });
  }
  return { type: 'FeatureCollection', features };
}
function pointsFC(points) {
  return {
    type: 'FeatureCollection',
    features: (points || []).map((p) => ({
      type: 'Feature',
      properties: { n: p.n || 1, mine: p.mine ? 1 : 0 },
      geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
    })),
  };
}

export async function initVisitMap(containerEl, points) {
  await loadLibs();
  const maplibregl = window.maplibregl;
  if (!maplibregl) throw new Error('map library unavailable');
  const gc = geoColors();
  const map = new maplibregl.Map({
    container: containerEl,
    style: {
      version: 8,
      sources: {
        street: { type: 'raster', tiles: [STREET_TILES], tileSize: 256, maxzoom: STREET_MAXZOOM, attribution: STREET_ATTR },
        grid: { type: 'geojson', data: graticule() },
        land: { type: 'geojson', data: BASEMAP, attribution: '© OpenStreetMap · Natural Earth' },
        visits: { type: 'geojson', data: pointsFC(points) },
      },
      layers: [
        { id: 'sea', type: 'background', paint: { 'background-color': gc.sea } },
        { id: 'land', source: 'land', type: 'fill', paint: { 'fill-color': gc.land } },
        { id: 'grid', source: 'grid', type: 'line', paint: { 'line-color': gc.grid, 'line-width': 0.6 } },
        { id: 'street', source: 'street', type: 'raster', paint: { 'raster-opacity': 0.95 } },
        // Radius grows with the visit count but is capped, so one very busy cell cannot
        // swallow a continent. sqrt keeps a 100-visit dot from being 100x a 1-visit dot.
        { id: 'visit-halo', source: 'visits', type: 'circle',
          paint: {
            'circle-color': ['case', ['==', ['get', 'mine'], 1], '#FF6B3D', '#2C7DA0'],
            'circle-opacity': 0.22,
            'circle-radius': ['min', 26, ['*', 4, ['sqrt', ['max', 1, ['get', 'n']]]]],
          } },
        { id: 'visit-dot', source: 'visits', type: 'circle',
          paint: {
            'circle-color': ['case', ['==', ['get', 'mine'], 1], '#FF6B3D', '#2C7DA0'],
            'circle-stroke-color': '#FFFFFF', 'circle-stroke-width': 1.2,
            'circle-radius': ['min', 11, ['+', 3.5, ['sqrt', ['max', 1, ['get', 'n']]]]],
          } },
      ],
    },
    center: [40, 20], zoom: 1.1, minZoom: 0.6, maxZoom: 9,
    attributionControl: { compact: true },
    renderWorldCopies: true,
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

  // MapLibre measures its container once, at construction. This map is built inside a card
  // that is still being laid out — `aspect-ratio` plus `max-height: 46vh` resolves after the
  // element is in the document — so the first measurement is routinely narrower than the
  // final box, and the map then paints into a strip with dead space beside it. Watch the
  // container and tell the map when its size actually settles.
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    let last = '';
    ro = new ResizeObserver(() => {
      const k = `${containerEl.clientWidth}x${containerEl.clientHeight}`;
      if (k === last || !containerEl.clientWidth) return;
      last = k;
      try { map.resize(); } catch { /* map already removed */ }
    });
    ro.observe(containerEl);
  }
  // Belt and braces for browsers without ResizeObserver, and for the case where the card is
  // still transitioning when the observer first fires.
  map.once('load', () => {
    try { map.resize(); } catch { /* noop */ }
  });
  // The credit stays one tap away, and the visitors screen also prints a permanent credit line beneath
  // the map, so nothing is hidden.
  collapseCredits(map, containerEl);

  return {
    map,
    setPoints(next) {
      const src = map.getSource('visits');
      if (src) src.setData(pointsFC(next));
    },
    fit(pts) {
      const list = (pts || []).filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng));
      if (!list.length) return;
      // One fitBounds call used to cover both a single pin and a tight one-city cluster, capped
      // at maxZoom:6 — roughly country level — so either case stopped zoomed-out no matter how
      // close together the points actually were. A lone point now flies to a real city-scale
      // zoom directly (fitBounds on a zero-size box does not behave usefully); a cluster gets
      // the same city-level cap the Places/journey map's own fit() already uses (~line 1690)
      // instead of being stuck at country zoom. A wide, multi-country spread is unaffected —
      // fitBounds still zooms OUT as far as the box needs; only the upper bound moved.
      if (list.length === 1) { map.flyTo({ center: [list[0].lng, list[0].lat], zoom: 13, duration: 0 }); return; }
      try {
        const b = new maplibregl.LngLatBounds([list[0].lng, list[0].lat], [list[0].lng, list[0].lat]);
        list.forEach((p) => b.extend([p.lng, p.lat]));
        map.fitBounds(b, { padding: 48, maxZoom: 14, duration: 0 });
      } catch { /* noop */ }
    },
    dispose() {
      if (ro) { try { ro.disconnect(); } catch { /* noop */ } }
      try { map.remove(); } catch { /* already gone */ }
    },
  };
}

// ---- WEATHER FORECAST MAP ---------------------------------------------------
// The map at the end of the Weather screen: the current country's cities on the real street
// basemap, each hub a chip with its weather ("⛅ Bangkok 31°"), the rest small dots. It replaces
// a hand-drawn SVG whose zoom was a CSS scale capped at 3x with labels that scaled with it.
// Pinch, scroll, double-tap and the +/- buttons are MapLibre's own; two fingers pan on touch and
// ctrl+scroll zooms on desktop (cooperativeGestures) so the map never traps the page's scroll.
//
// Chips are HTML markers, not GL text layers (the style carries no glyphs). Each move re-runs a
// greedy screen-space pass: the selected city first, then hubs in the caller's order; a chip that
// would cover one already down shrinks to weather-and-temperature only, then to its dot alone.
// Widths come from a canvas, not layout, so the pass is right before the map is on screen.
//   items: [{ key, lng, lat, hub, name, icon, temp }]  — in priority order
//   opts.onPick(key)   a chip or dot was tapped
export async function initWeatherMap(containerEl, opts = {}) {
  await loadLibs();
  const maplibregl = window.maplibregl;
  if (!maplibregl) throw new Error('map library unavailable');
  // The same basemap, controls and Map/Satellite choice as the Places map (initMap): satellite by
  // default, borders on, and the traveller's pick is shared with it through opts.satellite/onStyleChange.
  const style = basemapStyle();
  const satOn0 = opts.satellite !== false;
  style.layers.forEach((l) => {
    if (l.id === 'satellite') l.layout = { ...(l.layout || {}), visibility: satOn0 ? 'visible' : 'none' };
    if (l.id === 'street') l.layout = { ...(l.layout || {}), visibility: satOn0 ? 'none' : 'visible' };
  });
  style.sources.dots = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
  const light = document.documentElement.getAttribute('data-theme') !== 'dark';
  style.layers.push(
    { id: 'wx-dot', source: 'dots', type: 'circle', paint: {
      'circle-radius': ['case', ['==', ['get', 'on'], 1], 8, ['==', ['get', 'hub'], 1], 6, 4.5],
      'circle-color': ['case', ['==', ['get', 'on'], 1], '#C0431A', ['==', ['get', 'hub'], 1], '#2C7DA0', '#6B8FA3'],
      'circle-stroke-color': light ? '#FFFDF5' : '#1A1A1A', 'circle-stroke-width': 2 } },
  );
  const map = new maplibregl.Map({
    container: containerEl, style,
    center: [104.5, 13.5], zoom: 4.5,
    maxBounds: REGION_BOUNDS, maxZoom: STREET_MAXZOOM, minZoom: 3,
    cooperativeGestures: true, attributionControl: { compact: true },
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: false }), 'top-right');
  map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true, showUserLocation: true, showUserHeading: true }), 'top-right');
  try { map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: 'metric' }), 'bottom-left'); } catch { /* older build */ }
  const setSat = (on) => {
    try {
      map.setLayoutProperty('satellite', 'visibility', on ? 'visible' : 'none');
      map.setLayoutProperty('street', 'visibility', on ? 'none' : 'visible');
    } catch { /* style not ready */ }
    if (opts.onStyleChange) { try { opts.onStyleChange(on); } catch { /* noop */ } }
  };
  map.addControl({
    onAdd() {
      const d = document.createElement('div');
      d.className = 'maplibregl-ctrl maplibregl-ctrl-group mk-style-toggle';
      const mk = (label, sat, title) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
        b.setAttribute('aria-pressed', String(sat === satOn0));
        b.addEventListener('click', () => { setSat(sat); d.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
        return b;
      };
      d.append(mk('🗺', false, 'Map view'), mk('🛰', true, 'Satellite view'));
      this._c = d; return d;
    },
    onRemove() { if (this._c && this._c.parentNode) this._c.parentNode.removeChild(this._c); },
  }, 'top-left');

  let items = [], selKey = null, ready = false, ctx, autoFit = null;
  const markers = new Map();   // key -> { el, mk, full, short }
  const textW = (t) => {
    if (ctx === undefined) { try { ctx = document.createElement('canvas').getContext('2d'); } catch { ctx = null; } }
    if (!ctx) return [...t].length * 7.4;
    ctx.font = '800 12px system-ui, sans-serif';
    return ctx.measureText(t).width;
  };
  const fc = () => ({
    type: 'FeatureCollection',
    features: items.map((d) => ({ type: 'Feature', properties: { key: d.key, hub: d.hub ? 1 : 0, on: d.key === selKey ? 1 : 0 }, geometry: { type: 'Point', coordinates: [d.lng, d.lat] } })),
  });
  function layout() {
    if (!ready) return;
    const w = containerEl.clientWidth || 340, hgt = containerEl.clientHeight || 320;
    const placed = [];
    // A chip whose 44 px tap box would reach under a map button stays hidden (never half covered).
    const ctls = controlBoxes(containerEl);
    const underCtl = (b) => ctls.some((r) => b.x0 < r.x1 && r.x0 < b.x1 && (b.y1 - 44) < r.y1 && r.y0 < b.y1);
    const meets = (b) => placed.some((p) => b.x0 < p.x1 + 3 && p.x0 < b.x1 + 3 && b.y0 < p.y1 + 3 && p.y0 < b.y1 + 3);
    const order = items.filter((d) => d.key === selKey).concat(items.filter((d) => d.key !== selKey && d.hub));
    const shown = new Set();
    order.forEach((d) => {
      const m = markers.get(d.key);
      if (!m) return;
      const p = map.project([d.lng, d.lat]);
      if (p.x < -40 || p.y < -20 || p.x > w + 40 || p.y > hgt + 20) return;
      // The chip sits above its dot (anchor bottom), 12px clear of it.
      for (const mode of ['full', 'short']) {
        const cw = m[mode + 'W'], ch = 24;
        const b = { x0: p.x - cw / 2, y0: p.y - 12 - ch, x1: p.x + cw / 2, y1: p.y - 12 };
        if (d.key !== selKey && (meets(b) || underCtl(b) || b.x0 < 0 || b.x1 > w || b.y1 - 44 < 0)) continue;
        placed.push(b);
        m.el.dataset.mode = mode;
        shown.add(d.key);
        return;
      }
    });
    markers.forEach((m, key) => { m.el.style.display = shown.has(key) ? '' : 'none'; });
    // A dot under a shown chip is redundant; keep it anyway (it marks the exact spot).
  }
  function build() {
    markers.forEach((m) => m.mk.remove());
    markers.clear();
    items.filter((d) => d.hub || d.key === selKey).forEach((d) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'wx-mchip';
      el.setAttribute('aria-label', `${d.name}${d.temp ? ', ' + d.temp : ''}`);
      if (d.key === selKey) { el.classList.add('on'); el.setAttribute('aria-current', 'true'); }
      const icon = d.icon ? `${d.icon} ` : '';
      const name = document.createElement('span'); name.className = 'wx-mchip-name'; name.textContent = d.name;
      const wxs = document.createElement('span'); wxs.className = 'wx-mchip-wx'; wxs.textContent = `${icon}${d.temp || ''}`.trim();
      el.append(name, wxs);
      el.addEventListener('click', (e) => { e.stopPropagation(); if (opts.onPick) opts.onPick(d.key); });
      const mk = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -12] }).setLngLat([d.lng, d.lat]).addTo(map);
      markers.set(d.key, {
        el, mk,
        fullW: Math.ceil(textW(d.name) + textW(wxs.textContent)) + 26,
        shortW: Math.ceil(textW(wxs.textContent || d.name)) + 18,
      });
    });
    layout();
  }
  map.on('moveend', layout);
  map.on('zoom', layout);
  map.on('resize', layout);
  // A dot with no chip is still a city: a tap within a fingertip of one opens it.
  map.on('click', (e) => {
    const pad = 14;
    const hits = map.queryRenderedFeatures([[e.point.x - pad, e.point.y - pad], [e.point.x + pad, e.point.y + pad]], { layers: ['wx-dot'] });
    if (!hits.length) return;
    let best = null, bd = Infinity;
    hits.forEach((f) => {
      const q = map.project(f.geometry.coordinates);
      const dd = Math.hypot(q.x - e.point.x, q.y - e.point.y);
      if (dd < bd) { bd = dd; best = f; }
    });
    if (best && opts.onPick) opts.onPick(best.properties.key);
  });
  map.on('mousemove', (e) => {
    const near = map.queryRenderedFeatures([[e.point.x - 8, e.point.y - 8], [e.point.x + 8, e.point.y + 8]], { layers: ['wx-dot'] });
    map.getCanvas().style.cursor = near.length ? 'pointer' : '';
  });
  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    let last = '';
    ro = new ResizeObserver(() => {
      const k = `${containerEl.clientWidth}x${containerEl.clientHeight}`;
      if (k === last || !containerEl.clientWidth) return;
      last = k;
      try { map.resize(); } catch { /* map already removed */ }
      if (autoFit) fitTo(autoFit, false);   // the box settled after the first frame: frame again
    });
    ro.observe(containerEl);
  }
  map.on('dragstart', () => { autoFit = null; });
  map.on('zoomstart', (e) => { if (e.originalEvent) autoFit = null; });
  // Markers need no loaded style, and 'load' waits on a painted frame (never in a hidden tab), so the
  // chips are built at once; the dots source is filled the moment the style is parsed.
  ready = true;
  const fillDots = () => { const src = map.getSource('dots'); if (src) src.setData(fc()); };
  map.on('style.load', fillDots);
  map.once('load', () => {
    try { map.resize(); } catch { /* noop */ }
    fillDots();
  });
  collapseCredits(map, containerEl);
  const fitTo = (list, animate) => {
    const pts = list.filter((d) => Number.isFinite(d.lng) && Number.isFinite(d.lat));
    if (!pts.length) return;
    const b = new maplibregl.LngLatBounds([pts[0].lng, pts[0].lat], [pts[0].lng, pts[0].lat]);
    pts.forEach((d) => b.extend([d.lng, d.lat]));
    try { map.fitBounds(b, { padding: { top: 44, bottom: 24, left: 40, right: 48 }, maxZoom: 9, duration: animate ? 600 : 0 }); } catch { /* noop */ }
  };
  return {
    map,
    // Replace the cities. fit:true frames them (a new country); otherwise the view stays put, so a
    // temperature arriving or a city being picked never moves the map under the traveller.
    setItems(next, sel, fit) {
      items = next || [];
      selKey = sel || null;
      if (fit) {
        autoFit = items.filter((d) => d.hub).length ? items.filter((d) => d.hub) : items;
        fitTo(autoFit, false);
      }
      fillDots();
      build();
    },
    dispose() {
      if (ro) { try { ro.disconnect(); } catch { /* noop */ } }
      markers.forEach((m) => m.mk.remove());
      try { map.remove(); } catch { /* already gone */ }
    },
  };
}
