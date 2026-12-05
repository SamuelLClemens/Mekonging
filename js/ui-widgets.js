// Shared, generic UI primitives used across nearly every screen in main.js — form
// fields, collapsible cards, modal/confirm dialogs, the read-aloud bar, and the
// location/currency pickers. Extracted from main.js to shrink the file every future
// edit has to load. See the plan history for the extraction rationale.

import { h } from './util.js';
import { store, save } from './state.js';
import { speak, stop as stopSpeak } from './tts.js';
import { WEATHER_SPOTS, spotKey } from './weather.js';
import { findPlaces, loadPlaceList, placeListReady, placeForKey, rememberPlace, placeLabel, placeSub } from './place-search.js';
import { retranslate } from './i18n.js';
import { CURRENCY_CODES, currencyFlag, currencySymbol } from './currency.js';

// ---- Read-aloud reader ------------------------------------------------------
// Play/pause long-form text (history, guides, first aid) at a chosen speed. Speech is
// sentence-chunked and chained via the utterance onend, because the native pause/resume is
// unreliable across browsers; chunking gives dependable stop + speed changes. Device voice
// only — rate applies there — so the bar returns null when no device voice exists for the
// locale (never a control that cannot obey the chosen speed). Reads are cancelled on
// navigation via stopAllReaders() in render(). The chosen speed persists in prefs.readRate.
const READ_RATES = [1, 1.25, 1.5, 2];
let readerStops = [];
export function stopAllReaders() { const s = readerStops; readerStops = []; s.forEach((fn) => { try { fn(); } catch { /* noop */ } }); }
function splitSentences(text) {
  return String(text || '').replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]*(?:\s|$)/g) || [];
}
export function readAloudBar(getText, locale = 'en-US') {
  // Gate on the API existing, NOT on voices being loaded: Chromium returns an empty voice
  // list until 'voiceschanged' fires (often after this first render), so a hasVoiceFor()
  // gate here would wrongly hide the control on a fresh load. Voices are reliably present by
  // the time the user taps play; if a device genuinely lacks the voice, speak() returns false
  // and the reader simply resets (graceful no-op).
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  let rate = READ_RATES.includes(store.profile.prefs.readRate) ? store.profile.prefs.readRate : 1;
  let chunks = [], idx = 0, playing = false, gen = 0;
  const playBtn = h('button', { class: 'btn ghost read-play', 'aria-label': 'Read this aloud' }, '🔊 Read aloud');
  const rateBtn = h('button', { class: 'btn ghost read-rate', 'aria-label': 'Reading speed' }, `${rate}×`);
  const reset = () => { gen += 1; playing = false; idx = 0; stopSpeak(); playBtn.textContent = '🔊 Read aloud'; playBtn.classList.remove('playing'); };
  const next = () => {
    if (!playing) return;
    if (idx >= chunks.length) { reset(); return; }
    const myGen = gen;
    const ok = speak((chunks[idx] || '').trim(), locale, {
      rate,
      onend: () => { if (myGen === gen && playing) { idx += 1; next(); } },
      onerror: () => { if (myGen === gen) reset(); },
    });
    if (!ok) reset();
  };
  playBtn.onclick = () => {
    if (playing) { reset(); return; }
    chunks = splitSentences(getText());
    if (!chunks.length) return;
    idx = 0; playing = true; playBtn.textContent = '⏸ Stop'; playBtn.classList.add('playing');
    next();
  };
  rateBtn.onclick = () => {
    rate = READ_RATES[(READ_RATES.indexOf(rate) + 1) % READ_RATES.length];
    store.profile.prefs.readRate = rate; save();
    rateBtn.textContent = `${rate}×`;
    if (playing) { gen += 1; stopSpeak(); next(); } // re-speak the current sentence at the new speed
  };
  readerStops.push(reset);
  return h('div', { class: 'read-aloud' }, [playBtn, rateBtn]);
}

