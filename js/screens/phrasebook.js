// Phrasebook + Dictionary — extracted from js/main.js as the sixth and final slice of
// task #211's module split (the other five: family, settings, calendar, journal/scrapbook/
// journey, and this one). Deliberately last: this is effectively "Places 2" — the largest
// remaining slice (~800 lines) and the highest fan-in of the six, so it got the same
// verify-every-call-site treatment as the original Places extraction rather than a quick pass.
//
// Exports and why each is exported:
// - phrasebookScreen / dictionaryScreen — the two #phrasebook / #dictionary router targets
//   in main.js's own dispatch switch.
// - scriptLang — called from main.js's dishScreen/eventCard/eventScreen (native-script lang
//   attribute for screen readers), which remain resident in main.js.
// - showBigPhrase — called from main.js's sosScreen ("Show 'I need a hospital' to a local").
// - phraseSlug — reverse-imported by js/screens/places.js (already-shipped; this is the one
//   screen module needing an import-line edit on this extraction, exactly as task #211 flagged).
//
// Fan-in lesson extended once more (see calendar/journal's notes for the earlier two
// directions): allergyPhrasesForProfile's OWN DEFINITION sat ~780 lines after this region
// (in main.js's food/dish-identifier section), yet it moved in here anyway — a full grep
// turned up exactly one caller, essentialsCard below, and that caller is the only one that
// exists anywhere in the app. A helper's proximity to an unrelated section never overrides
// what its call sites actually say. langForCountry (also physically distant, ~3700 lines
// before this region) stayed behind instead, for the opposite reason: it has a third caller
// outside this region (main.js's own dish-identifier code) alongside the two calls in here.
//
// Live-resource note: nothing in this slice owns a media stream, GPS watch, or timer that
// needs setLiveCleanup — the audio-pack download uses the service worker's own message
// channel, not a resource this screen must tear down on navigation. Verified anyway (see the
// shipping commit) since "no cleanup needed" is itself a claim worth confirming, not assuming.

import { store, save } from '../state.js';
import { h, debounce } from '../util.js';
// scriptLang, phraseSlug, phraseKey, copyText and the big-phrase overlay live in
// js/phrase-ui.js so that main.js and js/screens/places.js can use them without dragging
// this file's 57 KB of language data into the launch graph. See that file's header.
import { scriptLang, phraseSlug, phraseKey, copyText, showBigPhrase } from '../phrase-ui.js';
import { field, selectEl, openModal, confirmAction, online, netMode, setNetMode, screenHint } from '../ui-widgets.js';
import { hasVoiceFor, canSay, audioSupport, phrasePlayer } from '../tts.js';
import { audioPacksCard } from '../audio-packs.js';
import { languageMapSection } from './language-map.js';
import { translate, TranslateAborted } from '../translate.js';
import { startTask, stopTask, stopPlayback } from '../audio-control.js';
import { joinSpeechResults } from '../speech-input.js';
import { refreshApp } from '../refresh-app.js';
import { LANGS, LANG_BY_CODE, uiLang, transCode, langFlag } from '../i18n.js';
import { LANGUAGES, getLanguage } from '../lazy-data.js';
import { ALLERGENS } from '../data/allergens.js';
// Namespace import kept (rather than named imports for every piece) so the moved code below —
// essentialsCard's Diet.PHRASE_PENDING_ALLERGENS and allergyPhrasesForProfile's Diet.PHRASE_KEYS/
// Diet.PHRASE_RX — reads identically to how it read inside main.js; only DIET_LABEL/joinList get
// destructured to bare names, since the moved code references those two without the prefix too
// (main.js does the same destructure locally — see its own `const { ... } = Diet;` line).
import * as Diet from '../data/diet.js';
const { DIET_LABEL, joinList } = Diet;
// Reverse-imports: helpers that stay resident in main.js because they have callers outside
// this file (langForCountry, in main.js's own dish-identifier code; contextNow/
// inferPhase, already reverse-imported the same way by home.js and places.js; focusSpot, the
// same GPS-first/focus-second/activeCountry-last resolver places.js's map uses to pick a
// city — reused here so "what language/country am I in" agrees with "what city is my map on"
// instead of reading the (possibly stale, pre-GPS) activeCountry state directly).
import { go, mount, topbar, langForCountry, contextNow, inferPhase, focusSpot, render, dictionaryName, dictionaryTitle, APP_VERSION } from '../main.js';

// Re-exported for the modules that historically imported them from here; new callers
// should import from ../phrase-ui.js directly.
export { scriptLang, phraseSlug };

// ---- PHRASEBOOK -------------------------------------------------------------
let phraseQuery = '';

// Talk's speaking speeds, used by every phrase this screen plays and chosen on the translation
// player. 1× is the speed Talk has always spoken at (see phrasePlayer in js/tts.js).
const TALK_RATES = [1, 1.25, 1.5];
const talkRate = () => (TALK_RATES.includes(store.profile.prefs.talkRate) ? store.profile.prefs.talkRate : 1);

// One 🔊 → ⏹ toggle shared by every phrase-speaker button on this screen (lesson rows, phrase
// rows, My translations). The button that started a phrase is the button that stops it, rather
// than an app-wide floating stop pill somewhere other than the sound it silenced. Only one
// phrase plays at a time (js/audio-control.js); the player reports being superseded or stopped
// elsewhere, so the button reverts whenever its phrase ends, however it ends.
function wireSpeak(btn, text, locale, { idleLabel = btn.textContent, playingLabel = '⏹', failLabel = '🔇' } = {}) {
  let player = null;
  const idle = () => { btn.textContent = idleLabel; btn.title = 'Hear it'; btn.classList.remove('is-playing'); };
  const run = () => {
    if (player && player.state === 'playing') { player.stop(); return; }
    player = phrasePlayer(text, locale, {
      rate: talkRate(),
      onChange: (s) => {
        if (s === 'playing') { btn.textContent = playingLabel; btn.title = 'Stop'; btn.classList.add('is-playing'); return; }
        if (s !== 'failed') { idle(); return; }
        btn.textContent = failLabel; btn.title = 'Audio unavailable'; btn.classList.remove('is-playing');
        setTimeout(() => { if (player.state !== 'playing') idle(); }, 1500);
      },
    });
    player.play();
  };
  btn.addEventListener('click', run);
  return run;
}

// Play / pause, stop and speed for a live translation — the one phrase on Talk long enough to
// want stopping part-way and picking up again. Pause resumes where it left off, ⏹ goes back to
// the start, and a speed change applies mid-phrase and is remembered for every speaker here.
function translationPlayer(text, locale) {
  const playBtn = h('button', { class: 'btn tr-play' }, '▶ Play');
  const stopBtn = h('button', { class: 'btn ghost tr-stop', title: 'Stop', 'aria-label': 'Stop' }, '⏹');
  stopBtn.hidden = true;
  const player = phrasePlayer(text, locale, {
    rate: talkRate(),
    onChange: (s) => {
      playBtn.textContent = { playing: '⏸ Pause', paused: '▶ Resume', failed: '🔇 Try again' }[s] || '▶ Play';
      playBtn.classList.toggle('is-playing', s === 'playing');
      stopBtn.hidden = s !== 'playing' && s !== 'paused';
      if (s === 'failed') setTimeout(() => { if (player.state === 'failed') playBtn.textContent = '▶ Play'; }, 1500);
    },
  });
  playBtn.addEventListener('click', () => { if (player.state === 'playing') player.pause(); else player.play(); });
  stopBtn.addEventListener('click', () => player.stop());
  const speeds = h('div', { class: 'tr-speeds', role: 'group', 'aria-label': 'Speaking speed' },
    TALK_RATES.map((r) => h('button', { class: 'chip', 'data-rate': String(r), 'aria-pressed': String(r === talkRate()) }, `${r}×`)));
  speeds.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-rate]');
    if (!b) return;
    store.profile.prefs.talkRate = Number(b.dataset.rate);
    save();
    speeds.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    player.setRate(talkRate());
  });
  return { el: h('div', { class: 'tr-player' }, [playBtn, stopBtn, speeds]), play: player.play };
}

// ---- personal phrasebook: derived keys + pin / hide -------------------------
// Phrases carry no id, so derive a stable key from lang + category + english text.
function phrasePinsFor(code) { const m = store.profile.prefs.phrasePins || (store.profile.prefs.phrasePins = {}); return m[code] || (m[code] = []); }
function phraseHiddenFor(code) { const m = store.profile.prefs.phraseHidden || (store.profile.prefs.phraseHidden = {}); return m[code] || (m[code] = []); }
function isPhrasePinned(code, key) { return phrasePinsFor(code).includes(key); }
function isPhraseHidden(code, key) { return phraseHiddenFor(code).includes(key); }
function togglePhrasePin(code, key) {
  const a = phrasePinsFor(code);
  const i = a.indexOf(key);
  if (i >= 0) { a.splice(i, 1); }               // unpinning is per-language only — never cascades
  else { a.push(key); propagatePinAcrossLanguages(code, key); }
  save();
}
// Talk redesign: pinning a phrase in one language auto-pins the SAME phrase in every OTHER
// language too, wherever a matching one exists — pin "Friend" in Thai and it is also pinned in
// Lao, Vietnamese, etc. Unpinning never cascades ("unless the user unpins it themselves" —
// see togglePhrasePin above), so each language's pins stay independently editable afterwards,
// and the dictionary keeps every language's saved phrases in its own section (state.js already
// stores phrasePins per language code; this only changes what gets ADDED on a pin).
// Matching is by the phrase's English text (phraseSlug — case/punctuation-insensitive),
// searched across the OTHER language's entire phrasebook regardless of category id: the 8
// phrasebooks do not share one taxonomy (e.g. Lao's "essentials" category covers ground Thai
// splits across "food" and "directions"), so restricting the search to the same category id
// would miss real matches. This is honest, not fabricated, coverage: a phrase worded
// differently across two books (Thai's "Excuse me / Sorry" vs Lao's "Sorry / Excuse me") will
// not cross-match until the wording is aligned — it only pins where the English text is
// genuinely the same phrase, never a guess.
function propagatePinAcrossLanguages(fromCode, key) {
  const parts = key.split('|');
  if (parts.length < 3) return;
  const slug = parts[2];
  for (const otherCode of Object.keys(LANGUAGES)) {
    if (otherCode === fromCode) continue;
    const book = LANGUAGES[otherCode];
    if (!book) continue;
    const allergyCat = (ALLERGENS[otherCode] && ALLERGENS[otherCode].length)
      ? { id: 'allergies', name: 'Allergies & dietary', phrases: ALLERGENS[otherCode] } : null;
    const cats = allergyCat ? book.categories.concat([allergyCat]) : book.categories;
    for (const cat of cats) {
      const match = cat.phrases.find((p) => phraseSlug(p.en) === slug);
      if (match) {
        const otherKey = phraseKey(otherCode, cat.id, match);
        const arr = phrasePinsFor(otherCode);
        if (!arr.includes(otherKey)) arr.push(otherKey);
        break;   // one matching phrase per language is enough
      }
    }
  }
}
// Auto-add-on-search: looking a phrase up yourself is already a strong signal of interest —
// it goes straight into the dictionary without a separate pin tap. Idempotent (never
// unpins) and returns whether it actually added anything new, so a caller can decide
// whether it is worth telling the traveller. Cross-language propagation still applies,
// same as a manual pin.
function ensurePhrasePinned(code, key) {
  const a = phrasePinsFor(code);
  if (a.includes(key)) return false;
  a.push(key);
  propagatePinAcrossLanguages(code, key);
  save();
  return true;
}

