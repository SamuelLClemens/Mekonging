// Home top blocks, feature hubs, explore sections, regions and zones, arrival, currency.
// Moved out of js/main.js by name (MK-P8); behaviour unchanged. main.js re-exports every name it used to export.
import { COUNTRIES, allPlaces, getCountry, getEvents, getPlace, loadAllCountries } from './data/regions.js';
import {
  DAYTRIP_MAX_MIN, airBlock, driveLabel, estDriveMin, fmtTemp, haversineKm, isBeach, placeBucket, sourcesNote,
  uvTodayBlock, withinNear,
} from './render-utils.js';
import { bestForCountry, suggestPlans, zonesFor } from './lazy-data.js';
import { budgetTarget, expenseAddCard, tripSpanDays } from './budget-ui.js';
import { convert, currencyFlag, getRates } from './currency.js';
import { currencySelect, foldable } from './ui-widgets.js';
import { dateLocale, t as tUi } from './i18n.js';
import { fixPlaceFor } from './fix-place.js';
import { getActiveCountry } from './app-state.js';
import { getCachedWeather, nearestSpot, spotKey } from './weather.js';
import { getLastFix, save, store, unreadInboxCount, unreadMessagesCount } from './state.js';
import { groupHash, itemLabel, navGroup, navItems, resolveHash, visibleGroups, visibleItems } from './nav-groups.js';
import { h, money, range, roundEstimate } from './util.js';
import { iconNode, medalNode } from './icons.js';
import { jellyInSeason } from './place-ui.js';
import { seedWeatherKey, wxVizCard } from './weather-ui.js';
import { verdictFor } from './data/month-verdict.js';
import * as gamify from './gamify.js';
import { go, sectionTile } from './main-core.js';
import { WET_MONTHS, contextNow, mount, topbar, whoName } from './main-shell.js';
import {
  INFER_IN_REGION_KM, PHASES, PHASE_ORDER, cityHistory, countryHistory, daysUntilISO, focusSpot, homeRightNowCard,
  inferPhase, tripStartISO,
} from './main-focus.js';
import { evShort, idPinCount, todayISO } from './main-things.js';
import { MOSQUITO_PEAK, nearestSpotGlobal } from './main-location.js';
import { render } from './main.js';

// The collapsing-hero mechanism (full wordmark banner that minimised on scroll) that used to
// live here was removed when Home's H1 rebuild replaced the hero with a permanent slim bar
// (topbar() — see js/screens/home.js). welcomeScreen's own hero never used this machinery (no
// is-collapsed class, no hero-toggle button, no scroll listener), so nothing else depended on it.

// ---- Home top: compact phase switch · at-a-glance status · one "Right now" card ----
// A slim one-line phase switcher — replaces the tall 2×2 selector, the persistent tip banner
// and the "Not right?" correction line, so actionable content leads instead of chrome.
const PHASE_ICON = { planning: 'map', traveling: 'compass', post: 'notebook' };
export function phaseSwitchRow(active, stored, withLabel = true) {
  const short = { planning: 'Planning', traveling: 'Traveling', post: 'Post' };
  const seg = h('div', { class: 'phase-seg compact', role: 'group', 'aria-label': 'Your journey phase' },
    PHASE_ORDER.map((k) => h('button', {
      class: 'phase-btn', 'aria-pressed': active === k ? 'true' : 'false',
      onclick: () => { store.profile.prefs.phase = k; save(); render(); },
    }, [h('span', { class: 'phase-emoji', 'aria-hidden': 'true' }, iconNode(PHASE_ICON[k])), h('span', { class: 'phase-lbl' }, short[k])])));
  // withLabel=false: just the segmented control, no "Looks like"/"Your stage" caption — used
  // inside the collapsed Trip status row on Home, where the summary line already names the
  // stage, so the caption would repeat it.
  if (!withLabel) return seg;
  return h('div', { class: 'phase-switch' }, [
    h('span', { class: 'phase-switch-lbl' }, stored ? 'Your stage' : 'Looks like'),
    seg,
  ]);
}

// Trip total spend expressed in the traveller's home currency (summing every logged currency).
export function tripSpendHome() {
  const home = homeCurrency();
  const totals = {};
  (store.trip.budgetLog || []).forEach((b) => { const c = b.currency || '?'; totals[c] = (totals[c] || 0) + (parseFloat(b.amount) || 0); });
  let sum = 0, any = false, allKnown = true;
  for (const [c, v] of Object.entries(totals)) {
    any = true;
    if (c === home) { sum += v; continue; }
    const conv = convert(v, c, home);
    if (conv == null || isNaN(conv)) allKnown = false; else sum += conv;
  }
  return { sum, any, allKnown, home };
}

// homeStatusBand (trip countdown/day · next plan · spend · offline) used to live here as its
// own card under a separate "Trip status" collapsible. Removed — Home chip merge follow-up:
// Trip status and Quick access were two boxes both full of "chips about your trip," which was
// itself a kind of duplication. Every one of its chips now lives in the single merged
// quickAccessRow() (js/screens/home.js): the day-count folds into the Calendar chip, the
// next-plan-item folds into Calendar's sub-label, and online/offline is its own chip there.

// One-tap "spend" logger for the merged Right-now card — the same shared "Log an expense"
// card used everywhere a spend can be logged (expenseAddCard; Budget & Expenses is the
// master), plus a slim "spent today" line beneath it. Used to be its own compact inline
// row (amount/note/category only, no date, no title chips) that looked and behaved
// differently from every other place an expense gets logged — unified per user request.
// Per a later request ("tighter, less space, but don't minimize text"), this Home instance
// of the card renders `compact` (see .exp-add-compact — tighter field spacing only, no
// text shortened or hidden) and gains one quiet reference line above the form: your home
// currency against the local one, so a figure in your head can be sanity-checked before
// typing an amount, without opening the full converter on #expenses.
function quickSpendRow(id) {
  const c = getCountry(id);
  const cur = (c && c.currency) || 'THB';
  const home = homeCurrency();
  const t = todayISO();
  const box = h('div', { class: 'now-spend' });
  const draw = () => {
    box.innerHTML = '';
    // Sum every expense logged today, converting anything not already in `cur` into `cur`
    // first — a same-day expense logged in a different currency (e.g. a booking paid in USD
    // while everything else today is in THB) used to be silently dropped by a strict
    // `(b.currency || cur) === cur` match, so "Spent today" could under-report with no
    // indication anything was left out. unknownToday flags the rare case where a logged
    // currency has no cached rate, so the figure stays honest rather than quietly wrong.
    let spent = 0, unknownToday = false;
    (store.trip.budgetLog || []).forEach((b) => {
      if (b.date !== t) return;
      const amt = parseFloat(b.amount) || 0; if (!amt) return;
      const bc = b.currency || cur;
      if (bc === cur) { spent += amt; return; }
      const conv = convert(amt, bc, cur);
      if (conv == null || isNaN(conv)) unknownToday = true; else spent += conv;
    });
    // A working mini-converter in place of the old one-way "1 USD ≈ 36 THB" caption: the same
    // shared fxConverterControl the Currency and Budget screens use, compact (no rates
    // footnote) so it costs barely more height than the static line it replaces. Always
    // rendered — per direct request it must be visible while Traveling — so on the rare
    // occasion the home and local currencies match, the target falls back to another major
    // rather than showing a currency converted into itself.
    box.append(fxConverterControl(home, home !== cur ? cur : (home === 'USD' ? 'EUR' : 'USD'), { compact: true, oneLine: true }));
    // "Log an expense" is a whole form — amount, currency, note, category, monthly toggle,
    // date, submit — and it stood permanently open inside Home's Budget section, which is
    // most of that section's height for an action taken a few times a day, not on every
    // launch. Folded CLOSED by default: the traveller taps when they have something to log.
    // data-nofold because this <details> is already the fold (mount() must not re-wrap it),
    // and the state is not persisted — it should greet you closed each time.
    const logDet = h('details', { class: 'now-spend-log', 'data-nofold': '' }, [
      h('summary', {}, '＋ Log an expense'),
      expenseAddCard({ currency: cur, afterAdd: draw, compact: true }),
    ]);
    box.append(logDet);
    box.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-1h) 0 0' }, [
      spent > 0 ? `Spent today: ${money(Math.round(spent), cur)}${unknownToday ? ' (some unknown)' : ''} · ` : '',
      h('button', { class: 'linklike', onclick: () => go('#expenses') }, 'See all expenses →'),
    ]));
  };
  draw();
  return box;
}

