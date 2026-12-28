// "Take me back": the traveller's own note of where they sleep, shown large to a driver.
// It lives only in the on-device store (and so in the traveller's own backup file). Never put it in a URL,
// a log, a maps link or an attribute, and keep `data-no-mt` on it so online translation never receives it.
import { store, save } from './state.js';
import { h } from './util.js';
import { openModal } from './ui-widgets.js';

export function takeMeBack(phrase, locale) {
  const overlay = h('div', { class: 'bigphrase', role: 'dialog', 'aria-label': 'Take me back', style: 'align-items: flex-start; overflow-y: auto' });
  const inner = h('div', { class: 'bigphrase-inner', style: 'margin: auto' });
  overlay.append(inner);
  let close = () => overlay.remove();
  const done = () => h('button', { class: 'btn ghost', onclick: () => close() }, 'Close');
  const saved = () => String(store.profile.stay || '').trim();

  const show = () => {
    inner.replaceChildren(
      ...(phrase ? [h('div', { class: 'bp-en' }, phrase.en), h('div', { class: 'bp-roman', lang: locale, 'data-no-mt': '' }, phrase.script)] : []),
      h('h2', { dir: 'auto', 'data-no-mt': '', 'data-no-i18n': '', translate: 'no', style: 'white-space: pre-wrap; overflow-wrap: anywhere; font-size: var(--fs-h1); line-height: 1.35' }, saved()),
      h('div', { class: 'bp-actions' }, [h('button', { class: 'btn ghost', onclick: () => edit() }, 'Edit'), done()]),
    );
  };
  const edit = () => {
    const box = h('textarea', { rows: '4', maxlength: '300', dir: 'auto', style: 'width: 100%; min-width: 280px', spellcheck: 'false', translate: 'no', autocomplete: 'off', 'data-no-mt': '', 'aria-label': 'Name and address of where you sleep' });
    box.value = store.profile.stay || '';
    // Saved on every keystroke: an update reload or a closed app loses nothing.
    box.addEventListener('input', () => { store.profile.stay = box.value; save(); });
    inner.replaceChildren(
      h('h2', {}, 'Name and address of where you sleep'),
      box,
      h('p', { class: 'tiny muted' }, 'Saved on this phone only, and in your own backup file. Clear the box to remove it.'),
      h('div', { class: 'bp-actions' }, [h('button', { class: 'btn', onclick: () => (saved() ? show() : close()) }, 'Done'), done()]),
    );
    import('./i18n.js').then((m) => m.translateTree(inner)).catch(() => {});
  };

  // A tap outside the card closes it.
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  if (saved()) show(); else edit();
  close = openModal(overlay);
}
