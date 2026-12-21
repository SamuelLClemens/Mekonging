// App shell: topbar, language picker, location card, tab bar, section folding, mount, Home right-now helpers.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { COUNTRIES, getCountry } from './data/regions.js';
import {
  LANGS, autoTranslateTree, dateLocale, ensureUiStrings, isMachineTranslated, mtEnabled, primeSafetyPathBatch,
  setMtEnabled, setUiLang, t as tUi, translateTree, uiLang, uiLangMeta, watchLateText,
} from './i18n.js';
import {
  WEATHER_SPOTS, defaultSpot, getCachedWeather, isWet, maybeRefreshWeather, recNowIso, setForecastKeep, spotKey,
} from './weather.js';
import { fmtTemp, haversineKm } from './render-utils.js';
import { getActiveCountry } from './app-state.js';
import { getBlob } from './idb.js';
import { getLastFix, isFixOld, save, store } from './state.js';
import { h, regionNow } from './util.js';
import { locationSelect, online, openModal, spotForKey } from './ui-widgets.js';
import { iconNode } from './icons.js';
import { ICON, TABS, go, loadScreenMod, meTabLabel } from './main-core.js';
import {
  focusCitySpot, focusPlace, focusSpot, gpsFocus, heldFocus, refreshLocation, regionFix, setFocusSpot, spotForCity,
} from './main-focus.js';
import { todayISO } from './main-things.js';
import { geoPermission } from './main-location.js';
import { goBack, render } from './main.js';

// ---- shell ------------------------------------------------------------------
// Which country am I reading about? A screen whose entire content is one country's rules —
// visas, scams, prices, accessibility — carried a title identical to every other country's
// version of it, so a traveller who crossed a border last week and opened "Entry & visa" had
// nothing on screen telling them whose rules these were. On a trip through four countries
// that is not a small ambiguity.
//
// The flag goes here rather than into the topbar title, for two measured reasons. At 375px
// "🇹🇭 Entry & visa" wraps the title to two lines where "Entry & visa" fits on one — and the
// interface ships in 29 languages, most of which render these titles longer than English, so
// a title that only just fits here would wrap outright in German or Russian. This line also
// says the country's NAME, which a flag alone does not: flags are recognisable, not
// self-explanatory, and a traveller who cannot yet tell the Lao flag from the Thai one is
// exactly the traveller this is for.
export function countryContextLine(cc) {
  const c = getCountry(cc);
  if (!c) return null;
  return h('p', { class: 'country-context', 'data-cc': c.id }, `${c.flag} ${c.name}`);
}

// The traveller's own name, once they have given one on the You screen. Everything that
// belongs to them is named after them rather than addressed as "Your" — one helper so the
// phrasebook, the dictionary, the hubs, the chips and the search index cannot drift apart.
export function whoName() { return (store.profile.name || '').trim(); }

// A screen that holds the traveller's OWN content is titled with their name once they have
// given one — "Sam’s journey", not "Your journey" (direct request, applied to all of them, not
// just the map). The nav taxonomy already did this for its rows through itemLabel(); this is
// the same rule for the screen a row opens, so the door and the room behind it agree.
// `fallback` is what the screen is called before a name exists, which is not always "Your X"
// ("Journal", "My identifier", "Saved & collections"), so it stays the caller's to state.
export function ownTitle(noun, fallback) {
  const who = whoName();
  return who ? `${who}’s ${noun}` : fallback;
}

// "Sam’s dictionary" once a name is set, "my dictionary" before that — written to read
// correctly MID-SENTENCE, which is where it is mostly used ("Translate & save to …").
export function dictionaryName() {
  const who = whoName();
  return who ? `${who}’s dictionary` : 'my dictionary';
}

// The same thing as a heading or a button label, where it starts the phrase. Now the shared
// ownTitle() — this function was the pattern every other own-content screen was given.
export function dictionaryTitle() { return ownTitle('dictionary', 'My dictionary'); }

export function topbar(title, backHash) {
  const hash = location.hash || '';
  const onSaved = hash.startsWith('#saved') || hash.startsWith('#collection');
  const onSos = hash.startsWith('#sos');
  const onSearch = hash.startsWith('#search');
  const onSettings = hash.startsWith('#settings');
  const iconBtn = (label, target, svg) =>
    h('button', { class: 'topbar-ic', 'aria-label': label, title: label, onclick: () => go(target), html: svg });
  const lang = uiLangMeta();
  return h('header', { class: 'topbar' }, [
    // The word "Back" is dropped below 420px (css/style.css) so the screen title gets its
    // width back. The chevron alone is a universally understood affordance and it keeps the
    // button's tap target; aria-label carries the full name either way, so nothing is lost
    // to a screen reader when the visible word is hidden.
    backHash ? h('button', { class: 'back', 'aria-label': 'Back', onclick: () => goBack(backHash) },
      [h('span', { 'aria-hidden': 'true' }, '‹'), h('span', { class: 'back-label' }, 'Back')]) : null,
    h('h1', {}, title),
    h('div', { class: 'topbar-tools' }, [
    // Interface language. The control is the flag of the ACTIVE language, so a traveller who
    // reads no English can still see at a glance which language they are in and that tapping
    // here changes it. `data-no-i18n` keeps the translation pass off the flag itself.
    h('button', {
      class: 'topbar-ic topbar-lang', 'data-no-i18n': '',
      'aria-label': `Language: ${lang.name} — tap to change`, title: tUi(`${lang.native} — change language`),
      onclick: () => languageSheet(),
    }, [iconNode('languages'), h('span', { class: 'topbar-lang-code' }, lang.code.toUpperCase())]),
    // Settings: takes the slot that used to hold the online/offline toggle, by request. That
    // icon carried real weight — onboarding no longer asks whether to use data, so it was the
    // only place a traveller could see which mode they were in and change it — so the flip
    // itself moved rather than disappearing: it is now a labelled, always-reversible switch
    // inside Settings' own "📥 Offline field guide" card (js/screens/settings.js), which
    // already claimed to be "the one place the network switch is a labelled setting rather
    // than an icon."
    onSettings ? null : iconBtn('Settings', '#settings', ICON.gear),
    onSaved ? null : iconBtn('Saved & collections', '#saved', ICON.star),
    // Find anything, from anywhere — a magnifying glass rather than the full-width
    // "🔎 Search everything" button that used to sit partway down Home. Search is the
    // fastest route to any feature in the taxonomy, and it was reachable only from one screen,
    // below the fold, in two of three trip phases.
    //
    // Settings no longer costs this row a seventh slot — it moved into the one the
    // online/offline icon used to occupy (see above), so the control count here is unchanged
    // from when the 343px/102px truncation problem this comment used to describe was fixed.
    // Settings also still keeps its place in the YOU tab's "Settings & help" section; this is
    // a second, faster route to it, not the only one.
    onSearch ? null : iconBtn('Search everything', '#search', ICON.search),
    // Persistent safety anchor: emergency help one tap from every screen (kept as the
    // bold red marker so it stands out from the neutral menu icons).
    onSos ? null : h('button', { class: 'topbar-sos', 'aria-label': 'Emergency help', title: 'Emergency help', onclick: () => go('#sos') }, 'SOS'),
    ]),
  ]);
}