// The phase-aware "Right now" pieces: the live moment, filter and picks list (all one card,
// homeRightNowCard — merged from two separate collapsibles, W1) with the phase's primary
// action lifted on top, and a one-tap spend at the foot in its own fold — see homeNowCard/
// homeFold — so each idea is tucked away independently, with the duplicated empty-state
// prompts dropped (the status band already carries dates/plan/spend).
// On-the-ground only: the SAME rich weather widget as the Weather screen itself — wxVizCard
// (metric chips to switch "layers" — Temp/Rain/Humidity/UV/Feels/Wind, the 24h watch-face
// ring, the detailed hour-by-hour strip, and the upcoming-forecast calendar) — rather than a
// small compact ring fixed to one metric, per direct request ("the weather widget should look
// like the larger one in the weather section with layers"). Used to be arrived-phase-only;
// now shows for the whole (merged) on-the-ground phase. Used to render nested at the top of
// the "Right now" card; now rendered by home.js as its own standalone card, swapped in
// placement with "Search everything" per an earlier direct request — exported so home.js can
// call it directly. wxVizCard already returns a full `.card`, so this needs no extra wrapper;
// a trailing "Full forecast →" button is appended (wxVizCard itself has no built-in link out)
// so tapping through to the full Weather screen still works exactly as the old ring did.
// `want` lets Home pass the SAME spot it handed ensureHomeWeather(), so the fetch and the
// display can never disagree about which city Home is showing. Omitted, it behaves as before
// (the resolved "where you are" city).
export function homeWeatherCard(want) {
  const ctx = contextNow();
  const spot = want || (ctx.near ? ctx.near.spot : null);
  if (!spot) return null;
  const rec = getCachedWeather(spotKey(spot));
  if (!rec || !Array.isArray(rec.hourly) || !rec.hourly.length) return null;
  const card = wxVizCard(rec, spot);
  // Opens the city this card is showing. A bare go('#weather') opened whichever city the Weather
  // screen last looked at, so after checking Phuket there once, Home's Bangkok card led to Phuket.
  card.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => { seedWeatherKey(spotKey(spot)); go('#weather'); } }, 'Full forecast →'));
  return card;
}

// Shared collapsible wrapper for Home's sections — same home-group-d visual language
// everywhere, so collapsibility reads as one consistent site-wide pattern rather than a
// per-section one-off. Once a traveller actually toggles one, that choice persists under its
// own pref and survives relaunches; a fold that forgets itself on every launch saves nobody
// anything, which is the entire point of the feature.
//
// Now exported, because it was private here while Home carried eleven stacked sections and
// only four of them could be folded at all. Everything else was permanently expanded, so a
// traveller who never uses a given section scrolled past it on every single launch, forever.
//
// `defaultOpen: false` is for sections that are worth offering and not worth opening unasked.
// `action` is an optional control rendered inside the summary (Back to's "Clear"); its click
// is stopped from reaching the <summary> so pressing it does not also toggle the section.
export function homeFold(label, inner, prefKey, { defaultOpen = true, action = null, icon = null, accent = null } = {}) {
  if (!inner) return null;
  const pref = store.profile.prefs[prefKey];
  const open = pref === undefined ? defaultOpen : pref !== false;
  const det = h('details', { class: 'home-group-d', open: open ? '' : null });
  det.addEventListener('toggle', () => { store.profile.prefs[prefKey] = det.open; save(); });
  // With an `icon` the heading is a medallion beside bare words, so js/i18n.js finds the same key as for "<emoji> <words>".
  const sum = h('summary', { class: 'home-group' }, icon
    ? h('span', { class: 'hg-t' }, [iconNode(icon, 'hg-ic'), label]) : label);
  if (action) {
    action.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
    sum.append(action);
  }
  det.append(sum, inner);
  return det;
}

// "Right now" and "Budget" used to be returned together, in that order, as one block — which
// meant home.js could not place anything between them or put Budget first. Home's section
// order is now Back to / Weather / Budget / Right now / Identify / Where you are (per direct
// request), so each is its own exported fold and js/screens/home.js appends them in order.
// homeNowCard() is gone; homeStageBlock no longer covers the on-the-ground phase at all.
export function homeRightNowFold(phase, cc) {
  const ctx = contextNow();
  const card = homeRightNowCard(ctx);
  const head = card.firstChild;                  // .rn-head; the checklist nudge slots in just below it
  // The weather ring used to insert itself here (top of this card) — now rendered by home.js
  // as its own standalone foldable, swapped in placement with "Search everything" instead.
  // phaseNextBest's "🧭 Things to do right now →" used to be lifted in here too. It read as
  // the same offer as the "See more near me →" button at the card's foot, so the two merged
  // into one action at the foot — see the end of homeRightNowCard.
  //
  // A `phase === 'planning'` checklist nudge used to be inserted here as well. It was already
  // unreachable before this split and had never once rendered: homeStageBlock routed the
  // planning phase to planningStageBlock() and only ever passed 'traveling' down to this
  // code, so the branch could not run. Planning's checklist nudge is the one that does show,
  // from tripCountdownCard() inside planningStageBlock. `phase` is still taken as a parameter
  // because the fold is phase-labelled by its caller and may want it again.
  // Migrate the two old independent fold prefs (from when "Right now" and "Nearby picks" were
  // separate collapsibles) into this merged card's single pref, once — an existing traveller's
  // choice is honoured (open if either was open), never silently reset. See W1.
  if (store.profile.prefs.homeRightNowOpen === undefined
      && (store.profile.prefs.rightNowHeadOpen !== undefined || store.profile.prefs.rightNowPicksOpen !== undefined)) {
    store.profile.prefs.homeRightNowOpen = (store.profile.prefs.rightNowHeadOpen !== false) || (store.profile.prefs.rightNowPicksOpen !== false);
    save();
  }
  return homeFold('Right now', card, 'homeRightNowOpen', { icon: 'clock' });
}

export function homeBudgetFold(cc) {
  return homeFold('Budget', quickSpendRow(cc), 'homeBudgetOpen', { icon: 'wallet' });   // one-tap spend (high-value daily action)
}

// homeScreen() now lives in js/screens/home.js - the Great Split's proof case (docs/archive/OVERHAUL.md
// section 9, F2). Imported at the top of this file.

// ---- "M" — the personal hub ("your space") ---------------------------------
// Everything that is about the traveller themselves, gathered behind one tab so it is
// reachable in a single tap from anywhere. The screen stays calm: it leads with what is
// relevant right now, then offers large, few-word tiles into the mature screens that
// already do the work (calendar, journal, money, phrases, board, saved, documents,
// settings). Settings also remains on the header gear, so folding it in costs nothing.
function countSavedPhrases() {
  const pins = (store.profile.prefs && store.profile.prefs.phrasePins) || {};
  let n = 0;
  for (const code in pins) if (Array.isArray(pins[code])) n += pins[code].length;
  return n;
}

// The "trip in numbers" strip (days travelled, places explored, journal entries, phrases
// saved, total spend) that used to sit directly under the quick-access chip row was removed
// — it duplicated that row's own Calendar/Journal/Budget figures a second time. See
// meHubScreen() below.

// The one-tap "add your name" prompt that leads You until a name is set (meHubScreen, below).
// Saves as the traveller types (same as Settings' own name field) but only re-renders — which
// is what makes the tab label, the topbar title and this very prompt disappear — once they
// actually commit it (Enter, or moving on), never on every keystroke, so typing is never
// interrupted by a mid-word repaint. Re-typing the exact same (or still-empty) value is a
// no-op, so leaving the field without changing anything never re-renders for nothing.
export function nameEntryCard() {
  const input = h('input', {
    type: 'text', placeholder: 'e.g. Sam, Alex, Nok…', 'aria-label': 'Your name', value: store.profile.name || '',
  });
  const commit = () => {
    const v = input.value.trim();
    if (v === (store.profile.name || '').trim()) return;
    store.profile.name = v;
    save();
    if (v) render();
  };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); input.blur(); } });
  input.addEventListener('blur', commit);
  return h('div', { class: 'card name-entry-card' }, [
    h('h2', {}, '👋 What should we call you?'),
    h('p', { class: 'muted', style: 'margin-top: 0' }, 'Personalises this section and your journal exports. Optional — skip any time; add it later from here or Settings.'),
    input,
  ]);
}


// ---- FEATURE HUBS (one door per group in js/nav-groups.js) -------------------
// Eight screens rendered from one manifest, instead of the same destinations hand-listed on
// Home, You, Explore and #everything under four sets of names. See js/nav-groups.js for why.
//
// A door earns more than a label when it can show a live figure, so the features that HAVE
// one show it on the row itself. These are the same numbers Home's Quick access row and
// You's chips already compute — read through this one table rather than re-derived per
// screen, which is what let "Budget" show a percentage in one place and a raw total in
// another. Anything absent from the table simply shows its blurb. Wrapped in try/catch as a
// whole: a status line is decoration, and must never be the reason a hub fails to render.
// ---- Home's Quick access chips: what MAY appear, and what does by default ----------
// Home shows exactly four chips out of the box — Calendar, Budget, Weather (Scrapbook in the
// post phase) and Journal. That is deliberate and it is the cap: a quick-access row is only
// quick while it is short, and an auto-growing row of everything with a number attached is
// just the feature list again. Anything beyond those four is opt-in, chosen by the traveller
// in Settings → Home screen, and nothing is added on their behalf.
//
// One table, read by both Home's row and the Settings editor, so the two can never drift.
// `live` is the liveStatus() key for the figure shown under the label, where there is one.
// `own` is the possessive noun for the chips that point at the traveller's OWN content, the
// same convention nav-groups.js uses (see itemLabel there). Without it these chips said
// "Journal" and "Budget" while the rows immediately below them on the You screen said
// "Sam's journal" and "Sam's budget" — the same destination under two names, on one screen.
// A chip with no `own` is not the traveller's (Weather, Travel circle, Shared with you).
export const QUICK_CHIPS = [
  { key: 'calendar', ic: '📅', label: 'Calendar', own: 'calendar', hash: '#calendar', live: 'calendar' },
  { key: 'budget', ic: '💰', label: 'Budget', own: 'budget', hash: '#expenses', live: 'budget' },
  { key: 'weather', ic: '🌤', label: 'Weather', hash: '#weather', live: 'weather' },
  { key: 'journal', ic: '📔', label: 'Journal', own: 'journal', hash: '#journal', live: 'journal' },
  { key: 'rate', ic: '💱', label: 'Currency converter', hash: '#currency', live: 'rate' },
  { key: 'saved', ic: '⭐', label: 'Saved places', own: 'saved places', hash: '#saved', live: 'saved' },
  { key: 'identified', ic: '🔍', label: 'My identifier', own: 'identifier', hash: '#identified', live: 'identified' },
  { key: 'phrases', ic: '💬', label: 'Your dictionary', own: 'dictionary', hash: '#dictionary', live: 'phrases' },
  { key: 'inbox', ic: '📥', label: 'Shared with you', hash: '#inbox', live: 'inbox' },
  { key: 'circle', ic: '👥', label: 'Travel circle', hash: '#circle', live: 'circle' },
];

