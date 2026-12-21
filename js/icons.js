// The app's one line-icon family (docs/PROGRAM.md 5.3 item 5): about fifty Lucide glyphs in one self-hosted sprite,
// icons/ui.svg (ISC licence, icons/LICENSE-lucide.txt; scripts/build-icon-sprite.py builds it). An icon is a <svg
// class="icon"> that references one symbol, so it takes the text colour of every skin and draws at --icon-size with
// --icon-stroke (css/refined.css). Emoji stay only inside content, where they carry meaning.
//
// js/nav-groups.js gives every group and feature an `icon:` id beside its `ic:` emoji; nothing reads it until the
// roll-out (R1 to R3) swaps a screen's chrome over. scripts/check-icons.py keeps every id used here, there and in
// the sprite in step.

const ICON_SPRITE = 'icons/ui.svg';
const NS = 'http://www.w3.org/2000/svg';
const ID = /^[a-z0-9-]+$/;

// The markup for one icon. `cls` adds classes after `icon`. The id is a constant of the app, never user text.
export function iconSVG(id, cls) {
  if (!ID.test(id)) return '';
  return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false">'
    + '<use href="' + ICON_SPRITE + '#' + id + '"/></svg>';
}

// The same icon as a node. It is decorative: the control that holds it carries the accessible name.
export function iconNode(id, cls) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  if (!ID.test(id)) return svg;
  const use = document.createElementNS(NS, 'use');
  use.setAttribute('href', ICON_SPRITE + '#' + id);
  svg.append(use);
  return svg;
}

// Direction B, "cartographic medallions" (MK-D4): a glyph inside a round stamp, ringed and tinted from the section's accent
// (css/refined.css .medal). `glyph` is a sprite id (drawn as an icon) or, for content that carries meaning such as the
// weather condition, an emoji (drawn as text). `size` is 'sm' (headings, chips) or 'lg' (the nine doors). The medallion is
// decorative: the control or heading that holds it carries the name.
export function medalNode(glyph, size, accent) {
  const m = document.createElement('span');
  m.className = 'medal medal-' + (size || 'sm');
  m.setAttribute('aria-hidden', 'true');
  const tint = accent || ICON_ACCENT[glyph];
  if (tint) m.style.setProperty('--medal-accent', tint);
  if (ID.test(glyph)) m.append(iconNode(glyph));
  else m.textContent = glyph;
  return m;
}

// Chrome emoji -> sprite glyph (the subset Home draws; the full table is NAV_ICONS in scripts/build-icon-sprite.py), and the
// accent each glyph takes where its section does not name one. Hues are the SECTION_ACCENT ones of js/main-core.js.
export const EMOJI_ICON = {
  '📅': 'calendar', '💰': 'wallet', '🌤': 'cloud-sun', '🌦': 'cloud-sun', '📔': 'notebook', '💱': 'arrow-left-right', '⭐': 'star',
  '🔍': 'search', '💬': 'message-circle', '📥': 'inbox', '👥': 'users', '🏆': 'trophy', '🛬': 'plane-landing', '🧭': 'compass',
  '🧳': 'luggage', '⚠️': 'triangle-alert', '🚌': 'bus', '📍': 'map-pin',
};
export const ICON_ACCENT = {
  calendar: '#3E7CB1', wallet: '#4C9A6A', 'cloud-sun': '#3FA0C0', notebook: 'var(--role-journal)', 'arrow-left-right': '#4C9A6A',
  star: '#D98A3D', search: '#E0663A', 'message-circle': '#7A5FB0', inbox: '#4C79C0', users: '#4C79C0', trophy: '#B0567F',
  'plane-landing': '#E08A2E', compass: '#2FA0A0', luggage: '#2FA0A0', 'triangle-alert': '#D64545', bus: '#7B5EA7',
  'map-pin': '#1FA98A', clock: '#E08A2E', heart: '#D64545', house: '#E0663A', map: '#6E8FA0', target: '#E0663A',
};