// The interface-language picker, opened from the topbar flag.
//
// Every row is labelled with the language's OWN name first (`native`), because the person who
// most needs this screen cannot read the English one. The English name follows in small text
// for anyone who is picking on someone else's behalf — a guesthouse owner setting the phone up
// for a guest, say.
//
// Two tiers, and the distinction is stated on the page rather than hidden: languages with a
// bundled dictionary translate the app's navigation, safety terms and emergency phrases with
// no network at all, which is the promise the rest of this offline-first app makes.
//
// WHAT THE BUNDLED DICTIONARY IS AND IS NOT. Measured across ten representative screens
// (August 2026) it covers about 9% of visible text nodes and 3% of the words. That is not a
// shortfall to be apologised for — it is the design. The dictionary holds the chrome and the
// wording where a wrong word is dangerous: navigation, section headings, safety labels, the
// emergency phrase set. The other 97% is editorial prose — place write-ups, first-aid steps,
// scam explainers — roughly ninety thousand words that no hand-authored dictionary across 29
// languages is going to hold. Machine translation is the only honest way to reach it, so the
// picker says exactly that rather than implying the app is fully translated.
//
// Picking a non-English language therefore switches machine translation ON as part of that
// choice — the moment of intent, with the consequence stated on the button — because the
// alternative was a traveller choosing Hebrew and getting an app that was 91% English with a
// second checkbox to find. It stays switchable, and English never sends anything.
export function languageSheet() {
  const cur = uiLang();
  let close = null;
  const backdrop = h('div', { class: 'sheet-backdrop center' });

  // Choosing any non-English language turns machine translation on. Choosing English turns
  // nothing on and sends nothing. `needsMt` (no bundled dictionary at all) is now a subset of
  // this rather than the only trigger.
  const pick = (code) => {
    if (code !== 'en' && !mtEnabled()) setMtEnabled(true);
    setUiLang(code);
    // F-18: choosing a language is the one moment that justifies translating more than the
    // steady-state per-render cap — see js/i18n.js primeSafetyPathBatch(). A no-op for
    // English, offline, or with MT off, so this is always safe to call here.
    if (code !== 'en') primeSafetyPathBatch();
    if (close) close();
    // Fetch the chosen language's dictionary before repainting. Dictionaries are per-language
    // files now, so without this the screen would render once in English and then flip.
    // ensureUiStrings never rejects — a language that cannot be fetched stays English.
    ensureUiStrings(code).then(render);
  };

  // NB: not named `online` — that is an imported helper (js/ui-widgets.js) and shadowing it
  // inside this function would be a trap for the next person to add a network check here.
  const bundled = LANGS.filter((l) => l.ui);
  const mtOnly = LANGS.filter((l) => !l.ui);

  // A single native dropdown, not a 30-row scrollable list — that list used to need its own
  // pinned-header/pinned-footer layout (see the removed .lang-list/.lang-row rules) just to
  // keep a filter box and the Close button on screen alongside thirty rows. A <select> gets
  // the OS's own one-handed scroll-and-tap picker for free, and — like every other select in
  // this app (js/ui-widgets.js selectEl) — only ever commits on an actual choice: dismissing
  // it without picking leaves `cur` untouched, so "changed nothing" is the platform's own
  // guarantee rather than something this code has to implement.
  //
  // Each option still leads with the language's OWN name (`native`), because the person who
  // most needs this control cannot read the English one; the English name follows after a
  // middot for anyone picking on someone else's behalf. Every language currently ships a
  // bundled dictionary, so `mtOnly` is empty and the plain option list below is all there is —
  // the `optgroup` split only appears once that stops being true, so a language landing in
  // that group is still visibly labelled rather than blending in as if it worked the same
  // offline.
  // A language with machine-made entries still waiting for a native review says so (F5): the
  // option carries the plain English words, and the line under the box repeats it in that language.
  const langOption = (l) => h('option', {
    value: l.code, lang: l.code, selected: l.code === cur ? '' : null,
  }, `${l.flag} ${l.native}${l.native === l.name ? '' : ` · ${l.name}`}${isMachineTranslated(l.code) ? ' · machine-translated, under review' : ''}`);
  const sel = h('select', {
    'aria-label': 'Choose your language', 'data-no-i18n': '',
    onchange: (e) => pick(e.target.value),
  });
  if (mtOnly.length) {
    sel.append(
      h('optgroup', { label: 'Offline dictionary included' }, bundled.map(langOption)),
      h('optgroup', { label: 'Online translation only' }, mtOnly.map(langOption)),
    );
  } else {
    bundled.forEach((l) => sel.append(langOption(l)));
  }

  const machineNote = isMachineTranslated(cur)
    ? h('p', { class: 'tiny muted lang-machine', style: 'margin: var(--sp-2) 0 0' }, 'Machine-translated, under review. A native speaker has not checked every word yet.')
    : null;

  // The old copy read "Also machine-translate the rest", which implied the app was already
  // translated and this was a bonus. It is the other way round: the dictionary covers the
  // chrome and the safety wording, and this is what reaches the prose. Say which is which,
  // and say what happens if it is switched off, because switching it off is what leaves a
  // traveller reading English.
  const mtRow = h('label', { class: 'lang-mt' }, [
    h('input', {
      type: 'checkbox', checked: mtEnabled() ? '' : null,
      onchange: (e) => { setMtEnabled(e.target.checked); render(); },
    }),
    h('span', {}, [
      h('strong', {}, 'Translate the longer text too'),
      h('span', { class: 'tiny muted', style: 'display:block' },
        'Navigation, headings, safety labels and the emergency phrases are translated by hand and work with no signal. The longer writing — places, first aid, scams — is machine-translated online and then saved on your device, so it stays readable offline afterwards. Turn this off and that longer writing stays in English. Emergency numbers are never sent to any service, and machine wording is a guide, not checked text.'),
    ]),
  ]);

  const dialog = h('div', { class: 'sheet lang-sheet', role: 'dialog', 'aria-label': 'Choose your language' }, [
    h('h3', { style: 'margin: 0 0 var(--sp-0h)' }, 'Choose your language'),
    h('p', { class: 'tiny muted', style: 'margin: 0 0 var(--sp-3)' }, 'Language · Sprache · Idioma · 语言 · ภาษา · ngôn ngữ'),
    sel,
    machineNote,
    mtRow,
    h('div', { class: 'confirm-actions' }, [
      h('button', { class: 'btn ghost', onclick: () => close && close() }, 'Close'),
    ]),
  ]);
  backdrop.append(dialog);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close && close(); });
  close = openModal(backdrop);
}

