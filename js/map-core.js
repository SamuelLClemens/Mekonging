// MK-P3D PR 4: the map family's shared base (constants, library loader, colours, basemap style).
// Moved verbatim out of js/map.js; imports no other map-*.js module, and no module imports js/map.js.
// Design: docs/SPLIT-MAP-STYLE.md section 1.4.

import { h } from './util.js';
import { BASEMAP } from './data/basemap.js';
import { BORDER_LINES } from './data/borders_lines.js';
import { SATELLITE_TILES, STREET_TILES } from './map-tiles.js';

// The Mekong main stem as lat/lng (same trace as the landing-map river).
const MEKONG_LL = [
  [100.08, 20.36], [100.60, 20.27], [101.15, 20.05], [101.65, 19.60], [102.10, 19.88],
  [102.00, 19.25], [101.60, 18.70], [101.90, 18.00], [102.60, 17.97], [103.25, 17.60],
  [104.05, 17.40], [104.74, 16.90], [105.00, 16.00], [105.45, 15.40], [105.80, 15.12],
  [105.95, 14.50], [106.00, 13.95], [106.02, 13.52], [105.95, 12.70], [105.46, 12.00],
  [104.93, 11.56], [105.25, 11.00], [105.46, 10.40], [105.78, 10.03], [106.20, 9.90],
  [106.60, 9.65], [106.78, 9.50],
];
const MEKONG_FC = { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: MEKONG_LL } }] };

// Optional satellite basemap (Esri World Imagery) — streamed when online and
// runtime-cached by the service worker so viewed areas persist offline. It sits
// OVER the self-hosted vector basemap, which remains the always-offline fallback
// (uncached tiles simply fail to paint and the vector layers show through). This
// reuses the same source/attribution as the Nomadic Almanac map. Tile URLs: js/map-tiles.js.
const SATELLITE_ATTR = 'Imagery © Esri — Source: Esri, Maxar, Earthstar Geographics, USGS, NOAA';
// Street basemap: Esri World Street Map raster (roads + place labels). Same host as the
// satellite imagery, so it needs no new CSP entry and no API key. Shown when the user picks
// "Map" instead of "Satellite"; like satellite it is cached to mk-tiles for offline reuse and
// falls back to the self-hosted geometry basemap when a tile cannot load.
export const STREET_ATTR = 'Streets © Esri \u2014 HERE, Garmin, USGS, © OpenStreetMap contributors';

// How far each Esri basemap is actually surveyed in this region — NOT how far MapLibre will
// let you zoom.
//
// Esri's tile services answer a request beyond their coverage with HTTP 200 and a 2,521-byte
// grey JPEG reading "Map data not yet available". That is a real image, so MapLibre draws it:
// zoom one notch too far and the map becomes a grey panel with an error message on it, which
// is what this did everywhere outside a handful of big cities.
//
// Measured over 20 spots across all four countries (Bangkok, Chiang Mai, Krabi, Koh Lanta,
// Pai, Hanoi, HCMC, Hoi An, Da Nang, Phu Quoc, Phnom Penh, Siem Reap, Vientiane, Luang
// Prabang, Kep, Nong Khiaw and five rural points), 2026-09-20:
//
//   satellite  z17 0/20 missing   z18 0/20 missing   z19 11/20 missing
//   street     z17 0/20 missing   z18 6/20 missing   z19  6/20 missing
//
// Declaring those as the source maxzoom makes MapLibre OVERZOOM — it scales the last real
// tile up instead of asking for one that does not exist. A slightly soft image beats a grey
// "no data" panel, and it is the only option that behaves the same in Bangkok and in rural
// Laos. Re-measure before raising either: Esri backfills imagery.
const SATELLITE_MAXZOOM = 18;
export const STREET_MAXZOOM = 17;
// One level past the better of the two. Without it MapLibre's default of 22 lets a pinch turn
// the map into a 16x magnification of a tile that has no more detail in it.
export const MAP_MAXZOOM = 19;
// MapLibre paints its compact attribution EXPANDED on first paint (it sets maplibregl-compact-show), and on a
// phone-width map the open plate covers a tenth to a sixth of the map and its pins. Close it to the (i) it is
// meant to be. The credit stays one tap away.
export function collapseCredits(map, containerEl) {
  let touched = false;           // once the traveller taps the (i), the control is theirs
  const close = () => {
    if (touched) return;
    try {
      containerEl.querySelectorAll('.maplibregl-ctrl-attrib.maplibregl-compact-show')
        .forEach((el) => el.classList.remove('maplibregl-compact-show'));
    } catch { /* noop */ }
  };
  try { containerEl.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.maplibregl-ctrl-attrib-button')) touched = true; }, true); } catch { /* noop */ }
  close();
  // MapLibre re-opens the compact plate on every resize of a narrow map, so close it on load, idle and resize.
  map.on('load', close);
  map.on('idle', close);
  map.on('resize', close);
  // The events above are not the only path (the control also re-opens after a style swap), so watch the class.
  try {
    const mo = new MutationObserver(close);
    mo.observe(containerEl, { attributes: true, attributeFilter: ['class'], subtree: true });
    map.on('remove', () => mo.disconnect());
  } catch { /* no MutationObserver: the events above still apply */ }
}
let libsPromise = null;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = resolve; s.onerror = () => reject(new Error('failed to load ' + src));
    document.head.append(s);
  });
}
function loadCss(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = href;
  document.head.append(l);
}
export function loadLibs() {
  if (libsPromise) return libsPromise;
  loadCss('lib/maplibre-gl.css');
  libsPromise = loadScript('lib/maplibre-gl.js');
  return libsPromise;
}

