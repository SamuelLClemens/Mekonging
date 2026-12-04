// Offline multi-hop journey planner.
//
// The app already bundles a rich graph of intercity + cross-border transport legs
// (routes.{th,vi,kh,la}.js). Each leg is written one direction (from -> to) but travel
// runs both ways, so we treat the graph as undirected. Given a start and destination this
// chains legs into a whole itinerary — e.g. Chiang Mai -> Bangkok -> Vientiane -> Luang
// Prabang — flagging each border with its visa/scam note. Pure client-side, fully offline,
// no new data.

import { COUNTRIES } from './data/regions.js';
import { WEATHER_SPOTS } from './weather.js';
import { haversineKm } from './util.js';
import { CLOSED_CROSSINGS } from './data/closed-crossings.js';

function norm(s) { return (s || '').replace(/\s+/g, ' ').trim().toLowerCase(); }

// Lazily build an undirected adjacency map: node -> [{ to, edge, reversed }].
let _graph = null;
const _closedEdges = [];   // route edges left out because their crossing is closed (T2)
const _display = new Map();   // normalised name -> nicest display spelling
function graph() {
  if (_graph) return _graph;
  _graph = new Map();
  for (const c of COUNTRIES) {
    for (const r of (c.routes || [])) {
      if (!r.from || !r.to || !Array.isArray(r.options) || !r.options.length) continue;
      // A connection card whose far end has no other route yet (e.g. Chumphon, reached only
      // from Koh Tao in this data) would let the planner send "Bangkok → Chumphon" out to the
      // island and back. planner:false keeps the card on screen and out of the graph until
      // the missing mainland leg is added.
      if (r.planner === false) continue;
      // T2: a leg through a closed crossing stays on its card but out of the graph, so no
      // journey is chained through it. closedLegNotice() says why when that leaves no route.
      if (r.crossing && CLOSED_CROSSINGS[r.crossing]) { _closedEdges.push(r); continue; }
      const a = norm(r.from), b = norm(r.to);
      if (a === b) continue;
      _display.set(a, r.from); _display.set(b, r.to);
      if (!_graph.has(a)) _graph.set(a, []);
      if (!_graph.has(b)) _graph.set(b, []);
      _graph.get(a).push({ to: b, edge: r, reversed: false });
      _graph.get(b).push({ to: a, edge: r, reversed: true });
    }
  }
  return _graph;
}

// Every city that appears in the route graph, nicest spelling, alphabetical.
export function routeNodes() {
  graph();
  return [..._display.values()].sort((x, y) => x.localeCompare(y));
}

// Route-node coordinates, resolved from the app-wide weather anchor list so this needs no
// data of its own: an exact city-name match first (covers the large majority — "Bangkok",
// "Vientiane", "Chiang Mai", …), then a weather spot whose city name is one of the node's own
// parenthesised/slash-separated tokens (e.g. "4000 Islands (Don Det)" -> "Don Det", "Hue /
// Dong Ha" -> "Hue") for the handful of nodes written with a disambiguating alias.
let _nodeCoords = null;
function nodeCoordsMap() {
  if (_nodeCoords) return _nodeCoords;
  _nodeCoords = new Map();
  const byCity = new Map(WEATHER_SPOTS.map((s) => [norm(s.city), s]));
  for (const name of routeNodes()) {
    const tokens = [name, ...name.split(/[()/]/)].map(norm).filter(Boolean);
    const spot = tokens.map((t) => byCity.get(t)).find(Boolean);
    if (spot) _nodeCoords.set(name, spot);
  }
  return _nodeCoords;
}