// The pin/hide behaviour showBigPhrase cannot own: pinning propagates across every language,
// which needs LANGUAGES and ALLERGENS. Injected here, so the overlay itself stays data-free.
const PHRASE_PINS = { isPinned: isPhrasePinned, togglePin: togglePhrasePin, toggleHide: togglePhraseHide };

// Hiding a phrase also drops it from the pins so the two lists never disagree.
function togglePhraseHide(code, key) {
  const a = phraseHiddenFor(code); const i = a.indexOf(key);
  if (i >= 0) { a.splice(i, 1); } else { a.push(key); const p = phrasePinsFor(code); const j = p.indexOf(key); if (j >= 0) p.splice(j, 1); }
  save();
}
// (Manual reorder — movePhrasePin — used to live here. Removed: the dictionary now sorts
// every saved phrase alphabetically instead of a hand-arranged order, per direct request,
// so a "move up/down" control would silently do nothing. See dictionaryScreen below.)

// --- custom phrases: saved from live translate ("Say it in X"), not the static phrasebook.
// A free-text translation has no category to derive a phraseKey from, so it gets its own
// per-language list (state.js) instead of phrasePins — same key SHAPE though (code|catId|slug,
// with a synthetic 'custom' catId no real category ever uses), so phraseNoteFor/setPhraseNote
// below (keyed by a plain string) work unchanged. Order is display order, oldest first — see
// the dictionary-sorts-alphabetically note above; this list's stored order now only matters
// as an iteration order before that sort, never shown directly.
function customPhrasesFor(code) { const m = store.profile.prefs.customPhrases || (store.profile.prefs.customPhrases = {}); return m[code] || (m[code] = []); }
// Translating something yourself is as strong a signal as searching the phrasebook — auto-
// saved with no separate tap, same spirit as ensurePhrasePinned above. Idempotent by the
// english text typed (re-translating an already-saved phrase never duplicates it); returns
// whether it actually added anything new, so the caller can decide whether to tell the traveller.
function addCustomPhrase(code, en, script) {
  const text = String(en || '').trim();
  if (!text || !script) return false;
  const key = `${code}|custom|${phraseSlug(text)}`;
  const a = customPhrasesFor(code);
  if (a.some((c) => c.key === key)) return false;
  a.push({ key, en: text, script, ts: Date.now() });
  save();
  return true;
}
function removeCustomPhrase(code, key) {
  const a = customPhrasesFor(code);
  const i = a.findIndex((c) => c.key === key);
  if (i >= 0) { a.splice(i, 1); save(); }
}
// --- "My translations": everything translated, whether or not the traveller kept it.
//
// Live translation used to write straight into the dictionary, every time, with no way to
// translate something without keeping it. That made the dictionary useless AS a dictionary — a
// one-off "where is the bus station" typed once at a station sat in it forever, next to the
// phrases the traveller actually chose. The two are now separate stores with separate intents:
//
//   My translations — automatic history. Everything translated lands here and stays readable
//                     OFFLINE, which is the real point: the phrase looked up on hotel wifi is
//                     still there in the market with no signal.
//   Your dictionary — deliberate. Only an explicit "save to my dictionary" tap puts a phrase
//                     there, and only from there does it reach the You section.
//
// ONE record per unique source text, holding EVERY language's script in a single object rather
// than a copy per language. That shape is what makes "save in all languages, show only one"
// cheap: propagateTranslation fills scripts{} in the background, the UI reads scripts[code],
// and promoting a record to the dictionary later costs no network at all, because every
// language's text is already sitting in the record.
const TRANSLATION_CAP = 60;   // bounded — this shares localStorage with the rest of the trip
function translationsList() { const p = store.profile.prefs; return p.translations || (p.translations = []); }
function recordTranslation(text, srcLang, code, script) {
  const en = String(text || '').trim();
  if (!en || !script) return null;
  const key = phraseSlug(en);
  const list = translationsList();
  let rec = list.find((t) => t.key === key);
  if (!rec) {
    rec = { key, en, src: srcLang, ts: Date.now(), scripts: {} };
    list.push(rec);
    // Oldest out first. Anything the traveller actually cared about is in the dictionary by
    // then, and this never touches the dictionary.
    while (list.length > TRANSLATION_CAP) list.shift();
  }
  rec.ts = Date.now();
  rec.scripts[code] = script;
  save();
  return rec;
}
function removeTranslation(key) {
  const list = translationsList();
  const i = list.findIndex((t) => t.key === key);
  if (i >= 0) { list.splice(i, 1); save(); }
}
// Fill in every other language for a record, in the background. Same best-effort contract as
// the pin propagation it replaces: Promise.allSettled, never awaited, so one unsupported
// or rate-limited pair never blocks the others or the translation already on screen. Skips any
// language already present, so re-translating a known phrase costs nothing.
async function propagateTranslation(rec, sourceLang) {
  const targets = Object.keys(LANGUAGES).filter((code) => !rec.scripts[code]);
  if (!targets.length) return;
  await Promise.allSettled(targets.map(async (code) => {
    const script = await translate(rec.en, code, sourceLang);
    if (script) rec.scripts[code] = script;
  }));
  save();
}
// The ONLY path from live translation into the dictionary, and it is always an explicit tap.
// Costs no network: every language's text is already in the record. Returns how many languages
// gained a new entry (addCustomPhrase is idempotent, so a re-save reports 0).
async function saveTranslationToDictionary(rec) {
  let n = 0;
  for (const code of Object.keys(rec.scripts)) {
    if (addCustomPhrase(code, rec.en, rec.scripts[code])) n += 1;
  }
  // Everything above is synchronous, so a caller that does not await this still gets the
  // languages already translated saved before its next line runs. The rest matters when the
  // background propagation has not finished — or the traveller translated, went offline, and
  // saved later: without this, "saved in every language" would quietly mean "saved in one".
  const missing = Object.keys(LANGUAGES).filter((c) => !rec.scripts[c]);
  if (missing.length) {
    await propagateTranslation(rec, rec.src);
    for (const code of Object.keys(rec.scripts)) addCustomPhrase(code, rec.en, rec.scripts[code]);
  }
  return n;
}
function inDictionary(code, text) {
  const key = `${code}|custom|${phraseSlug(text)}`;
  return customPhrasesFor(code).some((c) => c.key === key);
}

// Map every phrase (incl. the allergens category) to its derived key, so pinned/hidden
// keys can be resolved back to the phrase object regardless of which category it lives in.
function phraseIndexFor(categories, code) {
  const idx = new Map();
  for (const cat of categories) for (const p of cat.phrases) idx.set(phraseKey(code, cat.id, p), { p, catId: cat.id });
  return idx;
}
// Personal-dictionary notes: a free-text note the traveller attaches to a saved phrase,
// keyed by the same derived phrase key. Lazily initialised so it self-defaults on old saves.
function phraseNotesMap() { return store.profile.prefs.phraseNotes || (store.profile.prefs.phraseNotes = {}); }
function phraseNoteFor(key) { return phraseNotesMap()[key] || ''; }
function setPhraseNote(key, text) { const m = phraseNotesMap(); const t = String(text || '').trim(); if (t) m[key] = t; else delete m[key]; save(); }

// The compact "as many phrases on one line as possible" chip: same tap-to-show-large
// interaction as a full phraseRow, just dense — used by Essentials (a wall of full rows for
// Hello/Thank you/Friend/Sorry/How much/questions/numbers would be exactly the "overwhelming"
// the traveller asked to avoid). Pin/hide/copy move into the enlarged view (showBigPhrase)
// instead of living on the chip itself; a pinned phrase carries a small 📌 so it stands out
// without needing its own button.
function phraseChip(p, locale, opts) {
  opts = opts || {};
  const { code, catId } = opts;
  const key = (code && catId) ? phraseKey(code, catId, p) : null;
  const pinned = key ? isPhrasePinned(code, key) : false;
  return h('button', {
    class: 'chip phrase-chip' + (pinned ? ' pinned' : ''),
    title: 'Tap to show large' + (pinned ? ' · pinned' : ''),
    onclick: () => showBigPhrase(p, locale, { ...opts, pins: PHRASE_PINS }),
  }, [pinned ? h('span', { class: 'chip-pin-dot', 'aria-hidden': 'true' }, '📌') : null,
      h('b', {}, p.en), ' ', h('span', { lang: locale }, p.script)]);
}

// Map the saved profile to the EXISTING translated allergy phrases (never fabricate a
// safety-critical translation). Returns an ordered, de-duplicated phrase list for `code`,
// always led by the general "I have a food allergy" phrase.
// Relocated from main.js's food/dish-identifier section (~line 5595 pre-extraction) — its
// definition sat far from this region, but a fresh grep found exactly one caller anywhere in
// the app (essentialsCard, directly below), so it moves in rather than staying as a reverse-
// import. See this file's header comment for the fan-in lesson this confirms.
function allergyPhrasesForProfile(code, diet) {
  const list = (ALLERGENS[code] && ALLERGENS[code].length) ? ALLERGENS[code] : [];
  if (!list.length) return [];
  const wanted = ['general'];
  for (const id of (diet || store.profile.prefs.diet || [])) (Diet.PHRASE_KEYS[id] || []).forEach((k) => wanted.push(k));
  const out = []; const seen = new Set();
  for (const k of wanted) {
    const rx = Diet.PHRASE_RX[k]; if (!rx) continue;
    const found = list.find((p) => rx.test(p.en));
    if (found && !seen.has(found.en)) { seen.add(found.en); out.push(found); }
  }
  return out;
}

