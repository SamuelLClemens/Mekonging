// Post to the shared Market: #market-new (pick a kind) and #market-new-<kind>
// (docs/EXCHANGE.md §11 and §17, slice M4b-2).
//
// A three-step form per kind (what, where and when, review) with a live card preview: the same
// card the grid draws, built from the draft and made inert. The checks here repeat the server's
// (supabase/migrations/002_listings.sql, the listings trigger) so a traveller hears about a
// missing field before the round trip; the server stays the judge, and its answer is shown in
// the same words (market-listings.js, listingErrorText) on the step that holds the field.
//
// What the server asks, per kind:
//   item    give, sell, trade or request; a category; a window of up to 30 days
//   meetup  join; an activity; a group of 2 to 8; up to 7 days
//   room    offer or seek; a room type; up to 30 days
//   ride    offer or seek; a destination that differs from the start; 1 to 8 seats, needed for
//           an offer; up to 3 days
// A gift is free, a sale needs a price above 0, and a price above 0 names a currency. The window
// ends today or later and starts within 90 days.
//
// THE DRAFT is the traveller's own typing. It lives in this module and in sessionStorage, so a
// second render, a trip to sign-in or an app update never loses it, and it dies with the tab.
//
// The router renders a route twice at start-up, so every await re-checks `isConnected`.

import { h } from '../util.js';
import { go, mount, topbar } from '../main.js';
import { postListing, listingErrorText, ITEM_CATEGORIES, ACTIVITIES, ROOM_TYPES, CURRENCIES } from '../market-listings.js';
import { artNode } from '../market-art.js';
import {
  ensureMarketStyles, marketStylesReady, KIND_META, KIND_ORDER, KIND_FOR_SLUG, CATEGORY_LABEL, CURRENCY_FOR, cityCountry,
  citySelect, today, addDays, detailChips, placeText, windowText, priceText, personal, icon, listingCard, takeResume, signInSheet,
} from './market-parts.js';
import { ACTIVITY_LABEL, ROOM_LABEL, passGates, backToMarket } from './market-own.js';

// ---- the forms ----------------------------------------------------------------------------------
const FORM = {
  item: {
    lead: 'Sell, give away, swap or ask for gear.',
    intents: [['sell', 'Sell'], ['give', 'Give away'], ['trade', 'Swap'], ['request', 'Looking for']],
    pick: { field: 'category', label: 'Category', values: ITEM_CATEGORIES, words: CATEGORY_LABEL, code: 'category_invalid' },
    days: 30, sample: 'Folding stroller, good condition',
  },
  meetup: {
    lead: 'Find company for a meal, a walk or a day out.',
    intents: [['join', 'Meetup']],
    pick: { field: 'activity', label: 'Activity', values: ACTIVITIES, words: ACTIVITY_LABEL, code: 'activity_invalid' },
    days: 7, seats: { min: 2, label: 'Group size, you included' }, sample: 'Street food walk in the old town',
  },
  room: {
    lead: 'Offer a room or look for one.',
    intents: [['offer', 'Offer a room'], ['seek', 'Looking for a room']],
    pick: { field: 'room_type', label: 'Room', values: ROOM_TYPES, words: ROOM_LABEL, code: 'room_type_invalid' },
    days: 30, sample: 'Quiet room near the night market',
  },
  ride: {
    lead: 'Offer spare seats or look for a ride.',
    intents: [['offer', 'Offer seats'], ['seek', 'Looking for a ride']],
    days: 3, toCity: true, seats: { min: 1, label: 'Seats' }, sample: 'Two seats in a hired car',
  },
};
const STEPS = ['What', 'Where', 'Review'];              // the stepper's chips: three fit 375 px
const STEP_HEADS = ['What', 'Where and when', 'Check and post'];
const TITLE_MAX = 80, BODY_MAX = 400, SEATS_MAX = 8, START_WITHIN = 90, PRICE_LIMIT = 1e12;

