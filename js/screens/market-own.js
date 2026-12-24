// What the post form (#market-new-<kind>) and My listings (#market-mine) share: the gates a
// traveller meets before they may write to the shared Market, the way into those two routes, and
// the words for a listing's own fields (docs/EXCHANGE.md §11 and §17, slice M4b-2).
//
// A NEW FILE ON PURPOSE. market-parts.js can already be resident in an app that stayed open across
// the release, and a module that imports a new export from a resident module never links (CLAUDE.md,
// "Lazy data modules"). So nothing here is added to market-parts.js: the two label maps below repeat
// the ones it keeps private.
//
// EVERY GATE RENDERS SOMETHING (check-net-gates): data switched off, no connection, signed out,
// not joined yet, under review, not a member, an error. Each keeps the market one tap away.

import { h } from '../util.js';
import { netMode, setNetMode, online } from '../ui-widgets.js';
import { go, render, screenMod } from '../main.js';
import { marketSession, marketMe, marketErrorText } from '../market-api.js';
import { refreshApp } from '../refresh-app.js';
import { openSheet, setReturn } from './market-parts.js';

// ---- words --------------------------------------------------------------------------------------
export const ACTIVITY_LABEL = { food: 'Food', sights: 'Sights', outdoors: 'Outdoors', cowork: 'Co-working', sport: 'Sport', other: 'Other' };
export const ROOM_LABEL = { private: 'Private room', shared: 'Shared room', whole: 'Whole place' };

// ---- the way in ---------------------------------------------------------------------------------
// The two routes live in main.js (eager) and their buttons live in lazy files. An installed app that
// stays resident across the release keeps the PREVIOUS main.js, whose router sends an unknown
// #market-* route to the Market home, while the lazy files arrive fresh (the #facetalk defect,
// js/screens/phrasebook.js). So a button offers the route only where the running main.js knows it;
// otherwise it offers the update.
//
// The test reads the router itself, not a version number: a main.js that knows the routes lists
// both screens under `market` in ROUTE_SCREENS and has loaded them before any Market screen renders,
// so screenMod() answers for them; an older main.js has no loader of that name and answers null.
// (screenMod has been exported since September 2026, before the Market existed.)
export const ownRoutesReady = () => !!(screenMod('marketpost') && screenMod('marketmine'));

function updateSheet() {
  const btn = h('button', { class: 'btn', type: 'button', onclick: () => {
    // A bare reload can bring the same old main.js back (the worker serves it cache-first until the
    // new worker activates), so the button updates the worker first (js/refresh-app.js). A second
    // tap after a reload that changed nothing removes the worker and loads from the network.
    let tried = false;
    try { tried = sessionStorage.getItem('mk-refresh-tried') === '1'; sessionStorage.setItem('mk-refresh-tried', '1'); } catch { /* private mode */ }
    btn.disabled = true;
    btn.textContent = 'Updating…';
    refreshApp({ hard: tried });
  } }, 'Update now');
  const s = openSheet('Update', [
    h('h3', {}, 'Update to post'),
    h('p', {}, 'Posting arrived in a newer version than the one running. Updating takes a moment and keeps everything on this phone.'),
    h('div', { class: 'mx-sheet-actions' }, [h('button', { class: 'btn ghost', type: 'button', onclick: () => s.close() }, 'Not now'), btn]),
  ], 'mxu');
  return s;
}

// Go to #market-new, #market-new-<kind> or #market-mine, or offer the update that brings them.
export function openOwnRoute(hash) {
  if (ownRoutesReady()) go(hash);
  else updateSheet();
}

// ---- gates --------------------------------------------------------------------------------------
export const backToMarket = () => h('button', { class: 'btn ghost block', type: 'button', onclick: () => go('#market') }, 'Back to the market');

export function gateCard(title, text, kids) {
  return h('div', { class: 'card mx-gate' }, [h('div', { class: 'stripe-crown', 'aria-hidden': 'true' }), h('h2', {}, title), h('p', {}, text), ...kids]);
}

const tryAgain = () => h('button', { class: 'btn block', type: 'button', onclick: () => render() }, 'Try again');

// One marketMe() flight, shared by the double render at start-up.
let meFlight = null;
function loadMe() {
  if (meFlight) return meFlight;
  const p = marketMe();
  meFlight = p;
  const clear = () => { if (meFlight === p) meFlight = null; };
  p.then(clear, clear);
  return p;
}

export function isHeld(profile) {
  if (!profile) return false;
  if (profile.status === 'review') return true;
  return profile.status === 'suspended' && !(profile.suspended_until && new Date(profile.suspended_until) <= new Date());
}

// Walks the gates in the order §11 lists them. Answers the traveller's `me` when they may go on;
// otherwise it paints the gate into `body` and answers null. `opts.act` is what sign-in resumes,
// `opts.member` asks for a member in good standing (posting does, reading your own listings does not).
export async function passGates(body, hash, opts = {}) {
  const what = opts.what || 'This';
  if (netMode() === 'offline') {
    body.replaceChildren(gateCard('Shared market', `You have data switched off, so ${what.toLowerCase()} cannot load. The board on this phone still works.`, [
      h('button', { class: 'btn block', type: 'button', onclick: () => { setNetMode('online'); render(); } }, 'Turn data back on'), backToMarket()]));
    return null;
  }
  if (!online()) {
    body.replaceChildren(gateCard('The shared market needs internet.', 'No connection right now.', [tryAgain(), backToMarket()]));
    return null;
  }
  const signInCard = () => gateCard(opts.signInTitle || 'Sign in first', opts.signInText || 'This needs a Market account. We email you a code. There is no password.', [
    h('button', { class: 'btn block', type: 'button', onclick: () => { setReturn(hash, opts.act); go('#market-signin'); } }, 'Sign in'), backToMarket()]);
  if (!marketSession()) { body.replaceChildren(signInCard()); return null; }
  let me;
  try { me = await loadMe(); } catch (e) {
    if (!body.isConnected) return null;
    if (e && e.code === 'signed_out') { body.replaceChildren(signInCard()); return null; }
    const title = e && (e.code === 'offline' || e.code === 'network') ? 'The shared market needs internet.' : 'Shared market';
    body.replaceChildren(gateCard(title, marketErrorText(e), [tryAgain(), backToMarket()]));
    return null;
  }
  if (!body.isConnected) return null;   // a newer render owns the screen
  if (!me || !me.profile) {
    body.replaceChildren(gateCard('Finish joining', 'Choose the name other travellers see, then come back here.', [
      h('button', { class: 'btn block', type: 'button', onclick: () => { setReturn(hash, opts.act); go('#market-signin'); } }, 'Finish joining'), backToMarket()]));
    return null;
  }
  if (opts.member) {
    if (isHeld(me.profile)) {
      body.replaceChildren(gateCard('Your account is under review.', 'You cannot post while it is. Your listings stay under My listings.', [
        h('button', { class: 'btn block', type: 'button', onclick: () => go('#market-me') }, 'Account'), backToMarket()]));
      return null;
    }
    if (!me.member) {
      body.replaceChildren(gateCard('The shared market opens soon.', 'Posting is open to invited testers for now. Your account is ready for the day it opens.', [backToMarket()]));
      return null;
    }
  }
  return me;
}