// A chip's visible label: named after the traveller where the thing is theirs. Accepts a key
// or the table row itself.
//
// This is the PLAIN-NAME label only. Calendar and Budget replace it outright with a live
// figure once there is one — "Day 3", "18% spent" — and those must not be personalised, since
// "Sam’s 18% spent" is not a phrase. So callers use this for the fallback name and let the
// figure win where a figure exists, which is exactly the behaviour those two chips already had.
export function quickChipLabel(keyOrDef) {
  const def = typeof keyOrDef === 'string' ? QUICK_CHIPS.find((c) => c.key === keyOrDef) : keyOrDef;
  if (!def) return '';
  const who = whoName();
  return (who && def.own) ? `${who}’s ${def.own}` : def.label;
}
export const QUICK_CHIPS_DEFAULT = ['calendar', 'budget', 'weather', 'journal'];

// The traveller's chosen chips, or the default four. Unknown keys are dropped (so a renamed
// or removed feature degrades to absence rather than a dead chip), and an empty or malformed
// selection falls back to the default rather than leaving Home with no quick access at all.
export function quickChipKeys() {
  const sel = store.profile.prefs.quickChips;
  if (!Array.isArray(sel)) return QUICK_CHIPS_DEFAULT.slice();
  const valid = sel.filter((k) => QUICK_CHIPS.some((c) => c.key === k));
  return valid.length ? valid : QUICK_CHIPS_DEFAULT.slice();
}

// Exported: js/screens/home.js's Quick access row reads the same table for any chip beyond
// the four it computes richer figures for itself, so a figure can never disagree between
// Home's chip and the hub row for the same feature.
export function liveStatus(id) {
  try {
    switch (id) {
      case 'budget': {
        const sp = tripSpendHome();
        const target = budgetTarget();
        if (target && sp.sum > 0) {
          const span = tripSpanDays();
          const rate = span && span.elapsed > 0 ? sp.sum / span.elapsed : sp.sum;
          if (target.per === 'trip') {
            const pct = Math.round(sp.sum / target.amount * 100);
            const cls = sp.sum > target.amount ? 'budget-red'
              : (span && span.total && rate * span.total > target.amount) ? 'budget-yellow' : 'budget-green';
            return { sub: `${pct}% spent`, cls };
          }
          const pct = Math.round(rate / target.amount * 100);
          const cls = rate > target.amount ? 'budget-red' : rate >= target.amount * 0.9 ? 'budget-yellow' : 'budget-green';
          return { sub: `${pct}% of daily budget`, cls };
        }
        if (sp.any && sp.sum > 0) return { sub: `${Math.round(sp.sum).toLocaleString()} ${sp.home}${sp.allKnown ? '' : '+'}` };
        return null;
      }
      // The live rate for where you are, against your own home currency — the single figure
      // the converter exists to give. Silent when the two are the same currency, and when
      // the cached table is still the approximate fallback, so this never presents a
      // hardcoded guess as a rate (see js/currency.js on why that mattered).
      case 'rate': {
        const rates = getRates();
        if (!rates.live) return null;
        const home = homeCurrency();
        const c = getCountry(getActiveCountry());
        const local = c && c.currency;
        if (!local || !home || local === home) return null;
        const n = convert(1, home, local);
        if (!(n > 0)) return null;
        return { sub: `1 ${home} ≈ ${n >= 500 ? Math.round(n).toLocaleString() : n.toFixed(2)} ${local}` };
      }
      case 'calendar': {
        const startISO = tripStartISO();
        if (!startISO) return null;
        const d = daysUntilISO(startISO);
        return { sub: d <= 0 ? `Day ${1 - d}` : `${d} ${d === 1 ? 'day' : 'days'} to go` };
      }
      case 'weather': {
        const spot = focusSpot().spot;
        const wx = spot ? getCachedWeather(spotKey(spot)) : null;
        if (!wx || typeof wx.tempNow !== 'number') return null;
        return { sub: `${spot.city} ${fmtTemp(wx.tempNow)}` };
      }
      case 'journal': { const n = store.journal.entries.length; return n ? { sub: `${n} ${n === 1 ? 'entry' : 'entries'}` } : null; }
      case 'saved': { const n = (store.favorites || []).length; return n ? { sub: `${n} saved` } : null; }
      case 'phrases': { const n = countSavedPhrases(); return n ? { sub: `${n} saved` } : null; }
      case 'identified': { const n = idPinCount(); return n ? { sub: `${n} saved` } : null; }
      case 'contributions': { const l = gamify.levelInfo(gamify.contributionPoints(store)); return { sub: `${l.emoji} ${l.title}` }; }
      case 'circle': { const n = unreadMessagesCount(); return n ? { sub: `${n} unread`, cls: 'budget-red' } : null; }
      case 'inbox': { const n = unreadInboxCount(); return n ? { sub: `${n} new`, cls: 'budget-red' } : null; }
      default: return null;
    }
  } catch { return null; }
}

// A group's total badge count for its door: only the two things a traveller would want
// chased — someone waiting on a reply, and something shared with them.
function groupBadge(group) {
  if (group.id !== 'people') return 0;
  try { return unreadInboxCount() + unreadMessagesCount(); } catch { return 0; }
}

// One directory row: icon, the feature's ONE name, its live figure when it has one, and a
// line saying what you actually get. The blurb is folded into the accessible name, so a
// screen reader hears the same description a sighted traveller reads.
export function hubRow(item, cc, accent) {
  const live = item.live ? liveStatus(item.live) : null;
  const name = itemLabel(item, whoName());
  // The accessible name is built from pieces, each looked up on its own (F5e): the whole line is not a key.
  const label = live && live.sub ? `${tUi(name)} · ${live.sub}` : tUi(name);
  const attrs = {
    class: 'hub-row' + (live && live.cls ? ' ' + live.cls : ''),
    onclick: () => go(resolveHash(item, cc)),
    'aria-label': item.blurb ? `${label}. ${tUi(item.blurb)}` : label,
  };
  if (accent) attrs.style = `--tile-accent:${accent}`;
  return h('button', attrs, [
    h('span', { class: 'hub-ic', 'aria-hidden': 'true' }, item.ic),
    h('span', { class: 'hub-txt' }, [
      h('span', { class: 'hub-lbl' }, label),
      item.blurb ? h('span', { class: 'hub-sub' }, item.blurb) : null,
    ]),
    h('span', { class: 'hub-go', 'aria-hidden': 'true' }, '›'),
  ]);
}

// The nine doors, as one tile grid. Home, You and the all-features index all render this
// same block, so the groups read identically wherever a traveller meets them. `skip` drops
// a group the surrounding screen already covers in full (You is itself My stuff's home).
export function groupDoors(skip = []) {
  const phase = store.profile.prefs.phase || inferPhase();
  const groups = visibleGroups(phase).filter((g) => !skip.includes(g.id));
  return h('div', { class: 'grid door-grid' }, groups.map((g) => sectionTile({
    ic: g.ic, icon: g.icon, t: g.title, d: g.blurb, hash: groupHash(g.id), accent: g.accent, badge: groupBadge(g) || null,
  })));
}

// Identify, inline, while the traveller is on the ground: one button straight to the hub,
// not a fold to open plus a row of six chips to choose from — that was two taps (and a
// screen's worth of height) to do what one now does. The hub (hubScreen, below) still lists
// every identify feature with its blurb, so nothing here loses reach, only the Home-screen
// footprint shrinks (Slice D, item 9).
export function identifyRow() {
  const group = navGroup('identify');
  if (!group) return null;
  const phase = store.profile.prefs.phase || inferPhase();
  const items = visibleItems(group, phase);
  if (!items.length) return null;
  return h('button', { class: 'btn block home-identify-btn', onclick: () => go('#hub-identify') },
    [medalNode(group.icon, 'sm', group.accent), 'Identify what’s around you →']);
}