// A price belongs to a sale and to an offer; a gift is free, and a request or a swap names none.
const hasPrice = (d) => d.intent === 'sell' || ((d.kind === 'room' || d.kind === 'ride') && d.intent === 'offer');
const seatsNeeded = (d) => d.kind === 'meetup' || (d.kind === 'ride' && d.intent === 'offer');

// ---- the draft ----------------------------------------------------------------------------------
const DRAFT_KEY = 'mk-market-draft';
const TEXT_FIELDS = ['intent', 'pick', 'title', 'body', 'price', 'currency', 'city', 'to_city', 'starts_on', 'ends_on', 'seats'];
const blank = (kind) => ({
  kind, intent: FORM[kind].intents[0][0], pick: '', title: '', body: '', price: '', currency: '',
  city: '', to_city: '', starts_on: '', ends_on: '', seats: '', step: 0,
});
let drafts = null;
function allDrafts() {
  if (drafts) return drafts;
  drafts = {};
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null') || {};
    for (const kind of KIND_ORDER) {
      const s = saved[kind];
      if (!s || typeof s !== 'object') continue;
      const d = blank(kind);
      for (const k of TEXT_FIELDS) if (typeof s[k] === 'string') d[k] = s[k];
      if (!FORM[kind].intents.some(([v]) => v === d.intent)) d.intent = FORM[kind].intents[0][0];
      if (s.step === 1 || s.step === 2) d.step = s.step;
      drafts[kind] = d;
    }
  } catch { /* storage refused or not JSON: start clean */ }
  return drafts;
}
function draftFor(kind) {
  const all = allDrafts();
  if (!all[kind]) all[kind] = blank(kind);
  return all[kind];
}
function keepDrafts() {
  try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(allDrafts())); } catch { /* the module copy still holds it */ }
}
function dropDraft(kind) {
  allDrafts()[kind] = blank(kind);
  keepDrafts();
}

// ---- from the draft to a listing ----------------------------------------------------------------
const tidyBody = (s) => String(s || '').replace(/\r/g, '').replace(/\t/g, ' ').trim();
function amountOf(d) {
  if (!hasPrice(d) || d.price.trim() === '') return null;
  const n = Number(d.price.replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
}

// The fields the insert sends. A field that belongs to another kind is left out: the server
// refuses it (kind_fields).
function fieldsOf(d) {
  const f = FORM[d.kind];
  const out = { kind: d.kind, intent: d.intent, city: d.city, starts_on: d.starts_on, ends_on: d.ends_on, title: d.title.trim(), body: tidyBody(d.body) };
  if (f.pick) out[f.pick.field] = d.pick;
  if (f.toCity) out.to_city = d.to_city;
  if (f.seats && d.seats.trim() !== '') out.seats = Number(d.seats);
  const amount = amountOf(d);
  if (d.intent === 'give') out.price_amount = 0;
  else if (amount > 0) { out.price_amount = amount; out.price_currency = d.currency; }
  return out;
}

// The draft as the row the card and the review draw.
function previewRow(d) {
  const f = fieldsOf(d);
  return {
    id: 'preview', category: null, to_city: null, seats: null, room_type: null, activity: null, price_amount: null, price_currency: null,
    ...f, title: f.title || 'Your title', seats: Number.isInteger(f.seats) && f.seats > 0 ? f.seats : null,
    price_amount: Number.isFinite(f.price_amount) ? f.price_amount : null,
  };
}

// ---- the checks, in the server's words ----------------------------------------------------------
// URLs, emails, @handles and messenger names. The server also reads phone numbers and bare
// domains, with rules too long to repeat here without refusing honest text; it answers those.
const CONTACT = /(https?|ftp):\/\/|www\.[a-z0-9-]|[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}|(^|[^a-z0-9_.])@[a-z_][a-z0-9_.]+|\b(whatsapp|whats app|telegram|zalo|wechat|viber|kakaotalk|line id)\b/i;

const dayGap = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s + 'T00:00:00Z'));

