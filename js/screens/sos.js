// Emergency (#sos), moved out of main.js unchanged.
import { store, save, getLastFix, isFixOld } from '../state.js';
import { getActiveCountry, setActiveCountry } from '../app-state.js';
import { retranslate } from '../i18n.js';
import { emergencyLocationNote } from '../fix-age.js';
import { freshen } from '../fix-refresh.js';
import { HOSP_TAG, EMERGENCIES, EMBASSY } from '../data/emergency.js';
import { EMERGENCY_NUMBERS } from '../data/emergency-numbers.js';
import { fixSureness, farCard, outsideScreen } from './emergency-outside.js';
import { numberRow, embassyParts } from './sos-numbers.js';
import { loadHospitals, isHospitalsLoaded, sosCare } from '../data/hospitals.js';
import { loadIslands, islandsLoaded, sameLand } from '../data/islands.js';
import { showBigPhrase } from '../phrase-ui.js';
import { takeMeBack } from '../take-me-back.js';
import { h } from '../util.js';
import { sourcesNote } from '../render-utils.js';
import { readAloudBar, infoTip } from '../ui-widgets.js';
import { speak, hasVoiceFor, say } from '../tts.js';
import { getCountry } from '../data/regions.js';
import { getLanguage } from '../lazy-data.js';
import { BAND_KM, countriesNearFix, countryChips, countryOfFix, go, kmLabel, mapsSearch, mount, render, topbar, whereAmI } from '../main.js';