// Reusable collapsible: a <details>/<summary> pair with the body appended as direct children
// (no wrapper div, so existing CSS that targets the details keeps working). `body` may be a
// node, an array of nodes, or a function returning either (evaluated eagerly here). opts:
// { open } start expanded, { cls } override the default 'filters-collapse' class.
export function foldable(summary, body, opts = {}) {
  const det = h('details', { class: opts.cls || 'filters-collapse' });
  if (opts.open) det.setAttribute('open', '');
  det.append(h('summary', {}, summary));
  const content = typeof body === 'function' ? body() : body;
  (Array.isArray(content) ? content : [content]).forEach((n) => { if (n) det.append(n); });
  return det;
}

// Turn an existing .card node (whose FIRST child is its <h2> heading) into a collapsible card:
// the heading becomes the <summary> and the rest becomes the body, so any hub card can be
// minimised/expanded without rewriting its builder. Open/closed persists under prefs[key] once
// the traveller has actually toggled it; until then it falls back to `defaultOpen` (defaults to
// true, matching every existing caller). Pass `key: null` for a fold with no persistence at all
// (always just `defaultOpen`, e.g. Places' reference cards, which reset closed each visit by
// design). A node with no leading <h2> is returned unchanged.
export function collapsibleCard(node, key, defaultOpen = true) {
  if (!node) return null;
  const head = node.firstElementChild;
  if (!head || head.tagName !== 'H2') return node;
  const det = h('details', { class: (node.className || '') + ' foldcard' });
  const pref = key ? store.profile.prefs[key] : undefined;
  if (pref === undefined ? defaultOpen : pref) det.setAttribute('open', '');
  det.append(h('summary', { class: 'foldcard-sum' }, head.textContent));
  head.remove();
  while (node.firstChild) det.append(node.firstChild);
  if (key) det.addEventListener('toggle', () => { store.profile.prefs[key] = det.open; save(); });
  return det;
}

// A details/summary wrapper matching collapsibleCard's visual output (card+foldcard classes,
// foldcard-sum summary) but — unlike collapsibleCard, which MOVES a card's children into the
// new <details> once and discards the now-empty original node — keeps `bodyEl` itself as the
// live child. Needed wherever the body re-renders its own content repeatedly (live GPS
// updates, async data resolving) — collapsibleCard's one-shot child-extraction would silently
// orphan every later re-render from the visible DOM. Originally a Places-only closure;
// promoted here once the standalone map screen needed the identical behaviour.
export function foldedCard(title, bodyEl, key, defaultOpen) {
  const det = h('details', { class: 'card foldcard' });
  const pref = key ? store.profile.prefs[key] : undefined;
  if (pref === undefined ? defaultOpen : pref) det.setAttribute('open', '');
  det.append(h('summary', { class: 'foldcard-sum' }, title), bodyEl);
  if (key) det.addEventListener('toggle', () => { store.profile.prefs[key] = det.open; save(); });
  return det;
}

// Shared modal behaviour for overlay dialogs: close on Escape, keep Tab focus inside the
// dialog, and restore focus to whatever was focused before it opened. `rootEl` is the
// backdrop appended to <body>; the element carrying role="dialog" (rootEl itself or a
// descendant) gets aria-modal and receives initial focus. Returns an idempotent close().
// Every currently-open modal's close() is tracked here so a route change can force them
// all shut. A modal's backdrop lives on <body>, a sibling of #app — the router's normal
// screen re-render never touches it, so without this an open sheet would survive
// navigation as an orphaned full-screen overlay. Called once from main.js's hashchange
// listener; harmless (empty set) when nothing is open.
const _openModals = new Set();
export function closeAllModals() { [..._openModals].forEach((fn) => fn()); }

