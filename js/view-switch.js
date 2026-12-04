// The one switch inside the merged Places tab (S10, D-01): Near me (today's Places, the tab's
// landing view) and By country (the old Explore overview). Two chips, one of them pressed.
// Both routes keep their old hashes (#places, #explore), so saved links and the Home Screen
// icon land where they always did.
import { h } from './util.js';
import { go } from './main.js';

export function viewSwitch(active) {
  const chip = (id, label, hash) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': id === active ? 'true' : 'false',
    onclick: () => { if (id !== active) go(hash); },
  }, label);
  return h('div', { class: 'chips view-switch', role: 'group', 'aria-label': 'Places view' }, [
    chip('near', 'Near me', '#places'),
    chip('country', 'By country', '#explore'),
  ]);
}
