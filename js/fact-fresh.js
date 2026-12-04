// T1: the footer under every stale-prone fact card (visa, border, arrival, transport, price).
// It says when the card's data was last checked and links to the feedback form with the card's id.
// The id is `<kind>_<country or all>` (underscores only: the router splits a hash on dashes).
// A card whose data carries no check date says so plainly, never a guessed one.
import { h } from './util.js';

export function factFooter(id, checked) {
  const said = checked ? `Checked ${checked}` : 'Check date not recorded';
  return h('div', { class: 'fact-fresh' }, [
    h('span', { class: 'muted' }, said),
    h('a', { class: 'btn ghost', href: `#feedback-fact_${id}` }, 'Report a correction'),
  ]);
}

// feedbackScreen reads this: `fact_visa_th` -> 'visa_th', anything else -> null.
export function factIdFromArg(arg) {
  const m = /^fact_([a-z0-9_]+)$/.exec(String(arg || ''));
  return m ? m[1] : null;
}