// The "Essentials" fold: the traveller's most-needed phrases, first — Hello, Thank you,
// Friend, Sorry, How much, question words and numbers, as compact wrapping chips (as many
// per line as the screen fits), plus their allergy/diet phrases automatically. A real
// <details> fold now, like every other category — first in the list, but closed by default
// like every other category too (the caller passes `open`, tracked per-language via
// talkCatOpen prefs so a traveller who opens it stays opened). Allergy phrases are the one
// exception to the compact layout: they are exactly what gets shown to a cook, so script +
// roman + note stay directly visible as full rows rather than one tap away, and they come
// from the ALLERGENS module (never fabricated), re-deriving from the saved profile every
// render. onChange() repaints after a pin/hide toggle.
function essentialsCard(code, book, onChange, open) {
  const cats = book.categories;
  const flat = cats.flatMap((c) => c.phrases.map((p) => ({ p, catId: c.id })));
  const find = (rx) => flat.find((x) => rx.test(x.p.en));

  const details = h('details', { class: 'phrase-cat-group essentials-cat', id: 'phrase-cat-essentials', open: open ? '' : null });
  details.append(h('summary', { class: 'phrase-cat-summary' }, '⭐ Essentials'));
  const body = h('div', { class: 'phrase-cat-body' });
  body.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 var(--sp-2)' },
    'Your most-needed phrases, first. Tap one to show it large — pin, hide and copy from there.'));

  const chipsRow = h('div', { class: 'chips phrase-chips' });
  const addChip = (x) => {
    if (!x || isPhraseHidden(code, phraseKey(code, x.catId, x.p))) return;
    chipsRow.append(phraseChip(x.p, book.locale, { code, catId: x.catId, onChange }));
  };
  addChip(find(/^hello/i));
  addChip(find(/^thank you/i));
  addChip(find(/^friend$/i));
  addChip(find(/excuse me|^sorry/i));
  addChip(find(/how much/i));
  const qCat = cats.find((c) => c.id === 'questions');
  if (qCat) qCat.phrases.forEach((p) => { if (!isPhraseHidden(code, phraseKey(code, 'questions', p))) chipsRow.append(phraseChip(p, book.locale, { code, catId: 'questions', onChange })); });
  const nCat = cats.find((c) => c.id === 'numbers');
  if (nCat) nCat.phrases.forEach((p) => { if (!isPhraseHidden(code, phraseKey(code, 'numbers', p))) chipsRow.append(phraseChip(p, book.locale, { code, catId: 'numbers', onChange })); });
  body.append(chipsRow);

  // allergy / diet — automatic, safety-critical, kept as full rows (see header comment above)
  const diet = store.profile.prefs.diet || [];
  const allergy = allergyPhrasesForProfile(code);
  if (allergy.length) {
    body.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 var(--sp-0h);font-weight:600' },
      '⚠️ ' + (diet.length ? 'Your allergies & diet — show the cook' : 'Food allergy — show the cook')));
    allergy.forEach((p) => body.append(phraseRow(p, book.locale, { code, catId: 'allergies', onChange, noHide: true, essential: true })));
    // Honest gap: some flagged allergens (currently sesame) have no verified phrase in ANY
    // language yet — we never fabricate a safety-critical translation. Say so plainly so the
    // general phrase above is not mistaken for full coverage. This line drops out on its own
    // once a sourced phrase removes the allergen from PHRASE_PENDING_ALLERGENS.
    const pending = diet.filter((id) => Diet.PHRASE_PENDING_ALLERGENS.includes(id))
      .map((id) => (DIET_LABEL[id] || {}).label || id);
    if (pending.length) body.append(h('p', { class: 'warn-note', role: 'note' },
      `No verified ${joinList(pending)} phrase yet — the phrases above do not name ${pending.length > 1 ? 'them' : 'it'}. Show the dish’s red warning, point to it on a menu, or write the word down.`));
    if (!diet.length) body.append(h('button', { class: 'btn ghost block', style: 'margin: var(--sp-1) 0 var(--sp-0h)', onclick: () => go('#settings') }, '➕ Set my allergies & diet'));
  } else if (!diet.length) {
    body.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 var(--sp-0h)' },
      'Have an allergy? Set it in Settings and your exact phrase appears here automatically.'));
  }

  details.append(body);
  return details;
}

