// Places helpers, plans, diet, identifier pins, things to do, festivals, nature and animal sounds.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { COUNTRIES, FOOD_CATEGORIES, allEvents, allPlaces, getCountry, getDish } from './data/regions.js';
import {
  FAMILY_COLOR, FAMILY_META, attrTag, bucketColor, catTag, citySlug, driveLabel, effectiveRating, haversineKm,
  isMarket, marketCovered, marketOnToday, placeFamilyKey, ratingColor, starsStr, tierBadge,
} from './render-utils.js';
import { SOUNDS, getProduce } from './lazy-data.js';
import { addCalendarItem, save, store } from './state.js';
import { bearing, compass, debounce, fetchTimeout, fmtDistance, h, range, regionNow } from './util.js';
import { dateLocale } from './i18n.js';
import { getActiveCountry } from './app-state.js';
import { getCachedAir, isWet, spotKey } from './weather.js';
import { isPhotosLoaded, loadPhotos, photoEntry } from './photo-registry.js';
import { screenHint, selectEl } from './ui-widgets.js';
import { startPlayback, stopPlayback } from './audio-control.js';
import { wxDiffDays } from './weather-ui.js';
import * as Diet from './data/diet.js';
import { NATURE_GROUPS, allSpecies, getSpecies, go, isNatureLoaded, loadNature } from './main-core.js';
import { mount, partOfDay, topbar } from './main-shell.js';
import { focusSpot } from './main-focus.js';
import { priceLine } from './main-hubs.js';
import { render } from './main.js';

// ---- PLACES -----------------------------------------------------------------
// A representative self-hosted photo for a city: the highest-rated place in that city
// that carries a photo. Lets the city picker show a recognisable image, not just a name.
function cityRepPhoto(cc, slug) {
  const inCity = allPlaces({ country: cc })
    .filter((p) => citySlug(p.city || '') === slug)
    .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
  for (const p of inCity) { const src = placePhotoSrc(p); if (src) return src; }
  return null;
}

// A photo grid of cities: each a tappable card with a representative photo (emoji fallback)
// and a place count, scoping to that city. Shared by the Places-for-you city picker and the
// country hub's "Explore" card so both drill down the same, recognisable way.
export function cityPickGrid(cc, cities, counts) {
  const grid = h('div', { class: 'city-pick-grid' });
  cities.forEach((city) => {
    const slug = citySlug(city);
    const src = cityRepPhoto(cc, slug);
    const thumb = src
      ? h('img', { class: 'city-pick-thumb', src, alt: '', loading: 'lazy', decoding: 'async' })
      : h('span', { class: 'city-pick-thumb ph' }, '🏙');
    grid.append(h('button', { class: 'city-pick', onclick: () => go(`#places-${cc}-${slug}`) }, [
      thumb,
      h('span', { class: 'city-pick-name' }, city),
      h('span', { class: 'city-pick-count' }, `${counts[city]} place${counts[city] > 1 ? 's' : ''}`),
    ]));
  });
  return grid;
}

// ---- "For you" personalisation ------------------------------------------------
// Once the traveller sets a profile (#foryou), lists rank what fits them first:
// budget tier, kids, long-stay fit and interests all add to a place's base rating.
export function profileIsSet() {
  const p = store.profile.prefs;
  return !!(p.party || p.tripLength || (p.budget && p.budget !== 'flexible') || (p.interests || []).length);
}

// placeScreen() (the place-detail page) and its detail-only helper cluster (ratingBlock,
// resolveItem, the market/beach clusters, external ratings, orientation+access, transit,
// local secrets, photos, yourLayer) moved to js/screens/places.js — task #205 step 5.
// cityRepPhoto/cityPickGrid above and profileIsSet above THAT stayed here: physically inside
// the old Places section but not actually Places logic (regionScreen and onboarding are their
// only real callers) — confirmed against a fresh call graph, not the section's own old label.




// ---- JOURNEY PLANNER --------------------------------------------------------
// Point-to-point trip planning that chains the bundled route legs across towns and
// borders (see js/journey.js). Fully offline; the only online part is the optional
// "book on 12Go" deep link.
export const CAPITAL = { th: 'Bangkok', vi: 'Hanoi', kh: 'Phnom Penh', la: 'Vientiane' };

