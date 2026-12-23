// "Get to a hospital" — the screen that has to work when nothing else does.
//
// The old version of this lived inside sosScreen() as a single card: one Google Maps link
// and a list of nineteen big-city hospitals. That answered the question "where is a good
// hospital in Bangkok?" It did not answer the question a traveller actually asks, which is
// "I am somewhere I cannot pronounce and something is wrong — what do I do?"
//
// So the screen is built around a fallback chain that never dead-ends:
//   1. the national emergency number (works with no credit, usually with no SIM);
//   2. a phrase in the local script, held up to a stranger (works with no signal at all);
//   3. named hospitals near the fix, ordered by distance and labelled by capability;
//   4. when nothing is near, what the country's health system structurally guarantees at
//      the traveller's own province and district — plus the local word for "hospital", so
//      a map search or a question to a passer-by still lands;
//   5. the referral and evacuation chain out, which for Laos crosses into Thailand.
// Every one of those steps except (3)'s map links renders and functions fully offline.
import { h } from '../util.js';
import { store, save, getLastFix, isFixOld } from '../state.js';
import { getCountry } from '../data/regions.js';
import { getLanguage } from '../lazy-data.js';
import { haversineKm } from '../util.js';
import { driveLabel, careLabel, sourcesNote } from '../render-utils.js';
import { infoTip, field } from '../ui-widgets.js';
import { showBigPhrase } from '../phrase-ui.js';
import { retranslate } from '../i18n.js';
import {
  TIER_META,
  CARE_SYSTEM,
  EVAC,
  REACH_STEPS,
  REMOTE_PLAN,
  MED_SOURCES,
} from '../data/medical.js';
import { HOSP_TAG } from '../data/emergency.js';
import { fixSureness, farCard, outsideScreen } from './emergency-outside.js';
import { oldFixNote } from '../fix-age.js';
import { freshen } from '../fix-refresh.js';
import { EMERGENCY_NUMBERS } from '../data/emergency-numbers.js';
import { loadIslands, islandsLoaded, islandAt, sameLand } from '../data/islands.js';
import { islandCareFor, ISLAND_CARE_SOURCES } from '../data/island-care.js';
import {
  loadHospitals, isHospitalsLoaded, nearestCare, nearestAnywhere, careCount, KIND_LABEL,
} from '../data/hospitals.js';
import {
  go, mount, topbar, countryChips, mapsSearch, kmLabel, whereAmI, countryOfFix, ensureRegionSet, render,
} from '../main.js';
import { getActiveCountry, setActiveCountry } from '../app-state.js';