// Talk T2: fold + rank the phrase categories by trip phase and time of day — same shape as
// Places' rankedPlaceBuckets (js/main.js, Places section). Unrecognised ids (e.g. the
// synthetic "allergies" category, or any category id a future book introduces) score 0, so
// the stable sort leaves them in their existing order rather than guessing at them. Emergency
// & health is pulled out and reinserted at a fixed, always-reachable slot — its position must
// never depend on the ranking, since it can be needed regardless of trip phase or time of day.
function rankedPhraseCats(categories, phase, part) {
  const fit = (id) => {
    let s = 0;
    if (phase === 'planning') { if (id === 'basics' || id === 'questions') s += 3; if (id === 'stay') s += 2; }
    // 'arrived' and 'traveling' used to be separate phases with separate boosts here; merged
    // into one 'traveling' boost set (union of both) since they are now one phase.
    else if (phase === 'traveling') { if (id === 'food' || id === 'directions') s += 3; if (id === 'stay' || id === 'tickets' || id === 'market' || id === 'essentials') s += 2; }
    if ((part === 'morning' || part === 'earlyMorning') && (id === 'food' || id === 'essentials' || id === 'tickets')) s += 2;
    if ((part === 'midday' || part === 'afternoon') && (id === 'market' || id === 'directions')) s += 2;
    if ((part === 'evening' || part === 'night') && (id === 'food' || id === 'essentials')) s += 2;
    return s;
  };
  const emergencyCat = categories.find((c) => c.id === 'emergency');
  const rest = categories.filter((c) => c.id !== 'emergency');
  const ranked = rest
    .map((c, i) => ({ c, i, s: fit(c.id) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.c);
  if (emergencyCat) ranked.splice(Math.min(1, ranked.length), 0, emergencyCat);
  return ranked;
}

export function phrasebookScreen(lang) {
  // Auto mode (no explicit lang, no pinned defaultLang) must reflect where the traveller
  // actually is RIGHT NOW, not whatever activeCountry last happened to be set to (which can
  // be stale — e.g. still the boot-time timezone guess if GPS hasn't resolved yet, or the
  // last country the traveller browsed rather than the one they're standing in). focusSpot()
  // already encodes the right priority for this (live GPS fix > last explicit focus city >
  // activeCountry default) — reuse it instead of reading getActiveCountry() directly, so the
  // phrasebook's language agrees with whatever city the map/home screen is showing.
  const code = lang || store.profile.defaultLang || langForCountry(focusSpot().spot.country);
  const book = getLanguage(code);
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Phrasebook'));

  // Language + My Dictionary: a compact dropdown replaces the old row of 8 language chips
  // (a wall of buttons to save space on and not overwhelm with), paired with a direct route
  // to the cross-language dictionary — already reachable via You, but one tap closer from here.
  // Leading with the flag, exactly as the "translating from" picker below already does. That
  // one was flagged and this one was not, which is backwards: this is the language the whole
  // screen is about, and it is the one a traveller changes when they cross a border.
  const langSelect = selectEl(
    Object.values(LANGUAGES).map((b) => [b.lang, `${langFlag(b.lang)} ${b.label}`.trim()]), code,
    (val) => { phraseQuery = ''; go(`#phrasebook-${val}`); }, 'Language');
  wrap.append(h('div', { class: 'talk-top-row' }, [
    langSelect,
    h('button', { class: 'btn ghost', onclick: () => go('#dictionary') }, `📖 ${dictionaryTitle()}`),
  ]));

  if (!book) { wrap.append(h('p', { class: 'empty' }, 'Language not available.')); mount(wrap, '#phrasebook'); return; }

  // Repaints the whole screen (pin/hide/reorder all touch several cards at once — the
  // essentials list, "Your pins" and the row itself — so a full repaint is simplest) but
  // keeps the traveller's scroll position, since mount() itself always jumps to the top.
  const repaint = () => {
    const y = window.scrollY;
    phrasebookScreen(code);
    requestAnimationFrame(() => window.scrollTo(0, y));
  };

  // Full category set incl. the allergens-module category (used by the pin index + list).
  const allergyCat = (ALLERGENS[code] && ALLERGENS[code].length)
    ? { id: 'allergies', name: 'Allergies & dietary', phrases: ALLERGENS[code] } : null;
  const categories = allergyCat ? book.categories.concat([allergyCat]) : book.categories;
  const idx = phraseIndexFor(categories, code);

  wrap.append(screenHint('Pin a phrase (📌) to save it to your dictionary in the You section, or hide (✕) ones you do not need.', 'Pinning phrases'));

  // Say-it / live translate needs a live connection end to end — it calls an online
  // translation + speech service, and unlike the phrasebook itself there is no offline
  // fallback for arbitrary typed English. Showing a control that can only fail offline is
  // worse than no control at all, so it renders only when actually online — and, since it is
  // the one thing on this whole screen that truly cannot work without a connection, it leads
  // (right after the header row, before the always-usable search below).
  // Saving or removing a translation re-renders the category list below (renderPhrases,
  // declared further down but already in scope by the time either callback can actually fire —
  // both only ever run in response to a later tap), since "Translated by you" now lives there
  // as one of the folds rather than its own standing card above it.
  // ALWAYS render something here. This used to be `if (online())`, which meant the entire
  // Say-it feature — the reason most travellers open Talk — simply was not on the screen for
  // anyone whose network question was unanswered: netMode defaulted to 'ask' and online()
  // read 'ask' as offline, so that was every new install, and the traveller saw a phrasebook
  // and concluded Talk was broken. The default is now on, so that particular cause is gone —
  // but the rule it taught still holds and this still renders unconditionally: a feature that
  // needs a connection must SAY so and offer the switch, never quietly not exist.
  wrap.append(online()
    ? liveTranslateBox(code, book.label, book.locale, () => renderPhrases())
    : offlineTranslateBox(code, book.label));

  // Talk T3: search box, above the fold, feeding the same renderPhrases()/phraseQuery this
  // always has. A jump-chip row sits right under it — one tap clears any active search and
  // scrolls straight to that category's fold, opening it. Essentials (below) is the "most-
  // needed phrases first" promise — always the first fold in the list (closed by default,
  // like every other category, until the traveller opens it).
  wrap.append(h('h2', { class: 'cat-title' }, 'All phrases'));
  const searchStatus = h('p', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 0;min-height:1.2em' });
  const filterNow = debounce((e) => { phraseQuery = e.target.value; renderPhrases(); }, 120);
  // Searching for a phrase yourself is already a strong enough signal that it belongs in
  // your dictionary — added automatically, no separate pin tap required (the traveller's
  // own request). Debounced much longer than the live filter above: only once typing has
  // actually SETTLED, so pausing mid-word ("h", "he", "hel"…) never pins a wall of
  // one-letter matches — only the phrase(s) the finished query really matches. A bare
  // category-name match (typing "taxi" browses the whole Taxi category) does not count;
  // only phrases the query itself actually matches do.
  const autoPinSettled = debounce((raw) => {
    const q = raw.trim().toLowerCase();
    if (q.length < 2) return;
    let added = 0;
    categories.forEach((cat) => {
      cat.phrases.forEach((p) => {
        const key = phraseKey(code, cat.id, p);
        if (isPhraseHidden(code, key)) return;
        const hit = p.en.toLowerCase().includes(q) || (p.roman || '').toLowerCase().includes(q) || (p.script || '').includes(raw.trim());
        if (hit && ensurePhrasePinned(code, key)) added += 1;
      });
    });
    if (added) {
      searchStatus.textContent = `✓ Added ${added} ${added === 1 ? 'phrase' : 'phrases'} to your dictionary`;
      renderPhrases();
    }
  }, 900);
  const search = h('input', {
    class: 'search', type: 'search', 'aria-label': 'Search', placeholder: `Search ${book.label} phrases…`, value: phraseQuery,
    oninput: (e) => { searchStatus.textContent = ''; filterNow(e); autoPinSettled(e.target.value); },
  });
  wrap.append(search, searchStatus);

  // Every category fold (incl. Essentials) starts CLOSED — the traveller opens what they
  // want, and it stays open only because they opened it. Tracked per language + category so
  // it survives a search, a pin/hide repaint, and returning to this screen later; a category
  // matched by an active search still shows open (otherwise the results would be invisible),
  // but that does not by itself persist as "opened" — only an actual tap on the fold does.
  const catOpenKey = (catId) => `${code}|${catId}`;
  const isCatOpen = (catId) => !!(store.profile.prefs.talkCatOpen || {})[catOpenKey(catId)];
  const setCatOpen = (catId, val) => {
    const map = store.profile.prefs.talkCatOpen || (store.profile.prefs.talkCatOpen = {});
    if (val) map[catOpenKey(catId)] = true; else delete map[catOpenKey(catId)];
    save();
  };

  const phase = store.profile.prefs.phase || inferPhase();
  const part = contextNow().part;
  // A row of "jump to category" chips used to sit here, listing exactly the same eleven
  // categories, in exactly the same order, as the folds immediately below it. It cost 356px
  // at 375px — most of a phone screen — to save a scroll past folds that are all closed and
  // total 718px. Tapping a fold's own summary opens it in one tap, which is what the chip
  // did. Removed as duplication; the folds ARE the category list.

  const listEl = h('div', {});
  wrap.append(listEl);

  function renderPhrases() {
    listEl.innerHTML = '';
    const es = essentialsCard(code, book, repaint, isCatOpen('essentials'));
    // Tracked off the summary's click, not the details' toggle event: a search forcing a
    // fold open below sets the `open` attribute directly, which some browsers still fire a
    // toggle event for — that would wrongly persist a search-driven open as if the traveller
    // had tapped it themselves. A click on the summary only ever happens from a real tap.
    es.querySelector('summary').addEventListener('click', () => setCatOpen('essentials', !es.open));
    listEl.append(es);
    // "Translated by you" — everything Say-it has ever translated for this language, folded
    // the same way as Essentials/Food/every other category below (direct request), rather
    // than sitting apart in its own always-open card above the search box.
    const tr = myTranslationsFold(code, book.label, book.locale, isCatOpen('mytranslations'), renderPhrases);
    if (tr) {
      tr.querySelector('summary').addEventListener('click', () => setCatOpen('mytranslations', !tr.open));
      listEl.append(tr);
    }
    const q = phraseQuery.trim().toLowerCase();
    // Talk T2: folded groups, ranked by trip phase + time of day (rankedPhraseCats). A live
    // search opens every matching fold (so results are actually visible); with no search,
    // every fold starts CLOSED unless the traveller opened it themselves (isCatOpen) —
    // rank/collapse/never-remove applies to ORDER here, not to what exists: every phrase is
    // still one tap away via its fold.
    for (const cat of rankedPhraseCats(categories, phase, part)) {
      // A query matches the whole category when its name matches (so "taxi"
      // surfaces the Taxi & directions phrases), else it matches per phrase.
      const catNameMatch = !q || cat.name.toLowerCase().includes(q);
      const matches = cat.phrases.filter((p) => {
        if (isPhraseHidden(code, phraseKey(code, cat.id, p))) return false;
        return catNameMatch || p.en.toLowerCase().includes(q) || (p.roman || '').toLowerCase().includes(q) || (p.script || '').includes(phraseQuery);
      });
      if (!matches.length) continue;
      const isOpen = q ? true : isCatOpen(cat.id);
      const body = h('div', { class: 'phrase-cat-body' });
      for (const p of matches) body.append(phraseRow(p, book.locale, { code, catId: cat.id, onChange: repaint }));
      // Emergency & health is deliberately reachable regardless of trip phase or time of day
      // (see rankedPhraseCats). The jump row used to mark it with a 🆘 chip carrying class
      // chip-sos — which was styled with var(--coral), a token that is not defined anywhere
      // in the stylesheet, so the colour silently fell back to the ordinary ink and the
      // emphasis never actually shipped. The fold now carries the marker itself, using the
      // group's existing --cat left-border hook and --warn, which IS defined and is contrast
      // checked on every skin. The summary text stays --ink, so nothing here changes a
      // text-contrast ratio.
      const sos = cat.id === 'emergency';
      const det = h('details', {
        class: 'phrase-cat-group' + (sos ? ' phrase-cat-sos' : ''),
        id: `phrase-cat-${cat.id}`, open: isOpen ? '' : null,
      }, [
        h('summary', { class: 'phrase-cat-summary' }, `${sos ? '🆘 ' : ''}${cat.name} · ${matches.length}`),
        body,
      ]);
      // See the Essentials fold above for why this listens on the summary's click rather
      // than the details' toggle event (a search force-opening this fold must not itself
      // count as "the traveller opened it").
      det.querySelector('summary').addEventListener('click', () => setCatOpen(cat.id, !det.open));
      listEl.append(det);
    }
    if (!listEl.children.length) listEl.append(h('p', { class: 'empty' }, 'No phrases match your search.'));
    // Hidden phrases: a collapsible reveal so nothing is lost, only tucked away.
    const hiddenKeys = phraseHiddenFor(code).filter((k) => idx.has(k));
    if (hiddenKeys.length && !q) {
      const det = h('details', { class: 'hidden-reveal' });
      det.append(h('summary', {}, `Hidden phrases (${hiddenKeys.length})`));
      hiddenKeys.forEach((k) => {
        const { p, catId } = idx.get(k);
        const row = phraseRow(p, book.locale, { code, catId, onChange: repaint, noHide: true });
        const restore = h('button', { class: 'speak', 'aria-label': `Restore ${p.en}`, title: 'Restore', onclick: () => { togglePhraseHide(code, k); repaint(); } }, '↩');
        const ctrls = row.querySelector('.phrase-ctrls');
        if (ctrls) ctrls.prepend(restore);
        det.append(row);
      });
      listEl.append(det);
    }
  }
  renderPhrases();

  // --- below the list: offline audio, politeness note ---
  // (Talk T4 — nothing removed, only demoted; the "most-needed first" promise above still
  // covers what a traveller reaches for most, so these are welcome but no longer load-bearing.
  // Say-it/translate used to sit here too — moved above the list, see the top of this
  // function, since it now only ever renders when online. "Phrase of the day" used to sit
  // here too — removed at the traveller's request; every phrase it rotated through is still
  // reachable via Essentials or its own category.)

  // Offline audio: every downloadable language in one manager, not just the one Talk happens
  // to be showing — download all at once, download a chosen few, see what is already saved,
  // remove what is no longer wanted. Shared with Settings (js/audio-packs.js) so the two never
  // build a different url list, or a different notion of "downloaded", for the same language.
  wrap.append(audioPacksCard());

  if (book.politenessNote) wrap.append(h('div', { class: 'banner' }, book.politenessNote));
  // The banner used to say, for any language without a device voice, "tap 🔊 to hear it spoken
  // online". For Lao that was simply untrue — there is no online voice for Lao either, so the
  // banner was sending travellers to a control that could never make a sound. It now reports
  // the path that actually exists, and says plainly when none does.
  if (!hasVoiceFor(book.locale)) {
    const sup = audioSupport(book.locale);
    wrap.append(h('div', { class: 'banner' }, sup.can
      ? `No ${book.label} voice is installed on this device — tap 🔊 to hear it spoken online (needs internet), or download the audio pack above to use it offline.`
      : `No ${book.label} voice on this device. ${sup.why}`));
  }

  // Last on the screen and closed by default: the phrasebook above gives a traveller
  // sentences to point at, and this gives them some idea what they are looking at.
  wrap.append(languageGuideSection(book));
  wrap.append(languageMapSection());

  mount(wrap, '#phrasebook');
}

// ---- LEARN THE LANGUAGE (closed by default, loaded on demand) ----------------
// A short primer on the language the phrasebook is currently showing: how it sounds, where it
// comes from, how its sentences are built, the handful of rules that change whether a
// traveller is understood, and a first lesson they can use the same afternoon.
//
// Closed by default and NEVER opened automatically. Someone who wants a phrase to point at in
// a market must not have to scroll past an essay to reach it — which is exactly why this sits
// at the very bottom rather than under the language picker.
//
// The content module (js/data/language-guides.js) is 30 KB and is imported only when the
// section is first opened, so it costs nothing to the travellers who never open it. That
// import goes through a retry-busting URL for the reason recorded in js/main.js's screen
// loader: a failed dynamic import is cached PERMANENTLY in the module map against its
// specifier, so a plain retry after a dropped connection would keep failing forever.
let _guideMod = null;
let _guideTries = 0;
async function loadGuides() {
  if (_guideMod) return _guideMod;
  _guideTries += 1;
  _guideMod = await import(`../data/language-guides.js${_guideTries > 1 ? `?retry=${_guideTries}` : ''}`)
    .catch((err) => { _guideMod = null; throw err; });
  return _guideMod;
}

function guideLessonRow(item, locale) {
  // canSay() takes the LOCALE, and returns false immediately when called without one. Calling
  // it bare — as this did — disabled every 🔊 in the lesson, on every language, silently.
  // Every other call site in the app passes it; this was the only one that did not.
  const able = canSay(locale) && !!item.native;
  // A language with no locale at all (Hmong: no device voice and no online voice either) gets
  // no button rather than a permanently dead one. The phrasebook says why in its own banner.
  const speak = locale ? h('button', {
    class: 'speak', 'aria-label': `Speak: ${item.say}`, title: 'Hear it',
    disabled: able ? null : '',
  }, '🔊') : null;
  // wireSpeak handles both outcomes: a failed start (neither device nor online voice could
  // pronounce it) flashes 🔇 instead of appearing to do nothing, and a successful start turns
  // this same button into ⏹ Stop for as long as it is playing.
  if (speak) wireSpeak(speak, item.native || item.say, locale);
  return h('div', { class: 'phrase lg-lesson' }, [
    h('div', { class: 'lg-lesson-txt' }, [
      h('div', { class: 'lg-say' }, item.say),
      item.native ? h('div', { class: 'lg-native', lang: scriptLang(locale) }, item.native) : null,
      h('div', { class: 'lg-means muted' }, item.means),
      item.note ? h('div', { class: 'lg-note muted' }, item.note) : null,
    ]),
    speak ? h('div', { class: 'phrase-ctrls' }, [speak]) : null,
  ]);
}

function renderGuide(body, guide, sources, locale) {
  body.innerHTML = '';
  body.append(h('p', { class: 'muted lg-intro' }, guide.oneLine));
  guide.sections.forEach((sec) => {
    const inner = h('div', { class: 'lg-body' });
    (sec.body || []).forEach((para) => inner.append(h('p', {}, para)));
    if (sec.tips && sec.tips.length) {
      inner.append(h('ul', { class: 'lg-tips' }, sec.tips.map((t) => h('li', {}, t))));
    }
    (sec.lesson || []).forEach((item) => inner.append(guideLessonRow(item, locale)));
    // data-nofold: these are already the fold. autoFoldSections() must not wrap them again.
    const det = h('details', { class: 'lg-sec', 'data-nofold': '' }, [
      h('summary', {}, [h('span', { 'aria-hidden': 'true' }, `${sec.ic} `), sec.title]),
      inner,
    ]);
    body.append(det);
  });
  // Not sourcesNote(): that helper is shaped for place records and signs off with "Guidance
  // only — verify locally", which is the wrong sentence for a language primer.
  body.append(h('p', { class: 'disclaimer lg-sources' }, [
    'Orientation notes, not a course. To go further: ',
    ...sources.flatMap((src, i) => [
      i ? ', ' : '',
      h('a', { class: 'src-link', href: src.url, target: '_blank', rel: 'noopener' }, src.label),
    ]),
    '.',
  ]));
}

function languageGuideSection(book) {
  const guide = h('details', { class: 'card lg-card', 'data-nofold': '' });
  const sum = h('summary', {}, [
    h('span', { 'aria-hidden': 'true' }, '📚 '),
    `Learn more about ${book.label}`,
  ]);
  const body = h('div', { class: 'lg-wrap' }, h('p', { class: 'muted' }, 'Opening…'));
  guide.append(sum, body);
  let loaded = false;
  guide.addEventListener('toggle', async () => {
    if (!guide.open || loaded) return;
    loaded = true;
    try {
      const mod = await loadGuides();
      const g = mod.languageGuide(book.lang);
      if (!g) {
        body.innerHTML = '';
        body.append(h('p', { class: 'muted' }, `No background notes for ${book.label} yet. The phrasebook above still works.`));
        return;
      }
      renderGuide(body, g, mod.GUIDE_SOURCES, book.locale);
    } catch {
      loaded = false;   // a failed load must be retryable, so let the next open try again
      body.innerHTML = '';
      body.append(h('p', { class: 'muted' }, 'Could not open the notes just now.'),
        h('button', { class: 'btn ghost', onclick: () => { guide.open = false; guide.open = true; } }, 'Try again'));
    }
  });
  return guide;
}

// ---- Personal Dictionary ("My phrases") ------------------------------------
// Every phrase the traveller saved, across all languages, gathered in one place. Built
// from the pins (tap 📌 on any phrase to add it). Each entry can carry a personal note,
// and removal is confirmed — the "add / delete with verification" the user asked for.
// Shared by both dictionary sections (book-pinned phrases and custom live translations):
// the 📝 note editor beneath a saved row, toggled by that row's own note button.
function attachDictNote(card, key, label, noteBtn, repaint) {
  const noteText = phraseNoteFor(key);
  const noteWrap = h('div', { class: 'dict-note-wrap' });
  const disp = h('div', { class: 'dict-note', hidden: noteText ? null : '' }, noteText ? `📝 ${noteText}` : '');
  const ta = h('textarea', { class: 'dict-note-edit', hidden: '', rows: '2', placeholder: 'Your note — e.g. “say it softly”, “use with elders”', 'aria-label': `Note for ${label}` });
  ta.value = noteText;
  const saveNote = h('button', { class: 'btn ghost dict-note-save', hidden: '', onclick: () => { setPhraseNote(key, ta.value); repaint(); } }, 'Save note');
  noteBtn.addEventListener('click', () => {
    const hidden = ta.hasAttribute('hidden');
    if (hidden) { ta.removeAttribute('hidden'); saveNote.removeAttribute('hidden'); ta.focus(); }
    else { ta.setAttribute('hidden', ''); saveNote.setAttribute('hidden', ''); }
  });
  noteWrap.append(disp, ta, saveNote);
  card.append(noteWrap);
}

// A saved live-translation ("Say it in X") row in the dictionary — same look as a book
// phraseRow (en / native script / speak / copy) but its own remove control, since it lives in
// customPhrases, not the book's pin/hide system phraseRow's controls are wired to. No roman
// line (the translate service returns script text only, never a transliteration). No
// reorder control — the dictionary is sorted alphabetically now, so entries never need one.
function customPhraseRow(code, entry, locale, repaint) {
  const able = canSay(locale);
  const grow = h('div', { class: 'grow tappable', role: 'button', tabindex: '0', 'aria-label': `Show large: ${entry.en}`, title: 'Tap to show large to a local' }, [
    h('div', { class: 'en' }, entry.en),
    h('div', { class: 'native', lang: locale }, entry.script),
  ]);
  const showLarge = () => showBigPhrase({ en: entry.en, script: entry.script }, locale, {});
  grow.addEventListener('click', showLarge);
  grow.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showLarge(); } });
  const copyBtn = h('button', { class: 'speak', 'aria-label': `Copy ${entry.en}`, title: 'Copy the local text', onclick: () => copyText(entry.script, copyBtn) }, '⧉');
  const speakBtn = h('button', { class: 'speak', 'aria-label': `Speak: ${entry.en}`, disabled: able ? null : '' }, '🔊');
  wireSpeak(speakBtn, entry.script, locale);
  const noteBtn = h('button', { class: 'speak', 'aria-label': `Note for ${entry.en}`, title: 'Add or edit a note' }, '📝');
  const rm = h('button', {
    class: 'speak hide', 'aria-label': `Remove ${entry.en}`, title: 'Remove from your phrases',
    onclick: () => {
      confirmAction({ title: 'Remove translation?', body: `Remove “${entry.en}” from your saved phrases?`, confirmLabel: 'Remove', danger: true })
        .then((ok) => { if (ok) { removeCustomPhrase(code, entry.key); repaint(); } });
    },
  }, '🗑');
  return { row: h('div', { class: 'phrase' }, [grow, h('div', { class: 'phrase-ctrls' }, [copyBtn, speakBtn, noteBtn, rm])]), noteBtn };
}

