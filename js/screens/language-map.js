// The language map card on Talk (slice L3): where the local languages with a million or more speakers are spoken in Thailand,
// Vietnam, Cambodia and Laos. Closed by default and loaded on open (the data is ~70 KB). Inline SVG, so it works offline.
// Colour is --viz-1 to --viz-8 by language, never alone: each language is also a named legend button, and a province shared by
// two languages is the first language's colour with the second's stripes. Source for every row is on the card.
import { h } from '../util.js';

const NS = 'http://www.w3.org/2000/svg';
let _mods = null;
let _tries = 0;
async function loadMods() {
  if (_mods) return _mods;
  _tries += 1;
  const q = _tries > 1 ? `?retry=${_tries}` : '';
  _mods = Promise.all([import(`../data/language-map-geo.js${q}`), import(`../data/language-map.js${q}`)])
    .catch((err) => { _mods = null; throw err; });
  return _mods;
}
const s = (tag, attrs, kids) => {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  (kids || []).forEach((c) => el.append(c));
  return el;
};

function renderMap(body, geo, data) {
  const { LANGMAP_LANGS: langs, LANGMAP_LEFT_OUT: leftOut } = data;
  const byProv = new Map();
  langs.forEach((l, i) => l.areas.forEach((a) => { if (!byProv.has(a)) byProv.set(a, []); byProv.get(a).push(i); }));
  const svg = s('svg', { viewBox: geo.viewBox, class: 'lm-svg', role: 'img',
    'aria-label': `Map of Thailand, Vietnam, Cambodia and Laos with ${langs.length} local languages shaded by province. The list below names each one.` });
  const defs = s('defs', {});
  langs.forEach((l, i) => defs.append(s('pattern', { id: `lm-h${i}`, width: '14', height: '14', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
    [s('rect', { width: '14', height: '14', class: 'lm-hbg' }), s('rect', { width: '6', height: '14', class: `lm-fill lm-c${i + 1}` })])));
  svg.append(defs);
  const info = h('div', { class: 'lm-info', 'aria-live': 'polite' });
  const buttons = [];
  let current = -1;
  const show = (i) => {
    current = current === i ? -1 : i;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === current)));
    svg.querySelectorAll('.lm-prov').forEach((p) => {
      const m = (p.dataset.l || '').split(',').filter(Boolean).map(Number);
      p.classList.toggle('lm-dim', current >= 0 && !m.includes(current));
    });
    info.innerHTML = '';
    if (current < 0) { info.append(h('p', { class: 'muted' }, 'Tap a language to see how many people speak it and where that comes from.')); return; }
    const l = langs[current];
    info.append(h('h3', { class: 'lm-h' }, `${l.name}${l.native ? ` · ${l.native}` : ''}`),
      h('p', {}, `${l.family}. ${l.country}. ${l.figure}.`),
      h('p', { class: 'muted' }, ['Source: ', h('a', { href: l.url, target: '_blank', rel: 'noopener' }, `${l.src} (Wikipedia)`), '. ',
        l.phrasebook ? '' : 'No phrasebook for this language yet.']),
      l.phrasebook ? h('button', { class: 'btn ghost block', onclick: () => { location.hash = `#phrasebook-${l.phrasebook}`; } }, `Open the ${l.name} phrasebook`) : null);
  };
  geo.provinces.forEach(([c, iso, name, d]) => {
    const m = byProv.get(iso) || [];
    const g = s('g', { class: 'lm-prov', 'data-l': m.join(','), 'aria-hidden': 'true' });
    g.append(s('path', { d, class: m.length ? `lm-fill lm-c${m[0] + 1}` : 'lm-none' }, [s('title', {}, [document.createTextNode(name)])]));
    if (m.length > 1) g.append(s('path', { d, fill: `url(#lm-h${m[1]})`, class: 'lm-over' }));
    if (m.length) g.addEventListener('click', () => show(m[0]));
    svg.append(g);
  });
  const legend = h('div', { class: 'lm-legend', role: 'group', 'aria-label': 'Languages' });
  langs.forEach((l, i) => {
    const b = h('button', { class: 'lm-key', 'aria-pressed': 'false', onclick: () => show(i) }, [
      h('span', { class: `lm-sw lm-c${i + 1}`, 'aria-hidden': 'true' }), h('span', {}, `${l.name} · ${l.country}`)]);
    buttons.push(b); legend.append(b);
  });
  show(-1);
  body.innerHTML = '';
  body.append(
    h('p', { class: 'muted' }, 'Local languages with a million or more speakers. Grey areas are the national language, or no language there reached that size in the sources used. Figures are as the cited page shows them.'),
    svg, legend, info,
    h('details', { class: 'lm-left' }, [h('summary', {}, 'Left out, and why'), h('ul', {}, leftOut.map((t) => h('li', {}, t)))]));
}

export function languageMapSection() {
  const card = h('details', { class: 'card lm-card', 'data-nofold': '' });
  const body = h('div', { class: 'lm-wrap' }, h('p', { class: 'muted' }, 'Opening…'));
  card.append(h('summary', {}, [h('span', { 'aria-hidden': 'true' }, '🗺️ '), 'Local languages on the map']), body);
  let loaded = false;
  card.addEventListener('toggle', async () => {
    if (!card.open || loaded) return;
    loaded = true;
    try {
      const [g, d] = await loadMods();
      renderMap(body, g.LANGMAP_GEO, d);
    } catch {
      loaded = false;
      body.innerHTML = '';
      body.append(h('p', { class: 'muted' }, 'Could not open the map just now.'),
        h('button', { class: 'btn ghost', onclick: () => { card.open = false; card.open = true; } }, 'Try again'));
    }
  });
  return card;
}
