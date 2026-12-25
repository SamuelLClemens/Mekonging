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

// Splits typed or saved text into the part the phone is asked to dial (`keep`) and the part it is not (`rest`):
// an extension, or a range such as "4567-8". `keep` is '' when the text is not one phone number: a slash,
// "or", "24/7" and the like are refused, because the cut could fall inside the number.
export function splitNumber(raw) {
  const text = Array.from(String(raw || ''), (ch) => {
    const code = ch.codePointAt(0);
    // Invisible direction marks that come along when a number is copied from a right-to-left page.
    if (code === 0x061c || code === 0x200e || code === 0x200f || (code >= 0x202a && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069)) return '';
    if ((code >= 0x2010 && code <= 0x2015) || code === 0x2212) return '-';   // the typographic dashes and the minus sign
    const zero = DIGIT_ZEROS.find((z) => code >= z && code <= z + 9);
    return zero === undefined ? ch : String(code - zero);
  }).join('').replace(/\s+/g, ' ').trim().replace(/^\((\+\d{1,4})\)/, '$1');
  const cut = text.search(/\(?\s*(\bext(ension)?\b|\bext(?=\d)|x(?=\s*\.?\s*\d)|#|,|;)/i);
  let head = cut < 0 ? text : text.slice(0, cut);
  head = head.replace(/[\s.(-]+$/, '');
  // "02 123 4567-8" means two lines, and "4567 (12)" an extension. A final "-0" is a switchboard digit and stays.
  const range = /^(.*\d{3})(?:\s*-\s*(?!0$)\d{1,2}|\s*\(\d{1,4}\))$/.exec(head);
  if (range) head = range[1];
  const rest = text.slice(head.length).trim();
  const digits = head.replace(/\D/g, '').length;
  const ok = /^\+?[0-9 ().-]+$/.test(head) && digits >= (rest ? 7 : 3) && digits <= (head.startsWith('00') ? 17 : 15);   // longer is two numbers
  return ok ? { keep: head, rest } : { keep: '', rest: '' };
}

// Returns the number to keep, or '' when the text is not a phone number.
export function cleanNumber(raw) {
  return splitNumber(raw).keep;
}

// What the phone is asked to dial: digits and a leading +. "+66 (0)2" must lose its trunk zero.
export function dialString(number) {
  const part = splitNumber(number).keep || number;
  const plus = part.startsWith('+');
  const body = plus || part.startsWith('00') ? part.replace(/\(\s*0\s*\)/, '') : part;
  return (plus ? '+' : '') + body.replace(/\D/g, '');
}

// The line or two that say what will be dialled. Digits stay left to right and are never machine translated.
const line = (label, value) => h('p', { class: 'tiny' }, [h('span', {}, label), ': ', h('strong', { dir: 'ltr', 'data-no-mt': '' }, value)]);
const unDialled = (value) => line('Not dialled', value);
function dialLines(raw, showDial) {
  const { keep, rest } = splitNumber(raw);
  if (!keep) return [];
  return [showDial ? line('Will dial', dialString(keep)) : null, rest ? line('Not dialled', rest) : null].filter(Boolean);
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
    const shown = splitNumber(saved).keep;
    // Text saved by an earlier version that is not one number gets no call link, only a note.
    call.replaceChildren(...(saved && !shown ? [unDialled(saved)] : saved ? [h('a', { class: 'btn block sos-num', 'data-no-mt': '', href: `tel:${dialString(saved)}` }, [h('span', {}, ['Your embassy', ': ', h('span', { dir: 'ltr' }, shown)])]), ...dialLines(saved, false)] : []));
    const input = h('input', { id: 'embassy-number', type: 'tel', inputmode: 'tel', dir: 'ltr', autocomplete: 'off', maxlength: '40' });
    input.value = cc in drafts ? drafts[cc] : saved;
    const preview = h('div', { 'aria-live': 'polite' }, dialLines(input.value, true));
    input.addEventListener('input', () => {
      drafts[cc] = input.value;
      preview.replaceChildren(...dialLines(input.value, true));
      retranslate(preview);
    });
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
      preview,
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
