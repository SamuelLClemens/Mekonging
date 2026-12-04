// Prices (#prices), moved out of main.js unchanged.
import { getActiveCountry, setActiveCountry } from '../app-state.js';
import { h } from '../util.js';
import { sourcesNote } from '../render-utils.js';
import { getCountry } from '../data/regions.js';
import { ESSENTIALS } from '../data/essentials.js';
import { factFooter } from '../fact-fresh.js';
import { countryChips, countryContextLine, freshnessLine, fxConverterControl, go, homeCurrency, mount, priceLine, topbar } from '../main.js';

// ---- PRICES -----------------------------------------------------------------
export function pricesScreen(countryId) {
  if (countryId) setActiveCountry(countryId);
  const wrap = h('div', { class: 'screen' });
  // Heading stays "Fair prices" (proven single-line at 375px) even though the Explore tile now
  // reads "Money & prices" — "Money & prices" measured 3 lines here (task #176's regression
  // threshold), and the converter card immediately below already makes the currency half obvious.
  wrap.append(topbar('Fair prices', getCountry(getActiveCountry()) ? `#country-${getActiveCountry()}` : '#home'));
  wrap.append(countryContextLine(getActiveCountry()));
  wrap.append(countryChips((id) => go(`#prices-${id}`)));

  const country = getCountry(getActiveCountry());
  // Live converter — merged in from the old standalone "Currency" Explore tile (now one
  // combined destination). The fuller currency screen (#currency: quick-reference table,
  // cash-swap link, manual refresh) stays reachable from here and from Home Tools.
  if (country) {
    wrap.append(h('div', { class: 'card' }, [
      h('h2', { style: 'margin: 0 0 var(--sp-2)' }, `💱 ${homeCurrency()} → ${country.currency}`),
      fxConverterControl(homeCurrency(), country.currency, { compact: true }),
      h('button', { class: 'btn ghost block btn-spaced', onclick: () => go('#currency') }, 'More currency tools →'),
    ]));
  }
  wrap.append(h('h2', { class: 'cat-title', style: 'margin-top: var(--sp-4)' }, '🏷 Fair prices'));

  const data = country && country.prices;
  if (!data) {
    wrap.append(h('p', { class: 'empty' }, `${country ? country.name : 'This country'} prices are coming soon. Thailand is fully covered in this build.`));
    mount(wrap, '#prices'); return;
  }
  wrap.append(h('div', { class: 'banner' }, data.disclaimer));
  const priceRow = (it) => h('div', { class: 'price-item' }, [
    h('div', { class: 'row-between' }, [
      h('strong', {}, it.label),
      h('span', { class: 'fair' }, `${priceLine(it.fair.low, it.fair.high, data.currency)}`),
    ]),
    h('div', { class: 'muted' }, `${it.unit}${it.notes ? ' · ' + it.notes : ''}`),
    it.scamNote ? h('div', { class: 'scam' }, `⚠ ${it.scamNote}`) : null,
    it.betterOption ? h('div', { class: 'better' }, `✓ Better: ${it.betterOption}`) : null,
  ]);
  // Everyday costs first; the full price sheet is one tap away rather than a long scroll.
  const ESSENTIALS = 8;
  const lead = data.items.slice(0, ESSENTIALS), extra = data.items.slice(ESSENTIALS);
  const card = h('div', { class: 'card' });
  lead.forEach((it) => card.append(priceRow(it)));
  wrap.append(card);
  if (extra.length) {
    const moreCard = h('div', { class: 'card' });
    extra.forEach((it) => moreCard.append(priceRow(it)));
    wrap.append(h('details', { class: 'filters-collapse' }, [
      h('summary', {}, `All ${data.items.length} everyday prices · ${extra.length} more`),
      moreCard,
    ]));
  }
  const priceFresh = freshnessLine(data.verified, 'Prices', 365);
  if (priceFresh) wrap.append(priceFresh);
  wrap.append(factFooter(`prices_${countryId || getActiveCountry()}`, data.verified));
  wrap.append(sourcesNote(data.sources, data.verified));
  mount(wrap, '#prices');
}