// Three routes to the same place, because exactly one of them works in each situation:
// the Google deep link is best when online; the geo: URI hands the coordinate to whatever
// map app is installed — including an offline one such as OsmAnd or Organic Maps, which is
// the only link on this screen that resolves with no data; OpenStreetMap is the neutral
// fallback for a device with neither.
function routeLinks(lat, lng, label, phone) {
  const q = encodeURIComponent(label || '');
  // The call chip leads — of everything on this row, dialling is the one action that still
  // works when the traveller cannot read a map or does not trust their own driving. Digits
  // share a text node with the label, so `data-no-mt` keeps a translation pass from touching
  // them, same as the national emergency numbers above.
  const call = phone
    ? h('a', { class: 'chip', 'data-no-mt': '', href: `tel:${String(phone).replace(/[^+\d]/g, '')}` }, ['📞 Call ', phone])   // two text nodes (F5c): "Call" is a key, a number is not
    : null;
  return h('div', { class: 'chips', style: 'margin-top: var(--sp-1h)' }, [
    call,
    h('a', { class: 'chip', href: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, target: '_blank', rel: 'noopener' }, 'Directions ↗'),
    h('a', { class: 'chip', href: `geo:${lat},${lng}?q=${lat},${lng}(${q})` }, 'Open in map app'),
    h('a', { class: 'chip', href: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`, target: '_blank', rel: 'noopener' }, 'OpenStreetMap ↗'),
  ].filter(Boolean));
}

function tierChip(tier) {
  const m = TIER_META[tier];
  return m ? h('span', { class: 'cat-tag' }, `${m.dot} ${m.label}`) : null;
}

// One hospital, rendered with the two facts that decide whether to go there: how far it is
// and what it can actually do. Distance is straight-line — driveLabel() converts it to an
// honest road estimate, which on a mountain or an island is a very different number.
//
// `data-no-mt` on the name: a hospital name is a proper noun, not prose, and the optional
// machine-translation pass (js/i18n.js) cannot tell the difference — the audit caught it
// turning "Bumrungrad International Hospital" into "Internationales Krankenhaus Bumrungrad".
// Same reasoning covers every other hospital/clinic name rendered further down this screen.
function hospitalCard(x, fix) {
  const km = (fix && fix.lat != null) ? haversineKm(fix, { lat: x.lat, lng: x.lng }) : null;
  const drive = km != null ? careLabel(fix, x, km) : null;
  return h('div', { class: 'card sos-hosp', style: 'margin: var(--sp-1h) 0' }, [
    h('div', { class: 'row-between' }, [
      h('strong', { 'data-no-mt': '' }, x.name),
      km != null ? h('span', { class: 'fair' }, kmLabel(km)) : null,
    ]),
    h('div', { class: 'muted tiny', style: 'margin: var(--sp-0h) 0 var(--sp-1)' },
      [x.city, x.prov && x.prov !== x.city ? x.prov : null, drive].filter(Boolean).join(' · ')),
    x.note ? h('div', { class: 'tiny', style: 'margin: 0 0 var(--sp-1)' }, x.note) : null,
    h('div', { class: 'chips' }, [tierChip(x.tier), ...(x.tags || []).map((t) => h('span', { class: 'cat-tag' }, HOSP_TAG[t] || t))].filter(Boolean)),
    routeLinks(x.lat, x.lng, x.name, x.phone),
  ]);
}

// The evacuation route, boat times and known hazards for an island js/data/island-care.js has
// actually researched — never shown for an island with no entry there, so this only ever
// states what has been checked. Its own sources are cited inline rather than folded into the
// screen's MED_SOURCES button, because the async island-outline load means this card can
// appear well after that button was first built — repainting a source list nobody re-opens is
// no substitute for citing the claim where it is made.
function islandEvacCard(care) {
  const card = h('div', { class: 'card', style: 'margin: 0 0 var(--sp-3)' }, [
    h('h3', { style: 'margin: 0 0 var(--sp-1h)' }, `🚤 Getting off ${care.name}`),
  ]);
  if (care.evac && care.evac.length) {
    card.append(h('ul', { class: 'sos-aid' }, care.evac.map((e) => h('li', {}, [h('strong', {}, e.t), e.d ? ` — ${e.d}` : '']))));
  }
  if (care.boatTimes && care.boatTimes.length) {
    card.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 var(--sp-0h)' }, [h('strong', {}, 'Boat times')]));
    card.append(h('ul', { class: 'sos-aid' }, care.boatTimes.map((b) => h('li', {},
      `${b.from} → ${b.to}: ~${b.mins[0]}–${b.mins[1]} min${b.note ? ` — ${b.note}` : ''}`))));
  }
  if (care.hazards && care.hazards.length) {
    card.append(h('p', { class: 'tiny', style: 'margin: var(--sp-2) 0 var(--sp-0h)' }, [h('strong', {}, '⚠️ Know before you need it')]));
    card.append(h('ul', { class: 'sos-aid' }, care.hazards.map((z) => h('li', {}, [h('strong', {}, z.t), ` — ${z.d}`]))));
  }
  if (care.note) card.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 0' }, care.note));
  card.append(sourcesNote(ISLAND_CARE_SOURCES.map((s) => ({ org: s.org, url: s.url })), 'September 2026'));
  return card;
}

// The traveller's own emergency card: blood type, allergies, regular medication, insurer
// and next of kin. It never leaves the device — it is written to the same local store as
// the journal and the budget, is never sent anywhere, and is never included in a share
// link. Its whole purpose is to be readable by a stranger holding your phone, so the
// "Show" view renders it large and works with no signal.
function medCardData() {
  const p = store.profile;
  if (!p.medical || typeof p.medical !== 'object') p.medical = {};
  return p.medical;
}
const MED_FIELDS = [
  { k: 'blood', label: 'Blood type', ph: 'O+' },
  { k: 'allergies', label: 'Allergies', ph: 'Penicillin, peanuts' },
  { k: 'conditions', label: 'Conditions', ph: 'Asthma, type 1 diabetes' },
  { k: 'meds', label: 'Regular medication', ph: 'Name and dose' },
  { k: 'insurer', label: 'Insurer & policy number', ph: 'Insurer, policy 12345' },
  { k: 'assist', label: 'Insurer 24h assistance line', ph: '+44 …' },
  { k: 'kin', label: 'Emergency contact', ph: 'Name, relationship, number' },
];

function showMedCard() {
  const m = medCardData();
  const rows = MED_FIELDS.filter((f) => (m[f.k] || '').trim());
  const overlay = h('div', { class: 'bigphrase', role: 'dialog', 'aria-label': 'Medical card' });
  const inner = h('div', { class: 'card', style: 'max-width:520px;text-align:start' }, [
    h('h2', {}, '🏥 Medical information'),
    rows.length
      ? h('div', {}, rows.map((f) => h('p', { style: 'margin: var(--sp-3) 0;font-size:1.15rem' }, [
        h('strong', {}, `${f.label}: `), (m[f.k] || '').trim(),
      ])))
      : h('p', { class: 'muted' }, 'Nothing filled in yet. Close this and complete the card below — it takes a minute and it is read by someone else, at the worst possible time.'),
    h('p', { class: 'tiny muted', style: 'margin-bottom: 0' }, 'Stored on this device only. Tap anywhere to close.'),
  ]);
  overlay.append(inner);
  overlay.addEventListener('click', () => overlay.remove());
  document.body.append(overlay);
}

// Country resolution mirrors sosScreen: an explicit chip wins, otherwise the GPS fix
// decides, otherwise the last browsed country. Returns everything downstream needs so the
// render below reads as one linear pass.
function resolveWhere(cc) {
  const fix = getLastFix();
  const fixCc = fix ? countryOfFix(fix) : null;
  if (cc) setActiveCountry(cc);
  else if (fixCc) setActiveCountry(fixCc);
  const active = getActiveCountry();
  return { fix, wai: fix ? whereAmI(fix) : null, c: getCountry(active), cc: active };
}

export function hospitalScreen(cc) {
  // F7a: a fix outside the four countries gets the outside screen, never a region country's hospitals.
  const here = cc ? null : getLastFix();
  const sure = here ? fixSureness(here) : null;
  if (sure && sure.kind === 'outside') return outsideScreen('hospital', here, sure.near, sure.world);
  const wrap = h('div', { class: 'screen' });
  wrap.append(topbar('Get to a hospital', '#sos'));
  const { fix, wai, c, cc: active } = resolveWhere(cc);
  if (!c) { wrap.append(h('p', { class: 'empty' }, 'Pick a country first.')); mount(wrap, '#home'); return; }
  // The province is the fact that decides which hospital is actually reachable, so pull the
  // polygons in the background if they are not here yet — the screen has already painted.
  ensureRegionSet(active);
  const sys = CARE_SYSTEM[active];
  const book = getLanguage(c.lang);
  const emCat = book && book.categories.find((cat) => cat.id === 'emergency');

  // ---- Where you are -------------------------------------------------------
  // Naming the province matters more than naming the town: the province is what decides
  // which hospital can actually treat you, and it is what a dispatcher needs to hear.
  // Only name a locality when it is in the country being shown. whereAmI() falls back to the
  // nearest listed hub town when it cannot resolve a province, and near a border that hub can
  // sit on the other side of it — printing "Ubon Ratchathani — Laos" on an emergency screen
  // is worse than printing nothing, because the traveller may repeat it to a dispatcher.
  const localName = wai && wai.country === active ? wai.name : null;
  const provName = wai && wai.country === active ? wai.province : null;
  const whereLine = localName
    ? `📍 ${localName}${provName && provName !== localName ? `, ${provName}` : ''} — ${c.flag} ${c.name}`
    : [`${c.flag} ${c.name}`, ' — turn on location for distances, or pick your country:'];   // two text nodes (F5b): the sentence is a dictionary key
  wrap.append(h('p', { class: 'sos-loc' }, whereLine));
  // F8: the distances below are from the stored fix; when it is old, say so and offer an update (js/fix-age.js).
  const oldNote = oldFixNote({ fix, after: render });
  if (oldNote) wrap.append(oldNote);
  if (isFixOld(fix)) freshen('hospital');
  if (sure && sure.kind === 'far') wrap.append(farCard(sure.near, c.name));
  wrap.append(countryChips((id) => go(`#hospital-${id}`), active));

  // ---- 1. Call ------------------------------------------------------------
  // `data-no-mt` exempts these from the optional machine-translation pass: the label and
  // the digits share one text node, and a translation service that regroups or drops a
  // digit here could get somebody killed. The bundled dictionary still covers the labels.
  const call = h('div', { class: 'card sos-card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, ['1. Call — ', c.name]),
    infoTip('Emergency numbers are free from any phone, need no credit, and on most networks work with no SIM card. If nobody answers in English, keep the line open and hand the phone to anyone nearby.'),
  ])]);
  const em = EMERGENCY_NUMBERS[active] || [];
  if (em.length) em.forEach((e) => call.append(h('a', { class: 'btn block sos-num', 'data-no-mt': '', href: `tel:${String(e.number).replace(/\s/g, '')}` }, [h('span', {}, [e.label, ': ', h('span', { dir: 'ltr' }, e.number)])])));
  else call.append(h('p', { class: 'muted' }, 'Emergency numbers are being added for this country.'));
  wrap.append(call);

  // ---- 2. Show ------------------------------------------------------------
  // The offline half of the screen. A phrase in the local script, full-screen, is the one
  // thing here that works with a dead data connection and a language you cannot speak.
  const show = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '2. Show — works offline'),
    infoTip('No signal needed. Hold the screen up to a driver, a hotel receptionist or anyone passing. The phrase is in the local script, so it does not depend on your pronunciation.'),
  ])]);
  // Each button is labelled with the phrase's OWN English, never a label of our choosing:
  // an earlier draft said "Take me to the hospital" over a card that actually read "Where
  // is the hospital?", which is exactly the kind of quiet mismatch that gets someone driven
  // to the wrong place. The regex list is ordered best-first and falls back gracefully.
  const pick = (...res) => {
    if (!emCat) return null;
    for (const re of res) { const hit = emCat.phrases.find((p) => re.test(p.en)); if (hit) return hit; }
    return null;
  };
  const SHOW_PHRASES = [
    { ic: '🪧', primary: true, p: pick(/take me to the hospital/i, /where is the (nearest )?hospital/i, /^hospital$/i, /doctor/i) },
    { ic: '🚑', p: pick(/ambulance/i) },
    { ic: '⏱', p: pick(/emergency/i) },
    { ic: '🆘', p: pick(/help/i) },
    { ic: '🩸', p: pick(/bleeding/i) },
    { ic: '🫁', p: pick(/not breathing/i) },
    { ic: '🐍', p: pick(/snake bit/i) },
    { ic: '📄', p: pick(/travel insurance/i) },
  ].filter((x) => x.p);
  const seen = new Set();
  SHOW_PHRASES.forEach((x) => {
    if (seen.has(x.p.en)) return;
    seen.add(x.p.en);
    show.append(h('button', {
      class: x.primary ? 'btn block' : 'btn ghost block',
      style: x.primary ? null : 'margin-top:6px',
      onclick: () => showBigPhrase(x.p, book.locale),
    }, `${x.ic} “${x.p.en}”`));
  });
  show.append(h('button', { class: 'btn ghost block btn-spaced', onclick: showMedCard }, '🏥 Show my medical card'));
  if (sys) {
    show.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-3) 0 var(--sp-0h)' }, 'The word for “hospital” here — say it, or type it into any map app:'));
    show.append(h('p', { style: 'margin: 0;font-size:1.3rem', lang: book ? book.locale : null }, [
      h('strong', {}, sys.hospitalWord.script),
      h('span', { class: 'muted', style: 'font-size:0.9rem' }, `  (${sys.hospitalWord.roman})`),
    ]));
    show.append(h('p', { class: 'tiny muted', style: 'margin: var(--sp-1h) 0 0' }, [
      'Emergency room: ', h('strong', { lang: book ? book.locale : null }, sys.erWord.script), ` (${sys.erWord.roman})`,
    ]));
  }
  wrap.append(show);

  // ---- 3. Where to go -----------------------------------------------------
  // Two datasets, one list. The curated entries (js/data/medical.js) carry capability and
  // context; the OpenStreetMap layer (js/data/hospitals.js) carries completeness — every
  // named hospital, clinic and surgery in the country. Merged and sorted by real distance,
  // so from anywhere in the four countries the top of this list is the actual nearest care
  // rather than the nearest place somebody happened to write about.
  //
  // The OSM layer loads in the BACKGROUND. This card paints from curated data immediately
  // and upgrades in place when the full layer lands — an emergency screen must never wait
  // on a download to show the traveller something.
  const go2 = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '3. Where to go'),
    infoTip('Sorted by real distance from you. The road figure is an estimate that already allows for how these roads actually drive. Green and blue are private hospitals used to foreign patients; yellow is the government hospital that must accept an emergency; orange and white can stabilise you and refer you onward. Entries without a colour come from OpenStreetMap and carry a name and a location only — this app makes no claim about what they can treat.'),
  ])]);
  const liveSearch = (fix && fix.lat != null)
    ? `https://www.google.com/maps/search/hospital/@${fix.lat},${fix.lng},13z`
    : 'https://www.google.com/maps/search/?api=1&query=hospital%20near%20me';

  // The hero: the single closest hospital. This is the answer to the question the screen
  // exists for, so it is not buried in a list — it is the first thing under the heading.
  const heroSlot = h('div', {});
  const listSlot = h('div', {});
  const countLine = h('p', { class: 'tiny muted', style: 'margin: var(--sp-2) 0 0' }, '');
  go2.append(heroSlot, listSlot);
  go2.append(h('a', { class: 'btn ghost block btn-spaced', href: liveSearch, target: '_blank', rel: 'noopener' }, '🔎 Search every hospital around me (needs internet) ↗'));
  go2.append(countLine);
  go2.append(h('p', { class: 'tiny muted', style: 'margin-top: var(--sp-1h)' }, 'Not a ranking of quality. For a child, a pregnancy or a complex condition, telephone ahead so the right department is open when you arrive.'));
  wrap.append(go2);

  // Painted once from curated data and again when the OSM layer arrives, so the same code
  // produces both the instant view and the complete one.
  function paintCare() {
    const hospitals = nearestCare(fix, active, { hospitalsOnly: true });
    const anyCare = nearestCare(fix, active);
    // The headline searches every country whose data is loaded, not just the one being
    // browsed. At Nong Khai, Mukdahan, Ha Tien or Bavet the nearest hospital is across the
    // river, and a border is not a reason to send somebody further away.
    const hero = (fix && fix.lat != null)
      ? (nearestAnywhere(fix, { hospitalsOnly: true, limit: 1 })[0] || hospitals[0] || null)
      : (hospitals[0] || null);
    const heroForeign = hero && hero.cc && hero.cc !== active ? getCountry(hero.cc) : null;

    // Is the traveller standing on an island, and if so, is there a real hospital — curated
    // or OpenStreetMap, either one — anywhere on that SAME landmass? This is the fix for the
    // bug that started this file's island-awareness: without it, a hospital across open water
    // was framed as a "30 min-1h by road" drive, and the island's own health centre — the
    // actual first and only stop before a boat — was framed as "not for an emergency".
    // `islandsLoaded()` gates both checks, so before the outline data has loaded this reads
    // exactly as it always has — nothing here changes until the answer is actually known.
    const onIsland = (fix && fix.lat != null && islandsLoaded()) ? islandAt(fix) : null;
    const islandHasHospital = !onIsland || hospitals.some((x) => sameLand(fix, { lat: x.lat, lng: x.lng }) === true);
    const care = onIsland ? islandCareFor(onIsland) : null;

    heroSlot.replaceChildren();
    if (onIsland && !islandHasHospital) {
      const name = (care && care.name) || onIsland.name;
      heroSlot.append(h('div', { class: 'card allergy-card', style: 'margin: 0 0 var(--sp-3)' }, [
        h('h3', { style: 'margin: 0 0 var(--sp-1h)' }, `🏝️ There is no hospital on ${name}`),
        h('p', { class: 'tiny', style: 'margin: 0' }, (care && care.noHospitalNote)
          || `No hospital is mapped on ${name}. Any hospital shown below is across the water — a boat or ferry connects it, not a road.`),
      ]));
    }
    if (hero && fix && fix.lat != null) {
      const drive = hero.km != null ? careLabel(fix, hero, hero.km) : null;
      heroSlot.append(h('div', { class: 'card sos-card', style: 'margin: 0 0 var(--sp-3)' }, [
        h('p', { class: 'tiny muted', style: 'margin: 0 0 var(--sp-0h)' }, heroForeign
          ? `Closest hospital to you right now — across the border in ${heroForeign.flag} ${heroForeign.name}`
          : 'Closest hospital to you right now'),
        h('div', { class: 'row-between' }, [
          h('strong', { style: 'font-size:1.1rem', 'data-no-mt': '' }, hero.name),
          h('span', { class: 'fair' }, kmLabel(hero.km)),
        ]),
        hero.en ? h('div', { class: 'tiny muted' }, hero.en) : null,
        h('div', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 var(--sp-1h)' },
          [hero.city || null, drive].filter(Boolean).join(' · ')),
        hero.curated
          ? h('div', { class: 'chips' }, [tierChip(hero.tier), ...(hero.tags || []).map((t) => h('span', { class: 'cat-tag' }, HOSP_TAG[t] || t))].filter(Boolean))
          : h('div', { class: 'tiny muted' }, hero.er ? 'Mapped with a 24-hour emergency department.' : 'From OpenStreetMap — name and location only. Telephone ahead if you can.'),
        routeLinks(hero.lat, hero.lng, hero.name, hero.phone),
      ]));
      // When the closest thing is an OpenStreetMap entry of unknown capability — and in rural
      // Thailand and Laos it usually is, because sub-district health centres are tagged as
      // hospitals — also name the nearest facility whose capability IS known. This is the
      // "go to the biggest hospital you can reach, not the closest" rule from section 4, made
      // actionable at the point where the decision is taken rather than left as advice.
      if (!hero.curated) {
        const known = nearestAnywhere(fix, { hospitalsOnly: true }).find((x) => x.curated);
        if (known && known.km != null && known.km > hero.km) {
          const kc = known.cc !== active ? getCountry(known.cc) : null;
          heroSlot.append(h('div', { class: 'card', style: 'margin: 0 0 var(--sp-3)' }, [
            h('p', { class: 'tiny muted', style: 'margin: 0 0 var(--sp-0h)' }, 'Further, but a known quantity — for anything serious, go here instead'),
            h('div', { class: 'row-between' }, [
              h('strong', { 'data-no-mt': '' }, known.name),
              h('span', { class: 'fair' }, kmLabel(known.km)),
            ]),
            h('div', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 var(--sp-1)' },
              [known.city, kc ? `${kc.flag} ${kc.name}` : null, careLabel(fix, known, known.km)].filter(Boolean).join(' · ')),
            h('div', { class: 'chips' }, [tierChip(known.tier), ...(known.tags || []).map((t) => h('span', { class: 'cat-tag' }, HOSP_TAG[t] || t))].filter(Boolean)),
            routeLinks(known.lat, known.lng, known.name, known.phone),
          ]));
        }
      }
      // Any clinic or health post that is closer than the nearest hospital gets named. An
      // earlier draft only showed one less than half the distance away, which in rural Laos
      // and Isan almost never fires — the health post is typically a few kilometres nearer,
      // not half as far — and a few kilometres of that road is fifteen minutes. Showing both
      // with the framing on which to pick beats silently hiding the nearer one.
      const clinic = anyCare.find((x) => x.kind !== 1);
      // On an island with no hospital, the nearer facility is not a downgrade from the "real"
      // answer — it IS the answer, until a boat is involved. Reframe it as the first stop
      // rather than a lesser option, but only when it genuinely sits on the traveller's own
      // island; a nearer clinic across yet another stretch of water still gets the ordinary
      // "closer, but not for an emergency" framing below.
      const clinicOnMyIsland = !!(onIsland && clinic && sameLand(fix, { lat: clinic.lat, lng: clinic.lng }) === true);
      if (clinic && hero.km != null && clinic.km != null && clinic.km < hero.km - 1) {
        const headline = (clinicOnMyIsland && !islandHasHospital)
          ? `The first stop on ${(care && care.name) || onIsland.name} — there is no hospital here, so this is where a serious case is stabilised before a boat`
          : `Closer, but a ${(KIND_LABEL[clinic.kind] || 'clinic').toLowerCase()} — right for something minor, not for an emergency`;
        heroSlot.append(h('div', { class: 'card', style: 'margin: 0 0 var(--sp-3)' }, [
          h('p', { class: 'tiny muted', style: 'margin: 0 0 var(--sp-0h)' }, headline),
          h('div', { class: 'row-between' }, [h('strong', { 'data-no-mt': '' }, clinic.name), h('span', { class: 'fair' }, kmLabel(clinic.km))]),
          clinic.en ? h('div', { class: 'tiny muted' }, clinic.en) : null,
          h('div', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 0' }, careLabel(fix, clinic, clinic.km) || ''),
          (clinicOnMyIsland && care && care.clinic && care.clinic.note) ? h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, care.clinic.note) : null,
          routeLinks(clinic.lat, clinic.lng, clinic.name),
        ]));
      } else if (onIsland && !islandHasHospital && care && care.clinic) {
        // The generic clinic-detection above missed the researched entry — it may be tagged a
        // kind the OSM merge did not carry, or simply not be the single nearest non-hospital
        // record. Show it directly rather than leaving "no hospital" with nothing to do about
        // it: this is exactly the situation js/data/island-care.js exists to answer.
        const ccKm = haversineKm(fix, { lat: care.clinic.lat, lng: care.clinic.lng });
        heroSlot.append(h('div', { class: 'card', style: 'margin: 0 0 var(--sp-3)' }, [
          h('p', { class: 'tiny muted', style: 'margin: 0 0 var(--sp-0h)' }, `The first stop on ${care.name} — there is no hospital here`),
          h('div', { class: 'row-between' }, [h('strong', { 'data-no-mt': '' }, care.clinic.name), ccKm != null ? h('span', { class: 'fair' }, kmLabel(ccKm)) : null]),
          care.clinic.local ? h('div', { class: 'tiny muted' }, care.clinic.local) : null,
          ccKm != null ? h('div', { class: 'tiny muted', style: 'margin: var(--sp-0h) 0 0' }, careLabel(fix, care.clinic, ccKm) || '') : null,
          h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, care.clinic.note),
          routeLinks(care.clinic.lat, care.clinic.lng, care.clinic.name),
        ]));
      }
      if (onIsland && !islandHasHospital && care) heroSlot.append(islandEvacCard(care));
    } else if (hero) {
      heroSlot.append(h('p', { class: 'muted', style: 'margin: 0 0 var(--sp-2)' }, 'Turn on location and this shows the hospital closest to you. Until then, the strongest options in the country:'));
    }

    listSlot.replaceChildren();
    const rest = hospitals.slice(hero ? 1 : 0);
    const nearRest = rest.filter((r) => r.km != null && r.km <= 60).slice(0, 7);
    const shown = nearRest.length ? nearRest : rest.slice(0, 6);
    if (shown.length) {
      listSlot.append(h('p', { class: 'muted', style: 'margin: var(--sp-1h) 0 var(--sp-1)' }, fix && fix.lat != null ? 'Then:' : `Hospitals in ${c.name}:`));
      shown.forEach((x) => listSlot.append(hospitalCard(x, fix)));
    }
    // Curated entries the distance sort pushed out of view still matter: they are the ones
    // with an English-speaking ER and an evacuation desk. Keep them one tap away.
    const curatedRest = hospitals.filter((x) => x.curated && !shown.includes(x) && x !== hero);
    if (curatedRest.length) {
      const d = h('details', { class: 'filters-collapse' }, [
        h('summary', {}, `Hospitals used to foreign patients in ${c.name} (${curatedRest.length})`),
      ]);
      const inner = h('div', {});
      curatedRest.forEach((x) => inner.append(hospitalCard(x, fix)));
      d.append(inner);
      listSlot.append(d);
    }
    const counts = careCount(active);
    countLine.textContent = counts
      ? `Searching all ${counts.hospitals.toLocaleString()} hospitals and ${(counts.total - counts.hospitals).toLocaleString()} clinics mapped in ${c.name}. Works offline.`
      : `Searching ${hospitals.length} hospitals. Loading the full map of every hospital and clinic in ${c.name}…`;

    // The province fallback now fires only when the merged data genuinely has nothing within
    // reach — with the OSM layer loaded that is rare, and it means something when it happens.
    const nothingClose = !hero || hero.km == null || hero.km > 60;
    if (nothingClose && sys) {
      const provLine = provName ? `You are in ${provName}. ` : '';
      listSlot.append(h('div', { class: 'card allergy-card', style: 'margin: var(--sp-3) 0' }, [
        h('h3', { style: 'margin: 0 0 var(--sp-1h)' }, hero ? 'That is a long way — here is what else is near you' : 'Nothing mapped close to you — here is what is there anyway'),
        h('p', { class: 'tiny', style: 'margin: 0 0 var(--sp-1h)' }, `${provLine}Not every facility is on the map, and a village health centre rarely is. What the health system guarantees where you are:`),
        h('ul', { class: 'sos-aid' }, sys.levels.map((li) => h('li', {}, li))),
        h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0 0' }, [
          'Ask for, or search for, ', h('strong', { lang: book ? book.locale : null }, sys.hospitalWord.script),
          ` (${sys.hospitalWord.roman}) — plus the name of the town you are in.`,
        ]),
        provName ? h('a', { class: 'btn ghost block btn-spaced', href: mapsSearch(`${sys.hospitalWord.script} ${provName}`), target: '_blank', rel: 'noopener' }, `🔎 Hospitals in ${provName} ↗`) : null,
      ]));
    }
    retranslate(heroSlot);
    retranslate(listSlot);
  }
  paintCare();
  // The active country first so the list fills as fast as possible, then the other three so
  // the cross-border headline above can be right. All four are precached, so after the first
  // run this costs nothing and works with no signal. The island outlines load alongside them —
  // small on their own (js/data/islands.js carries no data, only the lookup functions) but the
  // geometry they pull in on demand is precached too, so this also costs nothing offline after
  // the first run.
  {
    const at = location.hash;
    const repaint = () => { if (location.hash === at) paintCare(); };
    if (!islandsLoaded()) loadIslands().then(repaint).catch(() => { /* distance labels stand as before */ });
    const others = ['th', 'vi', 'kh', 'la'].filter((cc) => cc !== active && !isHospitalsLoaded(cc));
    const first = isHospitalsLoaded(active) ? Promise.resolve() : loadHospitals(active).then(repaint);
    first.catch(() => { /* curated view stands */ })
      .then(() => Promise.all(others.map((cc) => loadHospitals(cc).catch(() => null))))
      .then(repaint)
      .catch(() => { /* whatever loaded still shows */ });
  }

  // ---- 4. How to actually get there ---------------------------------------
  const how = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '4. How to get there'),
    infoTip('Read this before you need it. The single most useful thing on this screen is knowing, in advance, whether an ambulance is coming or whether you are making your own way.'),
  ])]);
  REACH_STEPS.forEach((s) => {
    const d = h('details', { class: 'filters-collapse' }, [h('summary', {}, `${s.ic} ${s.t}`)]);
    d.append(h('p', { class: 'tiny', style: 'margin: var(--sp-1h) 0' }, s.d));
    how.append(d);
  });
  if (sys) {
    how.append(h('p', { style: 'margin: var(--sp-3) 0 var(--sp-1)' }, [h('strong', {}, '🚑 Ambulances here: ')]));
    how.append(h('p', { class: 'tiny', style: 'margin: 0 0 var(--sp-2)' }, sys.ambulance));
    how.append(h('p', { style: 'margin: var(--sp-2) 0 var(--sp-1)' }, [h('strong', {}, '💳 Paying: ')]));
    how.append(h('p', { class: 'tiny', style: 'margin: 0 0 var(--sp-2)' }, sys.payment));
    how.append(h('p', { style: 'margin: var(--sp-2) 0 var(--sp-1)' }, [h('strong', {}, '💊 Pharmacies: ')]));
    how.append(h('p', { class: 'tiny', style: 'margin: 0' }, sys.pharmacy));
  }
  wrap.append(how);

  // ---- 5. Far from anywhere -----------------------------------------------
  const remote = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '5. If there is nothing near you'),
    infoTip('For the passes, the islands, the highlands and the long river stretches, where the journey to real care is measured in hours rather than minutes.'),
  ])]);
  remote.append(h('ul', { class: 'sos-aid' }, REMOTE_PLAN.map((li) => h('li', {}, li))));
  wrap.append(remote);

  // ---- 6. Getting out -----------------------------------------------------
  const evac = EVAC[active] || [];
  if (evac.length) {
    const ev = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
      h('h2', {}, '6. If you have to be moved'),
      infoTip('Where a serious case actually goes when the local hospital cannot treat it. Your insurer arranges and pays for this — which is why the assistance line is worth calling early, before a decision has already been made for you.'),
    ])]);
    evac.forEach((e) => ev.append(h('div', { class: 'card', style: 'margin: var(--sp-1h) 0' }, [
      h('div', {}, [h('strong', {}, e.from), ' → ', h('strong', {}, e.to)]),
      h('div', { class: 'tiny muted', style: 'margin-top: var(--sp-0h)' }, e.how),
    ])));
    wrap.append(ev);
  }

  // ---- 7. The card someone else will read ---------------------------------
  const m = medCardData();
  const card = h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
    h('h2', {}, '7. Your medical card'),
    infoTip('Stored on this device only. It is never uploaded, never included in a share link, and never sent to a translation service. Fill it in now — it exists to be read by a paramedic or a stranger holding your phone.'),
  ])]);
  MED_FIELDS.forEach((f) => card.append(field(f.label, h('input', {
    type: 'text', value: m[f.k] || '', placeholder: f.ph,
    oninput: (e) => { m[f.k] = e.target.value; save(); },
  }))));
  card.append(h('button', { class: 'btn block btn-spaced', onclick: showMedCard }, '🏥 Show it full screen'));
  wrap.append(card);

  wrap.append(h('button', { class: 'btn ghost block btn-spaced', onclick: () => go(`#sos-${active}`) }, '🆘 Back to emergency — numbers, first aid and phrases'));
  wrap.append(sourcesNote(MED_SOURCES, 'August 2026'));
  wrap.append(h('p', { class: 'disclaimer' }, 'Hospital names, capabilities and opening arrangements change. Nothing here is medical advice or a diagnosis, and none of it replaces calling the emergency number. In a life-threatening emergency, call first and read second.'));
  mount(wrap, '#home');
}