export function twelveGoUrl(from, to) {
  const slug = (s) => encodeURIComponent(String(s).toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
  return `https://12go.asia/en/travel/${slug(from)}/${slug(to)}`;
}

function planLegRow(l, i) {
  const o = l.option || {};
  const dur = Array.isArray(o.durationHrs) ? (o.durationHrs[0] === o.durationHrs[1] ? `${o.durationHrs[0]} h` : `${o.durationHrs[0]}–${o.durationHrs[1]} h`) : '';
  const box = h('div', { class: 'plan-leg' }, [
    h('div', { class: 'plan-leg-head' }, `${i + 1}. ${l.from} → ${l.to}`),
    l.edge.crossBorder ? h('div', { class: 'border-flag' }, `🛂 Border crossing: ${l.edge.border || ''}`) : null,
    (l.edge.crossBorder && l.edge.visa) ? h('div', { class: 'muted' }, `Visa: ${l.edge.visa.note}`) : null,
    h('div', { class: `route-opt ${o.recommended ? 'best' : ''}` }, [
      h('div', { class: 'row-between' }, [
        h('span', { class: 'mode' }, o.mode || 'Transport'),
        o.recommended ? h('span', { class: 'pill-best' }, 'Best') : null,
      ]),
      h('div', { class: 'muted' }, [dur, o.price ? priceLine(o.price.low, o.price.high, o.price.currency) : '', o.freq].filter(Boolean).join(' · ')),
      o.bookVia ? h('div', { class: 'muted' }, `Book via: ${o.bookVia}`) : null,
    ]),
  ]);
  if (l.edge.crossBorder && Array.isArray(l.edge.scamWarnings)) l.edge.scamWarnings.forEach((w) => box.append(h('div', { class: 'warn-note' }, w)));
  return box;
}

export function planCard(pl, primary) {
  const chain = [pl.legs[0].from, ...pl.legs.map((l) => l.to)];
  const priceStr = Object.entries(pl.priceByCcy).map(([c, v]) => priceLine(v.low, v.high, c)).filter(Boolean).join(' + ');
  const timeStr = pl.totalHrs[1] ? `~${pl.totalHrs[0]}–${pl.totalHrs[1]} h moving` : '';
  const changes = pl.changes === 0 ? 'Direct' : `${pl.changes} change${pl.changes > 1 ? 's' : ''}`;
  const card = h('div', { class: 'card plan-card' }, [
    h('div', { class: 'row-between' }, [
      h('h2', {}, pl.label),
      primary ? h('span', { class: 'pill-best' }, 'Suggested') : null,
    ]),
    h('div', { class: 'plan-chain' }, chain.join('  →  ')),
    h('p', { class: 'muted', style: 'margin: var(--sp-0h) 0 var(--sp-3)' }, [changes, timeStr, priceStr].filter(Boolean).join(' · ')),
  ]);
  pl.legs.forEach((l, i) => card.append(planLegRow(l, i)));
  if (pl.borders.length) card.append(h('p', { class: 'muted', style: 'margin-top: var(--sp-2)' }, `Carry your passport — ${pl.borders.length} border crossing${pl.borders.length > 1 ? 's' : ''} on this route.`));
  card.append(h('a', { class: 'btn ghost block', style: 'margin-top: var(--sp-3)', href: twelveGoUrl(chain[0], chain[chain.length - 1]), target: '_blank', rel: 'noopener' }, 'Check live times & book (12Go) ↗'));
  return card;
}


// infoScreen moved to js/screens/arrival-info.js.




// ---- MAP (offline vector map + GPS + drop-a-pin) ----------------------------
// Border crossings: open land/bridge/river crossings, grouped by country pair,
// with guidance hours and visa notes. Reached from the Map screen and its markers.
const POOL_TYPE_LABEL = { 'public': 'Public', 'hotel-daypass': 'Day pass', 'waterpark': 'Water park', 'natural': 'Natural' };
export function poolCard(p, ref) {
  const km = (ref && p.coords) ? haversineKm(ref, p.coords) : null;
  const card = h('div', { class: 'card' }, [
    h('div', { class: 'row-between' }, [h('strong', {}, p.name), h('span', { class: 'cat-tag' }, POOL_TYPE_LABEL[p.type] || p.type)]),
    h('p', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0' }, km != null
      ? `📍 ${p.city} · ${fmtDistance(km)}${km <= 6 ? ` · ~${Math.max(1, Math.round((km / 4.8) * 60))} min walk` : ''} · ${compass(bearing(ref, p.coords))}`
      : p.city),
    h('p', { class: 'price-line' }, [
      h('strong', {}, priceLine(p.price.low, p.price.high, p.price.currency)),
      p.confidence === 'low' ? h('span', { class: 'muted' }, ' · approx.') : null,
    ]),
    p.price.note ? h('p', { class: 'muted', style: 'font-size:13px' }, p.price.note) : null,
    h('p', {}, [h('strong', {}, 'Cleanliness: '), p.cleanliness]),
    p.hours ? h('p', {}, [h('strong', {}, 'Hours: '), p.hours]) : null,
    p.facilities && p.facilities.length ? h('p', { class: 'muted' }, p.facilities.join(' · ')) : null,
    ...((p.tips || []).map((t) => h('div', { class: 'list-note' }, t))),
    (p.coords || p.mapQuery) ? h('a', { class: 'btn ghost block btn-spaced',
      href: p.coords ? `https://www.google.com/maps/search/?api=1&query=${p.coords.lat},${p.coords.lng}`
                      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapQuery)}`,
      target: '_blank', rel: 'noopener' }, 'Open in Maps') : null,
  ]);
  if (p.sources && p.sources.length) card.append(h('p', { class: 'muted', style: 'font-size:12px;margin-top: var(--sp-1h)' }, `Source: ${p.sources.map((s) => s.org).join(', ')} · verified ${p.verified}`));
  return card;
}




export function toggleSet(set, v) { if (set.has(v)) set.delete(v); else set.add(v); }
export function collToggleChip(name, emoji, onToggle) {
  return h('button', { class: 'chip', 'aria-pressed': 'false', onclick: (e) => {
    const c = e.currentTarget; const on = c.getAttribute('aria-pressed') === 'true';
    c.setAttribute('aria-pressed', on ? 'false' : 'true'); onToggle(c);
  } }, `${emoji} ${name}`);
}

// ---- TRAVEL JOURNAL (antique book) ------------------------------------------
// journalDispatch/journalCover/journalTOC/journalEntryScreen/journalFormScreen, the
// post-travel scrapbook, and the journey map all moved to js/screens/journal.js (module
// split, task #211 slice 4). entryPhotoKeys stays here instead — its definition sits right
// in the middle of the moved region, but two callers below (this file's own
// exportJournalHtml and a second full-trip HTML exporter, ~200 lines on) are outside it,
// caught by grepping every call site rather than assuming from how often the NEW file
// calls it. Now exported for js/screens/journal.js to reverse-import.
//
// A journal entry's photo blob keys — the multi-photo photoKeys[] if present, else the
// legacy single photoKey. Tolerates a null entry (new entry).
export function entryPhotoKeys(e) {
  if (!e) return [];
  if (Array.isArray(e.photoKeys) && e.photoKeys.length) return e.photoKeys.filter(Boolean);
  return e.photoKey ? [e.photoKey] : [];
}

// ---- TRAVEL CALENDAR + DAY PLANNER ------------------------------------------
// calendarDispatch/calendarScreen/calendarFormScreen and the private personal-calendar
// cards moved to js/screens/calendar.js (module split, task #211 slice 3). CAL_ICON stays
// here, exported, because the You-hub "Coming up" reminders card (below) reads it directly;
// calItems stays here too, unexported, because its only caller, nextPlanItem() below,
// already lives in this file — confirmed by grep rather than assumed from the two functions
// sitting next to calendarDispatch in the original file.
export const CAL_ICON = { stay: '🛏', meal: '🍽', activity: '🎟', plan: '🗓', laundry: '🧺', appointment: '📌', festival: '🎉' };

// Order items by date, then by time-of-day (untimed entries fall to the end of the day).
function calItems() {
  return store.calendar.items.slice().sort((a, b) => {
    const ka = `${a.date} ${a.time || '99:99'}`, kb = `${b.date} ${b.time || '99:99'}`;
    return ka < kb ? -1 : (ka > kb ? 1 : 0);
  });
}

// ---- DIETARY PROFILE (allergies + diet) -------------------------------------
// Powers the food-identifier highlighting and the pinned phrasebook allergy card. The pure,
// DOM-free verdict logic and all tables now live in js/data/diet.js (so scripts/validate.mjs
// can behaviourally test them); the wrappers below inject the saved profile.
//
// SAFETY: the highlighting is guidance drawn from each dish's LISTED allergens/ingredients,
// never a guarantee. A green border means "nothing you avoid is listed", not "confirmed
// safe"; recipes and shared woks vary. The real safety tool is showing the cook the
// translated allergy phrase (phrasebook). Belief flags vegetarian/vegan/pescatarian/halal/
// kosher/no-pork/no-beef/no-alcohol DO drive the verdict via structured ingredient
// inspection (land-meat and alcohol matching); no-chili (spice guidance) and no-msg
// (undetectable from listed data) intentionally never colour a dish — both are phrasebook /
// spice-note only.
const { DIET_OPTIONS, DIET_LABEL, joinList, dishMeatHits } = Diet;
// Thin wrappers injecting the saved profile (store.profile.prefs.diet) into the pure diet.js
// functions, so every existing call site keeps working unchanged.
export function dietAvoidAllergens(diet) { return Diet.dietAvoidAllergens(diet || store.profile.prefs.diet || []); }
export function dietEvaluable(dietArr, av) { return Diet.dietEvaluable(dietArr || store.profile.prefs.diet || [], av); }
export function dishDietReasons(d, avoid, diet) { return Diet.dishDietReasons(d, avoid, diet || store.profile.prefs.diet || []); }
export function dishDietVerdict(d, avoid, diet) { return Diet.dishDietVerdict(d, avoid, diet || store.profile.prefs.diet || []); }

// A gentle, non-safety spice note for travellers who said they are with a baby/kids or dislike
// heat ("Not spicy at all"). This is guidance, NOT the red allergen verdict — Thai/Lao/Isan heat
// is a real surprise for little ones, and most dishes can be ordered milder.
export function dishSpiceCaution(d, prefs) {
  const family = prefs.withBaby || prefs.kids || prefs.party === 'family';
  const noChili = (prefs.diet || []).includes('no-chili');
  if (!family && !noChili) return '';
  if (d.spice === 'hot') return family ? 'Very spicy — often too hot for young children' : 'Very spicy — you can ask for it milder';
  if (d.spice === 'medium' && (prefs.withBaby || noChili)) return 'Can be spicy — you can ask for it milder';
  return '';
}
// A reusable chip picker for the dietary profile. onChange() fires after each toggle.
export function dietPicker(onChange) {
  const sel = new Set(store.profile.prefs.diet || []);
  const box = h('div', {});
  DIET_OPTIONS.forEach((grp) => {
    box.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 var(--sp-1)' }, grp.group));
    box.append(h('div', { class: 'chips', role: 'group', 'aria-label': grp.group }, grp.items.map((it) =>
      h('button', {
        class: 'chip', 'aria-pressed': sel.has(it.id) ? 'true' : 'false',
        onclick: (e) => {
          if (sel.has(it.id)) sel.delete(it.id); else sel.add(it.id);
          store.profile.prefs.diet = [...sel]; save();
          e.currentTarget.setAttribute('aria-pressed', sel.has(it.id) ? 'true' : 'false');
          if (onChange) onChange();
        },
      }, [h('span', { 'aria-hidden': 'true' }, `${it.emoji} `), it.label]))));
  });
  return box;
}

// ---- FOOD / DISH IDENTIFIER -------------------------------------------------
// foodScreen, dishScreen and dietEatCard now live in js/screens/food.js, and the four filter
// variables that used to sit here went with them. They had to: a module's `let` cannot be
// assigned from another module (it is a ReferenceError, not an implicit global), so leaving
// the state behind while moving the code that writes it would have broken every filter on the
// screen. The helpers below stay because main.js's own search and Home cards call them.
export function spiceLabel(s) {
  return s === 'hot' ? '🌶🌶🌶 Hot' : s === 'medium' ? '🌶🌶 Medium'
    : s === 'mild' ? '🌶 Mild' : s === 'varies' ? '🌶 Varies' : 'Not spicy';
}

// A small recognition thumbnail for list rows whose item keys into the PHOTOS registry
// (dishes, produce, wildlife). Shows the self-hosted photo when one exists (offline,
// lazy-loaded); otherwise the same calm emoji placeholder as before, so a row with no photo
// is visually unchanged. Helps a traveller match a dish / fruit / creature by sight.
export function recogThumb(item, emoji, extra) {
  const src = placePhotoSrc(item);
  const cls = extra ? ` ${extra}` : '';
  if (src) return h('img', { class: `species-photo${cls}`, src, alt: '', loading: 'lazy', decoding: 'async' });
  return h('span', { class: `species-emoji${cls}`, 'aria-hidden': 'true' }, emoji);
}

export function foodCard(d) {
  const cat = FOOD_CATEGORIES.find((c) => c.id === d.category);
  const verdict = dishDietVerdict(d);
  const flagged = verdict === 'bad' ? dishDietReasons(d) : [];
  const cls = 'card species-card' + (verdict === 'bad' ? ' food-bad' : verdict === 'ok' ? ' food-ok' : '');
  // Accessible name for the badge: `title` alone never appears on touch and is an
  // unreliable accessible name, so the specific flagged allergen also renders as visible
  // text on the card (below) and the badge carries an explicit aria-label + role.
  const badLabel = flagged.length
    ? `Contains ${joinList(flagged)} — you flagged ${flagged.length > 1 ? 'these' : 'this'}`
    : 'Contains something you avoid';
  const okLabel = 'Nothing you avoid is listed — still confirm';
  const spiceNote = dishSpiceCaution(d, store.profile.prefs);
  // Bad state: the visible .food-warn line below already names the flagged allergen, so hide
  // the badge from the accessible name to avoid announcing it twice (keep the title for hover).
  // Ok state: the badge has no accompanying visible text, so it keeps role=img + aria-label.
  const badge = verdict === 'bad'
    ? h('span', { class: 'food-flag bad', 'aria-hidden': 'true', title: badLabel }, '✕')
    : verdict === 'ok'
      ? h('span', { class: 'food-flag ok', role: 'img', 'aria-label': okLabel, title: okLabel }, '✓')
      : null;
  const main = h('button', { class: 'id-cardmain', onclick: () => go(`#dish-${d.id}`) }, [
    recogThumb(d, cat ? cat.emoji : '🍽'),
    h('span', { class: 'grow' }, [
      h('div', { class: 'en' }, `${d.flag ? d.flag + ' ' : ''}${d.name}`),
      h('div', { class: 'sci' }, `${d.localName || ''}${d.roman ? ` · ${d.roman}` : ''}`),
      verdict === 'bad'
        ? h('div', { class: 'food-warn' }, `⚠️ ${flagged.length ? `Contains ${joinList(flagged)}` : 'Contains something you avoid'}`)
        : null,
      spiceNote ? h('div', { class: 'food-spice' }, `🌶 ${spiceNote}`) : null,
    ]),
    badge,
    h('span', { class: 'fair' }, d.price ? range(d.price.low, d.price.high, d.price.currency) : ''),
  ]);
  return h('div', { class: cls + ' id-cardrow' }, [main, idPinStar('dish', d.id)]);
}

// ---- PERSONAL IDENTIFIER ----------------------------------------------------
// Things the traveller pinned from the identify tools (dishes, market produce and
// wildlife), gathered in the YOU hub the same way the personal phrasebook gathers
// pinned phrases. Keys are "type:id"; the stored order IS the display order.
export const ID_TYPES = {
  dish:    { label: 'Dishes',   emoji: '🍜', get: getDish,    name: (o) => o.name,       hash: (id) => `#dish-${id}` },
  produce: { label: 'Produce',  emoji: '🍈', get: getProduce, name: (o) => o.name,       hash: (id) => `#produce-${id}` },
  species: { label: 'Wildlife', emoji: '🦎', get: getSpecies, name: (o) => o.commonName, hash: (id) => `#species-${id}` },
};
export function idPinList() { const p = store.profile.prefs; if (!Array.isArray(p.idPins)) p.idPins = []; return p.idPins; }
export function idPinKey(type, id) { return `${type}:${id}`; }
function isIdPinned(type, id) { return idPinList().includes(idPinKey(type, id)); }
function toggleIdPin(type, id) {
  const list = idPinList();
  const key = idPinKey(type, id);
  const i = list.indexOf(key);
  if (i >= 0) { list.splice(i, 1); delete idPinMetaMap()[key]; } else list.push(key);
  save();
  return i < 0;   // true when it is now pinned
}
export function idPinCount() { return idPinList().length; }

// ---- pin organisation: tags (the user's own categories) + notes + reorder --------
function idPinMetaMap() { const p = store.profile.prefs; if (!p.idPinMeta || typeof p.idPinMeta !== 'object') p.idPinMeta = {}; return p.idPinMeta; }
export function idMetaGet(key) { const m = idPinMetaMap()[key]; return { tags: (m && Array.isArray(m.tags)) ? m.tags : [], note: (m && m.note) || '' }; }
function idMetaEnsure(key) { const map = idPinMetaMap(); if (!map[key] || typeof map[key] !== 'object') map[key] = { tags: [], note: '' }; if (!Array.isArray(map[key].tags)) map[key].tags = []; if (typeof map[key].note !== 'string') map[key].note = ''; return map[key]; }
function idPruneMeta(key) { const map = idPinMetaMap(); const m = map[key]; if (m && (!m.tags || !m.tags.length) && !m.note) delete map[key]; }
// Every tag currently in use across pinned items, de-duplicated (case-insensitive), in
// first-seen (idPins) order — these are the user's custom categories.
export function idAllTags() {
  const seen = new Map();
  idPinList().forEach((key) => idMetaGet(key).tags.forEach((t) => { const k = t.toLowerCase(); if (!seen.has(k)) seen.set(k, t); }));
  return [...seen.values()];
}
function idAddTag(key, raw) {
  const tag = String(raw || '').trim().slice(0, 24);
  if (!tag) return false;
  const m = idMetaEnsure(key);
  if (m.tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return false;
  if (m.tags.length >= 8) return false;   // keep it tidy
  m.tags.push(tag); save(); return true;
}
function idRemoveTag(key, tag) {
  const m = idMetaEnsure(key);
  const i = m.tags.findIndex((t) => t.toLowerCase() === String(tag).toLowerCase());
  if (i >= 0) { m.tags.splice(i, 1); save(); idPruneMeta(key); }
}
function idSetNote(key, raw) {
  const note = String(raw || '').trim().slice(0, 160);
  const m = idMetaEnsure(key); m.note = note; save(); idPruneMeta(key);
}
// Reorder within a display group: swap `key` with its neighbour among `groupKeys`
// (the ordered keys shown in that group), writing the swap back into idPins so the
// order persists. dir is -1 (up) or +1 (down).
function idMovePin(key, dir, groupKeys) {
  const gi = groupKeys.indexOf(key);
  const gj = gi + dir;
  if (gi < 0 || gj < 0 || gj >= groupKeys.length) return;
  const list = idPinList();
  const a = list.indexOf(key);
  const b = list.indexOf(groupKeys[gj]);
  if (a < 0 || b < 0) return;
  list[a] = groupKeys[gj]; list[b] = key;
  save();
}
// A compact save/remove star for the identify browse lists — quick-pin without opening
// the detail page. Stops propagation so it never triggers the row's navigation.
// The quick-save star on an identify browse card. It repaints ITSELF rather than re-running
// the router, which is what it used to do. That matters now the species rows carry a ▶ next
// to this star: a full re-render throws away the button holding a playing call's Stop while
// the audio carries on, leaving the traveller no way to stop it. Repainting in place also
// keeps the list where it was and leaves the search box focused — both of which the
// re-render lost on every tap. Nothing on these screens shows a saved COUNT; the one place
// that does (the "My identifier" nav row, via idPinCount) is a different screen and reads it
// fresh when it renders.
export function idPinStar(type, id) {
  const btn = h('button', { class: 'id-star', onclick: (e) => { e.stopPropagation(); toggleIdPin(type, id); paint(); } });
  function paint() {
    const pinned = isIdPinned(type, id);
    btn.classList.toggle('on', pinned);
    btn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    btn.setAttribute('aria-label', pinned ? 'Saved to my identifier — tap to remove' : 'Save to my identifier');
    btn.title = pinned ? 'Saved — tap to remove' : 'Save to my identifier';
    btn.textContent = pinned ? '★' : '☆';
  }
  paint();
  return btn;
}
// A full-width save/remove toggle for an identify detail screen. Repaints in place for the
// same reason the star above does — the species screen's own call control can be mid-playback
// when this is tapped.
export function idPinButton(type, id) {
  const btn = h('button', { class: 'btn block id-pin-btn', onclick: () => { toggleIdPin(type, id); paint(); } });
  function paint() {
    const pinned = isIdPinned(type, id);
    btn.classList.toggle('on', pinned);
    btn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    btn.textContent = pinned ? '★ Saved to your identifier — tap to remove' : '☆ Save to my identifier';
  }
  paint();
  return btn;
}


// ---- TRANSPORT SCHEDULES (curated reference, ships with the app) -------------

// ---- DAY SUGGESTIONS (weather + nearby highly-rated) ------------------------
// dayUserLoc / todoFamily / todoPlan moved to js/screens/today.js with daySuggestScreen.
export function moodLine(m) {
  return m === 'wet' ? 'a good day for indoor culture, markets and cafes.'
    : m === 'hot' ? 'do outdoor sights early, then escape the midday heat indoors.'
    : 'great for outdoor sights and nature.';
}

// ---- Next plan item -----------------------------------------------------------
// The next thing on the traveller's own calendar — today or later — i.e. their plan.
// (Its old sibling, dailyStripCard — the full "Your day" card this fed — had zero
// callers left anywhere in the app after Home's own rebuild; removed as dead code
// during the full-site audit rather than left to bit-rot. This getter is still very
// much alive: js/screens/home.js's own next-stop card calls it directly.)
export function nextPlanItem() {
  const t = todayISO();
  return calItems().find((it) => it.date && it.date >= t) || null;
}

// ---- "Things to do" ranking: weather + time of day + day of week + profile ------
// A place counts as a "thing to do" when it is somewhere you go (not a stay, rental or
// transport hub). We rank the whole pool by how well it fits RIGHT NOW and attach short
// human reasons ("Good in the rain", "Best in the cool morning", "Matches your interests")
// shown as chips, so the "many options" always feel picked for this person, place and moment.
const TODO_RAIN_BAD = ['beach', 'hike', 'waterfall', 'viewpoint', 'park', 'nature', 'island', 'outdoors', 'dive', 'snorkel', 'garden', 'riverside'];
const TODO_NIGHT = ['nightlife', 'bars', 'clubs', 'cocktail', 'rooftop', 'streetfood'];
const TODO_CLOSED_AT_NIGHT = ['temple', 'museum', 'nature', 'hike', 'waterfall', 'park', 'viewpoint', 'wildlife', 'cave', 'garden'];
const TODO_DOABLE = ['culture', 'temple', 'museum', 'spectacle', 'heritage', 'nature', 'waterfall', 'hike', 'viewpoint', 'park', 'wildlife', 'hotspring', 'cave', 'garden', 'sunset', 'riverside', 'beach', 'island', 'market', 'shopping', 'streetfood', 'food', 'seafood', 'cafe', 'nightlife', 'bars', 'clubs', 'cocktail', 'rooftop', 'wellness', 'spa', 'dive', 'snorkel'];
export function todoDoable(p) {
  const c = p.categories || [];
  if (p.stayType) return false;
  if (c.includes('rental') || c.includes('transport')) return false;
  return c.some((x) => TODO_DOABLE.includes(x));
}
function todoHasCat(p, list) { return (p.categories || []).some((c) => list.includes(c)); }
// Things to do reads the same parts of the day as Home's "Right now" (partOfDay). It had its own
// buckets, so at 21:30 Home said night while this list said evening and still boosted sunset
// viewpoints. Before 5am is night, never "morning": 2am picks are bars, not temples.
const TODO_DAYPART = { lateNight: 'night', earlyMorning: 'morning', morning: 'morning', midday: 'midday', afternoon: 'afternoon', evening: 'evening', night: 'night' };
export function todoContext(rec, spot) {
  // The destination's clock, not the phone's: a phone on home time read 21:45 in Bangkok as
  // "Afternoon" here (audit F-27).
  const rn = regionNow();
  const hr = rn.hour;
  const daypart = TODO_DAYPART[partOfDay(hr)];
  const dow = rn.dow;
  const today = rec && rec.daily && rec.daily[0];
  let weather = 'clear';
  if (today) { if (isWet(today.code) || (today.rainProb || 0) >= 60) weather = 'wet'; else if (today.tmax != null && today.tmax >= 34) weather = 'hot'; }
  // Today's peak UV is advice for the daylight hours; at 21:45 "UV 8 Very high" was stale (F-27).
  const uv = (today && today.uv != null && daypart !== 'evening' && daypart !== 'night') ? today.uv : null;
  const air = getCachedAir(spotKey(spot));
  const aqi = air && air.aqi != null ? air.aqi : null;
  return { hr, daypart, dow, weekend: dow === 0 || dow === 6, weather, uv, aqi };
}
// Score a place for RIGHT NOW and collect human reasons. Higher = better fit.
export function todoScore(p, ctx, prefs, anchor) {
  const cats = p.categories || [];
  const er = effectiveRating(p.id, p.rating || 0);
  let s = er || 3;
  const reasons = [];
  // Weather. Markets are judged on their own (covered vs open-air) rather than lumped in with
  // TODO_RAIN_BAD/generic-good-in-the-rain — most night/walking-street/floating markets here
  // are open-air stalls, not shelter (see marketCovered).
  if (ctx.weather === 'wet') {
    if (isMarket(p)) {
      if (marketCovered(p)) { s += 0.5; reasons.push('☔ Covered market — good in the rain'); }
      else s -= 1.8;
    } else if (todoHasCat(p, TODO_RAIN_BAD)) s -= 1.8;
    else { s += 0.5; reasons.push('☔ Good in the rain'); }
  } else if (ctx.weather === 'hot') {
    if (todoHasCat(p, ['beach', 'island', 'water', 'waterfall', 'hotspring'])) { s += 0.7; reasons.push('🏊 Cool off from the heat'); }
    else if (todoHasCat(p, ['museum', 'wellness', 'spa']) || (cats.includes('culture') && !todoHasCat(p, ['temple', 'park']))) { s += 0.4; reasons.push('❄️ Out of the midday heat'); }
  } else if (todoHasCat(p, ['nature', 'viewpoint', 'hike', 'park', 'beach', 'waterfall', 'island'])) { s += 0.4; reasons.push('☀️ Great in clear weather'); }
  // Poor air discourages strenuous outdoor picks
  if (ctx.aqi != null && ctx.aqi > 150 && todoHasCat(p, TODO_RAIN_BAD)) s -= 0.8;
  // Time of day
  if (ctx.daypart === 'night') {
    if (todoHasCat(p, TODO_NIGHT)) { s += 0.9; reasons.push('🌙 Good tonight'); }
    else if (todoHasCat(p, TODO_CLOSED_AT_NIGHT)) s -= 1.4;   // likely shut / dark after hours
  } else if (ctx.daypart === 'evening') {
    if (todoHasCat(p, ['viewpoint', 'sunset', 'nightlife', 'food', 'streetfood', 'bars', 'rooftop', 'market'])) { s += 0.5; reasons.push('🌇 Nice this evening'); }
  } else if (ctx.daypart === 'morning') {
    if (todoHasCat(p, ['temple', 'culture', 'market', 'nature', 'hike', 'viewpoint'])) { s += 0.4; reasons.push('🌅 Best in the cool morning'); }
  } else if (ctx.daypart === 'midday') {
    if (todoHasCat(p, ['beach', 'museum', 'food', 'wellness', 'spa'])) s += 0.3;
  }
  // Markets only surface when they are open today
  if (isMarket(p)) {
    if (marketOnToday(p, ctx.dow)) { s += 0.6; reasons.push('🛍 Market on today'); }
    else s -= 1.0;
  }
  // Profile
  if ((prefs.interests || []).some((i) => cats.includes(i))) { s += 0.6; reasons.push('❤️ Matches your interests'); }
  if ((prefs.party === 'family' || prefs.withBaby) && p.kidFriendly === true) { s += 0.6; reasons.push('👨‍👩‍👧 Good with kids'); }
  if (prefs.budget && prefs.budget !== 'flexible' && (p.budgetTier === prefs.budget || p.budgetTier === 'any')) { s += 0.3; reasons.push('💰 Fits your price range'); }
  // Distance
  const dist = (anchor && p.coords) ? haversineKm(anchor, p.coords) : null;
  if (dist != null) s -= Math.min(dist, 200) / 90;
  return { p, er, s, dist, reasons, cats };
}
// The place's single most-identifying category family (beach beats nature, culture beats
// park, …) — used for the accent colour and the placeholder emoji when no photo exists.
// Now a thin alias over render-utils' placeFamilyKey(), which placeCatColor() also uses, so
// the colour and the emoji share one precedence list instead of two hand-synced copies.
export function placeFamily(p) { return placeFamilyKey(p); }
// The self-hosted, openly-licensed photo path for a place, or null. Same lookup as
// photoBlock, exposed so list cards can show a small recognition thumbnail offline.
export function placePhotoSrc(p) {
  const reg = p ? photoEntry(p.id) : null;
  return (p && p.photo) || (reg && reg.src) || null;
}
// A small (44px) recognition thumbnail for compact "near me" rows: a self-hosted photo when
// one exists, else a calm family-emoji placeholder. Helps a disoriented traveller confirm a
// place by sight. Hoisted, so the near-me rows above can call it.
export function rnThumb(p) {
  const src = placePhotoSrc(p);
  if (src) return h('img', { class: 'rn-thumb', src, alt: '', loading: 'lazy', decoding: 'async' });
  const fam = placeFamily(p);
  const ph = h('span', { class: 'rn-thumb ph' }, (FAMILY_META[fam] || FAMILY_META.other).emoji);
  // Upgrade this one node once the registry lands, rather than re-rendering the screen. The
  // box is the same fixed 44px either way, so nothing around it moves.
  if (!isPhotosLoaded()) {
    loadPhotos().then(() => {
      const late = placePhotoSrc(p);
      if (late && ph.isConnected) {
        ph.replaceWith(h('img', { class: 'rn-thumb', src: late, alt: '', loading: 'lazy', decoding: 'async' }));
      }
    }, () => { /* no registry, keep the placeholder */ });
  }
  return ph;
}
// A "thing to do" result card: a recognition thumbnail, coloured category tags, rating,
// distance and "why now" reason chips. Tapping opens the full detail page (with a photo).
export function todoCard(x, maxReasons) {
  const { p, er, dist, reasons, cats } = x;
  const rc = [];
  // Status/fit first (colour-coded): closed-now, the open/closes-at line and "may not suit
  // you" lead the chip row so they are not lost behind the "why now" reasons; all are set by
  // the list that renders us.
  if (x._closed) rc.push(attrTag('🔒 Closed now'));
  if (x._hoursLbl) rc.push(attrTag(x._hoursLbl));
  if (x._fit) rc.push(attrTag('⚠️ ' + x._fit));
  (reasons || []).slice(0, maxReasons || 2).forEach((r) => rc.push(attrTag(r)));
  const fam = placeFamily(p);
  const src = placePhotoSrc(p);
  const thumb = src
    ? h('img', { class: 'todo-thumb', src, alt: '', loading: 'lazy', decoding: 'async' })
    : h('span', { class: 'todo-thumb todo-thumb-ph', style: `background:${FAMILY_COLOR[fam] || FAMILY_COLOR.other}` }, (FAMILY_META[fam] || FAMILY_META.other).emoji);
  return h('button', { class: 'card place-card todo-card', style: `--cat:${FAMILY_COLOR[fam] || bucketColor(p)}`, onclick: () => go(`#place-${p.id}`) }, [
    h('div', { class: 'todo-body' }, [
      h('div', { class: 'place-head' }, [
        h('h2', {}, p.name),
        er ? h('span', { class: 'stars-static', style: `color:${ratingColor(er)}` }, starsStr(er)) : null,
      ]),
      h('div', { class: 'row-between', style: 'margin: var(--sp-0h) 0' }, [
        h('div', { class: 'cats' }, cats.slice(0, 3).map((c) => catTag(c))),
        (p.budgetTier && !p.isPin) ? tierBadge(p.budgetTier) : null,
      ]),
      rc.length ? h('div', { class: 'todo-reasons' }, rc) : null,
      h('p', { class: 'muted small', style: 'margin: var(--sp-0h) 0 0' }, [p.city, todoDistLabel(dist)].filter(Boolean).join(' · ')),
    ]),
    thumb,
  ]);
}
// Distance label that answers "how long to get there?": a walk time for close picks and an
// estimated road-drive time beyond that (see driveLabel), so every tier reads as time, not just
// straight-line km — the honest measure on the region's winding roads.
function todoDistLabel(dist) {
  if (dist == null) return null;
  const km = dist < 10 ? dist.toFixed(1) : String(Math.round(dist));
  const lbl = driveLabel(dist);
  return lbl ? `${km} km · ${lbl}` : `${km} km away`;
}


// ---- FESTIVALS & EVENTS -----------------------------------------------------
// Local calendar date as YYYY-MM-DD via the local Y/M/D getters — NEVER via toISOString(),
// which always serialises in UTC. This app's own supported countries (Thailand, Vietnam,
// Cambodia, Laos) all sit at UTC+7, so a UTC-based "today" silently returns YESTERDAY's
// date for roughly the first 7 hours of every local day — and the same mistake inside
// addDaysISO cancelled out its own +1-day advance for exactly that reason, so a plan due
// tomorrow could never show "Tomorrow" (see nextPlanItem's caller in js/screens/home.js).
// Confirmed via the full-site audit; every call site of todayISO()/addDaysISO() reads
// through these two functions, so fixing them here fixes every caller with no other
// changes needed. Mirrors the already-correct local-date pattern this codebase already
// uses in js/screens/calendar.js's own calYmd().
function localYMD(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
export function todayISO() { try { return localYMD(new Date()); } catch { return '2026-01-01'; } }
export function addDaysISO(iso, n) {
  try { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return localYMD(d); }
  catch { return iso; }
}
export function evShort(d) {
  try { return new Date(d + 'T00:00:00').toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' }); }
  catch { return d; }
}
// Compact festival date label: "13 Apr – 15 Apr 2026" or "24 Nov 2026".
export function evRange(e) {
  const y = (e.start || '').slice(0, 4);
  if (e.end && e.end !== e.start) return `${evShort(e.start)} – ${evShort(e.end)} ${y}`;
  return `${evShort(e.start)} ${y}`;
}

// The window festivals are matched against: the span of the user's own calendar
// entries if any exist, otherwise today through +90 days.
function tripWindow() {
  const dates = store.calendar.items.map((i) => i.date).filter(Boolean).sort();
  if (dates.length) return { start: dates[0], end: dates[dates.length - 1] };
  const t = todayISO();
  return { start: t, end: addDaysISO(t, 90) };
}
export function festivalsInWindow() {
  const { start, end } = tripWindow();
  return allEvents().filter((e) => e.end >= start && e.start <= end)
    .sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
}
// Exported: besides eventCard/festival screens below, js/screens/calendar.js's own
// calendarScreen reverse-imports this for its event day-cards' "Add to my plans" button.
export function addEventToCalendar(e, btn) {
  addCalendarItem({
    date: e.start, time: '', type: 'festival',
    title: `${e.flag || ''} ${e.name}`.trim(),
    place: (e.regions && e.regions[0]) || e.countryName || '',
    cost: '', currency: '', rating: 0, note: e.impact || '',
  });
  if (btn) { btn.textContent = 'Added ✓'; btn.disabled = true; }
}




// ---- NATURE FIELD GUIDE -----------------------------------------------------
let natureQuery = '';
let natureGroup = '';
// "Sounds around you" used to be a screen of its own — the same search, the same country
// picker and the same group chips as this one, over the 50 species that carry a recording.
// It is now this filter. A traveller who HEARD something and one who SAW something land in
// the same list, and either way the row they find already carries its ▶ and its ☆, so
// there is no second place to go to hear it or to keep it. #sounds still resolves (shared
// links, saved pins, the old Sounds tile) and opens the guide with this already on.
let natureCallsOnly = false;
// Which country the identify screens are scoped to (direct request: "identify should be by
// country"). Defaults to wherever the traveller is — see idCountry() — and '*' means all four.
// Module-level so the choice survives moving between #nature, #danger and #sounds within one
// session, which is the same reason wxMetric lives at module level in weather-ui.js.
let idCountryChoice = '';

// The country the identify screens open scoped to: the traveller's own, resolved the same way
// Places, Weather and Budget resolve theirs, so all of them agree about "where I am".
export function idCountry() {
  if (idCountryChoice) return idCountryChoice;
  const fs = focusSpot();
  return (fs && fs.spot && fs.spot.country) || getActiveCountry() || 'th';
}

// One control, used by every identify screen, so the scope reads and behaves identically on
// all of them. Deliberately a <select> and not four flag chips plus an "All": the same
// site-wide pass that collapsed the weather metrics and the expense categories — one compact
// control naming its current value, rather than a row of five buttons above every list.
// `onchange` re-renders the caller's list; the choice is remembered for the session.
export function idCountryPicker(onchange) {
  const cur = idCountry();
  const opts = [...COUNTRIES.map((c) => [c.id, `${c.flag} ${c.name}`]), ['*', '✶ All four countries']];
  const sel = selectEl(opts, idCountryChoice === '*' ? '*' : cur, (v) => { idCountryChoice = v; onchange(); },
    'Which country to identify things for');
  return h('label', { class: 'id-country-pick' }, [h('span', {}, 'Where you are'), sel]);
}
// The value to hand allSpecies()/produce filters: undefined when the traveller has asked for
// everything, so "all four" genuinely means unfiltered rather than a fifth country code.
export function idCountryFilter() { return idCountryChoice === '*' ? undefined : idCountry(); }
export function imageSearch(q) { return 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q); }

// ---- ANIMAL SOUNDS (bundled offline; falls back to iNaturalist online) -----
// Every species with `call: true` has a self-hosted recording in the SOUNDS registry
// (js/data/sounds.js) — sourced from Xeno-canto (birds) or iNaturalist (everything else),
// Creative-Commons licensed, credited in-app. Bundled calls play instantly offline. A
// species added to nature.js with `call: true` before a recording is sourced for it
// falls back to a live iNaturalist lookup by scientific name (needs a connection); if
// neither has a recording we say so in-app rather than navigating away. A species may
// optionally carry sound:{ xcQuery } to override the sciName-derived live-lookup query.
//
// A species is listed in the sounds tool only when it carries `call: true` — i.e. it
// makes a distinctive sound worth identifying by ear (birds, frogs, cicadas, gibbons,
// geckos…). Silent species (turtles, snakes, monitors, butterflies, beetles) are
// deliberately excluded so the list never offers something that cannot play.
export function hasCall(s) { return !!(s && s.call === true); }
function xcQuery(s) { return (s && s.sound && s.sound.xcQuery) || (s && s.sciName) || (s && s.commonName) || ''; }
function inatSoundUrl(s) {
  return `https://api.inaturalist.org/v1/observations?taxon_name=${encodeURIComponent(xcQuery(s))}`
    + '&sounds=true&order_by=votes&per_page=12&license=cc-by,cc-by-nc,cc-by-sa,cc-by-nc-sa,cc0';
}
// Only one call button (of possibly many on the Sounds list) is ever mid-toggle, since only
// one thing plays at a time app-wide (js/audio-control.js). Tracked here so starting a NEW
// call resets whichever OTHER button was showing Stop — startPlayback() silently supersedes
// the old audio without an 'ended'/'error' event of its own, so nothing else would revert it.
let activeCallBtn = null;
// …and the status line that belongs to it. Only matters now the controls live in a LIST: the
// ♪ credit a superseded row is still showing would otherwise read as "this one is playing
// too", with two or three rows claiming it at once. A call that ends on its own keeps its
// credit — that is the attribution for what you just heard.
let activeCallStatus = null;
// Put a call button back to its idle look. Three separate paths have to do this — the same
// button tapped again, a DIFFERENT button superseding this one, and playback ending — and
// they used to each spell it out, so the visible state and the accessible state could drift
// apart. One helper keeps them in step.
function idleCallBtn(b) {
  if (!b) return;
  b.disabled = false;
  b.textContent = b.dataset.idleLabel || b.textContent;
  b.classList.remove('is-playing');
  b.setAttribute('aria-pressed', 'false');
  delete b.dataset.playing;
}
export async function playCall(s, btn, statusEl) {
  // Tapping the same control again while its own call is playing stops it right there — the
  // button that started the sound is the one that can stop it, rather than a floating app-wide
  // pill (see js/screens/phrasebook.js's wireSpeak for the same pattern on the Talk screen).
  if (btn.dataset.playing === '1') { stopPlayback(); idleCallBtn(btn); activeCallBtn = null; activeCallStatus = null; return; }
  if (activeCallBtn && activeCallBtn !== btn) {
    idleCallBtn(activeCallBtn);
    if (activeCallStatus && activeCallStatus !== statusEl) activeCallStatus.textContent = '';
  }
  const bundled = s && s.id && SOUNDS[s.id];
  btn.dataset.idleLabel = btn.textContent;
  // Two callers now share this: a bare ▶ sitting in a browse row beside the star, and the
  // detail screen's full-width labelled button. Each carries its own stop/busy wording rather
  // than this hard-coding one string that has to fit both. On the icon button the visible
  // label is the only thing that changes between states, so aria-pressed carries that state
  // for a screen reader, which a text swap alone never announces.
  const stopLabel = btn.dataset.stopLabel || '⏹ Stop';
  const busyLabel = btn.dataset.busyLabel || 'Loading call…';
  const resetBtn = () => { idleCallBtn(btn); if (activeCallBtn === btn) { activeCallBtn = null; activeCallStatus = null; } };
  const markPlaying = () => { btn.disabled = false; btn.textContent = stopLabel; btn.classList.add('is-playing'); btn.setAttribute('aria-pressed', 'true'); btn.dataset.playing = '1'; activeCallBtn = btn; activeCallStatus = statusEl; };
  if (bundled) {
    btn.disabled = true; btn.textContent = busyLabel; statusEl.textContent = '';
    try {
      const audio = new Audio(bundled.src);
      // Shared registry (see js/audio-control.js): stops any TTS speech that's playing, and
      // stops a previous call's own audio, replacing the old "one shared element"
      // pause-before-reassign approach.
      const done = startPlayback(() => { try { audio.pause(); } catch { /* ignore */ } });
      audio.addEventListener('ended', () => { done(); resetBtn(); });
      audio.addEventListener('error', () => { done(); resetBtn(); statusEl.textContent = 'Could not play the recording here.'; });
      await audio.play();
      markPlaying();
      statusEl.textContent = `♪ ${s.commonName} — ${bundled.credit}`;
    } catch (e) {
      resetBtn();
      statusEl.textContent = 'Could not play the recording here.';
    }
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) { statusEl.textContent = 'Connect to the internet to hear calls.'; return; }
  btn.disabled = true; btn.textContent = busyLabel; statusEl.textContent = '';
  try {
    const res = await fetchTimeout(inatSoundUrl(s), {}, 15000);
    const d = await res.json();
    let snd = null;
    for (const r of (d.results || [])) { const a = (r.sounds || []).find((x) => x && x.file_url); if (a) { snd = a; break; } }
    if (!snd) throw new Error('no recording');
    const audio = new Audio(snd.file_url);
    const done = startPlayback(() => { try { audio.pause(); } catch { /* ignore */ } });
    audio.addEventListener('ended', () => { done(); resetBtn(); });
    audio.addEventListener('error', () => { done(); resetBtn(); statusEl.textContent = 'Could not play the recording here — check your connection and try again.'; });
    await audio.play();
    markPlaying();
    const credit = (snd.attribution || '').replace(/^\(c\)\s*/, '').replace(/,\s*some rights reserved.*$/i, '') || 'an iNaturalist contributor';
    statusEl.textContent = `♪ ${s.commonName} — ${credit} · via iNaturalist (CC)`;
  } catch (e) {
    resetBtn();
    statusEl.textContent = 'No recording is available for this one yet.';
  }
}

export function natureScreen(open) {
  // #sounds resolves here with the filter already on — see the natureCallsOnly note above.
  if (open === 'calls') natureCallsOnly = true;
  const viaSounds = open === 'calls';
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Identify nature', '#home'));
  wrap.append(screenHint('Browse or search the region’s wildlife and plants. Tap a name for field marks and a photo search, ▶ to hear its call — the recordings are bundled, so they play offline — and ☆ to keep it in your identifier. Recordings are Creative Commons, from Xeno-canto and iNaturalist.'));

  const search = h('input', { class: 'search', type: 'search', 'aria-label': 'Search', placeholder: 'Search by name…', value: natureQuery,
    oninput: debounce((e) => { natureQuery = e.target.value; renderList(); }, 120) });
  wrap.append(search);
  // Scoped to one country, the traveller's own by default. Everything that lives across the
  // region still shows in every country; what drops out is what is not there — the reef and
  // open-water species for a traveller in landlocked Laos, and the dozen range-restricted
  // animals. "All four countries" is one tap away for anyone planning rather than looking.
  wrap.append(idCountryPicker(() => { renderChips(); renderCallChip(); renderCount(); renderList(); }));
  const countEl = h('p', { class: 'tiny muted id-country-count' }, '');
  wrap.append(countEl);

  // Group chips live in their own wrapper, rebuilt by renderChips() rather than computed
  // once, so they pick up NATURE_GROUPS once nature.js lands (see loadNature() near the
  // top of this file) instead of freezing at the empty pre-load default (just "All").
  const chipsWrap = h('div', {});
  wrap.append(chipsWrap);
  // The call filter is a SECOND axis: it cuts across every group, so it is its own toggle
  // rather than a ninth chip in the single-select group row above, which would have made
  // "Birds" and "Has a call" look mutually exclusive when they are not.
  const callWrap = h('div', {});
  wrap.append(callWrap);

  wrap.append(h('div', { class: 'card' }, [
    h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-2)' }, 'Have a photo? Identify it online (needs internet):'),
    h('div', { class: 'row-between' }, [
      h('a', { class: 'btn ghost', href: 'https://lens.google.com/', target: '_blank', rel: 'noopener' }, 'Google Lens ↗'),
      h('a', { class: 'btn ghost', href: 'https://www.inaturalist.org/observations/identify', target: '_blank', rel: 'noopener' }, 'iNaturalist ↗'),
    ]),
  ]));

  const listEl = h('div', {});
  wrap.append(listEl);
  // Everything in the chosen country, before the group and search filters — what both chip
  // rows count against, so their numbers agree with each other.
  function scoped() { return allSpecies({ cc: idCountryFilter() }); }
  function renderChips() {
    // With the call filter on, a group with nothing audible in this country is dropped rather
    // than offered and then found empty — exactly what the old Sounds screen did with its own
    // chips. If the group the traveller was on is one of those, fall back to All rather than
    // render a list that cannot have anything in it.
    const audible = natureCallsOnly ? scoped().filter(hasCall) : null;
    const groups = [{ id: '', label: 'All', emoji: '✶' }].concat(NATURE_GROUPS)
      .filter((g) => !g.id || !audible || audible.some((s) => s.group === g.id));
    if (natureGroup && !groups.some((g) => g.id === natureGroup)) natureGroup = '';
    chipsWrap.innerHTML = '';
    const groupChips = h('div', { class: 'chips' }, groups.map((g) =>
      h('button', { class: 'chip', 'aria-pressed': natureGroup === g.id ? 'true' : 'false', dataset: { g: g.id },
        onclick: () => { natureGroup = g.id; groupChips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.g === g.id ? 'true' : 'false')); renderList(); } },
        `${g.emoji} ${g.label}`)));
    chipsWrap.append(groupChips);
  }
  // The whole of the old Sounds screen, as one toggle. Carries the live count so the traveller
  // knows what they are narrowing to before they tap, which is what that screen's own chip
  // counts were for.
  function renderCallChip() {
    const n = scoped().filter(hasCall).length;
    callWrap.innerHTML = '';
    if (!n) { natureCallsOnly = false; return; }
    const chip = h('button', { class: 'chip', 'aria-pressed': natureCallsOnly ? 'true' : 'false',
      onclick: () => {
        natureCallsOnly = !natureCallsOnly;
        // Arrived on #sounds and turned the filter off: leave that route, so the hash keeps
        // describing what is on screen and a later re-render cannot put the filter back on.
        if (!natureCallsOnly && viaSounds) { go('#nature'); return; }
        renderChips(); renderCallChip(); renderCount(); renderList();
      } }, `🔊 Has a call (${n})`);
    callWrap.append(h('div', { class: 'chips' }, [chip]));
  }
  // Direct node reference (countEl), never a lookup through wrap — mount()'s automatic
  // section folding re-parents these children and a querySelector from here would come back
  // null on the second call.
  function renderCount() {
    // The line has to describe what is actually being counted, or it contradicts the filter
    // sitting right above it: 216 records, or the 50 of them you can hear.
    const noun = natureCallsOnly ? 'species with a call' : 'records';
    const keep = (arr) => (natureCallsOnly ? arr.filter(hasCall) : arr);
    const cc = idCountryFilter();
    const total = keep(allSpecies()).length;
    if (!total) { countEl.textContent = ''; return; }
    if (!cc) { countEl.textContent = `All ${total} ${noun}, across all four countries.`; return; }
    const here = keep(allSpecies({ cc })).length;
    const c = getCountry(cc);
    countEl.textContent = here === total
      ? `All ${total} ${noun} occur in ${c ? c.name : 'this country'}.`
      : `${here} of ${total} ${noun} occur in ${c ? c.name : 'this country'} — the other ${total - here} are elsewhere in the region.`;
  }
  function renderList() {
    listEl.innerHTML = '';
    let results = allSpecies({ q: natureQuery.trim(), group: natureGroup, cc: idCountryFilter() });
    if (natureCallsOnly) results = results.filter(hasCall);
    if (!results.length) {
      listEl.append(h('p', { class: 'empty' }, allSpecies().length === 0
        ? 'The nature guide is being prepared — reconnect once to download it.'
        : natureCallsOnly
          ? 'Nothing that matches here has a recorded call. Turn off “Has a call” to see the rest.'
          : 'No species match here. Try a different search or group, or switch to all four countries above.'));
      return;
    }
    results.forEach((s) => listEl.append(speciesCard(s)));
  }
  renderChips();
  renderCallChip();
  renderCount();
  renderList();
  if (!isNatureLoaded()) {
    const redraw = () => { renderChips(); renderCallChip(); renderCount(); renderList(); };
    loadNature().then(redraw, redraw);
  }
  mount(wrap, '#home');
}

