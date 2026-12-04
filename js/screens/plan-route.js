// Route planner (#route), moved out of main.js unchanged.
import { planTarget } from '../plan-state.js';
import { getLastFix } from '../state.js';
import { getActiveCountry } from '../app-state.js';
import { h } from '../util.js';
import { field, selectEl, screenHint } from '../ui-widgets.js';
import { routeNodes, planRoutes, nearestRouteNode, closedLegNotice } from '../journey.js';
import { CAPITAL, go, mount, planCard, topbar, twelveGoUrl } from '../main.js';

export function planRouteScreen() {
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Journey planner', '#home'));
  wrap.append(screenHint('Chain buses, trains, boats and flights across Thailand, Laos, Cambodia and Vietnam — including overland border crossings. Times and fares are guidance and work offline.'));

  const nodes = routeNodes();
  const opts = [['', 'Choose…'], ...nodes.map((n) => [n, n])];
  if (!planFrom) {
    const near = nearestRouteNode(getLastFix());
    if (near) planFrom = near;
    else { const cap = CAPITAL[getActiveCountry()]; if (cap && nodes.includes(cap)) planFrom = cap; }
  }

  const results = h('div', { class: 'plan-results' });
  const fromSel = selectEl(opts, planFrom, (v) => { planFrom = v; renderResults(); });
  const toSel = selectEl(opts, planTarget.to, (v) => { planTarget.to = v; renderResults(); });
  const swap = h('button', { class: 'btn ghost swap-btn', 'aria-label': 'Swap start and destination', title: 'Swap', onclick: () => {
    const t = planFrom; planFrom = planTarget.to; planTarget.to = t;
    fromSel.value = planFrom; toSel.value = planTarget.to; renderResults();
  } }, '⇅ Swap');

  wrap.append(h('div', { class: 'card plan-picker' }, [
    h('label', { class: 'plan-field' }, [h('span', { class: 'lbl' }, 'From'), fromSel]),
    h('div', { style: 'text-align:center' }, swap),
    h('label', { class: 'plan-field' }, [h('span', { class: 'lbl' }, 'To'), toSel]),
  ]));
  wrap.append(results);

  function renderResults() {
    results.innerHTML = '';
    if (!planFrom || !planTarget.to) { results.append(h('p', { class: 'muted' }, 'Choose where you are and where you want to go.')); return; }
    if (planFrom === planTarget.to) { results.append(h('p', { class: 'muted' }, 'Choose two different places.')); return; }
    const plans = planRoutes(planFrom, planTarget.to);
    if (!plans.length) {
      results.append(h('div', { class: 'card' }, [
        h('p', { style: 'margin-top: 0' }, `No bundled overland route between ${planFrom} and ${planTarget.to} yet.`),
        ...closedLegNotice(planFrom, planTarget.to).map((c) => h('div', { class: 'warn-note' }, [
          `The ${c.name} land crossing is closed to travellers (as of ${c.checked}), so the planner leaves it out. Source: `,
          h('a', { href: c.source, target: '_blank', rel: 'noopener' }, 'official travel advice'), '.'])),
        h('p', { class: 'muted' }, 'Try planning via a major hub (Bangkok, Vientiane, Phnom Penh or Hanoi), or check live options:'),
        h('a', { class: 'btn ghost block', href: twelveGoUrl(planFrom, planTarget.to), target: '_blank', rel: 'noopener' }, 'Search 12Go for this trip ↗'),
      ]));
      return;
    }
    plans.forEach((pl, i) => results.append(planCard(pl, i === 0)));
    results.append(h('p', { class: 'disclaimer' }, 'Routes are chained from guidance data and change with season and operator. Confirm each leg before travelling.'));
  }
  renderResults();
  mount(wrap, '#home');
}
let planFrom = '';