export function openModal(rootEl, onClose) {
  const dialog = rootEl.matches('[role="dialog"]') ? rootEl : (rootEl.querySelector('[role="dialog"]') || rootEl);
  dialog.setAttribute('aria-modal', 'true');
  if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
  const prev = document.activeElement;
  const focusables = () => [...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
  let closed = false;
  function close() {
    if (closed) return; closed = true;
    _openModals.delete(close);
    document.removeEventListener('keydown', onKey, true);
    rootEl.remove();
    try { if (prev && prev.focus) prev.focus(); } catch { /* noop */ }
    if (onClose) onClose();
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      const f = focusables();
      if (!f.length) { e.preventDefault(); dialog.focus(); return; }
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  _openModals.add(close);
  document.addEventListener('keydown', onKey, true);
  document.body.append(rootEl);
  // A modal's backdrop is a sibling of #app, so mount()'s interface-language pass never sees
  // it. Without this, picking a non-English language would translate every screen but leave
  // every sheet, confirm dialog and bottom-sheet in English. Dynamic import keeps this module
  // free of a hard dependency on i18n (and of any import cycle through it).
  import('./i18n.js').then((m) => { try { m.translateTree(rootEl); m.autoTranslateTree(rootEl).catch(() => {}); } catch { /* noop */ } }).catch(() => {});
  setTimeout(() => { const f = focusables(); (f[0] || dialog).focus(); }, 0);
  return close;
}

// A tiny inline "ⓘ" help affordance: a <details> whose <summary> is just the icon, so it
// costs no standing space until tapped. Reuses the existing disclosure mechanism (same as
// foldable/collapsibleCard above) rather than inventing a new component, per the UX brief's
// explicit instruction. Place it inline next to a heading or label; the text drops in below
// on open. aria-expanded is kept in sync manually since native <details> does not expose it.
export function infoTip(text) {
  const det = h('details', { class: 'info-tip' });
  const sum = h('summary', { 'aria-label': 'More info', 'aria-expanded': 'false' }, 'ⓘ');
  det.append(sum, h('p', { class: 'tiny muted' }, text));
  det.addEventListener('toggle', () => sum.setAttribute('aria-expanded', det.open ? 'true' : 'false'));
  return det;
}

// The screen-level sibling of infoTip: the standing explainer paragraph that used to sit
// under a topbar, telling the traveller what a screen is for, folded down to a single ⓘ row.
//
// Those paragraphs were three and four lines each and there is one at the top of sixteen
// screens, so on a phone the first thing below the title was consistently prose and the
// actual content — the list, the map, the search box — started below the fold. The text is
// worth keeping; standing space at the top of a screen is not what it is worth. Same
// disclosure mechanism as infoTip, but block-level so the text reads at full width when it
// is opened, and with a visible label so the affordance is not a bare glyph.
// Help text, behind an icon, taking one small row instead of a paragraph.
//
// This used to render the label ("What this is") beside the icon, and screens additionally
// carried loose explanatory paragraphs of their own — a decide-now shortlist tip here, an
// orientation note there — so a traveller opening a screen met a wall of instructions before
// any of the content they came for. Places alone spent 123px on one. The text has not been
// deleted: it is one tap away, always, on every screen that has it, instead of once and then
// never again.
//
// The visible control is the ⓘ alone. `label` is still the accessible name, so a screen
// reader hears something meaningful rather than a symbol, and it becomes the visible text
// again once the hint is open — at which point naming what you are reading is useful rather
// than noise.
export function screenHint(text, label = 'What this is') {
  const det = h('details', { class: 'screen-hint' });
  const sum = h('summary', { 'aria-expanded': 'false', 'aria-label': label, title: label }, [
    h('span', { class: 'screen-hint-ic', 'aria-hidden': 'true' }, 'ⓘ'),
    h('span', { class: 'screen-hint-lbl' }, label),
  ]);
  det.append(sum, h('p', { class: 'map-hint', style: 'margin-top: var(--sp-1h)' }, text));
  det.addEventListener('toggle', () => sum.setAttribute('aria-expanded', det.open ? 'true' : 'false'));
  return det;
}

// Promise-based confirmation built on openModal — the styled, focus-trapped, in-app
// replacement for the native blocking window.confirm. Resolves true on confirm and false on
// cancel / Escape / backdrop tap. opts: { title, body, confirmLabel, cancelLabel, danger }.
export function confirmAction(opts = {}) {
  const { title = 'Are you sure?', body = '', confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = false } = opts;
  return new Promise((resolve) => {
    let close = null, settled = false;
    const done = (val) => { if (settled) return; settled = true; resolve(val); if (close) close(); };
    const backdrop = h('div', { class: 'sheet-backdrop center' });
    const dialog = h('div', { class: 'sheet confirm-card', role: 'dialog', 'aria-label': title }, [
      h('h3', {}, title),
      body ? h('p', { style: 'margin: 0 0 var(--sp-4)' }, body) : null,
      h('div', { class: 'confirm-actions' }, [
        h('button', { class: 'btn ghost', onclick: () => done(false) }, cancelLabel),
        h('button', { class: 'btn' + (danger ? ' danger' : ''), onclick: () => done(true) }, confirmLabel),
      ]),
    ]);
    backdrop.append(dialog);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) done(false); });
    close = openModal(backdrop, () => done(false));
  });
}