// One row in the identify browse lists (#nature and #danger): the species, then — only when
// there is a recording for it — a ▶ that plays its call without leaving the list, then the
// ☆ that saves it to My identifier. Left to right in the order the question is actually
// asked: what is it, what does it sound like, keep it. A species with no recording shows NO
// play button rather than a disabled one, so every ▶ on screen is one that plays — and
// since all 50 call-carrying species have a bundled clip, it plays offline too. The status
// line (recordist credit, or why it could not play) takes its own row below and collapses
// away while empty, so a silent card is exactly as tall as it was before.
export function speciesCard(s) {
  const g = NATURE_GROUPS.find((x) => x.id === s.group);
  const main = h('button', { class: 'id-cardmain', onclick: () => go(`#species-${s.id}`) }, [
    recogThumb(s, s.emoji || (g && g.emoji) || '🔎'),
    h('span', { class: 'grow' }, [h('div', { class: 'en' }, s.commonName), h('div', { class: 'sci' }, s.sciName || '')]),
    s.dangerous ? h('span', { class: 'tier high' }, 'Caution') : null,
  ]);
  const row = [main];
  let status = null;
  if (hasCall(s)) {
    status = h('div', { class: 'id-callstatus' });
    const play = h('button', {
      class: 'id-play',
      'aria-pressed': 'false',
      'aria-label': `Play the ${s.commonName} call`,
      title: 'Hear its call',
      dataset: { stopLabel: '⏹', busyLabel: '…' },
      onclick: (e) => { e.stopPropagation(); playCall(s, play, status); },
    }, '▶');
    row.push(play);
  }
  row.push(idPinStar('species', s.id));
  if (status) row.push(status);
  return h('div', { class: 'card species-card id-cardrow' }, row);
}