// A caller rarely has the graph's own decorated spelling in hand — a place record's `city`
// field is written as the traveller-facing name (e.g. "Don Det"), while a route's `from`/`to`
// can carry a longer disambiguating form for the picker (e.g. the now-renamed "4000 Islands
// (Don Det)"). Maps each node's own parenthesised/slash-separated tokens to its normalised
// key, same split nodeCoordsMap() already uses for GPS matching, so a lookup by either
// spelling finds the right node. Exact match always wins first (see resolve()) so an alias
// token can never shadow a real node of that name.
let _alias = null;
function aliasMap() {
  if (_alias) return _alias;
  _alias = new Map();
  for (const key of graph().keys()) {
    for (const raw of _display.get(key).split(/[()/]/)) {
      const t = norm(raw);
      if (t && t !== key && !_alias.has(t)) _alias.set(t, key);
    }
  }
  // A handful of place records carry a city name that has no textual overlap with the route
  // node they actually travel through, so the token-split above can never find it. "Si Phan
  // Don" (the Lao name for the whole 4000 Islands archipelago) tags Don Khon's falls, Don
  // Khong's guesthouses and several river-restaurant/tour records, but the route graph
  // canonicalised on "Don Det" (the gateway island travellers actually book transport
  // to/from) — so every one of those place cards silently had no "Get here" chip. Keep this
  // list short and manual; prefer renaming the route node itself (as "Don Det" was) when the
  // alias IS a decoration of the same name.
  for (const [raw, target] of Object.entries(MANUAL_ALIAS)) {
    const t = norm(raw), key = norm(target);
    if (graph().has(key) && !_alias.has(t)) _alias.set(t, key);
  }
  return _alias;
}

const MANUAL_ALIAS = { 'Si Phan Don': 'Don Det' };

// Resolve any spelling of a node — its own graph key, or one of its aliases above — to the
// graph's own normalised key. '' if nothing matches.
function resolve(name) {
  const n = norm(name);
  return graph().has(n) ? n : (aliasMap().get(n) || '');
}

// The route-graph node closest to a GPS fix (or null with no fix, or if nothing resolves to
// a coordinate) — used to default the planner's "From" field to where the traveller actually
// is instead of leaving both selects on "Choose…".
export function nearestRouteNode(fix) {
  if (!fix) return null;
  let best = null, bestKm = Infinity;
  for (const [name, spot] of nodeCoordsMap()) {
    const km = haversineKm(fix, spot);
    if (km < bestKm) { bestKm = km; best = name; }
  }
  return best;
}

// The recommended option for a DIRECT edge between two names, if the graph has one — a
// different question from planRoutes, which optimises for total time and will happily route
// a "suggested" itinerary through a third city even when a direct leg exists (e.g. Bangkok
// to Chiang Mai's fastest plan flies via Chiang Rai, though a direct sleeper train is also in
// the graph). The journey map's transport-mode inference wants exactly the direct edge: how
// THIS specific, actually-taken hop was probably travelled, not a theoretical faster
// itinerary through a city the traveller may never have visited. null if there is no direct
// edge (the map still falls back to a distance/time guess).
export function directLeg(fromName, toName) {
  const G = graph();
  const a = resolve(fromName);
  const edges = G.get(a);
  if (!edges) return null;
  const b = resolve(toName);
  const hit = edges.find((e) => e.to === b);
  return hit ? chosenOption(hit.edge) : null;
}

export function isRouteNode(name) { return !!resolve(name); }

// The node's own canonical display spelling for anything that resolves to it (its exact name
// or one of its aliases) — '' if it is not a route node at all. Needed wherever a resolved
// name is then stored for an exact-match comparison, e.g. preselecting the planner's <select>
// (whose options are routeNodes()'s own spellings) from a place's "Get here" chip.
export function canonicalRouteNode(name) {
  const key = resolve(name);
  return key ? _display.get(key) : '';
}

function chosenOption(edge) { return edge.options.find((o) => o.recommended) || edge.options[0]; }
function bestHours(edge) {
  const o = chosenOption(edge);
  const d = o && o.durationHrs;
  if (Array.isArray(d)) return Number(d[0]) || 0;
  return Number(d) || 0;
}

// Turn a prev-map + endpoints into an ordered list of leg steps.
function reconstruct(prev, a, b) {
  const legs = [];
  let cur = b;
  while (cur !== a) {
    const p = prev.get(cur);
    if (!p) return null;
    legs.unshift({
      from: _display.get(p.node), to: _display.get(cur),
      edge: p.step.edge, reversed: p.step.reversed, option: chosenOption(p.step.edge),
    });
    cur = p.node;
  }
  return legs;
}