// The hub itself. Unknown id falls through to the full index rather than an error screen:
// a stale bookmark to a group that has been renamed should still land somewhere useful.
export function hubScreen(id) {
  const group = navGroup(id);
  if (!group) return everythingScreen();
  const cc = getActiveCountry();
  const phase = store.profile.prefs.phase || inferPhase();
  const items = visibleItems(group, phase);
  const wrap = h('div', { class: 'screen' });
  // Title without the group emoji, unlike the doors and chips that lead here: the topbar
  // holds "‹ Back", the title, and five pinned controls, and at 375px an emoji plus an
  // uppercased "KNOW THIS COUNTRY" pushes it to three lines. The accent stripe down every
  // row below already carries the section's identity.
  wrap.append(topbar(group.title, '#home'));
  wrap.append(h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-3)' }, group.intro || group.blurb));

  // Sub-headings only where a group carries more than one question — Plan & travel splits
  // into "your trip" and "when to go", which are different enough that a flat list of eight
  // reads as a wall. Its third question, how you actually travel between two places, is now
  // its own section (id 'around'). Every other group asks one question, so none of them
  // carries a heading: one per item would be noise.
  const sections = [];
  items.forEach((it) => {
    const key = it.section || '';
    const last = sections[sections.length - 1];
    if (last && last.key === key) last.items.push(it);
    else sections.push({ key, items: [it] });
  });
  // Identify is the one hub asked to start fully minimised (direct request): a traveller who
  // has just tapped "Identify what's around you" is scanning for which of a few categories
  // covers what they are looking at, not reading a list top to bottom, so the category names
  // alone should be enough to pick one — everywhere else on the site a hub's sections default
  // OPEN (autoFoldSections' own rule, js/main.js's sectionFoldPrefs), so this needs its own
  // explicit default rather than reusing that shared one. `it.mine` items (My identifier) are
  // left unsectioned — one row, not worth a fold of its own.
  sections.forEach((sec) => {
    if (!sec.key) { sec.items.forEach((it) => wrap.append(hubRow(it, cc, group.accent))); return; }
    if (group.id === 'identify') {
      const prefKey = `identifyFold:${sec.key}`;
      const det = h('details', { class: 'foldcard' });
      if (store.profile.prefs[prefKey]) det.setAttribute('open', '');
      det.append(h('summary', { class: 'foldcard-sum' }, sec.key));
      sec.items.forEach((it) => det.append(hubRow(it, cc, group.accent)));
      det.addEventListener('toggle', () => {
        if (det.open) store.profile.prefs[prefKey] = true; else delete store.profile.prefs[prefKey];
        save();
      });
      wrap.append(det);
    } else {
      wrap.append(h('h2', { class: 'home-section', style: 'margin: var(--sp-4) 0 var(--sp-0h)' }, sec.key));
      sec.items.forEach((it) => wrap.append(hubRow(it, cc, group.accent)));
    }
  });

  // Sideways, not back: the other eight groups as chips at the foot, so moving from Money to
  // Plan is one tap instead of Back-then-tap. This is the whole reason a hub can afford to
  // hold the long tail — nothing is ever more than two taps from anywhere.
  //
  // Identify is the one exception (Slice D, item 9): it is reached from Home as a single,
  // focused "what is this thing in front of me" button, not by browsing the door grid, so
  // cross-links to unrelated sections here would just be clutter on a screen meant to answer
  // one question fast.
  const others = group.id === 'identify' ? [] : visibleGroups(phase).filter((g) => g.id !== group.id);
  if (others.length) {
    wrap.append(h('h2', { class: 'home-section', style: 'margin: var(--sp-4) 0 var(--sp-0h)' }, 'Other sections'));
    wrap.append(h('div', { class: 'chips' }, others.map((g) => h('button', {
      class: 'status-chip', onclick: () => go(groupHash(g.id)), 'aria-label': `${g.title}. ${g.intro || g.blurb}`,
    }, [h('span', { class: 'status-ic' }, medalNode(g.icon, 'sm', g.accent)), h('span', { class: 'status-lbl' }, g.title)]))));
  }
  mount(wrap, '#home');
}

// The doorway to every feature on the site — now the nine groups plus one flat A–Z list,
// rendered from js/nav-groups.js instead of the hand-written nine folds this used to be.
// The folds and the group hubs would have shown the same rows twice; what a full index adds
// over a hub is the OTHER way of looking, so that is what it does. A traveller who knows the
// shape of the site takes a door; one who remembers only a name takes the alphabet.
//
// Two deliberate omissions, both because they are already never more than one tap away: the
// five bottom tabs (Home, Talk, You, Places, Explore) and Emergency/SOS, pinned in the
// topbar on every screen. Also omitted: detail screens reached FROM a feature rather than
// browsed TO (a specific place, event, species, message thread, saved collection).
export function everythingScreen() {
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('All features', '#me'));
  wrap.append(h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-3)' },
    'Everything on the site, in nine sections. The five tabs at the bottom — Home, Talk, You, Places, Explore — and Emergency are always one tap away, so they are not repeated here.'));
  wrap.append(groupDoors());

  const cc = getActiveCountry();
  const phase = store.profile.prefs.phase || inferPhase();
  const shown = new Set(visibleGroups(phase).flatMap((g) => g.items.map((it) => it.hash)));
  const az = navItems().filter((it) => shown.has(it.hash))
    .sort((a, b) => a.label.localeCompare(b.label, 'en'));
  const list = h('div', {});
  az.forEach((it) => list.append(hubRow({ ...it, blurb: `${it.groupTitle} · ${it.blurb}` }, cc, '')));
  wrap.append(foldable(h('span', { class: 'home-section', style: 'margin: 0' }, `🔤 Every feature, A–Z · ${az.length}`), list));

  wrap.append(h('button', { class: 'btn ghost block', style: 'margin-top: var(--sp-3)', onclick: () => go('#search') },
    '🔎 Search everything'));
  mount(wrap, '#me');
}

// Explore tab: the geographic front door. A tap on a country opens that country's hub —
// country-wide history, culture, guide and cities — and (from Wave 2) its regions map.
// Explore E1/E2 (docs/archive/OVERHAUL.md section 11): a REAL signal, not just a stored default, that
// tells Explore which country to land on without asking. Home's inferPhase() established
// the same convention (INFER_IN_REGION_KM) — deliberately stricter than getActiveCountry(),
// which always holds a value (defaults to 'th' via detectCountryId()) and so would never
// correctly signal "no anchor, show the chooser". Checked in order: a GPS fix within the
// region, an explicitly chosen focus city, then a dated trip stop (soonest upcoming, else
// most recent past — either is a real trip signal). Returns null — the four-country
// chooser — only when none of these hold, e.g. planning from home with nothing set yet.
export function anchorCountry() {
  const gps = getLastFix();
  if (gps) {
    const near = nearestSpotGlobal(gps);
    if (near && near.km <= INFER_IN_REGION_KM) return near.spot.country;
  }
  const fs = focusSpot();
  if (fs && fs.source === 'focus' && fs.spot) return fs.spot.country;
  const dated = (store.trip.stops || []).filter((s) => s.date && s.country);
  if (dated.length) {
    const t = todayISO();
    const upcoming = dated.filter((s) => s.date >= t).sort((a, b) => (a.date < b.date ? -1 : 1))[0];
    if (upcoming) return upcoming.country;
    const past = dated.slice().sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    if (past) return past.country;
  }
  return null;
}

// Explore E4 ("Fits your trip"): the traveller's own real prefs (party/budget/tripLength),
// nothing invented. Best-of lists whose forWho tag actually matches, plus the top itinerary
// from suggestPlans() (already scores by these exact prefs — reused rather than
// re-implemented). Universal lists ('everyone'/'firsttimers') always show; 'families'/
// 'budget' lists only show when the traveller's own profile actually matches, so this never
// claims relevance it cannot back up. Omits itself entirely if nothing qualifies.
export function fitsYourTripSection(cc) {
  const prefs = store.profile.prefs;
  const lists = bestForCountry(cc).filter((l) => l.forWho === 'everyone' || l.forWho === 'firsttimers'
    || (l.forWho === 'families' && prefs.party === 'family')
    || (l.forWho === 'budget' && prefs.budget === 'low'));
  const plans = suggestPlans({ country: cc, tripLength: prefs.tripLength, party: prefs.party, budget: prefs.budget });
  if (!lists.length && !plans.length) return null;
  const body = h('div', {});
  if (lists.length) {
    body.append(h('div', { class: 'grid' }, lists.slice(0, 4).map((l) => h('button', { class: 'card bestof-card', onclick: () => go(`#bestlist-${l.id}`) }, [
      h('strong', {}, l.title),
      h('p', { class: 'muted tiny', style: 'margin: var(--sp-0h) 0 0' }, l.blurb),
    ]))));
  }
  if (plans.length) {
    const top = plans[0];
    body.append(h('div', { class: 'card', style: 'margin-top: var(--sp-2)' }, [
      h('div', { class: 'row-between' }, [h('strong', {}, top.title), h('span', { class: 'muted tiny' }, `~${top.days}d`)]),
      h('p', { class: 'muted tiny', style: 'margin: var(--sp-1) 0 var(--sp-2)' }, top.summary),
      h('button', { class: 'btn ghost block', onclick: () => go('#plans') }, plans.length > 1 ? `See all ${plans.length} matching trip plans →` : 'See this trip plan →'),
    ]));
  }
  return h('section', {}, [h('h2', { class: 'home-section' }, '🎯 Fits your trip'), body]);
}

