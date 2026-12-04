// T2: the border crossings the route planner must leave out. This is a mirror of the closed rows
// in js/data/borders.js (which stays the source of truth and is lazy); the planner builds its graph
// before that file loads, so it reads this small eager copy. scripts/check-border-status.py fails if
// the two disagree. A route edge names its crossing with `"crossing": "<id>"`.
export const CLOSED_CROSSINGS = {
  'x-th-kh-poipet': { name: 'Aranyaprathet – Poipet', source: 'https://travel.gc.ca/destinations/cambodia', checked: '2026-12-04' },
  'x-th-kh-hat-lek': { name: 'Hat Lek – Cham Yeam', source: 'https://travel.gc.ca/destinations/cambodia', checked: '2026-12-04' },
  'x-th-kh-chong-chom': { name: 'Chong Chom – O Smach', source: 'https://travel.gc.ca/destinations/cambodia', checked: '2026-12-04' },
  'x-th-kh-ban-pakard': { name: 'Ban Pakard – Psar Pruhm', source: 'https://travel.gc.ca/destinations/cambodia', checked: '2026-12-04' },
  'x-th-kh-chong-sa-ngam': { name: 'Chong Sa-Ngam – Choam', source: 'https://travel.gc.ca/destinations/cambodia', checked: '2026-12-04' },
};