// Dijkstra weighted by best-case duration + a transfer penalty, so it prefers a sensible
// balance of fewest changes and least time. Node count is small, so a linear scan is fine.
function dijkstra(a, b) {
  const G = graph();
  const dist = new Map([[a, 0]]);
  const prev = new Map();
  const done = new Set();
  const TRANSFER_PENALTY = 1.5;
  while (true) {
    let u = null, best = Infinity;
    for (const [n, d] of dist) if (!done.has(n) && d < best) { best = d; u = n; }
    if (u === null || u === b) break;
    done.add(u);
    for (const step of G.get(u) || []) {
      if (done.has(step.to)) continue;
      const nd = best + bestHours(step.edge) + TRANSFER_PENALTY;
      if (nd < (dist.get(step.to) ?? Infinity)) { dist.set(step.to, nd); prev.set(step.to, { node: u, step }); }
    }
  }
  return prev.has(b) ? reconstruct(prev, a, b) : null;
}

// Breadth-first for the genuinely fewest-changes path (ties broken by earlier discovery).
function bfsHops(a, b) {
  const G = graph();
  const prev = new Map();
  const seen = new Set([a]);
  const q = [a];
  while (q.length) {
    const u = q.shift();
    if (u === b) break;
    for (const step of G.get(u) || []) {
      if (seen.has(step.to)) continue;
      seen.add(step.to); prev.set(step.to, { node: u, step }); q.push(step.to);
    }
  }
  return prev.has(b) ? reconstruct(prev, a, b) : null;
}

function legSig(legs) { return legs.map((l) => l.from + '>' + l.to).join('|'); }

function summarize(legs) {
  const priceByCcy = {};
  let hLo = 0, hHi = 0;
  const borders = [];
  for (const l of legs) {
    const o = l.option || {};
    const d = o.durationHrs;
    if (Array.isArray(d)) { hLo += Number(d[0]) || 0; hHi += Number(d[1]) || Number(d[0]) || 0; }
    else if (d) { hLo += Number(d); hHi += Number(d); }
    if (o.price && o.price.currency) {
      const c = o.price.currency;
      priceByCcy[c] = priceByCcy[c] || { low: 0, high: 0 };
      priceByCcy[c].low += Number(o.price.low) || 0;
      priceByCcy[c].high += Number(o.price.high) || 0;
    }
    if (l.edge.crossBorder) borders.push({ border: l.edge.border, visa: l.edge.visa, scamWarnings: l.edge.scamWarnings, from: l.from, to: l.to });
  }
  return { legs, totalHrs: [hLo, hHi], priceByCcy, changes: Math.max(0, legs.length - 1), borders };
}

// Plan a journey between two node names. Returns up to two labelled itineraries: a
// balanced "Suggested route" and, when it is genuinely different and involves fewer
// changes, a "Fewest changes" alternative. Empty array if unreachable.
export function planRoutes(fromName, toName) {
  const G = graph();
  const a = resolve(fromName), b = resolve(toName);
  if (!a || !b || a === b) return [];
  const dj = dijkstra(a, b);
  const bf = bfsHops(a, b);
  const plans = [];
  if (dj) plans.push({ label: 'Suggested route', ...summarize(dj) });
  if (bf && bf.length < (dj ? dj.length : Infinity) && (!dj || legSig(bf) !== legSig(dj))) {
    plans.push({ label: 'Fewest changes', ...summarize(bf) });
  }
  return plans;
}

// T2: when the planner has no route, say whether a closed crossing is the reason. Returns the closed
// crossings (name, official source, date) on legs that touch either end, or an empty list.
export function closedLegNotice(fromName, toName) {
  graph();
  const a = norm(fromName), b = norm(toName);
  const hit = new Map();
  for (const r of _closedEdges) {
    const ends = [norm(r.from), norm(r.to)];
    if (ends.includes(a) || ends.includes(b)) hit.set(r.crossing, CLOSED_CROSSINGS[r.crossing]);
  }
  return [...hit.values()];
}