// Explore E5 (seasonal fit): the wet/dry read from WET_MONTHS (already used by contextNow())
// plus any real, dated festival within the next ~45 days from events.*.js, and the current
// city's own bestTime line from history.js when one exists, now led by that city's verdict for
// THIS month (Priority 10.1 gave every city bestM/avoidM alongside its bestTime prose — same
// shared monthVerdict() the region tier uses). 'shoulder' keeps the original neutral phrasing
// on purpose: it means "not specifically flagged either way", not "no data", so it earns no
// badge. Omits itself if there is nothing dated or sourced to say.
//
// Priority 10.2 (crowds/prices): a THIRD and FOURTH line, each independently sourced and never
// merged with the weather verdict above — the interview decision was three separate axes, not
// one score, because the inputs are too uneven to defend a single number and a score buries
// the reason. Deliberately narrower than the 62-city weather tier: real, attributable crowd and
// price sourcing (Wikivoyage, Bangkok Post, official Angkor Enterprise ticket-sales figures
// reported by Cambodian outlets, Laos's own tourism-promotion site) exists for 4 countries and
// 4 cities, not 62 - see docs/archive/MEKONGING_REFACTOR_TODO.md Priority 10.2 for the sourcing account. A
// city override wins over its country's general figure; a country with no distinct PRICE fact
// (Laos) shows crowds alone rather than a forced or invented one — the same "no source, no
// claim" rule the weather tiers already hold to. Each line carries its own sourcesNote() rather
// than folding into the plain `lines` array, because these are recent, verifiable stats a
// traveller may want to click through to, not evergreen prose.
function crowdsAndPriceBlocks(cc, hi) {
  const country = countryHistory(cc);
  const crowds = (hi && hi.crowds) || (country && country.crowds);
  const price = (hi && hi.prices) || (country && country.prices);
  const blocks = [];
  if (crowds) blocks.push(['👥', crowds]);
  if (price) blocks.push(['💰', price]);
  return blocks.flatMap(([emoji, f]) => [
    h('p', { style: 'margin: var(--sp-1) 0' }, `${emoji} ${f.text}`),
    sourcesNote(f.sources, null, null),
  ]);
}
export function seasonalFitSection(cc, cityName, slug) {
  const now = new Date();
  const wet = (WET_MONTHS[cc] || []).includes(now.getMonth());
  const lines = [];
  lines.push(wet ? '🌧 Wet season — expect afternoon showers; mornings are usually clear.' : '☀️ Dry season — generally reliable weather for sightseeing.');
  const soon = getEvents(cc).filter((e) => {
    if (!e.start) return false;
    const d = Math.round((new Date(e.start + 'T00:00:00') - now) / 86400000);
    return d >= 0 && d <= 45;
  }).sort((a, b) => (a.start < b.start ? -1 : 1)).slice(0, 2);
  soon.forEach((e) => lines.push(`🎉 ${e.name} — ${evShort(e.start)}${e.lunar ? ' (movable date)' : ''}.`));
  const hi = slug ? cityHistory(cc, slug) : null;
  if (hi && hi.bestTime && cityName) {
    const verdict = verdictFor(hi, now.getMonth() + 1);
    const mark = { best: '✓ Good time for', avoid: '✗ Poor time for', mixed: '± Depends where in' }[verdict];
    lines.push(mark ? `${mark} ${cityName}: ${hi.bestTime}` : `🗓 Best time for ${cityName}: ${hi.bestTime}`);
  }
  // The wet/dry line alone is still real, sourced content (not a guess) and directly answers
  // "best for this season" — one of the traveller's own explicit asks — so it is enough to
  // show on its own; this only ever omits if WET_MONTHS somehow held nothing for cc, which
  // cannot happen for any of the four countries this app covers.
  if (!lines.length) return null;
  return h('section', {}, [
    h('h2', { class: 'home-section' }, '📅 Right now, seasonally'),
    h('div', { class: 'card' }, [...lines.map((t) => h('p', { style: 'margin: var(--sp-1) 0' }, t)), ...crowdsAndPriceBlocks(cc, hi)]),
    soon.length ? h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#events-${cc}`) }, 'All festivals & holidays →') : null,
  ]);
}

// Explore E6 ("Where next"): a mini itinerary builder, not just a static list — tap a real,
// reachable next city and it becomes the new tail, so up to 3 taps chains a genuine mini
// route (e.g. Chiang Mai → Pai → Luang Prabang), with the running travel time the actual sum
// of planRoutes() legs, never invented. Capped at 3 added stops on purpose: this is "what's
// next", not a whole-trip build — for that, see the curated Trip plans (#plans) or the Full
// journey planner (#route) linked at the foot of this section for any two specific points.
// journey.js's route graph memoises PERMANENTLY on first build, so isRouteNode()/planRoutes()
// must never run before all four countries are loaded (the same constraint documented in
// Home's next-stop card, F1) — gated on _routeGraphLoaded below, set once, never inline.
// Exported so any other caller needing the route graph (the journey map's transport-mode
// inference, js/screens/journal.js) shares this one gate instead of a fourth copy of it.
let _routeGraphLoaded = false;
// Read-only accessor for the gate above. explore.js needs to know whether the graph is ready
// before it renders, and `_routeGraphLoaded` is a module `let` — not readable from another
// module — so the answer is exposed as a function rather than the binding.
export function routeGraphReady() { return _routeGraphLoaded; }
export function ensureRouteGraph(onReady) {
  if (_routeGraphLoaded) { onReady(); return; }
  loadAllCountries().then(() => { _routeGraphLoaded = true; onReady(); })
    .catch(() => { /* offline with nothing cached yet — this session stays without it */ });
}
// The Where-next chain state and its four helpers (round1, computeWhereNext,
// countryForCityName, nextChainTail) moved to js/screens/explore.js with whereNextSection
// itself. They had to move rather than be imported: `let _nextChain` cannot be assigned from
// another module, so the section that builds the chain and the state it builds into have to
// live in the same file. js/screens/nextstop.js now imports nextChainTail from explore.js.

// Explore E7 ("You might not know"): highly-rated places in cities the traveller has no
// saved place in yet — real serendipity from the actual data, not a random pick. Only
// SAVED PLACES are used as the "already knows about" signal (a reliable, structured field);
// journal entries are free-text city names and too unreliable to match safely. Omits itself
// if nothing qualifies.
export function mightNotKnowSection(cc) {
  const known = new Set();
  (store.favorites || []).forEach((id) => { const p = getPlace(id); if (p && p.city) known.add(p.city); });
  const candidates = allPlaces({ country: cc })
    .filter((p) => placeBucket(p) !== 'stay' && (Number(p.rating) || 0) >= 4.3 && p.city && !known.has(p.city))
    .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
  const seenCities = new Set(); const picks = [];
  for (const p of candidates) {
    if (seenCities.has(p.city)) continue;
    seenCities.add(p.city); picks.push(p);
    if (picks.length >= 4) break;
  }
  if (!picks.length) return null;
  return h('section', {}, [
    h('h2', { class: 'home-section' }, '✨ You might not know'),
    h('div', { class: 'grid' }, picks.map((p) => h('button', { class: 'card', onclick: () => go(`#place-${p.id}`) }, [
      h('strong', {}, p.name),
      h('p', { class: 'muted tiny', style: 'margin: var(--sp-0h) 0 0' }, `${p.city} · ${p.rating}★`),
    ]))),
  ]);
}

// Region/province drill-down. The full implementation — an outlined, clickable province
// map plus per-region content — lands in Wave 2. Until then the route falls back to the
// country hub so it never dead-ends.
// ---- Region / province drill-down (ADM1) -------------------------------------------
// Lazy per-country region-set loading — mirrors js/data/regions.js's loadCountry()/
// isCountryLoaded() idiom exactly, but as a second, independent axis: THAT loader fetches a
// country's places/food/prices/etc.; THIS one fetches only its ADM1 province polygons, used
// solely by the region/zone maps and lookups below. A traveller who only ever visits Thailand
// never downloads or parses Vietnam/Cambodia/Laos borders. Every regions.<cc>.js file is
// already precached by the service worker like any other app-code file (sw.js PRECACHE), so
// offline availability is unchanged — this only defers the parse/download to first real need.
const REGIONS_BY_CC = { th: null, vi: null, kh: null, la: null };
const REGION_SET_LOADERS = {
  th: () => import('./data/regions.th.js').then((m) => m.REGIONS_TH),
  vi: () => import('./data/regions.vi.js').then((m) => m.REGIONS_VI),
  kh: () => import('./data/regions.kh.js').then((m) => m.REGIONS_KH),
  la: () => import('./data/regions.la.js').then((m) => m.REGIONS_LA),
};
// In-flight/settled load promises, keyed by country id. Deleted on failure so a later retry
// (e.g. the connection comes back) gets a fresh attempt rather than a stuck rejection.
const _regionSetLoads = {};
// Countries whose set failed to load this session. A failed import() stays failed in the module
// map, so the router's border-band wait (render()) must not ask again — it would never settle.
export const _regionSetFailed = new Set();
export function regionSetFor(cc) { return REGIONS_BY_CC[cc] || null; }
export function isRegionSetLoaded(cc) { return !!REGIONS_BY_CC[cc]; }
// Fetches and caches one country's province polygons. Safe to call repeatedly and from
// several call sites at once — concurrent calls for the same country share one in-flight
// load, same idiom as loadCountry(). Every reader below (regionsMap/zonesMap/zoneAssignment/
// findProvince, and whereAmI's cross-country scan) already treats regionSetFor() returning
// null as "not loaded yet" and degrades gracefully rather than assuming synchronous data; the
// router's region-data gate (see render() below) is what actually triggers this loader for
// the two routes that render a province/zone map.
export function loadRegionSet(cc) {
  if (REGIONS_BY_CC[cc]) return Promise.resolve(REGIONS_BY_CC[cc]);
  if (_regionSetLoads[cc]) return _regionSetLoads[cc];
  const loader = REGION_SET_LOADERS[cc];
  if (!loader) return Promise.resolve(null);
  const p = loader()
    .then((set) => {
      REGIONS_BY_CC[cc] = set;
      // A newly available province set changes what whereAmI() should return for the
      // current fix, and whereAmI memoises. Drop the memo or the re-render below repaints
      // the same pre-province answer it already had.
      _waiCache = { key: '', val: null };
      return set;
    })
    .catch((err) => { delete _regionSetLoads[cc]; _regionSetFailed.add(cc); throw err; });
  _regionSetLoads[cc] = p;
  return p;
}
// Non-blocking province-polygon load for a screen that must paint immediately but reads
// better once it can name the traveller's province. Deliberately NOT part of the router's
// NEEDS_REGION_DATA gate: gating the emergency screens on a download would trade a fact
// that is merely useful for a delay that is actively harmful. Re-renders once, only if the
// traveller is still on the route that asked. (Within 10 km of a border the router does wait
// for both sides' sets, because there they decide the COUNTRY — see countryOfFix.)
export function ensureRegionSet(cc) {
  if (!cc || isRegionSetLoaded(cc)) return;
  const at = location.hash;
  loadRegionSet(cc).then(() => { if (location.hash === at) render(); }).catch(() => { /* degrades to no province name */ });
}
function findProvince(cc, code) {
  const set = regionSetFor(cc);
  return set ? set.provinces.find((p) => p.code === code) || null : null;
}
// Project a lng/lat to the country region map's SVG space (same maths as build_regions.py).
function projRegionPt(proj, lng, lat) {
  return [
    +(proj.pad + (lng - proj.minlng) * proj.kx * proj.scale).toFixed(1),
    +(proj.pad + (proj.maxlat - lat) * proj.scale).toFixed(1),
  ];
}
// SVG path 'd' for a province: one subpath per ring of every polygon.
// "You are here" on the Explore maps. These are static SVG, not MapLibre, so they had no
// notion of the traveller at all — a map of the country you are standing in that does not
// say where you are standing. Drawn only from a fix the app ALREADY has (getLastFix), so
// this never prompts for permission and never starts the GPS; the live maps handle asking.
// Skipped silently when there is no fix, or when the fix falls outside this country's frame
// — a dot pinned to the edge of the wrong country is worse than no dot.
export function youAreHereMark(proj, viewBox) {
  const fix = getLastFix();
  if (!fix || typeof fix.lat !== 'number' || typeof fix.lng !== 'number') return '';
  const [x, y] = projRegionPt(proj, fix.lng, fix.lat);
  const [vx, vy, vw, vh] = String(viewBox).trim().split(/\s+/).map(Number);
  if (![x, y, vx, vy, vw, vh].every((n) => Number.isFinite(n))) return '';
  if (x < vx || y < vy || x > vx + vw || y > vy + vh) return '';
  const r = Math.max(vw, vh) / 90;
  return `<g class="you-are-here" role="img" aria-label="You are here" pointer-events="none">`
    + `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="#2E86FF" fill-opacity="0.18"/>`
    + `<circle cx="${x}" cy="${y}" r="${r}" fill="#2E86FF" stroke="#fff" stroke-width="${r * 0.5}"/>`
    + `</g>`;
}