// The traveller's own collection of identified things — reached from the YOU hub, built
// the same way the personal phrasebook gathers pinned phrases. Groups pins by type,
// preserves each type's pin order, and offers one-tap removal + links back to the tools.
function idSavedSub(type, o) {
  if (type === 'species') return o.sciName || '';
  if (type === 'dish') return o.countryName || '';
  return o.season || (o.names && o.names.th) || '';
}
   // 'type' (auto groups) | 'tag' (the user's own categories)
export let idEditKey = null;      // "type:id" of the saved row whose edit panel is open, or null

// One saved row: reopen (tap the name), reorder within its group (↑/↓), edit (✎ →
// tags + note), and remove (✕). `groupKeys` is the ordered list of keys shown in this
// group, so the move buttons know the row's position and where the swap lands.
export function idSavedRow(type, spec, o, groupKeys) {
  const key = idPinKey(type, o.id);
  const meta = idMetaGet(key);
  const sub = idSavedSub(type, o);
  const gi = groupKeys.indexOf(key);
  const editing = idEditKey === key;

  const main = h('button', { class: 'id-saved-main', onclick: () => go(spec.hash(o.id)) }, [
    h('span', { class: 'id-saved-emoji' }, o.emoji || spec.emoji),
    h('span', { class: 'id-saved-txt' }, [
      h('span', { class: 'id-saved-name' }, spec.name(o)),
      sub ? h('span', { class: 'id-saved-sub' }, sub) : null,
      meta.tags.length ? h('span', { class: 'id-saved-tags' }, meta.tags.map((t) => h('span', { class: 'id-tag' }, t))) : null,
      meta.note ? h('span', { class: 'id-saved-note' }, `📝 ${meta.note}`) : null,
    ]),
  ]);
  const ctrls = h('div', { class: 'id-row-ctrls' }, [
    h('button', { class: 'chip id-move', 'aria-label': `Move ${spec.name(o)} up`, disabled: gi <= 0 ? '' : null,
      onclick: () => { idMovePin(key, -1, groupKeys); render(); } }, '↑'),
    h('button', { class: 'chip id-move', 'aria-label': `Move ${spec.name(o)} down`, disabled: gi >= groupKeys.length - 1 ? '' : null,
      onclick: () => { idMovePin(key, 1, groupKeys); render(); } }, '↓'),
    h('button', { class: 'chip id-editbtn' + (editing ? ' on' : ''), 'aria-pressed': editing ? 'true' : 'false', 'aria-label': `Edit ${spec.name(o)}`,
      onclick: () => { idEditKey = editing ? null : key; render(); } }, '✎'),
    h('button', { class: 'chip id-remove', 'aria-label': `Remove ${spec.name(o)}`,
      onclick: () => { if (idEditKey === key) idEditKey = null; toggleIdPin(type, o.id); render(); } }, '✕'),
  ]);
  const rowTop = h('div', { class: 'id-saved-row' }, [main, ctrls]);
  if (!editing) return rowTop;

  const tagChips = meta.tags.map((t) =>
    h('button', { class: 'id-tag removable', 'aria-label': `Remove tag ${t}`, onclick: () => { idRemoveTag(key, t); render(); } }, [t, h('span', { class: 'x' }, '✕')]));
  const tagInput = h('input', { class: 'id-tag-input', type: 'text', list: 'id-tags-datalist', placeholder: 'Add a category / tag…', maxlength: '24',
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); if (idAddTag(key, e.target.value)) render(); } } });
  const addBtn = h('button', { class: 'btn ghost id-tag-addbtn', onclick: () => { if (idAddTag(key, tagInput.value)) render(); } }, 'Add');
  const noteInput = h('input', { class: 'id-note-input', type: 'text', value: meta.note, placeholder: 'Add a note (e.g. tried in Pai, loved it)…', maxlength: '160',
    onchange: (e) => { idSetNote(key, e.target.value); } });
  const panel = h('div', { class: 'id-edit-panel' }, [
    h('div', { class: 'id-edit-label' }, 'Categories / tags'),
    tagChips.length ? h('div', { class: 'id-edit-tags' }, tagChips) : h('div', { class: 'muted', style: 'font-size:13px;margin: var(--sp-0h) 0' }, 'No tags yet — add one to file this into a category.'),
    h('div', { class: 'id-tag-add' }, [tagInput, addBtn]),
    h('div', { class: 'id-edit-label' }, 'Note'),
    noteInput,
  ]);
  return h('div', { class: 'id-saved-block' }, [rowTop, panel]);
}


// ---- BEST OF / RECOMMENDATIONS ----------------------------------------------
export const FORWHO_EMOJI = { families: '👨‍👩‍👧', couples: '💑', everyone: '⭐', budget: '🪙', foodies: '🍜', adventure: '🧗', nightlife: '🍸', firsttimers: '🧭' };


// ---- TRIP PLANNER (itinerary + budget) --------------------------------------
// A stop's date line: a single arrival day, or an arrive→leave range with an inclusive day count
// (so "10 days in Chiang Mai" reads as one entry). Tolerates old stops that carry only `date`.
export function stopDateLabel(s) {
  if (!s) return '';
  const from = s.date || '';
  const to = (s.endDate && s.endDate >= from) ? s.endDate : '';
  if (from && to && to !== from) return `${from} → ${to} · ${wxDiffDays(from, to) + 1} days`;
  return from || to || '';
}
