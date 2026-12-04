// Currency converter (#currency), moved out of main.js unchanged.
import { getActiveCountry } from '../app-state.js';
import { h, money } from '../util.js';
import { refreshRates, convert, currencyFlag, currencySymbol } from '../currency.js';
import { getCountry } from '../data/regions.js';
import { focusSpot, fxConverterControl, go, homeCurrency, mount, topbar } from '../main.js';

export function currencyScreen() {
  // focusSpot(), not the last-viewed Explore tab — "the country the traveller is in or headed
  // to," same resolver Places/Weather/Budget already anchor on, so this default is right even
  // if the last country tab they browsed was a different one.
  const fc = focusSpot().spot.country || getActiveCountry();
  const c = getCountry(fc);
  const local = c ? c.currency : 'THB';
  const home = homeCurrency();
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Currency', '#home'));
  wrap.append(h('div', { class: 'card' }, [fxConverterControl(home, local)]));

  const quick = h('div', { class: 'card' }, [
    h('h2', {}, `Quick guide: ${currencyFlag(home)} ${currencySymbol(home) || home} → ${currencyFlag(local)} ${currencySymbol(local) || local}`),
  ]);
  [1, 5, 10, 20, 50, 100].forEach((n) => {
    const r = convert(n, home, local);
    quick.append(h('div', { class: 'price-item row-between' }, [
      h('span', {}, money(n, home)),
      h('strong', { class: 'fair' }, r == null ? '—' : money(r, local)),
    ]));
  });
  wrap.append(quick);

  wrap.append(h('button', { class: 'btn ghost block', onclick: () => go('#market-cash') }, '🤝 Swap cash with a traveller (no fees)'));
  wrap.append(h('button', { class: 'btn block', onclick: async () => { await refreshRates(); go('#currency'); } }, 'Refresh rates (needs internet)'));
  wrap.append(h('p', { class: 'disclaimer' }, 'Indicative mid-market values for guidance; money changers and cards apply their own spread.'));
  mount(wrap, '#home');
}