// Which language's dictionary is showing, when more than one has saved phrases — a plain
// module-level variable (same pattern as calSelDate for the calendar's selected day above)
// rather than a stored pref, since it is just a view choice, not trip data worth persisting
// across sessions. Reset to a valid code below whenever the current one no longer has any.
let dictLangSel = null;
export function dictionaryScreen() {
  const wrap = h('div', { class: 'screen' });
  // Named after the traveller once they have given a name, "My dictionary" before that. This
  // used to be the flat word 'Dictionary': the title column was 102px, and both the
  // personalised and the "Your dictionary" forms needed three lines in uppercase, so every
  // traveller read a truncated heading. The column is 120px now and the titles are mixed
  // case, so "Sam’s dictionary" sets on two lines breaking at the space, which is fine.
  wrap.append(topbar(dictionaryTitle(), '#me'));
  const repaint = () => dictionaryScreen();

  const pinsMap = store.profile.prefs.phrasePins || {};
  const langCodes = Object.keys(pinsMap).filter((c) => (pinsMap[c] || []).length);
  const pinTotal = langCodes.reduce((n, c) => n + pinsMap[c].length, 0);

  // Custom phrases: live translations ("Say it in X") the traveller typed and saved
  // themselves — a language can appear here even with zero book-pinned phrases, so the
  // language list below is the UNION of both, not just langCodes.
  const customMap = store.profile.prefs.customPhrases || {};
  const customCodes = Object.keys(customMap).filter((c) => (customMap[c] || []).length);
  const customTotal = customCodes.reduce((n, c) => n + customMap[c].length, 0);
  const allCodes = Array.from(new Set([...langCodes, ...customCodes]));
  const total = pinTotal + customTotal;

  // Translations are kept separately now and only reach this screen on an explicit save, so
  // anything translated and not kept would otherwise be un-findable — a traveller looks for it
  // here, because here is where saved things live. Shown only when there is something to find.
  const unsaved = translationsList().filter((t) => !Object.keys(t.scripts || {}).some((c) => inDictionary(c, t.en)));
  if (unsaved.length) {
    wrap.append(h('p', { class: 'tiny muted mytr-foot' }, [
      `🕘 ${unsaved.length} recent ${unsaved.length === 1 ? 'translation is' : 'translations are'} not saved here · `,
      h('button', { class: 'linklike', onclick: () => go('#phrasebook') }, 'My translations in Talk →'),
    ]));
  }

  if (!total) {
    wrap.append(h('div', { class: 'card', style: 'text-align:center' }, [
      h('div', { style: 'font-size:2.4rem;margin-bottom: var(--sp-1h)' }, '📖'),
      h('h2', { style: 'margin: 0 0 var(--sp-1)' }, 'No saved phrases yet'),
      h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-3)' }, `Open the phrasebook and tap 📌 on any phrase, or translate something in Talk and tap “Save to ${dictionaryName()}”. Build your own pocket dictionary of the words you actually use.`),
      h('button', { class: 'btn block', onclick: () => go('#phrasebook') }, '💬 Browse phrases'),
    ]));
    mount(wrap, '#me');
    return;
  }

  wrap.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 var(--sp-3)' },
    `${total} saved ${total === 1 ? 'phrase' : 'phrases'} across ${allCodes.length} ${allCodes.length === 1 ? 'language' : 'languages'}. Sorted A–Z · tap a line to show it large · 📝 add a note · 🗑 remove.`));

  // More than one language in play: a dropdown picks which one to view, instead of every
  // language's list stacked one after another — per direct request. One language: skip the
  // dropdown entirely and just show it.
  // Default to wherever the traveller actually is (same "auto, overridable" logic the
  // phrasebook's own defaultLang uses), not just whichever language happened to be first in
  // Object.keys() iteration order — falls back to that only when the local language has no
  // saved phrases yet.
  if (!dictLangSel || !allCodes.includes(dictLangSel)) {
    // Same GPS-first resolution as phrasebookScreen's own auto-language, so "My Dictionary"
    // opens on the same language the phrasebook itself would default to right now.
    const hereCode = langForCountry(focusSpot().spot.country);
    dictLangSel = allCodes.includes(hereCode) ? hereCode : allCodes[0];
  }
  if (allCodes.length > 1) {
    wrap.append(field('Language', selectEl(
      allCodes.map((c) => [c, (getLanguage(c) || {}).label || c]),
      dictLangSel,
      (v) => { dictLangSel = v; repaint(); },
      'Choose a language',
    )));
  }
  const codesToShow = allCodes.length > 1 ? [dictLangSel] : allCodes;

  codesToShow.forEach((code) => {
    const book = getLanguage(code);
    if (!book) return;
    const allergyCat = (ALLERGENS[code] && ALLERGENS[code].length)
      ? { id: 'allergies', name: 'Allergies & dietary', phrases: ALLERGENS[code] } : null;
    const categories = allergyCat ? book.categories.concat([allergyCat]) : book.categories;
    const idx = phraseIndexFor(categories, code);
    const keys = phrasePinsFor(code).filter((k) => idx.has(k));
    const customEntries = customMap[code] || [];
    if (!keys.length && !customEntries.length) return;

    // One flat, alphabetical dictionary — book-pinned phrases and the traveller's own live
    // translations merged into a single list sorted by English text, not split into two
    // groups by where each phrase came from, per direct request.
    const merged = [
      ...keys.map((k) => ({ kind: 'book', key: k, ...idx.get(k) })),
      ...customEntries.map((entry) => ({ kind: 'custom', entry, en: entry.en })),
    ].sort((a, b) => (a.p ? a.p.en : a.en).localeCompare(b.p ? b.p.en : b.en, undefined, { sensitivity: 'base' }));

    // Collapsible per direct request — defaults open since it is this screen's whole point,
    // but folds away like every other card group in the app once a traveller wants it out
    // of the way (e.g. after switching languages via the dropdown above). Same nesting as
    // dangerScreen's first-aid entries: a plain .card wraps the pill-styled .filters-collapse
    // <details>, so the pill sits on the card surface rather than the bare page background.
    const dd = h('details', { class: 'filters-collapse dict-lang-d', open: '' }, [
      h('summary', {}, `${book.label} · ${merged.length} ${merged.length === 1 ? 'phrase' : 'phrases'}`),
    ]);
    const inner = h('div', { class: 'dict-lang-inner' });
    merged.forEach((m) => {
      if (m.kind === 'book') {
        const { p, catId, key } = m;
        const row = phraseRow(p, book.locale, { code, catId, onChange: repaint, noHide: true });
        const ctrls = row.querySelector('.phrase-ctrls');
        // In the dictionary the pin is implicit (everything here is saved); replace the
        // instant-unpin 📌 with a confirmed 🗑 remove, and add a note control.
        const pinBtn = ctrls && ctrls.querySelector('.pin');
        if (pinBtn) pinBtn.remove();
        const noteBtn = h('button', { class: 'speak', 'aria-label': `Note for ${p.en}`, title: 'Add or edit a note' }, '📝');
        const rm = h('button', { class: 'speak hide', 'aria-label': `Remove ${p.en}`, title: 'Remove from your phrases', onclick: () => { confirmAction({ title: 'Remove phrase?', body: `Remove “${p.en}” from your saved phrases?`, confirmLabel: 'Remove', danger: true }).then((ok) => { if (ok) { togglePhrasePin(code, key); repaint(); } }); } }, '🗑');
        if (ctrls) ctrls.append(noteBtn, rm);
        inner.append(row);
        attachDictNote(inner, key, p.en, noteBtn, repaint);
      } else {
        const { entry } = m;
        const { row, noteBtn } = customPhraseRow(code, entry, book.locale, repaint);
        inner.append(row);
        attachDictNote(inner, entry.key, entry.en, noteBtn, repaint);
      }
    });
    dd.append(inner);
    wrap.append(h('div', { class: 'card dict-card' }, [dd]));
  });

  wrap.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#phrasebook') }, '💬 Add more from the phrasebook'));
  mount(wrap, '#me');
}

