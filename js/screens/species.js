// One species page (#species), moved out of main.js unchanged.
import { h } from '../util.js';
import { photoBlock } from '../render-utils.js';
import { say, canSay } from '../tts.js';
import { SOUNDS } from '../lazy-data.js';
import { NATURE_GROUPS, getSpecies, hasCall, idPinButton, imageSearch, isNatureLoaded, loadNature, mount, playCall, render, topbar } from '../main.js';

export function speciesScreen(id) {
  // A direct deep link (a pinned item, a shared hash) can reach this screen before the
  // traveller has ever opened Identify/Sounds/Dangerous this session — getSpecies(id)
  // would otherwise return null exactly as it would for a genuinely unknown id, wrongly
  // reporting "Not found." while nature.js is still loading. Distinguish the two and
  // redraw (via the router, safe even if the traveller has since navigated elsewhere)
  // once the module resolves — see loadNature() near the top of this file.
  if (!isNatureLoaded()) {
    loadNature().then(render, render);
    const wrap = h('div', { class: 'screen' });
    wrap.append(topbar('Species', '#nature'));
    wrap.append(h('p', { class: 'empty' }, 'Loading the wildlife guide…'));
    mount(wrap, '#home');
    return;
  }
  const s = getSpecies(id);
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar(s ? s.commonName : 'Species', '#nature'));
  if (!s) { wrap.append(h('p', { class: 'empty' }, 'Not found.')); mount(wrap, '#home'); return; }
  const g = NATURE_GROUPS.find((x) => x.id === s.group);
  const card = h('div', { class: 'card' }, [
    h('div', { class: 'species-head' }, [
      h('span', { class: 'species-emoji big' }, s.emoji || (g && g.emoji) || '🔎'),
      h('div', {}, [h('h2', {}, s.commonName), s.sciName ? h('div', { class: 'sci' }, s.sciName) : null,
        g ? h('span', { class: 'cat-tag' }, g.label) : null]),
    ]),
    s.dangerous ? h('div', { class: 'warn-note' }, s.dangerNote || 'Potentially dangerous — keep your distance.') : null,
    photoBlock(s, s.commonName),
    s.blurb ? h('p', {}, s.blurb) : null,
  ]);
  if (s.idTips) card.append(h('h3', {}, 'How to identify'), h('p', {}, s.idTips));
  if (s.habitat) card.append(h('h3', {}, 'Habitat'), h('p', {}, s.habitat));
  if (s.where) card.append(h('h3', {}, 'Where you might see it'), h('p', {}, s.where));
  // A dangerNote on a species that is NOT flagged dangerous is a "worth knowing" caution
  // rather than a warning — falling coconuts, a bodhi tree you must not cut, raw taro's
  // oxalate crystals, the straw-mushroom/death-cap confusion. These used to be written and
  // then silently dropped: the warn-note above renders only when `dangerous` is true, so 15
  // existing records carried advice the app never showed anyone. Shown here in the calmer
  // list-note style so a genuine hazard still reads differently from a useful heads-up.
  if (!s.dangerous && s.dangerNote) card.append(h('h3', {}, 'Worth knowing'), h('div', { class: 'list-note' }, s.dangerNote));
  const sLangs = [['th', '🇹🇭', 'th-TH'], ['vi', '🇻🇳', 'vi-VN'], ['km', '🇰🇭', 'km-KH'], ['lo', '🇱🇦', 'lo-LA']];
  if (s.names && sLangs.some(([k]) => s.names[k])) {
    card.append(h('h3', {}, 'Local names (tap 🔊 to hear)'));
    card.append(h('div', { style: 'display:flex;flex-wrap:wrap;gap: var(--sp-1h);margin: var(--sp-1) 0' },
      sLangs.filter(([k]) => s.names[k]).map(([k, flag, loc]) => (canSay(loc)
        ? h('button', { class: 'cat-tag', style: 'cursor:pointer;border:none', onclick: () => say(s.names[k], loc) }, `${flag} ${s.names[k]} 🔊`)
        : h('span', { class: 'cat-tag' }, `${flag} ${s.names[k]}`)))));
  } else if (s.localNames && s.localNames.length) {
    card.append(h('p', { class: 'muted' }, `Local names: ${s.localNames.join(', ')}`));
  }
  if (hasCall(s)) { card.append(h('h3', {}, 'Its call')); card.append(callControl(s)); }
  wrap.append(card);
  wrap.append(idPinButton('species', s.id));
  wrap.append(h('a', { class: 'btn block', href: imageSearch(`${s.commonName} ${s.sciName || ''}`), target: '_blank', rel: 'noopener' }, 'Search photos to confirm ↗'));
  mount(wrap, '#home');
}
function callControl(s, label) {
  const status = h('div', { class: 'muted', style: 'font-size:13px;margin-top: var(--sp-1)' });
  const btn = h('button', { class: 'btn ghost', onclick: () => playCall(s, btn, status) }, label || '🔊 Hear its call');
  // The recordist, licence and source of the bundled clip, visible before it is played (MK-W1).
  const reg = SOUNDS[s.id];
  const credit = reg && reg.credit ? h('p', { class: 'muted tiny', style: 'margin: var(--sp-1) 0 0' }, [h('span', {}, 'Recording credit:'), ' ', reg.credit]) : null;
  return h('div', {}, [btn, credit, status]);
}
