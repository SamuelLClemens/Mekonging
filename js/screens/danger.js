// Dangerous animals (#danger), moved out of main.js unchanged.
import { formatMonths } from '../place-ui.js';
import { h } from '../util.js';
import { sourcesNote } from '../render-utils.js';
import { screenHint } from '../ui-widgets.js';
import { DANGER_SOURCES, MOSQUITO_PEAK, MOSQUITO_SOURCES, allSpecies, go, idCountryFilter, idCountryPicker, isNatureLoaded, loadNature, mount, render, speciesCard, topbar } from '../main.js';

export function dangerScreen() {
  const wrap = h('div', { class: 'screen' });
  // "Dangerous" matches what every chip/link pointing here already calls this screen
  // (Home/Explore's "⚠️ Dangerous" chip, the "🩹 Health & hazards" and "Sting & marine first
  // aid" buttons elsewhere) — the old title was the only place still saying something else,
  // and at 25 characters it was also the worst of the topbar 3-line-wrap family (4 lines here).
  wrap.append(topbar('Dangerous', '#sos'));
  wrap.append(screenHint('Know what to avoid and what to do. Tap any animal for a photo, how to identify it, and first aid if you are bitten or stung. If in doubt, keep your distance and get to a hospital.'));
  // Scoped by country like the rest of Identify. This is the screen where it matters most:
  // in Laos the whole "In the sea" section is gone, because Laos has no sea — a traveller in
  // Vientiane was reading box-jellyfish first aid. `render` re-runs the router, which rebuilds
  // this screen from the new choice; the screen holds no other state to preserve.
  wrap.append(idCountryPicker(render));
  const list = allSpecies({ cc: idCountryFilter() }).filter((s) => s.dangerous);
  const groups = [
    { label: '🐍 Snakes', match: (s) => /cobra|krait|viper|python|snake/i.test(s.commonName) },
    // `marine`, not a substring of the common name. The old regex tested for "ray", which
    // filed the GIANT FRESHWATER STINGRAY — a Mekong river fish — under "In the sea", and
    // caught "Giant Moray" only by luck. In Laos, which has no coast, that river ray was the
    // single entry under a heading reading "In the sea". The flag is on the records.
    { label: '🌊 In the sea', match: (s) => !!s.marine },
    { label: '🦂 Scorpions & centipedes', match: (s) => /scorpion|centipede/i.test(s.commonName) },
    { label: '🐒 Larger animals', match: (s) => /macaque|elephant|boar|dog|buffalo/i.test(s.commonName) },
  ];
  const shown = new Set();
  groups.forEach((g) => {
    const items = list.filter((s) => g.match(s) && !shown.has(s.id));
    if (!items.length) return;
    items.forEach((s) => shown.add(s.id));
    wrap.append(h('h2', { class: 'home-section' }, g.label));
    items.forEach((s) => wrap.append(speciesCard(s)));
  });
  const rest = list.filter((s) => !shown.has(s.id));
  if (rest.length) { wrap.append(h('h2', { class: 'home-section' }, '⚠️ Other hazards')); rest.forEach((s) => wrap.append(speciesCard(s))); }
  if (!list.length) {
    wrap.append(h('p', { class: 'empty' }, allSpecies().length
      // Not a loading state: the data is here and this country simply has none of it. Only
      // reachable if a future country tag excludes every dangerous record, but an "is still
      // downloading" message would be a lie in that case and travellers act on this screen.
      ? 'Nothing flagged dangerous for this country. Switch to all four countries above to see the region’s full list.'
      : 'The wildlife library is still downloading — reconnect once to fetch it.'));
  }
  wrap.append(sourcesNote(DANGER_SOURCES, 'July 2026'));
  wrap.append(h('p', { class: 'disclaimer' }, 'Most animals leave you alone if you leave them alone. Wear shoes at night, do not reach into holes or thick leaf litter, and never handle or corner wildlife.'));
  // Mosquitoes & dengue — moved to the end of this screen per direct request (was the
  // lead card). It carries its own sources note and disclaimer already, so it reads as a
  // self-contained closing section rather than needing to borrow the wildlife groups'.
  // Not gated on nature.js at all (it needs none of that data), so this safety content
  // renders immediately regardless of whether the wildlife list below it is still loading.
  wrap.append(mosquitoCard());
  // The wildlife-danger list above depends on nature.js — trigger the load (see
  // loadNature() near the top of this file) and redraw via the router once it resolves
  // (safe even if the traveller has since navigated elsewhere) so the "still downloading"
  // message above never lingers once the data actually lands.
  if (!isNatureLoaded()) { loadNature().then(render, render); }
  mount(wrap, '#sos');
}
function mosquitoCard() {
  const m = new Date().getMonth() + 1;
  const hot = Object.keys(MOSQUITO_PEAK).filter((cc) => MOSQUITO_PEAK[cc].includes(m)).map((cc) => MOSQUITO_NAME[cc]);
  const card = h('div', { class: 'card mosquito-card' }, [h('h2', {}, '🦟 Mosquitoes & dengue')]);
  card.append(h('p', {}, 'Dengue fever is the most common serious mosquito-borne illness across all four countries. It is spread by day-biting Aedes mosquitoes and rises sharply in the rainy season.'));
  card.append(h('p', { class: hot.length ? 'mkt-status off' : 'mkt-status on' },
    hot.length ? `⚠️ Dengue risk is elevated this month in: ${hot.join(', ')}` : 'Lower-risk month across the region — but dengue occurs year-round, so keep up prevention.'));
  card.append(h('h3', {}, 'When it peaks'));
  Object.keys(MOSQUITO_PEAK).forEach((cc) => {
    const on = MOSQUITO_PEAK[cc].includes(m);
    card.append(h('div', { class: 'list-note' }, `${MOSQUITO_NAME[cc]}: peak ${formatMonths(MOSQUITO_PEAK[cc])}${on ? ' · elevated now' : ''}`));
  });
  card.append(h('h3', {}, 'Protect yourself'));
  MOSQUITO_PREVENT.forEach((t) => card.append(h('div', { class: 'list-note' }, t)));
  card.append(h('h3', {}, 'Other mosquito-borne illness'));
  card.append(h('div', { class: 'list-note' }, 'Malaria is a risk mainly in rural, forested and some border areas (not the big cities), spread by night-biting mosquitoes — ask a travel clinic about prophylaxis for those regions.'));
  card.append(h('div', { class: 'list-note' }, 'Japanese encephalitis (rural rice-farming areas in the wet season) and Zika are also present; consider vaccination for long or rural stays, and pregnant travellers should seek specific advice.'));
  card.append(sourcesNote(MOSQUITO_SOURCES, 'July 2026'));
  card.append(h('p', { class: 'muted small' }, 'Seasonal guidance only — there is no reliable real-time case feed here. Check your government travel-health advisory and a travel clinic before you go.'));
  return card;
}
const MOSQUITO_NAME = { th: 'Thailand', vi: 'Vietnam', kh: 'Cambodia', la: 'Laos' };
const MOSQUITO_PREVENT = [
  'Use a repellent with DEET (20-30%) or picaridin on exposed skin and reapply — the Aedes mosquitoes that carry dengue bite by DAY, peaking in early morning and late afternoon.',
  'Cover up at dawn and dusk with loose long sleeves and trousers, and sleep with air-conditioning, window screens or a net.',
  'Tip out or cover any standing water where you are staying (buckets, plant saucers, old tyres) — that is where these mosquitoes breed.',
  'See a doctor for any high fever, severe headache or aching joints during or after your trip. Dengue needs rest, fluids and monitoring; avoid aspirin and ibuprofen, and get urgent care for warning signs such as bleeding, severe abdominal pain or persistent vomiting.',
];