export function provincePathD(prov, proj) {
  const subs = [];
  for (const poly of prov.polys) {
    for (const ring of poly) {
      const pts = ring.map(([lng, lat]) => projRegionPt(proj, lng, lat));
      subs.push('M' + pts.map((p) => `${p[0]},${p[1]}`).join(' L') + ' Z');
    }
  }
  return subs.join(' ');
}

function ringArea(ring) {
  let a = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [x1, y1] = ring[i], [x2, y2] = ring[i + 1];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}
// A region set's stored viewBox is sized to fit EVERY administrative ring, including remote
// offshore exclaves (Vietnam's Trường Sa/Hoàng Sa island claims, attributed to Khánh Hòa/Đà
// Nẵng, sit hundreds of km from the mainland). Those exclaves are invisible specks at this
// zoom, but their bounding box alone can nearly double the frame width — squeezing the actual
// landmass into one side of the SVG. It still renders centred within that oversized frame, so
// nothing is technically broken, but it reads as badly off-centre to a viewer. This derives a
// tighter display viewBox from only the rings that make up the real landmass (area >= 1% of
// the country's largest ring) — excluded rings still render, via the same unchanged proj, they
// just fall outside the visible crop, which is correct since they were never visually
// meaningful at this zoom anyway. Memoised on the region set since it depends only on static
// geometry.
export function tightRegionViewBox(set) {
  if (set._tightViewBox) return set._tightViewBox;
  const rings = [];
  for (const p of set.provinces) {
    for (const poly of p.polys) {
      for (const ring of poly) rings.push(ring);
    }
  }
  const areas = rings.map(ringArea);
  const maxArea = Math.max(...areas);
  const proj = set.proj;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  rings.forEach((ring, i) => {
    if (areas[i] < maxArea * 0.01) return;
    for (const [lng, lat] of ring) {
      const [x, y] = projRegionPt(proj, lng, lat);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  });
  const pad = proj.pad;
  set._tightViewBox = `${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} `
    + `${(maxX - minX + 2 * pad).toFixed(1)} ${(maxY - minY + 2 * pad).toFixed(1)}`;
  return set._tightViewBox;
}
export function pointInRing(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
export function pointInProvince(prov, lng, lat) {
  for (const poly of prov.polys) {
    if (pointInRing(lng, lat, poly[0]) && !poly.slice(1).some((hole) => pointInRing(lng, lat, hole))) return true;
  }
  return false;
}
function placesInProvince(cc, code) {
  const prov = findProvince(cc, code);
  if (!prov) return [];
  return allPlaces({ country: cc }).filter((p) => p.coords
    && typeof p.coords.lng === 'number' && typeof p.coords.lat === 'number'
    && pointInProvince(prov, p.coords.lng, p.coords.lat));
}
// A stable, spread-out fill per province so neighbours differ (a political-map look).
export const REGION_PALETTE = ['#E0663A', '#3E8E5A', '#3E7CB1', '#C9902B', '#9C5780', '#4C9A6A', '#B0567F', '#2E8FB0', '#C77D2E', '#6E7BC0', '#4E9A52', '#8A5FA8'];


// ---- Travel regions (zones): the browse layer above provinces --------------------
// A "region" a traveller navigates is a GROUP of provinces (js/data/zones.js) — 4-6 per
// country instead of 184 ADM1 units, most of which hold no places at all. Nothing new is
// drawn: a zone reuses its provinces' existing polygons and is filled as one shape, and its
// places/towns are derived live from placesInProvince(), so adding a place cannot make this
// stale. Provinces remain the geometry; they are no longer a browse step.

// Place -> zone assignment for one country, computed ONCE and cached.
//
// Two reasons this is a single cached pass rather than a per-zone scan. First cost: testing
// every place against every province, repeated for each of 4-6 zones, is O(provinces x places)
// per zone and Explore asks for all of them just to print the counts. Second correctness:
// point-in-polygon alone loses islands and headlands. The province outlines are simplified,
// so 11 of Thailand's 214 places — Railay, the Similans, Koh Kradan, Freedom Beach and other
// coastal or marine-park points — land in NO province and would silently disappear from
// region browse. Anything unmatched therefore falls back to its NEAREST province by centroid,
// which for a coastal point is always the mainland province it belongs to.
const _zoneAssign = {};      // cc -> { byPlace: Map(placeId -> zoneId), n }
export function provinceCentroids(set) {
  if (set._centroids) return set._centroids;
  set._centroids = set.provinces.map((pr) => {
    let sx = 0, sy = 0, n = 0;
    pr.polys.forEach((poly) => poly[0].forEach(([lng, lat]) => { sx += lng; sy += lat; n++; }));
    return { code: pr.code, lng: n ? sx / n : 0, lat: n ? sy / n : 0 };
  });
  return set._centroids;
}
export function zoneAssignment(cc) {
  const cached = _zoneAssign[cc];
  const places = allPlaces({ country: cc });
  if (cached && cached.n === places.length) return cached.byPlace;   // invalidates if data grows
  const set = regionSetFor(cc);
  const byPlace = new Map();
  if (set) {
    const provZone = {};
    zonesFor(cc).forEach((z) => z.provinces.forEach((code) => { provZone[code] = z.id; }));
    const cents = provinceCentroids(set);
    places.forEach((pl) => {
      if (!pl.coords || typeof pl.coords.lng !== 'number' || typeof pl.coords.lat !== 'number') return;
      const hit = set.provinces.find((pr) => pointInProvince(pr, pl.coords.lng, pl.coords.lat));
      if (hit) { if (provZone[hit.code]) byPlace.set(pl.id, provZone[hit.code]); return; }
      // Unmatched (island / simplified coastline): nearest province centroid wins.
      let best = null, bestD = Infinity;
      cents.forEach((ct) => {
        const dx = ct.lng - pl.coords.lng, dy = ct.lat - pl.coords.lat;
        const d = dx * dx + dy * dy;
        if (d < bestD) { bestD = d; best = ct.code; }
      });
      if (best && provZone[best]) byPlace.set(pl.id, provZone[best]);
    });
    // Cache ONLY once a real region set backed this pass. The region set now loads lazily
    // (see loadRegionSet above), so `set` can be null on early calls; caching an empty
    // byPlace keyed just on place count would poison it forever once the set does land
    // (place count alone would look unchanged, so the stale empty map would never be
    // recomputed). Skipping the cache while unset is cheap — the loop above never runs.
    _zoneAssign[cc] = { byPlace, n: places.length };
  }
  return byPlace;
}

// Every place in a zone. One map lookup per place, no polygon maths at call time.
export function placesInZone(cc, zoneId) {
  const byPlace = zoneAssignment(cc);
  return allPlaces({ country: cc }).filter((pl) => byPlace.get(pl.id) === zoneId);
}

// Towns in a zone, ranked by how many places each holds. Returns [{ city, n }].
export function townsInZone(cc, zoneId) {
  const counts = {};
  placesInZone(cc, zoneId).forEach((pl) => { if (pl.city) counts[pl.city] = (counts[pl.city] || 0) + 1; });
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map((city) => ({ city, n: counts[city] }));
}


// The MONTHS a traveller is asking about on the region chooser — a set, not a single month
// (direct request: "users should be able to choose more than one month at a time"). A trip is
// rarely one calendar month, and "is October or November better for the north" is a question
// the single-month version could not be asked. Empty means nothing chosen, and that state now
// means something: no verdict is shown at all until the traveller names a month, because a
// verdict against today's date that they never asked for is a claim about a trip they may not
// be taking. Session-only — a browsing filter, not a preference worth persisting.
// zoneMonths (the month multi-select behind the region verdicts) moved to
// js/screens/explore.js — same reason: the code that mutates it went there.



// zoneWhenLine() — the single-month verdict label — lived here. It is superseded by
// zoneWhenAcross() below, which does the same job for a SET of months and, when they
// disagree, names which are good and which are not rather than collapsing to "mixed". Its
// editorial point still holds and still applies there: js/data/zones.js only puts a month in
// bestM/avoidM when its own prose recommends or warns, so "mixed" and "shoulder" BOTH mean
// "read the sentence" — a bare badge would be worse than none, because Vietnam's Central
// Coast in September is a typhoon shoreline and a pleasant highland in the same breath.






// The front door: a stylised, offline SVG map of mainland Southeast Asia. Each of the
// four countries is a distinct colour and is tappable to enter its hub. No tiles, no
// network — this always works. (The pannable street map with GPS lives on #map.)
// Retro-modern palette: terracotta, plum, marigold, sage — distinct from the teal sea
// and from each other; white labels read on all four.
// They are the --country-* tokens (css/style.css), so a theme can re-colour the map; the values
// there are today's terracotta, plum, marigold and sage.
export const REGION_COLORS = { th: 'var(--country-th)', vi: 'var(--country-vi)', kh: 'var(--country-kh)', la: 'var(--country-la)' };


// Per-country hub reached after picking a country.
// (The "chapter opener" hero photo band that used to sit here — countryHeroBand() — was
// removed: Explore now leads with the map, not a photo, so it had zero call sites left.)


// ---- "NEAR ME" / JUST-ARRIVED HUB -------------------------------------------
// The just-stepped-off-the-plane front door. Uses the device GPS (offline; last fix
// cached) to name where you are, order the closest places by distance, and lay out the
// first-hour essentials — shaped by your profile. Every distance is pure offline maths.
export function nearCat(p) {
  const c = p.categories || [];
  if (p.stayType || c.some((x) => ['hotel', 'stay', 'accommodation', 'guesthouse', 'homestay', 'resort', 'hostel', 'apartment'].includes(x))) return 'stay';
  if (p.isLocal || c.some((x) => ['food', 'restaurant', 'streetfood', 'market', 'cafe'].includes(x))) return 'eat';
  return 'do';
}
export function catEmoji(c) { return c === 'eat' ? '🍜' : c === 'stay' ? '🛏' : '🎫'; }

// First-hour essentials, lightly tailored to the traveller's party/budget. The first hour
// happens once, so this is FEATURED (open) only while the traveller is in the "arrived"
// phase; afterwards it stays one tap away as a collapsed dropdown rather than always sitting
// at the top of every "near me" visit.
export function arrivalEssentials(country, featured) {
  const c = getCountry(country);
  const lang = c ? c.lang : 'th';
  const party = store.profile.prefs.party;
  const budget = store.profile.prefs.budget;
  const item = (summary, ...kids) => h('details', { class: 'arrival-item' }, [h('summary', {}, summary), ...kids]);
  const items = [
    item('💵 Cash & ATMs',
      h('p', { class: 'muted' }, `Use a bank ATM rather than an airport counter for a better rate${budget === 'low' ? '; withdraw a larger amount at once to spread the per-use fee' : ''}. Carry small notes for stalls, tuk-tuks and markets.`),
      h('button', { class: 'btn ghost block', onclick: () => go('#currency') }, 'Open the currency converter')),
    item('📶 SIM & data',
      h('p', { class: 'muted' }, 'Pick up a tourist SIM or eSIM at the airport or a phone shop. You rarely need much — this whole app works offline once loaded.')),
    item('🚰 Safe food & water',
      h('p', { class: 'muted' }, party === 'family'
        ? 'Choose busy stalls where food is hot and fresh, and stick to bottled or filtered water. For young children, start with plain rice and noodle dishes.'
        : 'Bottled or filtered water only. Busy stalls with high turnover are usually the safest — the food is cooked to order and does not sit around.')),
    item('🏠 Get to your stay',
      h('p', { class: 'muted' }, 'Save where you are staying and the map will always show the distance and direction back — even with no signal.'),
      h('button', { class: 'btn ghost block', onclick: () => go('#places') }, 'Set my accommodation on the map')),
    item('💬 First words',
      h('p', { class: 'muted' }, 'Hello, thank you and the numbers go a long way with drivers and vendors.'),
      h('button', { class: 'btn ghost block', onclick: () => go(`#phrasebook-${lang}`) }, 'Open the phrasebook')),
  ];
  if (featured) return h('div', { class: 'card' }, [h('h2', {}, '🧭 Your first hour'), ...items]);
  // Past the first hour: accessible, not featured.
  return h('details', { class: 'card arrival-fold' }, [h('summary', {}, '🧭 Your first hour — arrival basics'), ...items]);
}

// arrivalScreen (+ GW_NAME, arrivalPick) moved to js/screens/arrival-info.js.

// Arrival-hub "conditions & safety now" strip — surfaces the app's live health/safety
// readouts at the moment of arrival, where they matter most: air quality and sun (UV)
// for the nearest city, a dengue-season flag for the country, and a one-tap hop to the
// nearest beach (flagged when jellyfish are in season) and to the full Health screen.
export function nearbySafetyStrip(country, fix) {
  const spot = nearestSpot(fix, country);
  const card = h('div', { class: 'card' }, [h('h3', {}, '🩺 Conditions & safety now')]);
  card.append(airBlock(spot, { compact: true }));
  card.append(uvTodayBlock(fix, country));
  const m = new Date().getMonth() + 1;
  if (MOSQUITO_PEAK[country] && MOSQUITO_PEAK[country].includes(m)) {
    card.append(h('p', { class: 'aqi-line usg' }, '🦟 Dengue risk is elevated this month — use day-time repellent.'));
  }
  const beaches = allPlaces({ country }).filter((p) => p.coords && isBeach(p))
    .map((p) => ({ p, km: haversineKm(fix, p.coords) })).filter((x) => x.km != null).sort((a, b) => a.km - b.km);
  const bcc = beaches.length && beaches[0].p ? beaches[0].p.country : undefined;
  if (beaches.length && estDriveMin(beaches[0].km, bcc) != null && estDriveMin(beaches[0].km, bcc) <= DAYTRIP_MAX_MIN) {
    const b = beaches[0].p;
    const inSeason = jellyInSeason(b, m);
    const near = withinNear(beaches[0].km, bcc);
    const dl = driveLabel(beaches[0].km, bcc);
    // Separate nodes (F5e), so the label, the drive time and the closing words are each a key or a pattern; one template literal could not be.
    // One wrapper span, so the nodes flow as a line inside the button instead of becoming flex items.
    card.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#place-${b.id}`) }, h('span', {}, [
      `${inSeason ? '🪼' : '🏖️'} `, h('span', {}, near ? 'Nearest beach' : 'Closest beach'), `: ${b.name} (`, h('span', {}, dl), ')',
      h('span', {}, inSeason ? ' — jellyfish season, check first' : ' — swim & sea info'),
    ])));
  }
  card.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#danger') }, '🩹 Health & hazards'));
  return card;
}