// One phrasebook row: tap the text to show it LARGE to a local; copy and speak controls.
// opts (optional): { code, catId, onChange, noHide, essential } enable pin / hide controls.
function phraseRow(p, locale, opts) {
  opts = opts || {};
  const { code, catId, onChange, noHide, essential } = opts;
  const key = (code && catId) ? phraseKey(code, catId, p) : null;
  const able = canSay(locale);
  const grow = h('div', { class: 'grow tappable', role: 'button', tabindex: '0', 'aria-label': `Show large: ${p.en}`, title: 'Tap to show large to a local' }, [
    h('div', { class: 'en' }, p.en),
    h('div', { class: 'native', lang: locale }, p.script),
    h('div', { class: 'roman' }, [h('span', { class: 'lbl' }, 'say:'), p.roman]),
    p.note ? h('div', { class: 'note' }, p.note) : null,
  ]);
  grow.addEventListener('click', () => showBigPhrase(p, locale, { ...opts, pins: PHRASE_PINS }));
  grow.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showBigPhrase(p, locale, { ...opts, pins: PHRASE_PINS }); } });
  const copyBtn = h('button', { class: 'speak', 'aria-label': `Copy ${p.en}`, title: 'Copy the local text', onclick: () => copyText(p.script, copyBtn) }, '⧉');
  const speakBtn = h('button', { class: 'speak', 'aria-label': `Speak: ${p.en}`, disabled: able ? null : '' }, '🔊');
  wireSpeak(speakBtn, p.script, locale);
  const ctrls = [copyBtn, speakBtn];
  if (key) {
    const pinned = isPhrasePinned(code, key);
    const pinBtn = h('button', { class: 'speak pin' + (pinned ? ' on' : ''), 'aria-pressed': pinned ? 'true' : 'false', 'aria-label': (pinned ? 'Unpin ' : 'Pin ') + p.en, title: pinned ? 'Unpin' : 'Pin to top', onclick: () => { togglePhrasePin(code, key); if (onChange) onChange(); } }, '📌');
    ctrls.push(pinBtn);
    if (!noHide) {
      const hideBtn = h('button', { class: 'speak hide', 'aria-label': `Hide ${p.en}`, title: 'Hide from lists', onclick: () => { togglePhraseHide(code, key); if (onChange) onChange(); } }, '✕');
      ctrls.push(hideBtn);
    }
  }
  return h('div', { class: 'phrase' + (essential ? ' essential' : '') }, [grow, h('div', { class: 'phrase-ctrls' }, ctrls)]);
}





