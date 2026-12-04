// My identified species (#identified), moved out of main.js unchanged.
import { h } from '../util.js';
import { screenHint } from '../ui-widgets.js';
import { ICON, ID_TYPES, idAllTags, idEditKey, idMetaGet, idPinKey, idPinList, idSavedRow, mount, ownTitle, render, sectionTile, topbar } from '../main.js';

export function myIdentifierScreen() {
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar(ownTitle('identifier', 'My identifier'), '#me'));
  const list = idPinList();
  const exploreTiles = [
    { ic: ICON.bowl, t: 'Food', d: 'Street dishes', hash: '#food' },
    { ic: ICON.fruit, t: 'Produce', d: 'Fruit, veg & herbs', hash: '#produce' },
    { ic: ICON.leaf, t: 'Nature', d: 'Birds, plants, calls', hash: '#nature' },
    { ic: ICON.alert, t: 'Dangerous', d: 'Know the risks', hash: '#danger' },
  ];
  if (!list.length) {
    wrap.append(h('div', { class: 'card' }, [
      h('strong', {}, '🔎 Your personal identifier'),
      h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0 var(--sp-3)' },
        'Save any dish, fruit, or animal you identify and it collects here — offline, on your device. Tap ☆ on any item in the identify tools, or ★ Save on its page. Nothing saved yet — start with a tool below.'),
      h('div', { class: 'grid' }, exploreTiles.map(sectionTile)),
    ]));
    mount(wrap, '#me');
    return;
  }
  wrap.append(screenHint(
    'Everything you saved from the identify tools, kept on your device. Tap to reopen; use ✎ to file items into your own categories and add notes, and ↑ ↓ to reorder.'));

  // Datalist of the categories already in use, so adding a tag can reuse them.
  wrap.append(h('datalist', { id: 'id-tags-datalist' }, idAllTags().map((t) => h('option', { value: t }))));

  const modes = [{ id: 'type', label: 'By type' }, { id: 'tag', label: 'By category' }];
  wrap.append(h('div', { class: 'chips id-viewtoggle' }, modes.map((m) =>
    h('button', { class: 'chip', 'aria-pressed': idViewMode === m.id ? 'true' : 'false',
      onclick: () => { if (idViewMode !== m.id) { idViewMode = m.id; idEditKey = null; render(); } } }, m.label))));

  if (idViewMode === 'type') {
    Object.keys(ID_TYPES).forEach((type) => {
      const spec = ID_TYPES[type];
      const items = list
        .filter((k) => k.slice(0, type.length + 1) === type + ':')
        .map((k) => spec.get(k.slice(type.length + 1)))
        .filter(Boolean);
      if (!items.length) return;
      const groupKeys = items.map((o) => idPinKey(type, o.id));
      const card = h('div', { class: 'card', style: 'margin-bottom: var(--sp-3)' }, [
        h('h3', {}, `${spec.emoji} ${spec.label} · ${items.length}`),
      ]);
      items.forEach((o) => card.append(idSavedRow(type, spec, o, groupKeys)));
      wrap.append(card);
    });
  } else {
    const cats = idAllTags();
    if (!cats.length) {
      wrap.append(h('div', { class: 'card' }, [
        h('p', { class: 'muted', style: 'margin: 0' }, 'No categories yet. Switch to “By type”, tap ✎ on any item, and add a tag — your categories appear here.'),
      ]));
    }
    const resolve = (k) => { const type = k.slice(0, k.indexOf(':')); const spec = ID_TYPES[type]; const o = spec && spec.get(k.slice(type.length + 1)); return o ? { type, spec, o, key: k } : null; };
    const groups = cats.map((tag) => ({ tag, keys: list.filter((k) => idMetaGet(k).tags.some((t) => t.toLowerCase() === tag.toLowerCase())) }));
    const untagged = list.filter((k) => !idMetaGet(k).tags.length);
    if (untagged.length) groups.push({ tag: null, keys: untagged });
    groups.forEach(({ tag, keys }) => {
      const resolved = keys.map(resolve).filter(Boolean);
      if (!resolved.length) return;
      const groupKeys = resolved.map((r) => r.key);
      const header = tag ? `🏷 ${tag} · ${resolved.length}` : `• Untagged · ${resolved.length}`;
      const card = h('div', { class: 'card', style: 'margin-bottom: var(--sp-3)' }, [h('h3', {}, header)]);
      resolved.forEach((r) => card.append(idSavedRow(r.type, r.spec, r.o, groupKeys)));
      wrap.append(card);
    });
  }

  wrap.append(h('h2', { class: 'home-section' }, 'Identify more'));
  wrap.append(h('div', { class: 'grid' }, exploreTiles.map(sectionTile)));
  mount(wrap, '#me');
}
let idViewMode = 'type';