// The location card: live GPS plus a manual fallback, side by side, so a traveller is never
// stuck with a wrong or missing location. Used in three places — onboarding's own step, the
// Home hint when the resolved city is not a live fix, and #nearby's "location is off" state —
// one component, one behaviour, everywhere "where am I" can go stale or wrong.
//
// `onChange` is optional and fires only once a location actually changes (a fresh GPS fix, or
// a manual pick); the GPS button otherwise updates its own label in place rather than forcing
// a full re-render, so callers that do not need one (onboarding) do not pay for one.
export function locationFixCard(opts = {}) {
  const { onChange, lead } = opts;
  const card = h('div', { class: 'card' });
  // Once the browser holds a granted permission, this card must stop asking for it. Putting
  // "Use your location?" in front of a traveller who answered that question weeks ago is the
  // behaviour that reads as the app having forgotten — so a granted permission gets a
  // statement of what is already on, and only an unanswered one gets the question.
  const granted = geoPermission() === 'granted';
  card.append(h('h3', {}, granted ? '📍 Your location' : '📍 Use your location?'));
  // F3: `lead` is the welcome step, where this is the main action: one line of reason, not two sentences.
  card.append(h('p', { class: 'muted' }, lead
    ? 'One tap, and weather, near-me and the closest help follow you. It stays on your device.'
    : granted
      ? 'Location is on, so the app leads with what is good right where you are — distances, near-me, the closest help, and weather for your actual spot. It stays on your device and works offline; GPS uses your phone’s sensors, not data.'
      : 'Allow it and the app leads with what is good right where you are — distances, near-me, the closest help, and weather for your actual spot. It stays on your device and works offline; GPS uses your phone’s sensors, not data.'));
  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    const lb = h('button', { class: 'btn block' }, (getLastFix() && !isFixOld()) ? '📍 Location is on' : (granted ? '📍 Find me now' : '📍 Use my location'));
    lb.onclick = async () => {
      lb.textContent = 'Locating…'; lb.disabled = true;
      try { await refreshLocation(); lb.textContent = '📍 Location is on'; if (onChange) onChange(); }
      catch { lb.textContent = '📍 Location unavailable — set it manually below'; }
      lb.disabled = false;
    };
    card.append(lb);
  } else {
    card.append(h('p', { class: 'muted' }, 'Location is not available on this device — set it manually below.'));
  }
  card.append(h('p', { class: 'muted', style: 'margin-top: var(--sp-3)' },
    'Not right, or GPS unavailable? Pick a place instead. It holds until you close the app or tap Use my location:'));
  const cur = focusSpot();
  card.append(locationSelect(spotKey(cur.place || cur.spot), (key) => {
    const s = spotForKey(key);
    if (s) { setFocusSpot(s, { pick: true }); if (onChange) onChange(); }
  }));
  return card;
}

// A quick modal wrapper around locationFixCard, for correcting location from anywhere outside
// onboarding — mirrors languageSheet()'s own modal wiring exactly, so the two "fix something
// about how the app sees me" entry points behave identically.
export function locationSheet() {
  let close = null;
  const backdrop = h('div', { class: 'sheet-backdrop center' });
  const dialog = h('div', { class: 'sheet loc-sheet', role: 'dialog', 'aria-label': 'Set your location' }, [
    locationFixCard({ onChange: () => { if (close) close(); render(); } }),
    h('div', { class: 'confirm-actions' }, [
      h('button', { class: 'btn ghost', onclick: () => close && close() }, 'Close'),
    ]),
  ]);
  backdrop.append(dialog);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close && close(); });
  close = openModal(backdrop);
}


// Point a read-only <img> at an on-device blob, then revoke the object URL as soon as the
// browser has decoded it (or failed): the decoded bitmap is retained independently, so the
// blob URL is no longer needed and would otherwise leak for the lifetime of the page. For
// EDITABLE thumbnails that must survive re-renders, keep the URL and revoke it via liveCleanup.
export function setBlobThumb(img, key) {
  getBlob(key).then((b) => {
    if (!b) return;
    const u = URL.createObjectURL(b);
    const done = () => URL.revokeObjectURL(u);
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    img.src = u;
  }).catch(() => {});
}

// The guided "walk-me" tour overlay (TUT-1) was removed — first-run coach marks over
// the tab bar and SOS button, offered once from Home and replayable from Help. Removed
// per user request ("remove the help windows"); every destination it pointed at is
// still reachable via the tabs/Help & FAQ themselves.

