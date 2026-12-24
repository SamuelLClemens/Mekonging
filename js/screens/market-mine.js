// My listings: #market-mine (docs/EXCHANGE.md §11 and §17, slice M4b-2).
//
// The traveller's own posts, newest first, each with a status chip and what can still be done to
// it: view it, close it (open only), delete it (open or closed). The server allows exactly those
// moves (002_listings.sql: open to closed, open or closed to deleted, nothing back to open), and a
// hidden or removed listing takes no change from its owner at all, so those rows carry a line of
// text instead of buttons. Matches under each listing arrive with a later slice (§11).
//
// "Ended" is worked out here: the server keeps an open listing "open" after its last day, and
// search simply stops showing it.
//
// The router renders a route twice at start-up, so every await re-checks `isConnected` and the
// list shares one flight.

import { h } from '../util.js';
import { confirmAction } from '../ui-widgets.js';
import { go, mount, topbar, render } from '../main.js';
import { myListings, closeListing, deleteListing, listingErrorText } from '../market-listings.js';
import {
  ensureMarketStyles, marketStylesReady, KIND_META, intentLabel, placeText, windowText, priceText, today, agoText,
  personal, icon, setReturn,
} from './market-parts.js';
import { passGates, gateCard, backToMarket, openOwnRoute } from './market-own.js';

const HASH = '#market-mine';
const CAP = 100;   // market_my_listings answers the newest 100

let flight = null;
function load() {
  if (flight) return flight;
  const p = myListings();
  flight = p;
  const clear = () => { if (flight === p) flight = null; };
  p.then(clear, clear);
  return p;
}

// The chip a row wears: the server's status, with "open" split by whether the window has passed.
function statusOf(l) {
  if (l.status === 'open') return l.ends_on && l.ends_on < today() ? 'ended' : 'open';
  return ['closed', 'hidden', 'removed'].includes(l.status) ? l.status : 'closed';
}
const STATUS_LABEL = { open: 'Open', ended: 'Ended', closed: 'Closed', hidden: 'Under review', removed: 'Taken down' };
const STATUS_NOTE = {
  ended: 'Its dates have passed, so travellers no longer see it.',
  closed: 'Closed listings are hidden from other travellers.',
  hidden: 'Hidden while reports on it are reviewed. It cannot be changed until then.',
  removed: 'Taken down for breaking the Market rules.',
};

function row(l, body) {
  const st = statusOf(l);
  const err = h('p', { class: 'mx-err', role: 'alert' });
  const acts = h('div', { class: 'mxo-acts' });
  const busy = (on) => acts.querySelectorAll('button').forEach((b) => { b.disabled = on; });

  const act = (ask, run) => () => confirmAction(ask).then((ok) => {
    if (!ok) return;
    err.textContent = '';
    busy(true);
    run(l.id).then(() => { if (body.isConnected) paint(body); }, (e) => {
      if (!body.isConnected) return;
      if (e && e.code === 'signed_out') { body.replaceChildren(signedOut()); return; }
      // "gone": another device, or a review, changed it first. Show what is true now.
      if (e && e.code === 'gone') { paint(body); return; }
      err.textContent = listingErrorText(e);
      busy(false);
    });
  });

  acts.append(h('a', { class: 'btn ghost mxo-act', href: `#market-l-${l.id}` }, 'View'));
  if (st === 'open') {
    acts.append(h('button', {
      class: 'btn ghost mxo-act', type: 'button', 'data-act': 'close',
      onclick: act({ title: 'Close this listing?', body: 'It leaves the market straight away. A closed listing cannot be opened again.', confirmLabel: 'Close listing' }, closeListing),
    }, 'Close'));
  }
  if (st === 'open' || st === 'ended' || st === 'closed') {
    acts.append(h('button', {
      class: 'btn ghost mxo-act danger-outline', type: 'button', 'data-act': 'delete',
      onclick: act({ title: 'Delete this listing?', body: 'It is removed from the market and from this list for good.', confirmLabel: 'Delete listing', danger: true }, deleteListing),
    }, 'Delete'));
  }

  const meta = [placeText(l), windowText(l)].filter(Boolean).join(' · ');
  return h('li', { class: 'card mxo-row', 'data-status': st, 'data-id': l.id }, [
    h('div', { class: 'mxo-head' }, [
      h('span', { class: 'mx-pill mxo-chip', 'data-status': st }, STATUS_LABEL[st]),
      h('span', { class: 'mxo-kind' }, intentLabel(l)),
      h('span', { class: 'mxo-price' }, l.price_amount == null ? '' : priceText(l)),
    ]),
    personal('h2', 'mxo-title', l.title),
    h('p', { class: 'mxo-meta' }, meta),
    h('p', { class: 'mxo-ago' }, [icon('clock'), h('span', {}, `Posted ${agoText(l.created_at)}`)]),
    STATUS_NOTE[st] ? h('p', { class: 'mxo-note' }, STATUS_NOTE[st]) : null,
    err, acts,
  ]);
}