// General first aid for the region's real hazards, aligned with mainstream medical
// advice (WHO / Red Cross / St John). Guidance only — not a substitute for a doctor.
// In a serious emergency, call the national number above and get to a hospital.
const FIRST_AID = [
  { t: '🐍 Snake bite', do: [
      'Move out of the snake’s reach; keep the person calm and as still as possible — panic and movement speed venom through the body.',
      'Immobilise the bitten limb with a splint or sling.',
      'Remove rings, watches and tight clothing before swelling starts.',
      'Note the snake’s colour, size and shape, or photograph it from a safe distance — it helps doctors choose the antivenom.',
      'Get to a hospital that can give antivenom as fast as possible, and call the emergency number on the way.',
    ], dont: [
      'Do not cut the wound or try to suck out the venom.',
      'Do not apply a tight tourniquet, ice, alcohol or an electric shock.',
      'Do not chase or try to kill the snake, and do not wait to “see if it was venomous”.',
    ] },
  { t: '🐕 Animal bite or scratch (rabies risk)', do: [
      'Wash the wound at once with soap and running water for at least 15 minutes — thorough washing alone removes much of the virus and is the single most important step. If there is no soap, flush with plenty of water.',
      'After washing, apply an antiseptic such as povidone-iodine or 70% alcohol if you have it, and cover the wound loosely.',
      'Get to a clinic or hospital the same day for rabies post-exposure vaccination — do not wait for symptoms. Dog, cat, monkey and bat bites or scratches across this region can carry rabies, which is almost always fatal once symptoms begin but is nearly always preventable when treatment starts promptly.',
      'Tell the clinic if the skin was broken, if a bat was involved, or if saliva reached your eyes, mouth or an open cut — these also need rabies immunoglobulin, not the vaccine alone.',
      'If you were vaccinated against rabies before the trip, you still need booster doses after a bite — say so at the clinic.',
    ], dont: [
      'Do not scrub hard enough to bruise the tissue, and do not have the wound stitched closed straight away unless a doctor decides it is necessary — leave it open after washing.',
      'Do not wait to “see if the animal was sick”, and do not assume a calm or healthy-looking animal is safe.',
      'Do not dismiss a minor scratch or a lick on broken skin — these can pass on rabies too.',
    ] },
  { t: '🪼 Jellyfish & marine stings', do: [
      'Get out of the water. Douse the sting with vinegar for at least 30 seconds — many beaches keep a bottle for this.',
      'Lift off any tentacles with the edge of a card or a gloved hand.',
      'For a stonefish or stingray wound, soak the area in water as hot as can be comfortably tolerated (around 45°C). A sea-urchin puncture is different: wash it with soap and water instead — do not use the hot-water method on that one.',
      'Treat any difficulty breathing, chest pain or collapse as life-threatening, start CPR if needed, and call for help — box jellyfish stings can kill within minutes.',
    ], dont: [
      'Do not rub the area or rinse with fresh water — it can fire more stinging cells.',
      'Do not use urine.',
    ] },
  { t: '🐝 Severe allergic reaction (anaphylaxis)', do: [
      'Signs: swelling of the lips, tongue or throat, trouble breathing, widespread hives, or dizziness or collapse after a sting, food or medicine.',
      'If an adrenaline auto-injector (EpiPen) is available, use it at once into the outer thigh, then call emergency services.',
      'Lay the person flat and raise their legs; if breathing is hard, let them sit up. A second dose may be needed after about 5 minutes if there is no improvement.',
      'Get to a hospital even if they improve — symptoms can return hours later.',
    ], dont: [
      'Do not make them stand up or walk around.',
      'Do not wait for symptoms to worsen before using adrenaline.',
    ] },
];
// Honest guidance on the two life-saving needs travellers ask about most. Neither is
// reliably purchasable on the street here, so the advice is about preparation and where
// the real help is — not a fabricated "nearest shop".
const LIFESAVING = [
  { t: '💉 Adrenaline auto-injectors (EpiPen)', body: [
      'Auto-injectors are hard to buy in Thailand, Vietnam, Cambodia and Laos and are often unavailable outside major private hospitals.',
      'If you are at risk of anaphylaxis, bring at least two from home, carry them on your person (not in checked luggage) and keep them out of extreme heat.',
      'In an emergency, hospital emergency rooms and ambulances carry injectable adrenaline given by staff — reaching one fast matters more than finding a pharmacy.',
      'To try to buy one locally, ask the pharmacy of a large international hospital (for example Bumrungrad or Samitivej in Bangkok). Availability is not guaranteed — telephone ahead.',
    ] },
  { t: '❤️ Defibrillators (AED) & CPR', body: [
      'Public AEDs are not widely mapped in the region. You are most likely to find one at international airports, large shopping malls, five-star hotels and hospitals — ask staff or security.',
      'If someone collapses and is not breathing normally, send someone to call the emergency number and fetch an AED, then start hands-only CPR: push hard and fast in the centre of the chest, about twice a second, until help arrives.',
    ] },
];
// Authorities behind the safety, medical, kosher and worship data. Cited in-app with
// the shared sourcesNote() renderer so a traveller can check the primary source.
const FIRSTAID_SOURCES = [
  { org: 'World Health Organization — snakebite envenoming', url: 'https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming' },
  { org: 'World Health Organization — rabies', url: 'https://www.who.int/news-room/fact-sheets/detail/rabies' },
  { org: 'IFRC / Red Cross first aid', url: 'https://www.ifrc.org/our-work/health-and-care/first-aid' },
];
const HOSP_SOURCES = [
  { org: 'Joint Commission International (accreditation directory: check each hospital there)', url: 'https://www.jointcommissioninternational.org' },
];
// Solo & women travellers — practical, non-alarmist guidance. General advice reflects
// mainstream travel-safety consensus; per-country notes cover the region's real risks
// (traffic, snatch-theft, nightlife) rather than stoking fear. Useful to everyone.
const SOLO_SAFETY = {
  general: [
    'Thailand, Vietnam, Cambodia and Laos are, by global standards, among the safer places to travel solo — including for women. Ordinary city precautions apply; violent crime against tourists is rare and opportunistic theft is the main risk.',
    'Use booked ride apps (Grab, Bolt) or metered taxis rather than unmarked cars, especially at night, and check the plate before getting in. Share your live trip with someone you trust.',
    'Choose accommodation with strong recent reviews and 24-hour reception; a door that locks from the inside, and a padlock for hostel lockers, are worth it.',
    'Watch your drink at bars and parties — drink-spiking happens at some nightlife spots. Keep enough phone charge and a little cash for a ride home.',
    'Dress modestly at temples (shoulders and knees covered) and more conservatively in rural and Muslim-majority areas; it draws less attention and respects local custom.',
    'Trust your instincts — it is always fine to be firm, say no, or walk away. Save the tourist-police and your embassy numbers offline before you need them.',
  ],
  th: [
    'Bangkok’s BTS and MRT and the inter-city VIP buses and trains are reliable; on overnight trains you can request a lower berth when booking.',
    'On the islands, take care at Full Moon-style parties: go with people you trust, mind your drink, and arrange your return boat or taxi in advance.',
    'Rent a scooter only with the correct licence and a helmet — road injuries are the single biggest real risk to travellers here.',
  ],
  vi: [
    'Use Grab (car or bike) in cities and insist on a helmet on bike taxis. Traffic is the main hazard — cross slowly and steadily so riders can flow around you.',
    'Carry bags on the pavement side and keep phones away from the kerb; snatch-thefts from passing motorbikes happen in Ho Chi Minh City and Hanoi.',
  ],
  kh: [
    'In Phnom Penh, bag-snatching from passing motorbikes is the main risk: wear bags across the body on the side away from the road, and keep your phone out of sight near traffic.',
    'Use Grab or the PassApp for tuk-tuks and cars, so the fare and route are logged.',
  ],
  la: [
    'Laos is very relaxed and low-crime, but towns wind down early — plan transport before dark, especially in rural areas where lighting and taxis are scarce.',
    'On tubing or river days around Vang Vieng, be careful with alcohol near fast water; this is the main cause of traveller injuries.',
  ],
};
const SOLO_SOURCES = [
  { org: 'National tourist police & government travel advisories', url: 'https://www.gov.uk/foreign-travel-advice' },
];
// ---- EMERGENCY / SOS --------------------------------------------------------
// Water/food safety keyed to the country you are actually in. General travel-health
// guidance for the region — tap water is not potable in any of the four, and busy,
// freshly-cooked street food is the safest bet.
const SAFETY = {
  th: {
    water: 'Do not drink the tap water. Bottled and filtered water is cheap and everywhere, with refill stations in most towns. Ice in cafés and restaurants is factory-made and generally safe.',
    food: 'Street food is a highlight and safe when the stall is busy and food is cooked fresh in front of you. Peel your own fruit, and be cautious with reheated buffet dishes left standing.',
  },
  vi: {
    water: 'Do not drink the tap water. Use bottled or filtered water; most hotels supply it free. Café and bia-hơi ice in cities is normally commercial ice and fine.',
    food: 'Busy stalls with high turnover are safest — choose freshly cooked, steaming dishes. Go easy on raw herbs you cannot wash yourself and on shellfish in hot weather.',
  },
  kh: {
    water: 'Tap water is not safe to drink. Stick to sealed bottled or filtered water and check the seal. Outside the cities, ask for drinks without ice unless you are sure it is commercial ice.',
    food: 'Eat where locals queue and food is cooked to order. Be extra careful with ice, salads and shellfish in rural areas and the hot season; peel your own fruit.',
  },
  la: {
    water: 'Do not drink the tap water. Bottled water is widely sold and refill stations exist in tourist towns. Outside the main towns, ask for no ice unless you know it is commercial.',
    food: 'Freshly grilled and boiled dishes from busy stalls are safest. Avoid raw or fermented meat/fish dishes such as laap dib — they carry a real parasite risk. Peel fruit yourself.',
  },
};
export function sosScreen(cc) {
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Emergency', '#home'));

  // Snap to where the traveller actually is: an explicit chip pick (cc) wins; otherwise the
  // country the GPS fix is in (countryOfFix). Falls back to the browsed country with no fix.
  const fix = getLastFix();
  const fixCc = fix ? countryOfFix(fix) : null;
  // F7a: a fix outside the four countries gets its own screen, never a region country's numbers.
  const sure = !cc && fix ? fixSureness(fix) : null;
  if (sure && sure.kind === 'outside') return outsideScreen('sos', fix, sure.near, sure.world);
  if (cc) setActiveCountry(cc);
  else if (fixCc) setActiveCountry(fixCc);

  const c = getCountry(getActiveCountry());
  if (!c) { wrap.append(h('p', { class: 'empty' }, 'Pick a country first.')); mount(wrap, '#home'); return; }
  if (!cc && fixCc) {
    // Name a locality only when it is in the country shown: near a border the nearest listed
    // place can be across it, and "near Preah Rumkel — Laos" contradicts itself.
    const wai = whereAmI(fix);
    const where = wai && wai.country === c.id ? wai.name : '';
    const other = countriesNearFix(fix).filter((x) => x !== c.id).map((x) => getCountry(x).name);
    // F8: the box says how old the fix is and, for an old one, when it was taken, with a button to update it (js/fix-age.js).
    wrap.append(emergencyLocationNote({ fix, country: c.name, place: where, nearNames: other, bandKm: BAND_KM, after: render }));
    if (sure && sure.kind === 'far') wrap.append(farCard(sure.near, c.name));
  }
  if (isFixOld(fix)) freshen('sos');   // F8: where the permission is held, an old fix is replaced without a tap
  wrap.append(countryChips((id) => go(`#sos-${id}`)));

  // ORDER OF OPERATIONS. If something happens the traveller needs, in this order:
  //   (1) call for help, (2) where to go — the nearest hospital, (3) what to do while
  //   getting there — first aid and life-saving basics, and only THEN (4) how to
  //   communicate once at the hospital. Each card is BUILT here; the ordered append is at
  //   the end so the sequence on screen matches the real emergency flow. Preventive
  //   background (water/food, solo safety) sits below all of that.
  const book = getLanguage(c.lang);
  const emCat = book && book.categories.find((cat) => cat.id === 'emergency');

  // (1) Call for help — emergency numbers.
  // NEVER foldable. Every other section on this screen collapses like the rest of the app,
  // but the emergency numbers must be on screen the instant this screen opens, with no
  // possibility that a traveller collapsed them weeks ago and has to remember that now.
  const nums = h('div', { class: 'card sos-card', 'data-nofold': '' }, [h('h2', {}, [`${c.flag} ${c.name}`, ' — call for help'])]);
  const em = EMERGENCY_NUMBERS[c.id] || [];
  // Each number keeps `data-no-mt` (no machine translation of digits) and carries its sources (sos-numbers.js). The label and the
  // DIGITS are separate text nodes (F5): the label is looked up by hand-checked key, and the digits have no letters.
  if (em.length) em.forEach((e) => nums.append(numberRow(c.id, e)));
  else nums.append(h('p', { class: 'muted' }, 'Emergency numbers are being added for this country.'));
  const embassy = embassyParts(c.id);
  nums.append(embassy.call);
  // One tap to a large help phrase. Not found in 3 sources for every language (2026-12-28), so the card says it is an estimate.
  const helpPhrase = emCat && emCat.phrases.find((p) => /^help\b/i.test(p.en));
  if (helpPhrase) nums.append(h('button', { class: 'btn block btn-spaced', onclick: () => showBigPhrase({ ...helpPhrase, note: 'Estimated phrase: not yet checked by a native speaker.' }, book.locale) }, '🆘 Show “Help!” to a local'));
  const ridePhrase = book && book.categories.flatMap((cat) => cat.phrases).find((p) => p.en === 'Please take me to this address');
  nums.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => takeMeBack(ridePhrase, book && book.locale) }, '🛏 Take me back to where I sleep'));

  // (2) Where to go. The full answer — province-level fallback, evacuation chains, the
  // local word for "hospital", the medical card — is its own screen (js/screens/medical.js),
  // because it outgrew a card the moment it had to work somewhere without a listed hospital.
  // What stays here is the decision a person in trouble makes in three seconds: the three
  // nearest options, and one button to everything else.
  const hosp = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, 'Get to a hospital'),
    infoTip('Checked hospitals with a 24-hour emergency department come first (children’s care first for a family), then straight-line distance. Closer places from OpenStreetMap follow, unchecked. The full screen has the rest of the country, what to do where nothing is listed, how people reach a hospital here, and your medical card.'),
  ])]);
  hosp.append(h('button', { class: 'btn block', onclick: () => go(`#hospital-${getActiveCountry()}`) }, '🏥 Get to a hospital — full guide'));
  const hospPhrase = emCat && (emCat.phrases.find((p) => /hospital/i.test(p.en)) || emCat.phrases.find((p) => /doctor/i.test(p.en)));
  if (hospPhrase) hosp.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => showBigPhrase(hospPhrase, book.locale) }, '🪧 Show “I need a hospital” to a local (works offline)'));
  // Three picks from the merged curated + OpenStreetMap layer, capability first (sosCare), then
  // any unchecked place nearer than the first pick. Paints from curated data at once and
  // re-paints when the full country layer lands — see js/data/hospitals.js.
  const hospSlot = h('div', {});
  hosp.append(hospSlot);
  const kids = !!(store.profile.prefs.withBaby || store.profile.prefs.kids || store.profile.prefs.party === 'family');
  const paintSosHosp = () => {
    const cc = getActiveCountry();
    const { picks, nearer } = sosCare(fix, cc, { kids });
    hospSlot.replaceChildren();
    if (!picks.length) return;
    const label = (text) => h('p', { class: 'muted', style: 'margin: var(--sp-3) 0 var(--sp-1)' }, text);
    hospSlot.append(label(fix && fix.lat != null ? (isFixOld(fix) ? 'Near your old location:' : 'Near you:') : `In ${c.name}:`));
    // A "N km away" figure is straight-line, and on an island that can quietly mean "across
    // open water, no road under it at all" — the same fact js/screens/medical.js's driveLabel
    // fix exists for. This screen never showed a walk/drive time to begin with, so there is no
    // wrong estimate to replace; a small badge is enough to stop the distance reading as "an
    // easy trip" when it is actually a boat crossing.
    const acrossWater = (x) => fix && fix.lat != null && x.lat != null && islandsLoaded()
      && sameLand(fix, { lat: x.lat, lng: x.lng }) === false;
    // `data-no-mt` on the name: a hospital name is a proper noun, not prose, and the optional
    // machine-translation pass (js/i18n.js) cannot tell the difference — the audit caught it
    // turning "Bumrungrad International Hospital" into "Internationales Krankenhaus Bumrungrad".
    const row = (x) => h('div', { class: 'card sos-hosp', style: 'margin: var(--sp-1h) 0' }, [
      h('div', { class: 'row-between' }, [h('strong', { 'data-no-mt': '' }, x.name), x.km != null ? h('span', { class: 'fair' }, kmLabel(x.km)) : null]),
      h('div', { class: 'muted tiny', style: 'margin: var(--sp-0h) 0 var(--sp-1)' }, x.city || x.en || ''),
      acrossWater(x) ? h('div', { class: 'tiny', style: 'margin: 0 0 var(--sp-1)' }, '🚤 Across the water — a boat or ferry, not a road, connects it.') : null,
      x.curated ? h('div', { class: 'chips' }, (x.tags || []).map((t) => h('span', { class: 'cat-tag' }, HOSP_TAG[t] || t))) : null,
      h('a', { class: 'btn ghost block btn-spaced', href: mapsSearch(`${x.name} ${x.city || ''}`.trim()), target: '_blank', rel: 'noopener' }, 'Open in maps ↗'),
    ]);
    picks.forEach((x) => hospSlot.append(row(x)));
    if (nearer.length) {
      hospSlot.append(label('Closer, capability unknown:'));
      nearer.forEach((x) => hospSlot.append(row(x)));
    }
    hospSlot.append(h('button', { class: 'btn ghost block', onclick: () => go(`#hospital-${cc}`) }, `Every hospital in ${c.name} →`));
    retranslate(hospSlot);
  };
  paintSosHosp();
  {
    const at = location.hash;
    if (!islandsLoaded()) loadIslands().then(() => { if (location.hash === at) paintSosHosp(); }).catch(() => { /* distances stand as before */ });
  }
  if (!isHospitalsLoaded(getActiveCountry())) {
    const at = location.hash;
    loadHospitals(getActiveCountry()).then(() => { if (location.hash === at) paintSosHosp(); }).catch(() => { /* curated view stands */ });
  }

  // (3) What to do while getting there — the full survival guide first, then the quick
  // bites/stings cards below for the four things travellers ask about most.
  const guide = h('div', { class: 'card sos-card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '📖 Survival guide'),
    infoTip('CPR and choking for every age, allergic reactions, bleeding, heart attack and stroke, a full babies-and-children section, snakes and marine life, and how to actually get help here. Checked against named medical authorities — see its own sources.'),
  ])]);
  guide.append(h('button', { class: 'btn block', onclick: () => go('#firstaid') }, '📖 Open the full survival guide'));
  {
    // The same traveller-profile signal used everywhere else in the app (see the repeated
    // "prefs.withBaby || prefs.kids || prefs.party === 'family'" checks elsewhere in this
    // file) picks which quick button, if any, is worth a tap here — the guide itself hides
    // nothing regardless, this only saves the traveller a step to what fits their trip.
    const p = store.profile.prefs;
    const quick = p.withBaby ? { id: 'baby', label: '👶 For your baby' }
      : (p.kids || p.party === 'family') ? { id: 'kids', label: '👪 For your children' }
      : (p.party === 'solo') ? { id: 'solo', label: '🧍 Solo emergency guide' }
      : null;
    if (quick) guide.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#firstaid-${quick.id}`) }, quick.label));
  }

  const danger = h('div', { class: 'card allergy-card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '🐍 Bites, stings & dangerous wildlife'),
    infoTip('What to do first — then get to a hospital. General first aid, not a substitute for a doctor.'),
  ])]);
  FIRST_AID.forEach((fa) => {
    const dd = h('details', { class: 'filters-collapse' }, [h('summary', {}, fa.t)]);
    const inner = h('div', {});
    inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, [h('strong', {}, 'Do')]));
    inner.append(h('ul', { class: 'sos-aid' }, fa.do.map((li) => h('li', {}, li))));
    if (fa.dont && fa.dont.length) {
      inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, [h('strong', {}, 'Do not')]));
      inner.append(h('ul', { class: 'sos-aid dont' }, fa.dont.map((li) => h('li', {}, li))));
    }
    // Read the steps aloud — hands are often busy in a bite/sting emergency.
    { const rd = readAloudBar(() => [`${fa.t}.`, 'Do:', fa.do.join('. ') + '.', (fa.dont && fa.dont.length) ? 'Do not: ' + fa.dont.join('. ') + '.' : ''].filter(Boolean).join(' ')); if (rd) inner.append(rd); }
    dd.append(inner);
    danger.append(dd);
  });
  danger.append(h('button', { class: 'btn block btn-spaced', onclick: () => go('#danger') }, '⚠️ Dangerous animals — photos & how to spot them'));

  // Life-saving essentials: honest guidance on EpiPens and defibrillators (neither is
  // reliably bought on the street here) plus hands-only CPR.
  const life = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '💉 Life-saving essentials'),
    infoTip('Honest guidance on adrenaline auto-injectors and defibrillators — neither is reliably bought on the street in this region — plus hands-only CPR.'),
  ])]);
  LIFESAVING.forEach((ls) => {
    const dd = h('details', { class: 'filters-collapse' }, [h('summary', {}, ls.t)]);
    const inner = h('div', {});
    ls.body.forEach((p) => inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0' }, p)));
    dd.append(inner);
    life.append(dd);
  });

  // (4) How to communicate once you are there — emergency phrases in the local language.
  let phraseCard = null;
  if (emCat) {
    phraseCard = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
      h('h2', {}, `At the hospital: say it in ${book.label}`),
      infoTip('Show or speak these to hospital staff or anyone helping you. Works offline.'),
    ])]);
    const voiceOk = hasVoiceFor(book.locale);
    emCat.phrases.forEach((p) => phraseCard.append(h('div', { class: 'phrase' }, [
      h('div', { class: 'grow' }, [h('div', { class: 'en' }, p.en), h('div', { class: 'native', lang: book.locale }, p.script), h('div', { class: 'roman' }, [h('span', { class: 'lbl' }, 'say:'), p.roman])]),
      h('button', { class: 'speak', disabled: voiceOk ? null : '', 'aria-label': `Speak ${p.en}`, onclick: () => speak(p.script, book.locale) }, '🔊'),
    ])));
  }

  // Preventive / background info — kept below the live emergency flow.
  const safe = SAFETY[getActiveCountry()];
  const safeCard = safe ? h('div', { class: 'card' }, [
    h('h2', {}, 'Water & food safety'),
    h('p', { style: 'margin: var(--sp-1h) 0' }, [h('strong', {}, '💧 Water: '), safe.water]),
    h('p', { style: 'margin: var(--sp-1h) 0 0' }, [h('strong', {}, '🍢 Food: '), safe.food]),
  ]) : null;

  // Solo & women travellers — practical, non-alarmist safety, opened by default when the
  // profile says solo/solo-female. Shown to everyone; the region's real risks are traffic,
  // snatch-theft and nightlife, not stranger violence.
  const soloOn = store.profile.prefs.soloFemale || store.profile.prefs.party === 'solo';
  const solo = h('div', { class: 'card' }, [h('h2', {}, '🧭 Solo & women travellers')]);
  const sd = h('details', { class: 'filters-collapse', open: soloOn ? '' : null }, [
    h('summary', {}, soloOn ? 'Staying safe on your own — tailored for you' : 'Staying safe on your own'),
  ]);
  const sInner = h('div', {});
  sInner.append(h('ul', { class: 'sos-aid' }, SOLO_SAFETY.general.map((li) => h('li', {}, li))));
  const cSolo = SOLO_SAFETY[getActiveCountry()];
  if (cSolo) {
    sInner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 0' }, [h('strong', {}, `In ${c.name}`)]));
    sInner.append(h('ul', { class: 'sos-aid' }, cSolo.map((li) => h('li', {}, li))));
  }
  sInner.append(sourcesNote(SOLO_SOURCES, 'July 2026'));
  sd.append(sInner);
  solo.append(sd);

  // Everything that is an emergency but is not a bite. Road traffic injury is the leading
  // cause of traveller death in this region and had no entry on this screen at all; nor did
  // a stolen passport, an arrest, a spiked drink or a missing companion. Each situation is a
  // closed <details> so thirteen of them cost one card of vertical space, and the screen's
  // first fold stays what it should be: the phone number.
  const sit = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '🚨 If something happens'),
    infoTip('Tap the one that fits. Each opens what to do in the next minute, what to do in the next few hours, and the mistake people reliably make. Works offline.'),
  ])]);
  EMERGENCIES.forEach((e) => {
    const d = h('details', { class: 'filters-collapse' }, [h('summary', {}, `${e.ic} ${e.t}`)]);
    const inner = h('div', {});
    if (e.lead) inner.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-1h) 0 0' }, e.lead));
    inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 0' }, [h('strong', {}, 'Right now')]));
    inner.append(h('ul', { class: 'sos-aid' }, e.now.map((li) => h('li', {}, li))));
    if (e.then && e.then.length) {
      inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 0' }, [h('strong', {}, 'Then')]));
      inner.append(h('ul', { class: 'sos-aid' }, e.then.map((li) => h('li', {}, li))));
    }
    if (e.avoid && e.avoid.length) {
      inner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 0' }, [h('strong', {}, 'Do not')]));
      inner.append(h('ul', { class: 'sos-aid dont' }, e.avoid.map((li) => h('li', {}, li))));
    }
    { const rd = readAloudBar(() => [`${e.t}.`, 'Right now:', e.now.join(' '), (e.then || []).length ? 'Then: ' + e.then.join(' ') : '', (e.avoid || []).length ? 'Do not: ' + e.avoid.join(' ') : ''].filter(Boolean).join(' ')); if (rd) inner.append(rd); }
    d.append(inner);
    sit.append(d);
  });

  // Consular help, and the limits of it. Travellers routinely expect the wrong things from
  // an embassy, which wastes exactly the hours in which it could have helped.
  const emb = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '🏛 Your embassy'),
    infoTip('Consular help is free and is the right first call for a lost passport, an arrest, a death or a large-scale emergency. Find yours and save the address now — searching for it during the emergency is the part that goes wrong.'),
  ])]);
  const embD = h('details', { class: 'filters-collapse' }, [h('summary', {}, 'What an embassy can and cannot do')]);
  const embInner = h('div', {});
  embInner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, [h('strong', {}, 'It can')]));
  embInner.append(h('ul', { class: 'sos-aid' }, EMBASSY.can.map((li) => h('li', {}, li))));
  embInner.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 0' }, [h('strong', {}, 'It cannot')]));
  embInner.append(h('ul', { class: 'sos-aid dont' }, EMBASSY.cannot.map((li) => h('li', {}, li))));
  embInner.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 0' }, EMBASSY.note));
  embD.append(embInner);
  emb.append(embD);
  emb.append(embassy.form);
  emb.append(h('a', { class: 'btn ghost block btn-spaced', href: mapsSearch(`embassy consulate ${c.name}`), target: '_blank', rel: 'noopener' }, `🔎 Find your embassy in ${c.name} ↗`));

  // Ordered append — the true order of operations in an emergency.
  wrap.append(nums);
  wrap.append(hosp);
  wrap.append(guide);
  wrap.append(danger);
  wrap.append(life);
  wrap.append(sit);
  wrap.append(emb);
  if (phraseCard) wrap.append(phraseCard);
  if (safeCard) wrap.append(safeCard);
  wrap.append(solo);
  wrap.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#scams-${getActiveCountry()}`) }, '⚠️ Common scams here — and how to avoid them'));

  wrap.append(sourcesNote([...HOSP_SOURCES, ...FIRSTAID_SOURCES], 'July 2026'));
  wrap.append(h('p', { class: 'disclaimer' }, 'In a serious emergency, call the number above. Show this screen to a local to ask for help. Tourist police often speak English. First-aid guidance here is general and does not replace professional medical care.'));
  mount(wrap, '#home');
}
