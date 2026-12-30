// The "A new version is ready." toast, moved out of js/main.js (2026-12-04 audit, F-31).
//
// Two things changed with the move.
//
// 1. Refresh used to call a bare location.reload(). The toast appears when the new worker is
//    INSTALLED, which is before it has activated, so a quick tap reloaded into the old worker:
//    the page came back on the old js/main.js, and the worker's reconcile() then deleted that
//    file from the cache underneath it. Measured: version unchanged after the tap, and every
//    route failed offline afterwards. refreshApp() waits for the waiting worker to activate
//    before it reloads, so one tap lands on the new release.
//
// 2. The toast never reloads on its own (that rule is older than this file), but a tap on
//    Refresh while a form holds typed text still threw the text away. A field the traveller has
//    typed in during this page's life now makes the first tap a warning and the second the
//    reload.
import { h } from './util.js';
import { refreshApp } from './refresh-app.js';

// Fields the traveller typed in since the page loaded. A value the app filled in itself (a
// saved name, a prefilled form) fires no `input` event, so it does not count until it is edited.
const edited = new WeakSet();
const TEXT_TYPES = new Set(['', 'text', 'email', 'tel', 'url']);

function isTextField(el) {
  if (!el || !el.tagName) return false;
  if (el.tagName === 'TEXTAREA') return true;
  if (el.tagName !== 'INPUT') return false;
  if (el.hasAttribute('data-keep')) return true;   // a typed amount that is part of an entry
  if (!TEXT_TYPES.has((el.getAttribute('type') || '').toLowerCase())) return false;
  // A search box or an amount is a query, not something to lose.
  const mode = (el.getAttribute('inputmode') || '').toLowerCase();
  return mode !== 'search' && mode !== 'numeric' && mode !== 'decimal';
}

if (typeof document !== 'undefined') {
  document.addEventListener('input', (e) => { if (isTextField(e.target)) edited.add(e.target); }, true);
}

// True while a field that was typed in is still on screen and still holds text.
export function hasUnsavedText(root = document) {
  if (root.querySelector('[data-unsaved]')) return true;   // a form holding a picked photo or a recording
  for (const el of root.querySelectorAll('textarea, input')) {
    if (edited.has(el) && !el.disabled && !el.readOnly && el.value.trim()) return true;
  }
  return false;
}

// Dismissing means "not now", not "never": an installed app can stay resident for days, so the
// offer returns after a cooling-off period.
const REOFFER_MS = 30 * 60 * 1000;
let shown = false;

export function showUpdateToast() {
  if (shown) return;
  shown = true;
  let warned = false;
  let busy = false;
  const dismiss = () => {
    toast.remove();
    setTimeout(() => { shown = false; }, REOFFER_MS);
  };
  const refresh = () => {
    if (busy) return;
    if (!warned && hasUnsavedText()) {
      warned = true;
      // A new node, not a text change: js/i18n.js translates nodes as they are added.
      const warning = h('span', {}, 'You have unsaved text. Tap Refresh again to reload.');
      label.replaceWith(warning);
      label = warning;
      return;
    }
    busy = true;
    button.setAttribute('aria-busy', 'true');
    refreshApp();
  };
  let label = h('span', {}, 'A new version is ready.');
  const button = h('button', { class: 'update-toast-btn', onclick: refresh }, 'Refresh');
  const toast = h('div', { class: 'update-toast', role: 'status' }, [
    label,
    button,
    h('button', { class: 'update-toast-x', 'aria-label': 'Dismiss', onclick: dismiss }, '✕'),
  ]);
  document.body.append(toast);
}