const signedOut = () => gateCard('Sign in to see your listings', 'Your sign-in has ended.', [
  h('button', { class: 'btn block', type: 'button', onclick: () => { setReturn(HASH); go('#market-signin'); } }, 'Sign in'), backToMarket()]);

const postButton = (cls) => h('button', { class: cls, type: 'button', onclick: () => openOwnRoute('#market-new') }, [icon('plus'), h('span', {}, 'Post a listing')]);

async function paint(body) {
  const me = await passGates(body, HASH, { what: 'Your listings', signInTitle: 'Sign in to see your listings', signInText: 'Your listings belong to your Market account. We email you a code. There is no password.' });
  if (!me || !body.isConnected) return;
  if (!body.querySelector('.mxo-list')) {
    body.replaceChildren(h('div', { class: 'mxo-skel', 'aria-busy': 'true' }, [0, 1, 2].map(() => h('div', { class: 'card mxo-row' }, [
      h('span', { class: 'mx-bar mx-shimmer w40' }), h('span', { class: 'mx-bar mx-shimmer w90' }), h('span', { class: 'mx-bar mx-shimmer w60' }),
    ]))));
  }
  let rows;
  try { rows = await load(); } catch (e) {
    if (!body.isConnected) return;
    if (e && e.code === 'signed_out') {
      body.replaceChildren(signedOut());
      return;
    }
    const title = e && (e.code === 'offline' || e.code === 'network') ? 'The shared market needs internet.' : 'Shared market';
    body.replaceChildren(gateCard(title, listingErrorText(e), [h('button', { class: 'btn block', type: 'button', onclick: () => render() }, 'Try again'), backToMarket()]));
    return;
  }
  if (!body.isConnected) return;   // a newer render owns the screen
  if (!rows.length) {
    body.replaceChildren(gateCard('Nothing posted yet', 'Your listings appear here once you post to the shared market.', [postButton('btn block'), backToMarket()]));
    return;
  }
  const live = rows.filter((l) => statusOf(l) === 'open').length;
  body.replaceChildren(
    h('div', { class: 'mxo-top' }, [
      h('p', { class: 'mxo-count' }, `${live} open · ${rows.length} in all`),
      postButton('btn mxo-post'),
    ]),
    h('ul', { class: 'mxo-list' }, rows.map((l) => (KIND_META[l.kind] ? row(l, body) : null))),
    rows.length >= CAP ? h('p', { class: 'mxf-note' }, `Showing your newest ${CAP} listings.`) : null,
  );
}

export function marketMineScreen() {
  if (!marketStylesReady()) {
    const at = location.hash;
    ensureMarketStyles().then(() => { if (location.hash === at) marketMineScreen(); });
    return;
  }
  const wrap = h('div', { class: 'screen mxo', 'data-nofold': '' });
  wrap.append(topbar('My listings', '#market'));
  const body = h('div', { class: 'mxo-body', 'data-nofold': '', 'aria-live': 'polite' });
  wrap.append(body);
  mount(wrap, '#market');
  paint(body);
}
