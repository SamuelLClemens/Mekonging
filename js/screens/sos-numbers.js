// The number rows of the SOS screen (each with its sources) and the traveller's own embassy number.
// The embassy number is typed by the traveller, kept in the on-device store only, and goes nowhere:
// not into a log, not into an address. It is in the Settings backup file, like the rest of the store.
import { store, save, flushSaveNow } from '../state.js';
import { putMeta } from '../idb.js';
import { h } from '../util.js';
import { sourcesNote } from '../render-utils.js';
import { showError } from '../field-error.js';
import { retranslate } from '../i18n.js';
import { SOURCES, RECORDS } from '../data/emergency-sources.js';

// 'YYYY-MM-DD' of the day the sources were read, shown as written so no locale can reorder it.
// The isolate characters keep the date left to right after Arabic or Hebrew text.
const isolate = (t) => String.fromCharCode(0x2066) + t + String.fromCharCode(0x2069);
export function numberRow(cc, e) {
  const rec = (RECORDS[cc] || {})[e.number];
  const list = rec ? rec.sources.map((k) => SOURCES[k]).filter(Boolean) : [];
  const verified = !!rec && !rec.unverified;
  return h('div', { class: 'sos-row' }, [
    h('a', { class: 'btn block sos-num', 'data-no-mt': '', href: `tel:${String(e.number).replace(/\s/g, '')}` }, [h('span', {}, [e.label, ': ', h('span', { dir: 'ltr' }, e.number)])]),
    h('div', { class: 'sos-meta' }, [
      verified ? h('span', { class: 'muted tiny' }, `Checked on ${isolate(rec.checked)}`) : h('strong', { class: 'tiny' }, 'Unverified'),
      sourcesNote(list, verified ? rec.checked : null),
    ]),
  ]);
}

// ---- own embassy number -----------------------------------------------------
const drafts = {};   // half-typed text survives a repaint of the screen; never written to storage
const DIGIT_ZEROS = [0x0660, 0x06f0, 0x0966, 0x09e6, 0x0e50, 0x0ed0, 0x1040, 0x17e0, 0xff10];

export function savedEmbassy(cc) {
  const all = store.profile.prefs.embassy;
  const v = all && typeof all === 'object' ? all[cc] : '';
  return typeof v === 'string' ? v : '';
}

// Returns the number to keep, or '' when the text is not a phone number.
export function cleanNumber(raw) {
  const text = Array.from(String(raw || ''), (ch) => {
    const code = ch.codePointAt(0);
    // Invisible direction marks that come along when a number is copied from a right-to-left page.
    if (code === 0x061c || code === 0x200e || code === 0x200f || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)) return '';
    const zero = DIGIT_ZEROS.find((z) => code >= z && code <= z + 9);
    return zero === undefined ? ch : String(code - zero);
  }).join('').replace(/\s+/g, ' ').trim().replace(/^\((\+\d{1,4})\)/, '$1');
  if (!/^\+?[0-9 ().-]+$/.test(text)) return '';
  const digits = text.replace(/\D/g, '').length;
  return digits >= 3 && digits <= 20 ? text : '';
}

// What the phone is asked to dial: digits and a leading +. "+66 (0)2" must lose its trunk zero.
export function dialString(number) {
  const plus = number.startsWith('+');
  const body = plus || number.startsWith('00') ? number.replace(/\(\s*0\s*\)/, '') : number;
  return (plus ? '+' : '') + body.replace(/\D/g, '');
}

// Writes now, then overwrites the two other copies, so a cleared number is not brought back from them.
// Returns true only when the value can be read back from the phone's storage.
function keep(cc, value) {
  const prefs = store.profile.prefs;
  const all = { ...(prefs.embassy && typeof prefs.embassy === 'object' ? prefs.embassy : {}) };
  if (value) all[cc] = value; else delete all[cc];
  prefs.embassy = all;
  save();
  flushSaveNow();
  let kept = false;
  try {
    const raw = localStorage.getItem('mk.store');
    const now = JSON.parse(raw).profile.prefs.embassy || {};
    kept = (now[cc] || '') === value;
    if (kept) localStorage.setItem('mk.store.bak', raw);
  } catch { kept = false; }
  putMeta('store', JSON.stringify(store)).catch(() => {});
  return kept;
}

// Two slots: the call button (in the card that never folds) and the form (in the embassy card).
export function embassyParts(cc) {
  const call = h('div', {});
  const form = h('div', {});
  let note = '';
  // The form is rebuilt after Save and Clear, so keyboard and screen reader users land on the result.
  const focusNote = () => { const p = form.querySelector('[role=status]'); if (p) p.focus({ preventScroll: true }); };
  const paint = () => {
    const saved = savedEmbassy(cc);
    call.replaceChildren(...(saved ? [h('a', { class: 'btn block sos-num', 'data-no-mt': '', href: `tel:${dialString(saved)}` }, [h('span', {}, ['Your embassy', ': ', h('span', { dir: 'ltr' }, saved)])])] : []));
    const input = h('input', { id: 'embassy-number', type: 'tel', inputmode: 'tel', dir: 'ltr', autocomplete: 'off', maxlength: '40' });
    input.value = cc in drafts ? drafts[cc] : saved;
    input.addEventListener('input', () => { drafts[cc] = input.value; });
    const err = h('p', { class: 'form-error tiny', role: 'alert' });
    const onSubmit = (ev) => {
      ev.preventDefault();
      const value = cleanNumber(input.value);
      if (!value) { showError(err, 'Enter a phone number: digits, with an optional leading +.', input); retranslate(err); return; }
      note = keep(cc, value) ? 'Saved on this phone only.' : 'This phone did not save the change.';
      delete drafts[cc];
      paint();
      focusNote();
    };
    const clear = () => {
      note = keep(cc, '') ? 'Cleared from this phone.' : 'This phone did not save the change.';
      delete drafts[cc];
      paint();
      focusNote();
    };
    form.replaceChildren(h('form', { novalidate: '', onsubmit: onSubmit }, [
      h('label', { class: 'tiny', for: 'embassy-number' }, 'Your embassy’s phone number in this country'),
      input,
      err,
      h('div', { class: 'sos-embassy-actions' }, [
        h('button', { class: 'btn', type: 'submit' }, 'Save'),
        saved ? h('button', { class: 'btn ghost', type: 'button', onclick: clear }, 'Clear') : null,
      ]),
      h('p', { class: 'muted tiny', role: 'status', tabindex: '-1' }, note),
    ]));
    retranslate(call);
    retranslate(form);
  };
  paint();
  return { call, form };
}