// ---- CURRENCY CONVERTER -----------------------------------------------------
// Shared amount/currency <-> amount/currency control: "[1][USD▾] = [x][THB▾]", the middle "="
// doubling as the swap button so direction flips in one tap without a second control eating
// space. Both the standalone Currency screen and the compact card inside Budget build on this
// so the shape, the maths and the live/offline note never drift apart between them — only the
// two starting currencies are the caller's job.
// `opts.compact` drops the live/offline rates footnote — Home's budget fold is the tightest
// surface in the app and already carries its own status line, so the note would be a third
// stacked caption in one small card. The Currency and Budget screens keep it.
export function fxConverterControl(fromDefault, toDefault, opts = {}) {
  const amount = h('input', { type: 'number', value: '1', inputmode: 'decimal', 'aria-label': 'Amount' });
  const fromSel = currencySelect(fromDefault);
  const toSel = currencySelect(toDefault);
  const out = h('input', { type: 'text', readonly: '', tabindex: '-1', class: 'fx-out', 'aria-label': 'Converted amount', 'aria-live': 'polite' });
  const rates = getRates();
  // The rate itself, spelled the way both currencies are actually written — "🇺🇸 $1 = 🇹🇭 ฿36".
  // The converter answers "what is this worth"; this line answers "what is the rate", which is
  // the number a traveller carries in their head all day, and it used to be nowhere on screen.
  const rateLine = h('p', { class: 'fx-rate' });
  // The region's currencies are not four-digit currencies: 2,000,000 VND is an ordinary ATM
  // withdrawal and LAK runs longer still. Any fixed field width therefore clips a real amount
  // sooner or later — and clipping the READONLY result is the dangerous half, because there is
  // no caret to scroll it back and "8,308,6" reads as a whole number rather than a truncated
  // one. Both figures are sized to their own content instead, in ch so tabular digits line up;
  // the one-line layout then wraps to two lines when the pairs no longer fit (see .fx-pair).
  // box-sizing is border-box app-wide, so a bare `Nch` width is the OUTER box and the padding
  // eats into the digits — 7ch measured 60px of content for a 6-digit amount that needed 64.
  // The padding and borders are added back explicitly; --sp-1h is what .fx-line-single sets.
  const chW = (n) => `calc(${Math.max(4, n + 1)}ch + var(--sp-1h) * 2 + 2px)`;
  function sizeFields() {
    amount.style.width = chW(String(amount.value || '').length);
    out.style.width = chW(String(out.value || '').length);
  }
  function recompute() {
    const v = parseFloat(amount.value) || 0;
    const r = convert(v, fromSel.value, toSel.value);
    out.value = r == null ? '—' : r.toLocaleString(dateLocale(), { maximumFractionDigits: r >= 100 ? 0 : 2 });
    sizeFields();
    const one = convert(1, fromSel.value, toSel.value);
    rateLine.textContent = one == null
      ? 'Rate unavailable for this pair offline.'
      : `${currencyFlag(fromSel.value)} ${money(1, fromSel.value)} = ${currencyFlag(toSel.value)} ${money(one, toSel.value)}`;
  }
  amount.addEventListener('input', recompute);
  fromSel.addEventListener('change', recompute);
  toSel.addEventListener('change', recompute);
  // Each figure now sits on ONE line with its own currency beside it (direct request). The
  // sides used to be columns — number stacked above currency — which read as four controls in
  // two columns and made the pairing between a number and its currency something you had to
  // infer from position. Stacked from/to rows instead of side-by-side columns because at
  // 375px two inputs and two selects in a single row leaves each control about 60px wide.
  const swap = h('button', {
    type: 'button', class: 'fx-eq', title: 'Swap currencies', 'aria-label': 'Swap currencies',
    onclick: () => { const t = fromSel.value; fromSel.value = toSel.value; toSel.value = t; recompute(); },
  }, '⇅');
  // `opts.oneLine`: the calculator itself (amount, both currencies, the swap/"=" control and
  // the result) collapsed onto a single flex row, with the rate as the only line beneath it —
  // two lines total instead of four. Built for Home, where the fold already carries its own
  // status line and the from/to stack read as tall for a card that opens on every launch.
  // Narrower inputs than the stacked layout (see the comment above on why THAT one stacks) —
  // this trades the wide, easy-to-read stack for a fixed height that never pushes the rest of
  // Home down while still keeping amount and result each paired with its own currency inline.
  const wrap = h('div', { class: 'fx-widget' + (opts.oneLine ? ' fx-widget-oneline' : '') },
    opts.oneLine ? [
      // Each figure is grouped with its own currency so that when the row runs out of width it
      // wraps between the pairs — two tidy lines — rather than clipping a figure or orphaning a
      // currency select onto its own line. See .fx-line-single in style.css.
      h('div', { class: 'fx-line-single' }, [
        h('div', { class: 'fx-pair' }, [amount, fromSel]),
        swap,
        h('div', { class: 'fx-pair' }, [out, toSel]),
      ]),
      rateLine,
    ] : [
      h('div', { class: 'fx-line' }, [amount, fromSel]),
      h('div', { class: 'fx-swap-row' }, [swap]),
      h('div', { class: 'fx-line' }, [out, toSel]),
      rateLine,
      opts.compact ? null : h('p', { class: 'tiny muted', style: 'margin: var(--sp-1h) 0 0' }, rates.live ? `Live mid-market rates as of ${rates.date}.` : 'Approximate rates (offline baseline) — connect and refresh to update.'),
    ]);
  recompute();
  return wrap;
}