// The geometry layers' colours (sea, land, coast, graticule, the river). In light themes they are the cream
// land on teal water the map has always had. In a dark theme that cream is a glaring tan, so the colours come
// from the theme's own tokens: the sea is --sea where it is a plain colour (the four regional themes) and
// a darker step of the page otherwise, the land is the card, and the lines are mixed from the ink.
function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function lumOf(h) {
  const c = [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratioOf(a, b) { const [x, y] = [lumOf(a), lumOf(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); }
export function geoColors() {
  const light = { sea: '#9FD3CE', land: '#EFE2C6', outline: '#C9A86A', grid: '#7FBDB7', river: '#2C7DA0' };
  if (document.documentElement.getAttribute('data-theme') !== 'dark') return light;
  try {
    const cs = getComputedStyle(document.documentElement);
    const hex = (n) => { const v = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v : null; };
    const bg = hex('--bg') || hex('--cream') || '#141017';
    const card = hex('--card') || bg;
    const ink = hex('--ink') || '#F3EEE6';
    let sea = hex('--sea') || mixHex(bg, '#000000', 0.3);
    // Water and land must read as two things: --sea was tuned for the country colours, and two themes put it
    // within a hair of the card. Below 1.25:1 the sea is darkened toward black until it clears it.
    for (let t = 0.3; ratioOf(sea, card) < 1.25 && t < 0.9; t += 0.15) sea = mixHex(bg, '#000000', t);
    return { sea, land: card, outline: mixHex(card, ink, 0.35), grid: mixHex(sea, ink, 0.2), river: mixHex('#2C7DA0', '#FFFFFF', 0.45) };
  } catch { return light; }
}

// Self-hosted geometry style: sea background, the four country fills with a coastline
// outline, and the Mekong. No glyphs/sprites/text layers, so nothing is fetched.
// `world` (F9, the journey map only) adds an empty source and two layers under the four countries: the offline
// world outline is poured into it after load, so land shows outside the region with no signal and no imagery.
export function basemapStyle(world) {
  const gc = geoColors();
  return {
    version: 8,
    sources: {
      land: { type: 'geojson', data: BASEMAP, attribution: '© OpenStreetMap · Natural Earth' },
      ...(world ? { world: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } } } : {}),
      mekong: { type: 'geojson', data: MEKONG_FC },
      satellite: { type: 'raster', tiles: [SATELLITE_TILES], tileSize: 256, maxzoom: SATELLITE_MAXZOOM, attribution: SATELLITE_ATTR },
      street: { type: 'raster', tiles: [STREET_TILES], tileSize: 256, maxzoom: STREET_MAXZOOM, attribution: STREET_ATTR },
      borderlines: { type: 'geojson', data: BORDER_LINES },
    },
    layers: [
      { id: 'sea', type: 'background', paint: { 'background-color': gc.sea } },
      ...(world ? [
        { id: 'world-land', source: 'world', type: 'fill', paint: { 'fill-color': gc.land } },
        { id: 'world-outline', source: 'world', type: 'line', paint: { 'line-color': gc.outline, 'line-width': 0.8 } },
      ] : []),
      { id: 'land', source: 'land', type: 'fill', paint: { 'fill-color': gc.land } },
      { id: 'land-outline', source: 'land', type: 'line', paint: { 'line-color': gc.outline, 'line-width': 1.2 } },
      // Street raster sits above the geometry but below satellite: when satellite is hidden ("Map"
      // view) the streets show through; when satellite is on it covers the streets. Toggled by the
      // controller's setSatellite (street visible === satellite hidden).
      { id: 'street', source: 'street', type: 'raster', layout: { visibility: 'none' } },
      { id: 'satellite', source: 'satellite', type: 'raster', layout: { visibility: 'visible' } },
      { id: 'borders', source: 'borderlines', type: 'line', layout: { visibility: 'visible' },
        paint: { 'line-color': '#FF3B30', 'line-width': 2, 'line-dasharray': [2, 1.5], 'line-opacity': 0.95 } },
      { id: 'mekong-line', source: 'mekong', type: 'line', layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': gc.river, 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.2, 8, 3, 12, 6] } },
    ],
  };
}
// How far out any in-app map may zoom: far enough to see all four countries the app covers at
// once, and no further.
//   Thailand  5.6–20.5°N,  97.3–105.7°E
//   Vietnam   8.2–23.4°N, 102.1–109.5°E   (mainland; the offshore island claims are ignored,
//                                          they would drag the box 8° east for nothing)
//   Cambodia 10.4–14.7°N, 102.3–107.6°E
//   Laos     13.9–22.5°N, 100.1–107.7°E
// So the four countries together span 97.3–109.5°E and 5.6–23.4°N.
//
// The box below is deliberately LARGER than that span, and the reason is worth stating because
// the obvious tight box is wrong. MapLibre's maxBounds clamps zoom so the viewport stays
// *inside* the box, and a viewport has an aspect ratio the box does not: on a phone the map is
// about 343x320, so when the box's longitude fills the width, its latitude is cropped to
// roughly width/height of the span. Fitting the box exactly to the four countries therefore
// stopped the zoom at 7–22.3°N — southern Thailand and the top of Vietnam were unreachable at
// maximum zoom-out, which is precisely what this was supposed to fix. The extra ~3° of
// longitude buys the latitude back; the margin is sea, Myanmar and southern China, so panning
// is still confined to the region rather than the planet.
//
// WHEN A COUNTRY IS ADDED TO THE APP, EXTEND THIS BOX — it is the single place that decides
// how far out every map can go, and a new country outside it would be unreachable on the map
// even though its data had loaded. Re-check the fit on a 375px screen after changing it.
export const REGION_BOUNDS = [[92.0, 2.0], [115.0, 27.5]];   // [[west, south], [east, north]]