// The one-button sibling of confirmAction: the in-app replacement for the native blocking
// window.alert (which iOS standalone PWAs may suppress). Resolves when the traveller taps OK,
// presses Escape or taps the backdrop. A message that is not a string (an Error) is read as its message.
export function notice(message, opts = {}) {
  const { title = '', okLabel = 'OK' } = opts;
  const text = (message && typeof message === 'object' && 'message' in message) ? String(message.message) : String(message == null ? '' : message);
  return new Promise((resolve) => {
    let close = null, settled = false;
    const done = () => { if (settled) return; settled = true; resolve(); if (close) close(); };
    const backdrop = h('div', { class: 'sheet-backdrop center' });
    const dialog = h('div', { class: 'sheet confirm-card', role: 'alertdialog', 'aria-label': title || text.slice(0, 60) }, [
      title ? h('h3', {}, title) : null,
      h('p', { style: 'margin: 0 0 var(--sp-4)' }, text),
      h('div', { class: 'confirm-actions' }, [h('button', { class: 'btn', onclick: done }, okLabel)]),
    ]);
    backdrop.append(dialog);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) done(); });
    close = openModal(backdrop, done);
  });
}

// The text-entry sibling of confirmAction, and the in-app replacement for the native
// blocking window.prompt (which iOS standalone PWAs suppress entirely, so a prompt-based
// flow would simply do nothing there). Resolves the trimmed string on confirm, or null on
// cancel / Escape / backdrop tap — null and '' are deliberately distinguishable so a caller
// can tell "cancelled" from "cleared the field".
// opts: { title, body, label, value, placeholder, confirmLabel, cancelLabel, maxLength, multiline }.
export function promptAction(opts = {}) {
  const {
    title = 'Edit', body = '', label = '', value = '', placeholder = '',
    confirmLabel = 'Save', cancelLabel = 'Cancel', maxLength = 80, multiline = false,
  } = opts;
  return new Promise((resolve) => {
    let close = null, settled = false;
    const done = (val) => { if (settled) return; settled = true; resolve(val); if (close) close(); };
    const input = multiline
      ? h('textarea', { class: 'ta', rows: '3', maxlength: String(maxLength), placeholder })
      : h('input', { type: 'text', maxlength: String(maxLength), placeholder });
    input.value = value == null ? '' : String(value);
    // Enter submits on the single-line variant only; in a textarea it has to insert a newline.
    if (!multiline) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(input.value.trim()); } });
    const backdrop = h('div', { class: 'sheet-backdrop center' });
    const dialog = h('div', { class: 'sheet confirm-card', role: 'dialog', 'aria-label': title }, [
      h('h3', {}, title),
      body ? h('p', { class: 'muted prompt-body' }, body) : null,
      label ? field(label, input) : input,
      h('div', { class: 'confirm-actions' }, [
        h('button', { class: 'btn ghost', onclick: () => done(null) }, cancelLabel),
        h('button', { class: 'btn', onclick: () => done(input.value.trim()) }, confirmLabel),
      ]),
    ]);
    backdrop.append(dialog);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) done(null); });
    close = openModal(backdrop, () => done(null));
    // openModal moves focus to the dialog; put it on the field the user came here to type in.
    try { setTimeout(() => { input.focus(); if (!multiline) input.select(); }, 0); } catch { /* focus is a nicety */ }
  });
}