// The first thing wrong on a step: { code, field } or null.
function checkStep(d, step) {
  const f = FORM[d.kind];
  if (step === 0) {
    if (f.pick && !f.pick.values.includes(d.pick)) return { code: f.pick.code, field: 'pick' };
    const title = d.title.trim();
    if (title.length < 3 || title.length > TITLE_MAX) return { code: 'title_length', field: 'title' };
    const body = tidyBody(d.body);
    if (body.length > BODY_MAX) return { code: 'body_length', field: 'body' };
    if (CONTACT.test(title)) return { code: 'contact_details', field: 'title' };
    if (CONTACT.test(body)) return { code: 'contact_details', field: 'body' };
    return null;
  }
  if (step === 1) {
    if (!d.city) return { code: 'city_invalid', field: 'city' };
    if (f.toCity && (!d.to_city || d.to_city === d.city)) return { code: 'to_city_invalid', field: 'to_city' };
    if (!isDay(d.starts_on)) return { code: 'dates_required', field: 'starts_on' };
    if (!isDay(d.ends_on)) return { code: 'dates_required', field: 'ends_on' };
    const t = today();
    if (d.ends_on < d.starts_on) return { code: 'window_order', field: 'ends_on' };
    if (d.ends_on < t) return { code: 'window_past', field: 'ends_on' };
    if (d.starts_on > addDays(t, START_WITHIN)) return { code: 'starts_too_late', field: 'starts_on' };
    if (dayGap(d.starts_on, d.ends_on) + 1 > f.days) return { code: 'window_too_long', field: 'ends_on' };
    if (f.seats) {
      const raw = d.seats.trim();
      const n = Number(raw);
      if (raw === '' ? seatsNeeded(d) : !(Number.isInteger(n) && n >= f.seats.min && n <= SEATS_MAX)) return { code: 'seats_invalid', field: 'seats' };
    }
    if (hasPrice(d)) {
      const amount = amountOf(d);
      if (Number.isNaN(amount) || amount < 0 || amount >= PRICE_LIMIT) return { code: 'price_invalid', field: 'price' };
      if (d.intent === 'sell' && !(amount > 0)) return { code: 'price_invalid', field: 'price' };
      if (amount > 0 && !CURRENCIES.includes(d.currency)) return { code: 'currency_invalid', field: 'currency' };
    }
    return null;
  }
  return null;
}

// Which step holds the field a server answer is about.
const STEP_OF = {
  kind_intent: 0, kind_fields: 0, category_invalid: 0, activity_invalid: 0, room_type_invalid: 0, title_length: 0, title_invalid: 0,
  body_length: 0, body_invalid: 0, text_rejected: 0, contact_details: 0, 'rate_limited:same_title': 0,
  city_invalid: 1, to_city_invalid: 1, dates_required: 1, window_order: 1, window_past: 1, window_too_long: 1, starts_too_late: 1,
  seats_invalid: 1, price_invalid: 1, currency_invalid: 1,
};

// ---- small parts --------------------------------------------------------------------------------
const field = (label, control, note) => h('label', { class: 'mx-field' }, [h('span', {}, label), control, note || null]);

function chipGroup(field, label, options, current, onpick) {
  const box = h('div', { class: 'chips mx-chips', role: 'group', 'aria-label': label });
  options.forEach(([value, text]) => box.append(h('button', {
    class: 'chip', type: 'button', 'data-value': value, 'aria-pressed': value === current ? 'true' : 'false',
    onclick: () => {
      box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.value === value ? 'true' : 'false'));
      onpick(value);
    },
  }, text)));
  return h('div', { class: 'mxf-group', 'data-field': field }, [h('span', { class: 'mxf-label' }, label), box]);
}

function cityField(name, label, current, onchange) {
  const sel = citySelect(current, onchange, label);
  sel.name = name;
  sel.options[0].textContent = 'Choose a city';
  return field(label, sel);
}