// S10 (D-01): Places and Explore are ONE tab now. Every head that used to belong to Explore maps
// to '#places' below; the tab opens on Near me and js/view-switch.js offers By country (#explore).
// Which bottom tab owns each route head. Destination discovery + on-the-ground info group
// under Places; trip planning, memories, money, social, safety and admin group under Home;
// Settings now lives inside the YOU hub, so its route maps to #me. Anything unlisted → Home.
//
// S5 re-triage (2026-08-13): Places used to also claim 23 country-wide REFERENCE screens
// (visa rules, accessibility, food/dish guides, festival calendars, best-of lists…) even
// though placesScreen itself never links to any of them — read start to finish, it is only
// ever the living map, its filters, an individual place, adding a pin, and the full map.
// Every one of those 23 is already reachable from Explore's own "More for X" tile decks
// (tasks #58-60, #136-139), so this was purely a tab-highlight mislabel — a traveller who
// tapped into one of them from Explore saw Places light up as active instead. Re-triaged
// under the user's own definitions: Places = what is around you right now, Explore = where
// could I go / country-wide reference. No screen moved, no link changed — only which bottom
// tab claims it. See docs/archive/UX_OVERHAUL_PROMPT.md W5b, task #194.
const TAB_FOR_HEAD = {
  // Explore = the geographic drill-down: country → region → city, plus the country-wide
  // reading (history, culture, country guide) reached by tapping into a country, plus every
  // country-wide reference screen re-triaged out of Places below.
  explore: '#places', country: '#places', region: '#places', history: '#places', info: '#places',
  bestof: '#places', bestlist: '#places', food: '#places', dish: '#places', produce: '#places',
  nature: '#places', sounds: '#places', species: '#places', pools: '#places', events: '#places',
  event: '#places', prices: '#places', transport: '#places', route: '#places', crossings: '#places',
  schedules: '#places', visa: '#places', access: '#places', baby: '#places', family: '#places',
  streetfood: '#places', board: '#places', scams: '#places',
  // Places = what is around you right now: the living map and its filtered list, one place's
  // own page, adding your own pin, the full offline map, setting where you are when GPS can't,
  // and the two screens tied to this exact moment (today's weather, today's picks) rather than
  // the country at large.
  places: '#places', place: '#places', map: '#places', addpin: '#places', nearby: '#places',
  arrival: '#places', weather: '#places', today: '#places', setcity: '#places',
  phrasebook: '#phrasebook', signtranslate: '#phrasebook', facetalk: '#phrasebook',
  // The personal hub ("YOU"/name) owns everything that is about the traveller themselves:
  // their calendar, memories, money, saved things, documents — and Settings.
  me: '#me', dictionary: '#me', settings: '#me', export: '#me', identified: '#me',
  saved: '#me', collection: '#me',
  journal: '#me', scrapbook: '#me', contributions: '#me', journey: '#me', calendar: '#me',
  trip: '#me', expenses: '#me', bargain: '#me', currency: '#me', foryou: '#me', vault: '#me',
  // Market = the traveller board and its kinds (cash, rides, rooms, items). #exchange and #swap
  // redirect to #market-... before this is read, so they are mapped only as a belt and braces.
  market: '#market', exchange: '#market', swap: '#market',
  // #nextstop (S3, task #190) never got a TAB_FOR_HEAD entry, so it fell through to the
  // #home default — caught while re-triaging this same table for S5. It belongs here, not
  // Home or Explore: like trip/journey/calendar, it commits directly to store.trip.stops,
  // the traveller's own data, not a suggestion to browse (that's #plans, which stays Home).
  nextstop: '#me',
  hub: '#home',
  everything: '#me',
  home: '#home', '': '#home', welcome: '#home', search: '#home', checklist: '#home',
  plans: '#home', help: '#home', feedback: '#home',
  circle: '#home', add: '#home', in: '#home', inbox: '#home', thread: '#home', msg: '#home', sos: '#home',
  donate: '#home', danger: '#home', worship: '#home',
};
function activeTabForHash() {
  const head = (location.hash || '#home').replace(/^#/, '').split('-')[0];
  return TAB_FOR_HEAD[head] || '#home';
}

// The active tab is derived from the current route (not a per-screen arg), so every screen —
// including deep detail pages — highlights the correct tab instead of defaulting to Home.
// Wayfinding hooks for the theme layer, stamped on <html> by render() after applyTheme():
//   data-tab      the active tab's id (home | talk | you | places | explore | market)
//   data-country  the country in context (th | vi | kh | la), the same one the context line names
//   data-route    the hash head ('home', 'place', 'hub'), so CSS can single out a screen
// They carry no colour themselves; a theme reads them. Nothing styles them in Phase 2.
export function applyTab() {
  const root = document.documentElement;
  const tab = TABS.find((t) => t.hash === activeTabForHash());
  root.setAttribute('data-tab', tab ? tab.id : 'home');
  // A route that names a country (#visa-vi, #place-th-bkk-wat-pho, #country-kh) is about THAT
  // country whatever the traveller's current destination is, and it is the one its context line
  // names; every other route is about the destination.
  const [head, ...rest] = (location.hash || '#home').replace(/^#/, '').split('-');
  const named = rest.find((seg) => COUNTRIES.some((c) => c.id === seg));
  root.setAttribute('data-country', named || getActiveCountry() || '');
  root.setAttribute('data-route', head || 'home');
}
function tabbar() {
  const active = activeTabForHash();
  return h('nav', { class: 'tabbar', 'aria-label': 'Main' }, TABS.map((t) =>
    h('button', {
      id: `tab-${t.id}`,
      'aria-current': active === t.hash ? 'page' : null,
      onclick: () => go(t.hash),
    }, [h('span', { class: 'ic', html: t.svg }), h('span', { title: t.hash === '#me' ? meTabLabel() : null }, t.hash === '#me' ? meTabLabel() : t.label)])));
}


// ---- Automatic section folding -----------------------------------------------------------
// Every screen's top-level cards become collapsible, here, once, instead of each screen
// remembering to do it. Home had a full folding system and a "Minimise all" control; the other
// forty screens did not, so "all the sections should minimise and maximise" was true on exactly
// one of them. Settings ran to nine stacked cards, Emergency nine, Border crossings eight —
// all of them a single unbroken scroll.
//
// Rules, deliberately conservative:
//  - only DIRECT children of the screen root that carry the .card class and contain an <h2>
//    (or, failing that, an <h3>), so nothing nested and nothing without a real heading is
//    touched. h3 counts because whole screens name their sections that way — the You hub is
//    built entirely of h3 cards, and every one of them was uncollapsible for that reason
//    alone. The heading LEVEL is a typographic choice; whether a card is a section is not;
//  - a screen with fewer than two of them is left alone — folding a lone card buys nothing and
//    costs a tap;
//  - `data-nofold` on a card opts it out;
//  - everything starts OPEN, so no traveller loses sight of anything they had before. The state
//    is per-screen-per-heading and remembered, so a section closed once stays closed.
//
// Where the heading shares a row with a control (Settings does this a lot — "Live translate"
// beside its switch) the whole row becomes the summary and the control keeps working: its
// clicks are stopped from reaching the <summary>, which would otherwise toggle the fold.
function sectionFoldPrefs() {
  const p = store.profile.prefs;
  const m = p.sectionFolds || (p.sectionFolds = {});
  // Only CLOSED sections are worth recording — open is the default. Early builds of this
  // wrote `true` for every section of every screen the traveller opened, because inserting a
  // <details open> into the document fires a toggle event: hundreds of entries all saying
  // "this is how it already was", and a localStorage write on every render to say it.
  for (const k in m) if (m[k] !== false) delete m[k];
  return m;
}

// Writes only a real change, and only a closure. Without the equality check every render
// would hit localStorage once per section for no reason at all.
function rememberFold(key, open) {
  const m = sectionFoldPrefs();
  if (open) { if (m[key] === undefined) return; delete m[key]; }
  else { if (m[key] === false) return; m[key] = false; }
  save();
}

// The OTHER long-screen shape: a bare <h2> at screen level followed by however many cards
// belong under it, then the next <h2>. Border crossings is eight of these back to back
// ("Thailand ↔ Laos", "Thailand ↔ Cambodia", …), which is one continuous scroll with no way
// to skip a country pair you are nowhere near. Each heading plus everything up to the next
// heading becomes one fold. Runs first, so the card pass below only ever sees what is left at
// screen level and nothing gets folded twice.
function foldHeadingRuns(root, routeKey) {
  const prefs = sectionFoldPrefs();
  // Turn `head` plus `body` into one remembered fold, replacing `replace` in the document.
  const foldInto = (head, body, replace) => {
    const label = (head.textContent || '').trim();
    if (!label || !body.length) return;
    const key = `${routeKey}:${label.slice(0, 40)}`;
    const det = h('details', { class: 'foldcard autofold autofold-run' });
    if (prefs[key] !== false) det.setAttribute('open', '');
    det.append(h('summary', { class: 'foldcard-sum' }, label));
    body.forEach((n) => det.append(n));
    det.addEventListener('toggle', () => rememberFold(key, det.open));
    replace.replaceWith(det);
  };

  // A screen that wraps a heading and its body in a <section> hides that heading from the
  // root-level pass below, which only looks at root's OWN children. Explore builds several of
  // its blocks that way — "Right now, seasonally" and "You might not know" among them — and
  // every one of them stood permanently expanded while the rest of the screen folded, with no
  // arrow to suggest otherwise. Same treatment, one level in: the <section> becomes the fold.
  // Runs before the root pass so a section is never also caught by it.
  for (const sec of [...root.children]) {
    if (sec.tagName !== 'SECTION' || sec.hasAttribute('data-nofold')) continue;
    const head = sec.firstElementChild;
    if (!head || head.tagName !== 'H2' || head.hasAttribute('data-nofold')) continue;
    foldInto(head, [...sec.children].slice(1), sec);
  }

  const kids = [...root.children];
  const heads = kids.filter((el) => el.tagName === 'H2' && !el.hasAttribute('data-nofold'));
  // Two or more headings are obviously a section list. ONE heading is usually a screen title
  // and folding it would be wrong — unless it carries .home-section, which this codebase puts
  // on section headings specifically and never on a screen title. That single case is why the
  // You hub's "🗂️ Everything else" (544px of doors) stayed uncollapsible while everything
  // around it folded.
  if (!heads.length) return;
  if (heads.length < 2 && !heads[0].classList.contains('home-section')) return;
  for (const head of heads) {
    // The run stops at the next heading — and also at anything that is plainly a page-level
    // trailer rather than part of this section. Without that, collapsing the You hub's last
    // heading would also hide the backup prompt and the on-device privacy line that follow it.
    const body = [];
    for (let n = head.nextElementSibling; n; n = n.nextElementSibling) {
      if (n.tagName === 'H2' || n.hasAttribute('data-nofold')
        || (n.classList && (n.classList.contains('disclaimer') || n.classList.contains('backup-line')))) break;
      body.push(n);
    }
    foldInto(head, body, head);
  }
}

function autoFoldSections(root) {
  if (!root || !root.children) return;
  const routeKey = (location.hash || '#home').replace(/^#/, '').split(/[-?]/)[0] || 'home';
  foldHeadingRuns(root, routeKey);
  // Screen level, plus one step into any UNSTYLED grouping div a screen used to bundle its
  // cards (Transport does this). A div with no class of its own is a pure container, so its
  // children are still screen-level sections as far as the traveller is concerned. Anything
  // with a class is a real component and is left alone.
  const level = [...root.children];
  for (const el of root.children) {
    if (el.tagName === 'DIV' && !el.className && !el.hasAttribute('data-nofold')) level.push(...el.children);
  }
  // First h2 if the card has one, else its first h3 — but never an h3 that is merely the
  // first sub-heading underneath an h2, which is why the h2 is looked for first and wins.
  const headingOf = (el) => el.querySelector('h2') || el.querySelector('h3');
  const cards = level.filter((el) => el.classList && el.classList.contains('card')
    && el.tagName !== 'DETAILS' && !el.hasAttribute('data-nofold') && headingOf(el));
  // "Fewer than two is left alone" is right on a screen with nothing else to compare against —
  // folding a lone card buys nothing and costs a tap. It is wrong once the screen ALREADY has
  // folds, which is what the heading pass above and the screens' own <details> produce: the
  // You hub ended up with two folded sections and one card that stubbornly would not, purely
  // because it was the only .card left by the time this pass ran. Count what is already
  // foldable, so a lone card joins a folding screen and still stays put on a flat one.
  const already = root.querySelectorAll(':scope > details.autofold, :scope > details.home-group-d').length;
  if (cards.length + already < 2) return;
  const prefs = sectionFoldPrefs();
  for (const card of cards) {
    const head = headingOf(card);
    if (!head || head.closest('details')) continue;
    const label = (head.textContent || '').trim();
    if (!label) continue;
    const key = `${routeKey}:${label.slice(0, 40)}`;
    // A card that lays ITS OWN children out — the You hub's quick-access grid is
    // `display: grid; grid-template-columns: 1fr 1fr` — cannot simply become the <details>,
    // because the <summary> then becomes a grid item too. That is exactly what happened: the
    // heading took the whole left column and all five chips stacked down the right one at five
    // different widths. Read the display BEFORE the card is detached, and when it lays out its
    // children, keep that layout on an inner body and leave <details> a plain block.
    let laidOut = '';
    try { laidOut = getComputedStyle(card).display; } catch { /* detached or no view */ }
    const ownLayout = laidOut === 'grid' || laidOut === 'flex'
      || laidOut === 'inline-grid' || laidOut === 'inline-flex';
    const det = h('details', { class: ownLayout ? 'card foldcard autofold' : `${card.className || ''} foldcard autofold`.trim() });
    if (prefs[key] !== false) det.setAttribute('open', '');
    // Carry over anything the screen set on the card itself (inline height, ids, data-*), or
    // folding would silently drop a screen's own styling.
    for (const a of card.attributes) if (a.name !== 'class') det.setAttribute(a.name, a.value);
    const parent = head.parentElement;
    // Lift the heading's whole row into the summary ONLY when that row is safe to put there:
    // it must sit directly in the card, and it must contain no <details> of its own. Settings
    // pairs most of its headings with an ⓘ tooltip, which IS a <details> — nesting one inside a
    // <summary> is invalid HTML, and in practice the tooltip's entire body text was being
    // concatenated onto the heading ("Live translateⓘTranslation already works with no…").
    const headRow = (parent !== card && parent.parentElement === card && !parent.querySelector('details'))
      ? parent : null;
    const sum = h('summary', { class: 'foldcard-sum' });
    if (headRow) {
      // Row moves whole, so its controls stay beside the heading. Their clicks must not reach
      // the <summary>, or operating a switch would also toggle the fold.
      headRow.remove();
      headRow.querySelectorAll('button, input, select, a, label').forEach((ctl) => {
        ctl.addEventListener('click', (e) => e.stopPropagation());
      });
      sum.append(headRow);
    } else {
      // Heading only. Anything else that shared its row stays in the body, where it is
      // reachable when the section is open and out of the way when it is not.
      head.remove();
      sum.textContent = label;
    }
    if (ownLayout) {
      // The card's own classes, minus `card` — the <details> is the box now, and two nested
      // .card boxes would draw two borders and double the padding.
      const inner = h('div', { class: (card.className || '').split(/\s+/).filter((c) => c && c !== 'card').join(' ') });
      while (card.firstChild) inner.append(card.firstChild);
      det.append(sum, inner);
    } else {
      while (card.firstChild) det.append(card.firstChild);
      det.insertBefore(sum, det.firstChild);
    }
    det.addEventListener('toggle', () => rememberFold(key, det.open));
    card.replaceWith(det);
  }
}

// One place's review, as a shareable HTML file. The builder lives in the lazy export screen
// module (js/screens/export.js); this wrapper exists so js/screens/places.js can keep asking
// main.js for it without pulling that module into its own graph. It goes through
// loadScreenMod rather than a bare `await import()` because a failed dynamic import is
// recorded PERMANENTLY in the module map against that specifier — the "Share my review"
// button would then keep failing on a connection that had already recovered. loadScreenMod
// retries with a fresh query string, which is a different module-map entry.
export async function exportOnePlaceReviewHtml(id, name) {
  const m = await loadScreenMod('export');
  return m.exportOnePlaceReviewHtml(id, name);
}

export function mount(node, showTabbar) {
  const app = document.getElementById('app');
  app.innerHTML = '';
  // Insert FIRST, then fold. This used to fold the detached node "so nothing is ever seen
  // jumping from flat to folded" — but a detached element has no layout at all, and the fold
  // needs to know whether a card lays its own children out (the You hub's quick-access grid
  // does) so it can keep the <summary> out of that layout. getComputedStyle on a node outside
  // the document reports the initial value for everything, so that check silently answered
  // "block" for every card and the summary became a grid item: the heading took a whole
  // column and the chips stacked down the other one.
  //
  // Nothing flashes. Both steps run in the same task, so the browser paints once, at the end.
  app.append(node);
  try { autoFoldSections(node); } catch { /* a folding miss must never block a render */ }
  if (showTabbar) app.append(tabbar());
  // Interface language: this is THE choke point every screen passes through, so translating
  // here covers all of them — including the forty-odd screens that know nothing about i18n.
  // It runs before the announce below deliberately, so a screen reader reads the translated
  // heading rather than the English one it was built with. See js/i18n.js for why the app
  // translates its finished DOM instead of threading a t() call through every label.
  try { translateTree(app); } catch { /* a translation miss must never block a render */ }
  // The optional machine-translation pass is async (network) and strictly additive: it fills
  // in what the bundled dictionary missed, so it is fired off without awaiting and the screen
  // paints immediately in English-plus-whatever-was-cached.
  try { autoTranslateTree(app).catch(() => {}); } catch { /* best-effort */ }
  // Whatever the screen paints after this point (a second paint after an async load) gets the dictionary pass too.
  try { watchLateText(app); } catch { /* a translation miss must never block a render */ }
  window.scrollTo(0, 0);
  // Single-page accessibility: a full page load moves focus to the top and lets a screen
  // reader announce the new page. An SPA must do that itself, or keyboard and screen-reader
  // users are stranded on the old, now-removed element. Move focus to the main region and
  // announce the new screen's heading via the persistent live region.
  try {
    app.focus({ preventScroll: true });
    const heading = node.querySelector('.topbar h1, h1, h2');
    const live = document.getElementById('route-announce');
    const t = ((heading && heading.textContent) || '').trim();
    // MK-A2: each screen names its own tab and history entry. Home's heading is the city and the date, so Home is just the app.
    document.title = t && !/^#?(home)?$/.test(location.hash) ? `${t} · Mekonging` : 'Mekonging';
    if (live && heading) { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 60); }
  } catch { /* focus/announce is best-effort — never block a render */ }
}

// ---- HOME (open with a country-picker map) ----------------------------------
// Literal colours, identical to icons/icon.svg's sun and the index.html splash: the logo is the same on every
// theme (VISUAL_DIRECTION_PROMPT.md section 3.3), so it must not read the theme's tokens.
export function logoSVG() {
  return `<svg class="logo" viewBox="0 0 360 122" role="img" aria-label="Mekonging" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="mkgh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2A93B"/><stop offset="0.5" stop-color="#E8632A"/><stop offset="1" stop-color="#D6336C"/></linearGradient></defs>
    <g transform="translate(150 6)"><circle cx="30" cy="30" r="18" fill="url(#mkgh)"/>
      <g stroke="#F2A93B" stroke-width="3" stroke-linecap="round"><line x1="30" y1="2" x2="30" y2="9"/><line x1="30" y1="51" x2="30" y2="58"/><line x1="2" y1="30" x2="9" y2="30"/><line x1="51" y1="30" x2="58" y2="30"/><line x1="10" y1="10" x2="15" y2="15"/><line x1="45" y1="45" x2="50" y2="50"/><line x1="50" y1="10" x2="45" y2="15"/><line x1="15" y1="45" x2="10" y2="50"/></g></g>
    <text x="180" y="94" text-anchor="middle" font-family="'Avenir Next','Trebuchet MS',system-ui,sans-serif" font-weight="800" font-size="40" fill="url(#mkgh)" letter-spacing="0.5">Mekonging</text>
    <path d="M40 110 q40 -12 80 0 t80 0 t80 0 t40 0" fill="none" stroke="#16A39A" stroke-width="4" stroke-linecap="round"/></svg>`;
}
// ---- CONTEXT-AWARE "RIGHT NOW" ---------------------------------------------
// The home screen leads with what fits the user's place and moment: we read the last GPS
// fix, the local clock (hour + weekend), cached weather and the wet season, then rank
// nearby places by how well they suit right now. Fully offline; degrades to a time-aware
// tip when there is no location yet.
export const PART_META = {
  earlyMorning: { emoji: '🌅', label: 'Early morning', cats: ['market', 'culture', 'viewpoint', 'food', 'nature'], tip: 'Beat the heat — markets, temples and sunrise viewpoints are at their best now.' },
  morning: { emoji: '☀️', label: 'Morning', cats: ['culture', 'nature', 'park', 'viewpoint', 'market'], tip: 'Cooler hours for sightseeing, temples and nature before midday.' },
  midday: { emoji: '🥵', label: 'Midday', cats: ['culture', 'food', 'market', 'wellness', 'hotspring'], tip: 'Hottest part of the day — lean indoors: museums, a long lunch or a swim.' },
  afternoon: { emoji: '⛅', label: 'Afternoon', cats: ['nature', 'viewpoint', 'beach', 'food', 'culture'], tip: 'Good for cafés, easy walks, beaches and viewpoints as the sun drops.' },
  evening: { emoji: '🌆', label: 'Evening', cats: ['nightlife', 'food', 'market', 'viewpoint'], tip: 'Prime time for sunsets, night markets and street food.' },
  night: { emoji: '🌙', label: 'Night', cats: ['nightlife', 'food', 'market'], tip: 'Night markets, street food and bars are in full swing.' },
  lateNight: { emoji: '🌌', label: 'Late night', cats: ['nightlife', 'food'], tip: 'Late-night eats and bars — most sights are closed now.' },
};
export const INDOOR_CATS = ['culture', 'food', 'market', 'wellness'];
export const OUTDOOR_CATS = ['nature', 'viewpoint', 'beach', 'park', 'hike', 'waterfall', 'island'];
// Big enough to outrank every other term in scoreForNow combined (proximity 30 + part-of-day
// match 30 + open 12 + rating ~6 + profile fit), so "raining" re-groups the picks into
// sheltered / neutral / exposed bands instead of merely nudging one place past another.
export const RAIN_TIER = 200;
export const WET_MONTHS = { th: [4, 5, 6, 7, 8, 9], kh: [4, 5, 6, 7, 8, 9], la: [4, 5, 6, 7, 8, 9], vi: [4, 5, 6, 7, 8, 9, 10] };

export function partOfDay(hour) {
  if (hour < 5) return 'lateNight';
  if (hour < 8) return 'earlyMorning';
  if (hour < 11) return 'morning';
  if (hour < 15) return 'midday';
  if (hour < 17) return 'afternoon';
  if (hour < 21) return 'evening';
  return 'night';
}

// Shared parse behind isOpenNow and hoursStatusLabel, so the two never disagree about what a
// free-form hours string means: a 24h clock open/close pair, or null when it cannot be read.
function parseHoursEdges(hours) {
  const m = /(\d{1,2})(?:[:.](\d{2}))?\s*[-–—]\s*(\d{1,2})(?:[:.](\d{2}))?/.exec(hours);
  if (!m) return null;
  const open = parseInt(m[1], 10), close = parseInt(m[3], 10);
  if (isNaN(open) || isNaN(close) || open === close) return null;
  return { open, openMin: m[2] ? parseInt(m[2], 10) : 0, close, closeMin: m[4] ? parseInt(m[4], 10) : 0 };
}

// Best-effort "open now" from a free-form hours string. Returns true/false, or null when it
// cannot be parsed (so an unparseable place is neither rewarded nor punished).
export function isOpenNow(hours, hour) {
  if (!hours) return null;
  if (/24\s*h|24\/7|round the clock/i.test(hours)) return true;
  const r = parseHoursEdges(hours);
  if (!r) return null;
  return r.close < r.open ? (hour >= r.open || hour < r.close) : (hour >= r.open && hour < r.close);
}

// "🟢 Open now · closes 22:00" / "🔒 Closed · opens 08:00" — the line F-07 found missing on
// every "Right now" pick (0 of 5 rows showed any open/closed state, even though scoreForNow
// already excludes known-closed places from the ranking). Reuses isOpenNow's own parsing, so
// a row only ever gets a label here when isOpenNow would also have an opinion; returns null
// for absent/unparseable hours so a row with no reliable data shows nothing rather than a guess.
export function hoursStatusLabel(hours, hour = regionNow().hour) {
  if (!hours) return null;
  if (/24\s*h|24\/7|round the clock/i.test(hours)) return '🟢 Open now · open 24 hours';
  const r = parseHoursEdges(hours);
  if (!r) return null;
  const open = r.close < r.open ? (hour >= r.open || hour < r.close) : (hour >= r.open && hour < r.close);
  const fmt = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  return open ? `🟢 Open now · closes ${fmt(r.close, r.closeMin)}` : `🔒 Closed · opens ${fmt(r.open, r.openMin)}`;
}

export function contextNow() {
  const held = heldFocus();   // F6: a held pick, not the fix, says where "right now" is
  const { gps, near: gnear } = held ? { gps: null, near: null } : regionFix();
  let near = gnear;
  // F-05: only a REAL gps-proximity pick can mislabel (see satelliteDisplayCity above) — the two
  // fallbacks below deliberately choose a specific spot, not a geometric nearest search, so they
  // need no override. near.spot (the weather/places anchor) is never touched here either way.
  // F3: the same name and place focusSpot() gives, and no fix at all from outside the region.
  if (near) { const f = gpsFocus(gps, near); near = { ...near, displayCity: f.displayCity, place: f.place }; }
  let fix = gps, approx = false, seeded = false;
  if (!near) {
    // No GPS: fall back to the city the traveller is focused on (last scoped or planned),
    // so "right now" reflects where they are actually looking — never a blank capital default.
    const fs = held ? held.spot : focusCitySpot();
    const pl = held ? held.place : focusPlace(fs);
    if (fs) { near = { spot: fs, km: 0, displayCity: pl ? pl.city : fs.city, place: pl }; fix = pl ? { lat: pl.lat, lng: pl.lng } : { lat: fs.lat, lng: fs.lng }; approx = true; }
  }
  if (!near) {
    // Fresh profile — no GPS and nothing focused yet: seed the country's default city so the
    // home "right now" strip shows real picks immediately (honestly labelled "showing <city>")
    // instead of only a permission prompt. Turning on location upgrades it to where they are.
    const ds = defaultSpot(getActiveCountry() || 'th');
    if (ds) { near = { spot: ds, km: 0, displayCity: ds.city }; fix = { lat: ds.lat, lng: ds.lng }; approx = true; seeded = true; }
  }
  const now = new Date();
  // The destination's clock, not the phone's (audit F-27; see regionNow in js/util.js).
  const rn = regionNow(now.getTime());
  const hour = rn.hour;
  const dow = rn.dow;
  const part = partOfDay(hour);
  const country = near ? near.spot.country : getActiveCountry();
  let wx = null, raining = false;
  if (near) { const rec = getCachedWeather(spotKey(near.place || near.spot)); if (rec && rec.current) { wx = rec.current; raining = isWet(wx.code); } }
  const wet = (WET_MONTHS[country] || []).includes(rn.month);
  const dayName = rn.at.toLocaleDateString(dateLocale(), { weekday: 'long', timeZone: 'UTC' });
  return { fix, near, approx, seeded, hasGps: !!gps, now, hour, dow, dayName, isWeekend: dow === 0 || dow === 6, part, country, wx, raining, wet };
}

// A compact 12-hour clock label from an hour number (0–23): 2 → "2am", 12 → "noon", 14 → "2pm".
export function fmtClock(hr) {
  hr = ((Math.round(hr) % 24) + 24) % 24;
  if (hr === 0) return '12am';
  if (hr === 12) return 'noon';
  return hr < 12 ? `${hr}am` : `${hr - 12}pm`;
}

// Forward-looking read of the focus city's cached forecast (hourly + daily). Turns "raining
// now" into an honest, actionable line: when will it ease, when will it start, is it hot today?
// Returns null when there is no usable forecast (offline with no cache) so callers fall back to
// the time-of-day tip rather than inventing weather. `mode` is 'rainNow' | 'rainSoon' | 'hot' |
// 'clear'; `hot` flags a heat day so the caller can offer a cool-off shortcut.
//
// "Now" is the city's own clock, the one its forecast hours are written in (audit F-27), and the
// advice fits the hour: at 21:45 this said "do an indoor morning, then head out" (audit F-06).
// Heat is a daytime plan only, so after five the cool-off shortcut no longer points at pools
// that are closing.
export function forecastOutlook(rec) {
  if (!rec || !rec.current) return null;
  const cur = rec.current;
  const hours = Array.isArray(rec.hourly) ? rec.hourly : [];
  const nowIso = recNowIso(rec);
  const part = partOfDay(Number(nowIso.slice(11, 13)));
  const late = part === 'night' || part === 'lateNight';
  const daytime = !late && part !== 'evening';
  let i = hours.findIndex((hn) => String(hn.t) >= `${nowIso.slice(0, 13)}:00`);
  if (i < 0) i = 0;
  const ahead = hours.slice(i, i + 10);   // roughly the next ten hours
  const wetHour = (hn) => isWet(hn.code) || (hn.pp != null && hn.pp >= 55);
  const clockAt = (hn) => fmtClock(Number(String(hn.t).slice(11, 13)));
  const today = rec.daily && rec.daily[0];
  const tmax = today && today.tmax != null ? today.tmax : (cur.temp != null ? cur.temp : null);
  const hot = daytime && tmax != null && tmax >= 33;
  const rainNow = isWet(cur.code) || (cur.precip != null && cur.precip > 0.1) || (ahead[0] ? wetHour(ahead[0]) : false);
  if (rainNow) {
    const dryIdx = ahead.findIndex((hn, k) => k > 0 && !wetHour(hn));
    if (dryIdx > 0) {
      const plan = late ? 'a good night to stay in.'
        : part === 'evening' ? 'an indoor dinner, then head out.'
          : (part === 'midday' || part === 'afternoon') ? 'a museum or a café until then.'
            : 'do an indoor morning, then head out.';
      return { mode: 'rainNow', hot, line: `Raining now, easing around ${clockAt(ahead[dryIdx])} — ${plan}` };
    }
    return { mode: 'rainNow', hot, line: late ? 'Rain through the night — a good night to stay in.'
      : part === 'evening' ? 'Rain all evening — an indoor dinner or a covered market.'
        : 'Rain around for a while — lean into indoor picks: markets, museums, a long lunch.' };
  }
  const rainIdx = ahead.findIndex((hn, k) => k > 0 && wetHour(hn));
  if (rainIdx > 0) {
    const at = clockAt(ahead[rainIdx]);
    return { mode: 'rainSoon', hot, line: late ? `Dry for now; rain likely from around ${at}.`
      : part === 'evening' ? `Dry now, but rain likely from around ${at} — eat early and stay close.`
        : `Dry now, but rain likely from around ${at} — get outdoor sights in first.` };
  }
  if (hot) return { mode: 'hot', hot: true, line: `Hot today (${fmtTemp(tmax)}) — do sights early, then cool off at a pool, waterfall or spring.` };
  return { mode: 'clear', hot: false, line: daytime ? 'A clear stretch ahead — great for viewpoints, nature and being outside.'
    : part === 'evening' ? 'A dry evening ahead — good for a sunset, a night market or a rooftop.' : 'A dry night ahead.' };
}

// Home is offline-first and does not otherwise fetch weather. When the traveller has allowed
// online use, pull the focus city's forecast once (skipped when a fresh copy is already cached,
// and de-duplicated so repeated renders never stack fetches), then re-render Home so the outlook
// and the "right now" forecast line fill in. Never fetches when offline or without consent.
//
// prefetchForecasts() does the same for where the traveller is GOING (audit F-21). A forecast is
// only there offline if it was saved while a connection existed, and syncLive() runs exactly when
// one does, so each sync also keeps: the planned stops (the one they are at, then the next by
// date, then the undated in trip order) and the three anchors nearest the last fix, the town they
// are in and the likeliest next ones. js/weather.js spares these when it trims its cache. Without
// the stops, a stop eight days away read "shoulder season"; without the anchors, a traveller on
// Don Det with no signal had no forecast at all.
export const PREFETCH_TTL_MS = 3 * 60 * 60 * 1000;
const PREFETCH_STOPS = 4;
const PREFETCH_NEAR = 3;
const PREFETCH_NEAR_MAX_KM = 150;   // further than this from every anchor is outside the region
// Also the stops the "Before you lose signal" card (js/offline-ready.js) prepares. `located` is
// false when the title names no known city: the forecast then falls back to the country's first
// city, which is no place to centre a map.
export function upcomingStops() {
  const stops = store.trip.stops || [];
  const dated = stops.filter((st) => st.date).sort((a, b) => a.date.localeCompare(b.date));
  let next = dated.findIndex((st) => st.date >= todayISO());
  if (next < 0) next = dated.length;
  return [...dated.slice(Math.max(0, next - 1)), ...stops.filter((st) => !st.date)].slice(0, PREFETCH_STOPS)
    .map((st) => {
      const own = spotForCity(st.country, st.title);
      return { stop: st, spot: own || (getCountry(st.country) ? defaultSpot(st.country) : null), located: !!own };
    });
}
function forecastKeepSpots() {
  const out = [];
  const seen = new Set();
  const add = (s) => { if (s && !seen.has(spotKey(s))) { seen.add(spotKey(s)); out.push(s); } };
  upcomingStops().forEach((x) => add(x.spot));
  const fix = getLastFix();
  if (fix) {
    WEATHER_SPOTS.map((s) => ({ s, km: haversineKm(fix, { lat: s.lat, lng: s.lng }) }))
      .filter((x) => x.km != null && x.km <= PREFETCH_NEAR_MAX_KM)
      .sort((a, b) => a.km - b.km).slice(0, PREFETCH_NEAR).forEach((x) => add(x.s));
  }
  return out;
}
setForecastKeep(() => {
  const keys = forecastKeepSpots().map(spotKey);
  try { const f = focusSpot(); keys.push(spotKey(f.spot)); if (f.place) keys.push(spotKey(f.place)); } catch { /* nothing focused yet */ }
  return keys;
});
export function prefetchForecasts() {
  if (!online()) return;
  const spots = forecastKeepSpots();
  // maybeRefreshWeather PER SPOT, deliberately, and not maybeRefreshMany: the batched call
  // fetches only CURRENT conditions (temperature and a weather code) into one shared cache
  // key, while the per-stop outlook reads `.daily` from each spot's own cache. Batching here
  // looked cheaper and fetched nothing this screen could use — every stop stayed on its
  // seasonal fallback with the requests going out regardless.
  //
  // Three hours is fresh enough for a forecast saved to be read later, and keeps a roaming SIM
  // to at most seven ~18 KB requests per three hours; the focus city keeps its 20 minutes.
  // maybeRefreshWeather's in-flight de-duplication means repeated calls do not stack fetches.
  if (!spots.length) return;
  let repainted = false;
  spots.forEach((s) => {
    maybeRefreshWeather(s, false, PREFETCH_TTL_MS).then((r) => {
      const hash = location.hash || '';
      if (!r || repainted || !(hash === '' || hash === '#' || hash === '#home')) return;
      repainted = true;         // one repaint for the batch, not one per stop
      render();
    }).catch(() => {});
  });
}

export function ensureHomeWeather(spot) {
  if (!spot || !online()) return;
  // The staleness window, the minimum retry gap and the in-flight de-duplication that used
  // to be hand-rolled here now live in js/weather.js, so every caller gets them and they
  // cannot drift apart — Home's 30-minute rule and the forecast screen's no rule at all
  // were the same fetch under two different policies.
  maybeRefreshWeather(spot).then((r) => {
    const hash = location.hash || '';
    if (r && (hash === '' || hash === '#' || hash === '#home')) render();
  }).catch(() => {});
}