// `onchange` is optional (defaults to a no-op) — most call sites just read `.value` on
// submit, but a display-currency switcher needs to react immediately (see
// budgetSummaryCard's totalsCurrencyRow), so the widget supports both without a second,
// parallel picker to keep in sync.
// Labelled by flag + symbol rather than the ISO code (direct request): "🇹🇭 ฿" is what is
// printed on the price tag the traveller is holding, where "THB" is a code they have to
// translate. The flag carries the disambiguation the symbol alone cannot — $, A$, C$ and S$
// are four different currencies — so both are kept and the code is dropped. `aria-label`
// still names the currency in full so a screen reader is not left reading out an emoji.
export function currencySelect(current, onchange) {
  return selectEl(CURRENCY_CODES.map((c) => [c, `${currencyFlag(c)} ${currencySymbol(c) || c}`.trim()]),
    current, onchange || (() => {}), 'Currency');
}

// "Show prices in" — the SAME setting as Settings' home currency (store.profile.homeCurrency),
// offered where prices are actually read, so choosing euros on the transport screen also
// re-expresses budget totals and every other converted price, rather than being a second,
// screen-local preference that disagrees with the first. Sets currencyManual for the reason
// Settings does (a later language change must not move it). The local price is always kept
// beside the conversion, because that is what gets paid.
export function pricesInPicker(onChange) {
  const p = store.profile;
  const sel = selectEl(CURRENCY_CODES.map((c) => [c, `${currencyFlag(c)} ${currencySymbol(c) || c} · ${c}`.trim()]),
    p.homeCurrency || 'USD', (v) => { p.homeCurrency = v; p.currencyManual = true; save(); if (onChange) onChange(v); },
    'Show prices in');
  return h('label', { class: 'prices-in' }, [h('span', {}, '💱 Show prices in'), sel]);
}

let _fieldSeq = 0;
export function field(labelText, control) {
  // Associate the <label> with its control (programmatic label for screen readers):
  // give the labelable element an id and point the label's `for` at it.
  const target = control && (/^(INPUT|SELECT|TEXTAREA)$/.test(control.tagName || '')
    ? control
    : (control.querySelector && control.querySelector('input, select, textarea')));
  if (target && !target.id) target.id = 'fld-' + (++_fieldSeq);
  return h('div', { class: 'field' }, [h('label', target && target.id ? { for: target.id } : {}, labelText), control]);
}
export function selectEl(options, current, onchange, ariaLabel) {
  const opts = options.map((o) => Array.isArray(o) ? o : [o, o]);
  const attrs = { onchange: (e) => onchange(e.target.value) };
  if (ariaLabel) attrs['aria-label'] = ariaLabel;
  return h('select', attrs,
    opts.map(([val, lbl]) => h('option', { value: val, selected: val === current ? '' : null }, lbl)));
}

// A curated city by key, or a place picked from the offline place list (js/place-search.js).
export function spotForKey(key) { return WEATHER_SPOTS.find((s) => spotKey(s) === key) || placeForKey(key); }