// The traveller's own translation history, for the language currently on screen.
//
// Deliberately shows ONE language — the one this screen is set to, which itself follows GPS
// unless the traveller picked one — while every record underneath holds all of them. Printing
// every script for every phrase would be a wall of alphabets nobody on this screen can read;
// the point of translating into all of them is that crossing a border makes the right one
// appear, not that they are all visible at once.
//
// Renders whether or not there is a connection, unlike the translate box above it. That is the
// entire value: the phrase looked up on hotel wifi is the phrase needed in the market with no
// signal, and until now it was only ever reachable online.
// "Translated by you" — everything Say-it has translated for this language, whether or not it
// was kept to the dictionary. A fold shaped exactly like every other category below it
// (phrase-cat-group/-summary/-body) rather than its own standing card, per direct request —
// closed by default, like the others, tracked the same way (isCatOpen/setCatOpen in the
// caller) rather than collapsibleCard's own separate always-open default.
function myTranslationsFold(code, label, locale, isOpen, onChange) {
  const recs = translationsList().filter((t) => t.scripts && t.scripts[code]).sort((a, b) => b.ts - a.ts);
  if (!recs.length) return null;   // nothing to show yet, and Talk is a screen worth keeping short
  const body = h('div', { class: 'phrase-cat-body' }, [
    h('p', { class: 'tiny muted mytr-note' },
      `Kept on this device in all ${Object.keys(LANGUAGES).length} languages · showing ${langFlag(code)} ${label}`.replace('  ', ' ')),
  ]);
  const able = canSay(locale);
  for (const t of recs) {
    const script = t.scripts[code];
    const grow = h('div', { class: 'grow tappable', role: 'button', tabindex: '0', 'aria-label': `Show large: ${t.en}`, title: 'Tap to show large to a local' }, [
      h('div', { class: 'en' }, t.en),
      h('div', { class: 'native', lang: locale }, script),
    ]);
    const big = () => showBigPhrase({ en: t.en, script }, locale, {});
    grow.addEventListener('click', big);
    grow.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); big(); } });
    const speakBtn = h('button', { class: 'speak', 'aria-label': `Speak: ${t.en}`, disabled: able ? null : '' }, '🔊');
    wireSpeak(speakBtn, script, locale);
    const keepBtn = inDictionary(code, t.en)
      ? h('button', { class: 'speak', disabled: '', title: 'Already in your dictionary', 'aria-label': `${t.en} is already in your dictionary` }, '✓')
      : h('button', { class: 'speak', title: `Save to ${dictionaryName()}`, 'aria-label': `Save ${t.en} to ${dictionaryName()}`, onclick: () => { saveTranslationToDictionary(t); onChange(); } }, '📖');
    const rm = h('button', { class: 'speak hide', title: 'Remove from My translations', 'aria-label': `Remove ${t.en} from My translations`, onclick: () => { confirmAction({ title: 'Remove translation?', body: `Remove “${t.en}” from My translations?`, confirmLabel: 'Remove', danger: true }).then((ok) => { if (ok) { removeTranslation(t.key); onChange(); } }); } }, '✕');
    body.append(h('div', { class: 'phrase' }, [grow, h('div', { class: 'phrase-ctrls' }, [speakBtn, keepBtn, rm])]));
  }
  body.append(h('p', { class: 'tiny muted mytr-foot' }, [
    '📖 keeps a phrase for good · ',
    h('button', { class: 'linklike linklike-tap44', onclick: () => go('#dictionary') }, 'Open your dictionary →'),
  ]));
  return h('details', { class: 'phrase-cat-group', open: isOpen ? '' : null }, [
    h('summary', { class: 'phrase-cat-summary' }, `🕘 Translated by you (${recs.length})`),
    body,
  ]);
}


// What "Say it in X" looks like without a working connection. Same card, same heading, so the
// feature is visibly THERE and its absence is never mistaken for a broken app.
//
// Two genuinely different reasons land here and they need different words, because only one of
// them has a fix the traveller can apply in this moment: they have switched data off (one tap
// undoes it), or there is no signal where they are standing (nothing to tap; the phrasebook
// below is the answer). The old version could not tell these apart — its condition was
// `netMode() !== 'offline'`, which was written to detect a third state that no longer exists.
function offlineTranslateBox(code, label) {
  const dataOff = netMode() === 'offline';
  const box = h('div', { class: 'card translate-card' }, [
    h('h2', {}, `Say it in ${langFlag(code)} ${label}`.replace('  ', ' ')),
    h('p', { class: 'muted mytr-note' }, dataOff
      ? `You have data switched off, so live translation is off with it. The ${label} phrasebook below works with no connection at all.`
      : `Translating anything you type needs a connection, and there is none right now. The ${label} phrasebook below works without one.`),
    dataOff
      ? h('button', { class: 'btn block', onclick: () => { setNetMode('online'); render(); } }, '📶 Turn data on and translate')
      : null,
    h('p', { class: 'tiny muted mytr-foot' }, `Everything below — the ${label} phrasebook, your dictionary and My translations — works offline either way.`),
  ]);
  return box;
}

