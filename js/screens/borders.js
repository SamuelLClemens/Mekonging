// Borders (#crossings): open land, bridge and river crossings, with the freshness badge.
import { dateLocale } from '../i18n.js';
import { h } from '../util.js';
import { screenHint } from '../ui-widgets.js';
import { sourcesNote } from '../render-utils.js';
import { COUNTRIES } from '../data/regions.js';
import { getVisa, CROSSINGS } from '../lazy-data.js';
import { factFooter } from '../fact-fresh.js';
import { freshnessLine, go, mount, topbar } from '../main.js';

export function crossingsScreen() {
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Borders', '#places'));
  wrap.append(screenHint('Open land, bridge and river crossings used by foreign travellers. Hours and visa rules change often and vary by nationality — treat these as guidance and confirm with official sources before you travel.'));
  // Freshness badge: the oldest "verified" date across all crossings, so the whole set is
  // judged by its weakest link. Quiet ✓ while under ~6 months old, a prominent ⚠ nudge once
  // it ages. Re-checked on every open (self-updating age, server-free).
  {
    const dates = CROSSINGS.map((x) => x.verified).filter(Boolean).sort();
    const oldest = dates[0];
    if (oldest) {
      const d = new Date(oldest + '-01T00:00:00');
      const label = isNaN(d.getTime()) ? oldest : d.toLocaleDateString(dateLocale(), { month: 'long', year: 'numeric' });
      const fresh = freshnessLine(oldest, 'Border crossing details', 183, label);
      if (fresh) wrap.append(fresh);
    }
    wrap.append(factFooter('borders', oldest));
  }
  // Per-country entry/visa guides (visa type, official portal, land-border tips, overstay).
  wrap.append(h('div', { class: 'chips', style: 'margin: var(--sp-0h) 0 var(--sp-1)' }, COUNTRIES.filter((c) => getVisa(c.id)).map((c) =>
    // Three nodes, so the country name and "entry" are each a key (F5e); one template literal could not be.
    h('button', { class: 'chip', onclick: () => go(`#visa-${c.id}`) }, [`🛂 ${c.flag} `, h('span', {}, c.name), ' entry']))));
  const groups = {};
  CROSSINGS.forEach((x) => { (groups[x.pair] = groups[x.pair] || []).push(x); });
  Object.keys(groups).forEach((pair) => {
    wrap.append(h('h2', { style: 'margin: var(--sp-4) 0 var(--sp-1h)' }, pair));
    groups[pair].forEach((x) => {
      const card = h('div', { class: 'card' }, [
        h('div', { class: 'row-between' }, [h('strong', {}, x.name), h('span', { class: 'cat-tag' }, x.type)]),
        x.status === 'closed' || x.status === 'restricted' || x.status === 'open'
          ? h(x.status === 'open' ? 'p' : 'div', { class: x.status === 'open' ? 'muted' : 'warn-note', style: 'margin: var(--sp-1) 0' }, [`${{ open: 'Open', restricted: 'Restricted', closed: 'Closed to travellers' }[x.status]} · as of ${x.statusChecked}. `,
            h('a', { href: x.statusSource, target: '_blank', rel: 'noopener' }, 'Source ↗')])
          : h('p', { class: 'muted tiny', style: 'margin: var(--sp-1) 0' }, 'Status not confirmed. Check with immigration before you go.'),
        h('p', { class: 'muted', style: 'margin: var(--sp-1) 0' }, `${x.a.town} ↔ ${x.b.town}`),
        h('p', {}, [h('strong', {}, 'Hours: '), x.hours]),
        x.hoursNote ? h('p', { class: 'muted tiny' }, x.hoursNote) : null,
        x.visa ? h('p', {}, [h('strong', {}, 'Visa: '), x.visa]) : null,
        x.laoVisa ? h('p', {}, x.laoVisa) : null,
        x.notes ? h('p', { class: 'muted' }, x.notes) : null,
        x.scam ? h('div', { class: 'warn-note' }, `⚠ ${x.scam}`) : null,
        x.coords ? h('a', { class: 'btn ghost block btn-spaced', href: `https://www.google.com/maps/search/?api=1&query=${x.coords.lat},${x.coords.lng}`, target: '_blank', rel: 'noopener' }, 'Open in Maps') : null,
      ]);
      if (x.sources && x.sources.length) card.append(sourcesNote(x.sources, x.verified));
      wrap.append(card);
    });
  });
  mount(wrap, true);
}