// The traveller's home currency (set in Settings; defaults to USD).
export function homeCurrency() { return (store.profile && store.profile.homeCurrency) || 'USD'; }

// The Traveller Board (bulletinScreen, buildBBForm, listingCard, BB_CATS and their helpers) moved
// to js/screens/exchange.js — Exchange slice M1, docs/EXCHANGE.md §17.

// A local price range followed by an approximate home-currency conversion, e.g.
// "฿40–120 (≈ $1.10–3.30)". Uses live rates when available, the offline fallback
// otherwise (the ≈ signals it is approximate). Returns just the local range when
// the price is already in the home currency or no rate is known.
export function priceLine(low, high, currency) {
  // A price of nothing reads "Free", not "฿0 (≈ $0)" (audit F-07). A range that starts at 0
  // ("฿0–200") keeps its figures.
  if ((low != null || high != null) && !Number(low) && !Number(high)) return tUi('Free');
  const local = range(low, high, currency);
  if (!local) return '';
  const home = homeCurrency();
  if (!currency || currency === home) return local;
  // Rounded to the precision an estimate has (roundEstimate, audit F-04): "≈ €17,75–24,84" → "≈ €18–25".
  const lo = low != null ? roundEstimate(convert(Number(low), currency, home)) : null;
  const hi = high != null ? roundEstimate(convert(Number(high), currency, home)) : null;
  if ((lo == null || !isFinite(lo)) && (hi == null || !isFinite(hi))) return local;
  // The unit once, on the end it belongs to — the same rule range() follows for the local
  // price, and this half was not following it: Chatuchak read "(≈ $0–$24.30)", repeating the
  // symbol mid-range where no one writes it twice. range() already knows where a given
  // currency's symbol goes (leading for the dollar family and the baht, trailing for the dong
  // and the kip), so hand it the converted pair rather than formatting both ends separately.
  let approx;
  if (lo != null && hi != null && low !== high) approx = range(lo, hi, home);
  else approx = money(lo != null ? lo : hi, home);
  return `${local} (≈ ${approx})`;
}

// Single-amount variant: returns "≈ $3.30" (or '' if same currency / unknown rate).
export function approxHome(amount, currency) {
  if (amount == null || amount === '') return '';
  const home = homeCurrency();
  if (!currency || currency === home) return '';
  const v = convert(Number(amount), currency, home);
  if (v == null || !isFinite(v)) return '';
  return `≈ ${money(roundEstimate(v), home)}`;
}

export function countryChips(onPick, selected = getActiveCountry()) {
  return h('div', { class: 'country-row' }, COUNTRIES.map((c) =>
    h('button', {
      class: 'country-chip', 'data-cc': c.id, 'aria-pressed': c.id === selected ? 'true' : 'false',
      onclick: () => onPick(c.id),
    }, [h('span', { class: 'flag' }, c.flag), h('span', {}, c.name)])));
}

// ---- WHERE AM I (place naming, distinct from weather-hub snapping) -----------
// Names the traveller's ACTUAL locality — the nearest listed town within ~15 km, or
// the containing province (authoritative ADM1), refined to a nearby curated town when
// one sits within a few km. Weather deliberately snaps to the nearest hub (nearestSpot);
// naming must NOT, or a traveller in Mae Hong Son is wrongly told they are in Pai (the
// closest listed hub). Memoised per ~100 m cell so per-render calls stay cheap.
let _waiCache = { key: '', val: null };
// Exported so the medical screen can name the traveller's province authoritatively — the
// province is what decides which hospital is actually reachable, not the nearest hub town.
export function whereAmI(fix) {
  if (!fix || fix.lat == null || fix.lng == null) return null;
  // F3: the place-list entry this fix is in (js/fix-place.js), once resolved. It is in the memo's
  // key so the answer changes when the place lands; it never replaces `province`, which the
  // medical screen matches hospitals against.
  const fp = fixPlaceFor(fix);
  const key = fix.lat.toFixed(3) + ',' + fix.lng.toFixed(3) + (fp ? '|' + fp.city : '');
  if (_waiCache.key === key) return _waiCache.val;
  let best = null, bestKm = Infinity;
  for (const p of allPlaces()) {
    if (!p.coords || typeof p.coords.lat !== 'number' || typeof p.coords.lng !== 'number') continue;
    const km = haversineKm(fix, p.coords);
    if (km != null && km < bestKm) { bestKm = km; best = p; }
  }
  const hub = nearestSpotGlobal(fix);
  let province = null, provCc = null;
  for (const cc of ['th', 'vi', 'kh', 'la']) {
    const set = regionSetFor(cc);
    if (!set || !Array.isArray(set.provinces)) continue;
    const pr = set.provinces.find((p) => pointInProvince(p, fix.lng, fix.lat));
    if (pr) { province = pr.name; provCc = cc; break; }
  }
  let val;
  if (best && bestKm <= 6 && best.city) val = { name: best.city, province, country: best.country || provCc, km: bestKm, source: 'town', approx: false };
  else if (hub && hub.km <= 15) val = { name: hub.spot.city, province, country: hub.spot.country, km: hub.km, source: 'hub-town', approx: false };
  else if (fp) val = { name: fp.city, province, country: fp.country, km: haversineKm(fix, fp), source: 'list', approx: false };
  else if (province) val = { name: province, province, country: provCc, km: null, source: 'province', approx: false };
  else if (best) val = { name: best.city || best.name, country: best.country, km: bestKm, source: 'place-far', approx: true };
  else val = hub ? { name: hub.spot.city, country: hub.spot.country, km: hub.km, source: 'hub', approx: true } : null;
  _waiCache = { key, val };
  return val;
}