// ---- the form -----------------------------------------------------------------------------------
function form(body, kind) {
  const f = FORM[kind];
  const d = draftFor(kind);
  let sending = false;

  const steps = h('ol', { class: 'mxn-steps', 'aria-label': 'Steps' }, STEPS.map((s, i) => h('li', { class: 'mxn-step' }, [h('span', { class: 'mxn-step-n', 'aria-hidden': 'true' }, String(i + 1)), h('span', { class: 'mxn-step-t' }, s)])));
  const preview = h('div', { class: 'mxn-preview', inert: '', 'aria-hidden': 'true' });
  const heading = h('h2', { class: 'mxn-h', tabindex: '-1' });
  const lead = h('p', { class: 'mxn-lead' });
  const fields = h('div', { class: 'mxn-fields' });
  const err = h('p', { class: 'mx-err', role: 'alert' });
  const back = h('button', { class: 'btn ghost', type: 'button', onclick: () => show(d.step - 1, true) }, 'Back');
  const next = h('button', { class: 'btn', type: 'submit' }, 'Next');
  const el = h('form', { class: 'mxn-form', novalidate: '', onsubmit: (e) => { e.preventDefault(); forward(); } }, [
    fields, err, h('div', { class: 'mxn-actions' }, [back, next]),
  ]);

  const redraw = () => preview.replaceChildren(listingCard(previewRow(d)));
  const changed = () => { err.textContent = ''; keepDrafts(); redraw(); };
  const fail = (bad) => {
    err.textContent = listingErrorText({ code: bad.code });
    const at = bad.field && fields.querySelector(`[name="${bad.field}"], [data-field="${bad.field}"] .chip`);
    if (at) at.focus();
  };

  function stepWhat() {
    const out = [];
    if (f.intents.length > 1) out.push(chipGroup('intent', 'I want to', f.intents, d.intent, (v) => { d.intent = v; changed(); }));
    if (f.pick) out.push(chipGroup('pick', f.pick.label, f.pick.values.map((v) => [v, f.pick.words[v] || v]), d.pick, (v) => { d.pick = v; changed(); }));
    const title = h('input', { type: 'text', name: 'title', maxlength: String(TITLE_MAX), autocomplete: 'off', enterkeyhint: 'next', placeholder: f.sample });
    title.value = d.title;
    title.addEventListener('input', () => { d.title = title.value; changed(); });
    const count = h('span', { class: 'mxf-note mxn-count' });
    const text = h('textarea', { class: 'mxr-note', name: 'body', rows: '4', maxlength: String(BODY_MAX), placeholder: 'Condition, size, what to expect' });
    text.value = d.body;
    const tally = () => { count.textContent = `${text.value.length} of ${BODY_MAX}`; };
    text.addEventListener('input', () => { d.body = text.value; tally(); changed(); });
    tally();
    out.push(field('Title', title), field('Details (optional)', text, count));
    return out;
  }

  function stepWhere() {
    const out = [];
    const t = today();
    const cur = h('select', { name: 'currency', 'aria-label': 'Currency', onchange: () => { d.currency = cur.value; changed(); } }, CURRENCIES.map((c) => h('option', { value: c }, c)));
    out.push(cityField('city', f.toCity ? 'From' : 'City', d.city, (v) => {
      d.city = v;
      // The city's usual currency is the first guess, while no amount is typed against another one.
      if (v && d.price.trim() === '') { d.currency = CURRENCY_FOR[cityCountry(v)] || d.currency; cur.value = d.currency; }
      changed();
    }));
    if (f.toCity) out.push(cityField('to_city', 'To', d.to_city, (v) => { d.to_city = v; changed(); }));

    const from = h('input', { type: 'date', name: 'starts_on', min: t, max: addDays(t, START_WITHIN) });
    const to = h('input', { type: 'date', name: 'ends_on', min: t });
    from.value = d.starts_on;
    to.value = d.ends_on;
    from.addEventListener('change', () => {
      d.starts_on = from.value;
      // A one-day window is the common case: the end follows the start until the traveller sets it.
      if (from.value && (!d.ends_on || d.ends_on < from.value)) { d.ends_on = from.value; to.value = from.value; }
      changed();
    });
    to.addEventListener('change', () => { d.ends_on = to.value; changed(); });
    out.push(h('div', { class: 'mxf-group' }, [
      h('div', { class: 'mx-row2' }, [field('From', from), field('To', to)]),
      h('span', { class: 'mxf-note' }, f.days === 1 ? 'One day.' : `Up to ${f.days} days.`),
    ]));

    if (f.seats) {
      const seats = h('input', { type: 'number', name: 'seats', inputmode: 'numeric', min: String(f.seats.min), max: String(SEATS_MAX), step: '1' });
      seats.value = d.seats;
      seats.addEventListener('input', () => { d.seats = seats.value; changed(); });
      out.push(field(seatsNeeded(d) ? f.seats.label : `${f.seats.label} (optional)`, seats, h('span', { class: 'mxf-note' }, `${f.seats.min} to ${SEATS_MAX}.`)));
    }

    if (hasPrice(d)) {
      if (!CURRENCIES.includes(d.currency)) d.currency = CURRENCY_FOR[cityCountry(d.city)] || CURRENCIES[0];
      const price = h('input', { type: 'number', name: 'price', inputmode: 'decimal', min: '0', step: 'any' });
      price.value = d.price;
      price.addEventListener('input', () => { d.price = price.value; changed(); });
      cur.value = d.currency;
      out.push(h('div', { class: 'mx-row2' }, [field(d.intent === 'sell' ? 'Price' : 'Price (optional)', price), field('Currency', cur)]));
    }
    return out;
  }

  function stepReview() {
    const l = previewRow(d);
    const price = l.price_amount == null ? '' : priceText(l);
    return [
      h('div', { class: 'card mxn-review' }, [
        h('div', { class: 'chips mx-chips' }, detailChips(l).map((c) => h('span', { class: 'mxl-chip' }, c))),
        personal('h3', 'mxn-review-title', l.title),
        l.body ? personal('p', 'mxn-review-body', l.body) : null,
        h('p', { class: 'mxn-review-meta' }, [placeText(l), windowText(l), price].filter(Boolean).join(' · ')),
      ]),
      h('p', { class: 'mxn-safety' }, [icon('shield'), h('span', {}, KIND_META[kind].safety)]),
      h('p', { class: 'mxf-note' }, 'Travellers cannot reply in the app yet: messages arrive in a coming update.'),
    ];
  }

  function show(step, focus) {
    d.step = Math.max(0, Math.min(STEPS.length - 1, step));
    keepDrafts();
    steps.querySelectorAll('.mxn-step').forEach((li, i) => {
      li.classList.toggle('is-done', i < d.step);
      if (i === d.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    heading.textContent = STEP_HEADS[d.step];
    lead.textContent = d.step === 0 ? f.lead : d.step === 1 ? 'Where it is and the days it is on offer.' : 'This is what other travellers see.';
    fields.replaceChildren(...[stepWhat, stepWhere, stepReview][d.step]());
    err.textContent = '';
    back.hidden = d.step === 0;
    next.textContent = d.step === 2 ? 'Post' : 'Next';
    next.disabled = false;
    redraw();
    if (focus) { window.scrollTo(0, 0); heading.focus({ preventScroll: true }); }
  }

  function forward() {
    if (sending) return;
    // Every step up to this one is checked again: a draft can come back from storage part-filled.
    for (let i = 0; i <= Math.min(d.step, 1); i += 1) {
      const bad = checkStep(d, i);
      if (!bad) continue;
      if (i !== d.step) show(i, true);
      fail(bad);
      return;
    }
    if (d.step < 2) { show(d.step + 1, true); return; }
    sending = true;
    next.disabled = true;
    back.disabled = true;
    next.textContent = 'Posting…';
    postListing(fieldsOf(d)).then((row) => {
      dropDraft(kind);
      if (body.isConnected) posted(body, row);
    }, (e) => {
      sending = false;
      if (!body.isConnected) return;
      back.disabled = false;
      next.disabled = false;
      next.textContent = 'Post';
      const code = e && e.code;
      if (code === 'signed_out') { signInSheet('post', location.hash); return; }
      if (STEP_OF[code] !== undefined) {
        show(STEP_OF[code], true);
        err.textContent = listingErrorText(e);
        return;
      }
      // The post may have landed even though the answer did not: say so before a second try.
      const unsure = code === 'network' || code === 'offline' || code === 'failed';
      err.replaceChildren(listingErrorText(e), unsure ? ' Check My listings before you post again.' : '');
    });
  }

  const clear = h('button', { class: 'btn ghost block mxn-clear', type: 'button', onclick: () => { dropDraft(kind); form(body, kind); } }, 'Start over');
  body.replaceChildren(steps, h('div', { class: 'mxn-top' }, [preview, h('div', { class: 'mxn-intro' }, [heading, lead])]), el, clear);
  show(d.step, false);
}

// After the post: the listing as the server stored it, and where to go next.
function posted(body, row) {
  const heading = h('h2', { tabindex: '-1' }, 'Posted');
  body.replaceChildren(h('div', { class: 'card mx-gate mxn-done' }, [
    h('div', { class: 'stripe-crown', 'aria-hidden': 'true' }),
    heading,
    h('p', {}, 'Your listing is on the shared market.'),
    h('div', { class: 'mxn-done-card' }, [listingCard(row)]),
    h('button', { class: 'btn block', type: 'button', onclick: () => go('#market-mine') }, 'My listings'),
    h('button', { class: 'btn ghost block', type: 'button', onclick: () => go('#market-new') }, 'Post another'),
    backToMarket(),
  ]));
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

async function paintForm(body, kind) {
  const hash = `#market-new-${kind}`;
  body.replaceChildren(h('div', { class: 'mxn-skel', 'aria-busy': 'true' }, [
    h('span', { class: 'mx-bar mx-shimmer w40' }), h('span', { class: 'mx-bar mx-shimmer w90' }), h('span', { class: 'mx-bar mx-shimmer w60' }),
  ]));
  const me = await passGates(body, hash, { act: 'post', member: true, what: 'The post form', signInTitle: 'Sign in to post', signInText: 'Posting to the shared market needs a Market account. We email you a code. There is no password.' });
  if (!me || !body.isConnected) return;
  takeResume(hash);   // back from sign-in: the draft is already here, so there is nothing more to resume
  form(body, kind);
}

// #market-new: one tile per kind.
function picker(body) {
  body.replaceChildren(
    h('h2', { class: 'mxn-h' }, 'What are you posting?'),
    h('div', { class: 'mxn-kinds' }, KIND_ORDER.map((kind) => h('a', { class: 'mxn-kind', href: `#market-new-${kind}`, 'data-kind': kind }, [
      artNode(kind, kind, 'mxn-kind-art mxa-crop'),
      h('span', { class: 'mxn-kind-text' }, [h('span', { class: 'mxn-kind-name' }, KIND_META[kind].one), h('span', { class: 'mxn-kind-lead' }, FORM[kind].lead)]),
      icon('arrow', 'mxn-kind-go'),
    ]))),
    h('button', { class: 'btn ghost block', type: 'button', onclick: () => go('#market-mine') }, 'My listings'),
  );
}

export function marketPostScreen(arg) {
  if (!marketStylesReady()) {
    const at = location.hash;
    ensureMarketStyles().then(() => { if (location.hash === at) marketPostScreen(arg); });
    return;
  }
  const name = String(arg || '').replace(/^new-?/, '');
  const kind = KIND_ORDER.includes(name) ? name : KIND_FOR_SLUG[name] || '';
  const wrap = h('div', { class: 'screen mxn', 'data-nofold': '' });
  wrap.append(topbar('Post', kind ? '#market-new' : '#market'));
  const body = h('div', { class: 'mxn-body', 'data-nofold': '', 'aria-live': 'polite' });
  wrap.append(body);
  mount(wrap, '#market');
  if (kind) paintForm(body, kind);
  else picker(body);
}