// Speak/type-in-English → local-language text + spoken audio. Works with no setup
// (free online service); the offline phrasebook below covers the essentials.
function liveTranslateBox(code, label, locale, onChange) {
  const box = h('div', { class: 'card translate-card' }, [
    h('h2', {}, `Say it in ${langFlag(code)} ${label}`.replace('  ', ' ')),
    h('p', { class: 'muted', style: 'margin-top: 0' }, `Type or speak in your language; get the ${label} text and hear it spoken. Needs internet.`),
  ]);
  // The language the traveller is speaking FROM. This used to offer English and Hebrew only,
  // which quietly excluded every other visitor to the region — and they are the majority.
  //
  // Each option leads with the country flag and then the language's OWN name, so the closed
  // control shows a recognisable flag and a speaker who reads no English can still find their
  // row. The default is whatever the app's interface is set to (a phone running in Korean
  // should not make its owner re-pick Korean here), and the choice is remembered separately
  // from the interface language so changing one never silently moves the other.
  //
  // The target language is removed from this list, and that is a bug fix rather than tidying.
  // The default below is the app's INTERFACE language, so reading the app in Thai and opening
  // the Thai phrasebook — or handing the phone to a Thai speaker, which is the case this
  // screen exists for — selected Thai on both sides. The service rejects that outright, and
  // the traveller was told to simplify their wording for a sentence that was never the
  // problem. translate.js short-circuits it too; this stops it being selectable at all.
  const sameAsTarget = (a) => { const base = (x) => String(x || '').toLowerCase().split(/[-_]/)[0]; return base(a) === base(code); };
  const srcOptions = LANGS.filter((l) => !sameAsTarget(l.code));
  const remembered = store.profile.prefs.talkSrcLang;
  const preferred = (remembered && LANG_BY_CODE[remembered]) ? remembered : uiLang();
  // Falling back to English keeps a working pair when the traveller's own language IS the
  // target; their remembered choice is untouched and returns on any other phrasebook.
  const srcDefault = sameAsTarget(preferred) ? 'en' : preferred;
  const srcSel = selectEl(
    srcOptions.map((l) => [l.code, `${l.flag} ${l.native}${l.native === l.name ? '' : ` · ${l.name}`}`]),
    srcDefault,
    // syncSrc is declared below; the handler only ever runs on a user interaction, long after
    // this whole function body has finished evaluating.
    (v) => { store.profile.prefs.talkSrcLang = v; save(); syncSrc(); },
  );
  srcSel.setAttribute('aria-label', 'Language you are translating from');
  srcSel.setAttribute('data-no-i18n', '');   // option labels are already in their own language
  // Talk T3: its own class distinct from the phrase-filter '.search' input below it on this
  // same screen — the two were previously visually identical, which caused real confusion
  // during the UX interview (typing a test query into the wrong box).
  // B3: a single-line <input> let a long phrase scroll out of view as it was typed, so
  // reviewing or editing what you had already written meant scrolling blind — measured live
  // at 375px, a 127-character sentence showed scrollWidth 934px against a 307px visible box.
  // A wrapping <textarea> (the same `.ta` class every other multi-line field in the app uses)
  // keeps the whole phrase on screen instead.
  const input = h('textarea', { class: 'ta translate-input', rows: '3', placeholder: 'e.g. Where is the bus station?' });
  const out = h('div', { class: 'tr-out', style: 'margin-top: var(--sp-3)' });
  // The input's accessible name has to name the ACTUAL source language, not a hard-coded
  // "English" — a screen-reader user who picked Japanese was previously told they were typing
  // English. Re-run whenever the picker changes.
  const syncSrc = () => {
    const l = LANG_BY_CODE[srcSel.value];
    input.setAttribute('aria-label', l ? `Translate from ${l.name}` : 'Translate from English');
  };
  syncSrc();

  // `alsoSave` is the difference between the two buttons below: both translate and both are
  // remembered in My translations, but only the second one puts the phrase in the dictionary.
  const doTranslate = async (alsoSave) => {
    const text = input.value.trim();
    if (!text) return;
    // A stop control right next to the spinner it belongs to, rather than a floating app-wide
    // pill. Long text is several requests with a retry behind each, so this is not theoretical:
    // on a weak link "Translating…" can hold the screen for seconds with no way out. Cancelling
    // is a decision the traveller already made — it reports nothing.
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const finish = startTask(() => { if (ctrl) ctrl.abort(); });
    out.innerHTML = '';
    out.append(h('p', { class: 'muted' }, [
      'Translating… ',
      h('button', { class: 'linklike', onclick: () => stopTask() }, '⏹ Stop'),
    ]));
    try {
      const srcLang = transCode(srcSel.value);
      const res = await translate(text, code, srcLang, ctrl ? ctrl.signal : null);
      out.innerHTML = '';
      out.append(h('div', { class: 'native', lang: locale, style: 'font-size:23px;line-height:1.35' }, res));
      if (canSay(locale)) {
        const player = translationPlayer(res, locale);
        out.append(player.el);
        player.play();   // best-effort: iOS can silently refuse speech started after an await; a tap still works
      } else {
        out.append(
          h('button', { class: 'btn', disabled: '' }, '🔇 Voice needs internet'),
          h('p', { class: 'muted', style: 'margin-bottom: 0' }, `No ${label} voice on this device and you are offline — the text above is correct to show.`),
        );
      }
      // Remembered either way — a local write, nothing leaves the device and nothing reaches
      // the dictionary without the explicit tap.
      const rec = recordTranslation(text, srcLang, code, res);
      // Pre-translating into every OTHER language used to fire here unconditionally — one
      // visible request plus up to 7 silent ones against the same free, keyless MyMemory
      // endpoint on EVERY tap, saved or not. That 8x amplification could exhaust the shared
      // per-IP daily quota well before a traveller expected it, and every later translate —
      // including the one actually on screen — would then fail with "offline" symptoms despite
      // a working connection. Now it only happens on an explicit save, via
      // saveTranslationToDictionary()'s own backfill below (keep()), so a phrase you are just
      // reading once costs one request, not eight.

      const status = h('p', { class: 'tiny muted mytr-foot' });
      const keep = () => {
        saveTranslationToDictionary(rec);
        status.innerHTML = '';
        status.append('✓ Saved to your dictionary · ',
          h('button', { class: 'linklike', onclick: () => go('#dictionary') }, 'View →'));
        if (onChange) onChange();
      };
      if (rec && alsoSave) keep();
      else if (rec && inDictionary(code, text)) status.textContent = '📖 Already in your dictionary';
      else if (rec) {
        // Translated but not kept. Offer the dictionary anyway — changing your mind after
        // seeing the result should not mean typing it again.
        status.append(h('button', { class: 'linklike', onclick: keep }, `📖 Save to ${dictionaryName()}`),
          ' · kept in My translations below either way');
      }
      out.append(status);
      if (onChange) onChange();
    } catch (err) {
      out.innerHTML = '';
      // A cancel is not a failure and needs no sentence explaining itself — the traveller
      // stopped it on purpose and is looking at the box they will retype in.
      if (!(err instanceof TranslateAborted) && err.name !== 'TranslateAborted') {
        out.append(h('p', { class: 'muted', style: 'margin-bottom: 0' }, err.message));
      }
    } finally { finish(); }
  };
  // No submit-on-Enter here: this is now a multi-line field, so Enter has to insert a
  // newline like it does in every other `.ta` textarea in the app (see promptAction's
  // multiline branch in ui-widgets.js) — the visible Translate button is the one way to submit.

  // Two buttons, because they are two different intentions. Translate is the common one and
  // leads; keeping a phrase forever is the deliberate one and says so in full.
  // All three actions carry the SAME primary style. They used to be a filled Translate, an
  // outlined Speak and an outlined Save, which read as one real button and two secondary
  // ones — but a traveller standing in a market wants whichever of the three fits the moment,
  // and none of them is a lesser action. `.btn` is the sun gradient, which is the inviting one.
  // Both translate buttons finish any dictation first, so tapping Translate while the mic is
  // still open means "I'm done — translate it" and uses every word heard, not a half-sentence.
  const btn = h('button', { class: 'btn', onclick: async () => { await finishListening(); doTranslate(false); } }, 'Translate');
  const saveBtn = h('button', { class: 'btn talk-save', onclick: async () => { await finishListening(); doTranslate(true); } }, `📖 Translate & save to ${dictionaryName()}`);
  // Optional voice input via the Web Speech API (Chrome/Edge/Safari; hidden where absent).
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let micBtn = null;
  // Resolves once the microphone is off and the field holds everything that was heard. A
  // no-op when nothing is listening, which is why the buttons above can always await it.
  let finishListening = () => Promise.resolve();
  const micNote = h('p', { class: 'tiny muted talk-mic-note', role: 'status' });
  micNote.hidden = true;
  const showMicNote = (text) => { micNote.textContent = text || ''; micNote.hidden = !text; };
  if (SR) {
    micBtn = h('button', { class: 'btn', type: 'button', title: 'Speak instead of typing', 'aria-pressed': 'false' }, '🎤 Speak');
    // The traveller decides when they have finished speaking, not the engine. This used to run
    // in single-utterance mode and wait for the engine to decide: Chrome cut people off at the
    // first pause, and Safari on iPhone often never decided at all, so the button sat on
    // "Listening…" with nothing in the field and nothing to translate. Now it listens through
    // pauses, shows the words in the field as they are recognised, and stops when the traveller
    // taps Done (to check the text first) or Translate (to send it straight away).
    //
    // The text still never translates on its own: speech recognition mishears names, numbers
    // and noisy streets often enough that the traveller must be able to read it first.
    const SILENCE_MS = 15000;    // safety stop for a mic left open by mistake
    const STOP_GRACE_MS = 1500;  // how long stop() may take to deliver its final words
    const placeholder = input.getAttribute('placeholder');
    const MIC_ERRORS = {
      'not-allowed': '🎙 Microphone blocked — allow it for this site in your browser settings.',
      'service-not-allowed': '🎙 Microphone blocked — allow it for this site in your browser settings.',
      'audio-capture': '🎙 No microphone found on this device.',
      'network': '🎙 Voice input needs a connection on this device.',
      'no-speech': '🎙 No speech heard — tap Speak and try again.',
      'language-not-supported': '🎙 This device cannot take voice input in that language.',
    };
    let rec = null;
    let silenceTimer = 0;
    let graceTimer = 0;
    let settle = null;
    const setListening = (on) => {
      micBtn.textContent = on ? '✓ Done' : '🎤 Speak';
      micBtn.classList.toggle('is-listening', on);
      micBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      micBtn.title = on ? 'Stop listening' : 'Speak instead of typing';
      input.setAttribute('placeholder', on ? '🎙 Listening… speak now' : placeholder);
    };
    const done = () => {
      clearTimeout(silenceTimer);
      clearTimeout(graceTimer);
      window.removeEventListener('hashchange', abandon);
      rec = null;
      setListening(false);
      if (settle) { const s = settle; settle = null; s(); }
    };
    // Leaving the screen must switch the microphone off, not leave it running behind the next one.
    function abandon() { const r = rec; done(); if (r) { try { r.abort(); } catch { /* already ended */ } } }
    const armSilence = () => { clearTimeout(silenceTimer); silenceTimer = setTimeout(() => finishListening(), SILENCE_MS); };
    finishListening = () => {
      if (!rec) return Promise.resolve();
      const r = rec;
      const p = new Promise((res) => { const prev = settle; settle = () => { if (prev) prev(); res(); }; });
      if (!graceTimer) {
        try { r.stop(); } catch { done(); return p; }
        // Safari on iPhone can take its time delivering the last words after stop(), or never
        // report the end at all. Whatever already reached the field is kept either way.
        graceTimer = setTimeout(() => { if (rec === r) { done(); try { r.abort(); } catch { /* ended */ } } }, STOP_GRACE_MS);
      }
      return p;
    };
    const start = () => {
      stopPlayback();   // a phrase still playing would be transcribed as if the traveller said it
      showMicNote('');
      const r = new SR();
      // Speech recognition needs the full BCP-47 locale of whatever the traveller is
      // actually speaking — taken from the language registry rather than the old
      // Hebrew-or-English guess, which mis-transcribed every other language on the list.
      r.lang = (LANG_BY_CODE[srcSel.value] || {}).speech || 'en-US';
      r.continuous = true;
      r.interimResults = true;
      r.maxAlternatives = 1;
      r.onresult = (e) => {
        if (rec !== r) return;
        const text = joinSpeechResults(e.results);
        if (text) { input.value = text; syncInputX(); }
        armSilence();
      };
      r.onerror = (e) => { if (rec === r && MIC_ERRORS[e.error]) showMicNote(MIC_ERRORS[e.error]); };
      r.onend = () => { if (rec === r) done(); };
      rec = r;
      graceTimer = 0;
      setListening(true);
      armSilence();
      window.addEventListener('hashchange', abandon);
      r.start();
    };
    micBtn.addEventListener('click', () => {
      if (rec) { finishListening(); return; }
      try { start(); } catch { abandon(); }
    });
  }
  // B3: an explicit way to start a new phrase — a small ✕ inside the field itself (direct
  // request), same corner every "clear this box" control sits in app-wide, rather than a
  // fourth full-width button below Save. A short, low-commitment entry clears immediately —
  // retyping a word or two costs nothing a confirm would meaningfully prevent — but per A2,
  // clearing something substantial enough that retyping it is a real cost DOES confirm first,
  // through the same shared confirmAction() helper every other destructive control on this
  // screen uses. Shown only once there is something to clear.
  const CLEAR_CONFIRM_CHARS = 40;   // roughly "a full sentence" — shorter phrases clear silently
  const inputX = h('button', { class: 'ta-clear-x', title: 'Clear', 'aria-label': 'Clear phrase', type: 'button' }, '✕');
  inputX.hidden = true;
  const syncInputX = () => { inputX.hidden = !input.value; };
  input.addEventListener('input', syncInputX);
  inputX.onclick = async () => {
    if (input.value.trim().length > CLEAR_CONFIRM_CHARS) {
      const ok = await confirmAction({ title: 'Clear this phrase?', body: 'This clears what you have typed. It is not saved anywhere yet.', confirmLabel: 'Clear', danger: true });
      if (!ok) return;
    }
    input.value = '';
    out.innerHTML = '';
    syncInputX();
    input.focus();
  };
  const inputWrap = h('div', { class: 'ta-wrap' }, [input, inputX]);
  // One grid rather than a row plus a separate block: Translate and Speak share the top line
  // as equal columns, and the save button spans both below them, every gap the same token.
  const actions = h('div', { class: 'talk-actions' + (micBtn ? '' : ' one-up') },
    [btn, micBtn, saveBtn].filter(Boolean));
  box.append(srcSel, inputWrap, actions, micNote, out);
  // Point-camera-and-translate (Slice G, item 11.2) only recognises the four host-country
  // scripts Tesseract carries data for — offered here, not on every phrasebook language, and
  // routed with this exact page's code so it OCRs the language actually on screen rather than
  // whatever the traveller's active country happens to be.
  if (['th', 'vi', 'km', 'lo'].includes(code)) {
    box.append(h('button', { class: 'btn ghost block', style: 'margin-top: var(--sp-2)', onclick: () => go(`#signtranslate-${code}`) },
      `📷 Point & translate a ${label} sign`));
  }
  box.append(faceTalkLauncher(code));
  return box;
}

// L1's #facetalk route lives in main.js (eager) and its button lives here (lazy). An installed app
// that stays resident across a release keeps the PREVIOUS main.js, whose router sends an unknown
// route to Home, while this file arrives fresh: the button then led to Home and nowhere else (iPhone
// Home Screen app, 2026-11-10). Offer the route only where the running main.js knows it; otherwise
// the way forward is a reload, which takes the app onto the new main.js. APP_VERSION is `mk-v0.<n>.0`.
const FACETALK_SINCE = 662;
function runningRelease() { const m = /^mk-v\d+\.(\d+)\./.exec(APP_VERSION || ''); return m ? Number(m[1]) : 0; }
function faceTalkLauncher(code) {
  if (runningRelease() >= FACETALK_SINCE) {
    return h('button', { class: 'btn ghost block', style: 'margin-top: var(--sp-2)', onclick: () => go(`#facetalk-${code}`) },
      '🗣 Face to face on this phone');
  }
  // A bare reload can bring the same old main.js back (the worker serves it cache-first until the new worker
  // activates), so the button updates the worker first (js/refresh-app.js). A second tap after a reload that
  // changed nothing removes the worker and its shell cache and loads from the network.
  const btn = h('button', { class: 'btn ghost block', style: 'margin-top: var(--sp-2)', onclick: () => {
    let tried = false;
    try { tried = sessionStorage.getItem('mk-refresh-tried') === '1'; sessionStorage.setItem('mk-refresh-tried', '1'); } catch { /* private mode */ }
    btn.disabled = true;
    btn.textContent = 'Updating…';
    refreshApp({ hard: tried });
  } }, '🔄 Refresh to use face to face');
  return btn;
}