// The place picker every "where are you" control uses: type a few letters and pick from the best
// matches, the curated cities first, then every town, village and island in the offline place list
// (traveller fix F1). It replaced a <select> of the 46 hub cities, which had no Koh Chang, no
// Koh Mak and no village. At most PICK_SHOW matches show at once, so nobody scrolls a long list
// (owner, 2026-10-25); Enter, or a phone keyboard's Search key, takes the top one. It keeps the
// old contract: onChange(key), where spotForKey(key) gives the spot back.
//
// `data-no-mt` on each name: a city name is a proper noun, not prose, and the optional
// machine-translation pass (js/i18n.js) cannot tell the difference — the audit caught "Pai"
// coming back as the German for "plasminogen activator inhibitors" (a PAI acronym collision)
// and "Mae Hong Son" coming back as "Hong Kong".
const PICK_SHOW = 6;
export function locationSelect(currentKey, onChange) {
  const cur = spotForKey(currentKey);
  const now = h('p', { class: 'loc-now', 'data-no-mt': '' }, cur ? `📍 ${placeLabel(cur)}` : '');
  const hits = h('div', { class: 'wx-find-results' });
  const note = h('p', { class: 'muted wx-find-note', role: 'status' });
  const input = h('input', {
    type: 'search', class: 'search loc-search', placeholder: 'Town, village or island', enterkeyhint: 'search',
    autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', oninput: () => list(),
    // Start loading the place list as soon as the box is touched, so the first letters find it.
    onfocus: () => { if (!placeListReady()) loadPlaceList(); },
  });
  let top = null;
  const choose = (r) => {
    rememberPlace(r.spot);
    now.textContent = `📍 ${placeLabel(r.spot)}`;
    input.value = '';
    list();
    onChange(r.key);
  };
  const form = h('form', {
    class: 'loc-pick', role: 'search', 'data-no-units': '',
    onsubmit: (e) => { e.preventDefault(); if (top) choose(top); },
  }, [now, input, hits, note]);
  function list() {
    hits.textContent = '';
    note.textContent = '';
    top = null;
    const q = input.value.trim();
    if (!q) return;
    const { results, more } = findPlaces(q, PICK_SHOW);
    top = results[0] || null;
    results.forEach((r) => hits.append(h('button', { type: 'button', class: 'btn ghost block srch wx-find-hit loc-hit', onclick: () => choose(r) }, [
      h('span', { class: 'loc-hit-name', 'data-no-mt': '', 'data-no-i18n': '' }, placeLabel(r.spot)),
      h('span', { class: 'muted wx-find-cc' }, placeSub(r.spot)),
    ])));
    if (!placeListReady()) {
      note.textContent = 'Loading every town, village and island…';
      loadPlaceList().then((ok) => {
        if (!form.isConnected || input.value.trim() !== q) return;
        if (ok) list();
        else note.textContent = 'Only the main cities are on this phone until you are next online.';
      });
    } else if (!results.length) note.textContent = `No match for “${q}”.`;
    else if (more) note.textContent = `${more} more, keep typing`;
    retranslate(form);
  }
  return form;
}

// ---- NETWORK MODE ----------------------------------------------------------
// online() is the SINGLE gate for every AUTOMATIC fetch — weather, exchange rates, sea
// conditions, the offline photo pack. A user-initiated action (tapping "refresh", playing a
// call, following a deep link) is its own consent and is allowed regardless.
//
// The default is ON: the app uses the connection when there is one and never asks. Turning it
// off is a deliberate act, from the topbar signal icon or Settings, and it is absolute.
//
// Note the SHAPE of the test — "not offline", not "equals online". It used to be the other way
// round, and that is how a third state ('ask', set on every new install until onboarding was
// answered) silently disabled every live source in the app. Written this way, no value this
// field could ever hold — a legacy 'ask', a future mode, a corrupted store — can turn the
// network off by accident. Only the one string that means it does that.
export function netMode() { return store.profile.prefs.netMode === 'offline' ? 'offline' : 'online'; }
export function setNetMode(m) { store.profile.prefs.netMode = m === 'offline' ? 'offline' : 'online'; save(); }
export function online() { return netMode() !== 'offline' && (typeof navigator === 'undefined' || navigator.onLine !== false); }
