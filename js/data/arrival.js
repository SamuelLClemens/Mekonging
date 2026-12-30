// Airport → town transport for the region's main arrival points. The cheapest reliable
// option first, then convenient ones, each with a rough fare (guidance: fares drift) and
// the scam to sidestep. Keyed by the app's city slug so the arrival assistant can match
// wherever the traveller lands. Fares are local currency unless noted.
export const ARRIVAL = {
  bangkok: {
    airport: 'Suvarnabhumi (BKK) & Don Muang (DMK)',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Bangkok', url: 'https://en.wikivoyage.org/wiki/Bangkok' },
    ],
    options: [
      { mode: '🚆 Airport Rail Link (BKK)', detail: 'Suvarnabhumi basement to Phaya Thai (BTS) / Makkasan (MRT), ~30 min into the city.', fare: '~35–45 THB', tip: 'Beats rush-hour traffic; then hop on the BTS/MRT.', estimated: true },
      { mode: '🚕 Public taxi queue', detail: 'Both airports: take a ticket at the official taxi rank on the arrivals level below.', fare: 'Meter + 50 THB airport surcharge + tolls (~250–400 THB to the centre)', tip: 'Insist on the meter.', estimated: true, unchecked: true },
      { mode: '🚌 Don Muang airport bus (A1)', detail: 'To a BTS station, about 20 min.', fare: '~30 THB', tip: 'A3 and A4 buses run into the centre for ~50 THB.', estimated: true },
      { mode: '📱 Grab / Bolt', detail: 'Fixed up-front price; meet your driver at the ride-hail pickup point.', fare: '~300–500 THB', tip: 'Handy at night or with luggage and children.', estimated: true, unchecked: true },
    ],
    scam: 'Ignore touts inside the terminal offering a “fixed” 800–1,000 THB ride. Walk to the public taxi queue or the train.',
  },
  'chiang-mai': {
    airport: 'Chiang Mai (CNX), ~4 km from the Old City',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Chiang Mai', url: 'https://en.wikivoyage.org/wiki/Chiang_Mai' },
    ],
    options: [
      { mode: '🚕 Airport taxi desk', detail: 'Fixed-fare desk in arrivals; short hop into town.', fare: '~150 THB, up to 5 people', tip: 'Very close; do not overpay for the distance.', estimated: true },
      { mode: '📱 Grab / Bolt', detail: 'Pick up outside.', fare: '~100–150 THB', tip: 'Good value into Nimman or the Old City.', estimated: true },
      { mode: '🚐 Shuttle minibus', detail: 'Drop-off at any hotel in the city; does not always run.', fare: '~50 THB', tip: 'Waits for a few passengers.', estimated: true },
    ],
    scam: 'Songthaew (red truck) drivers may quote high: agree the price first or use an app.',
  },
  phuket: {
    airport: 'Phuket (HKT), 30–45 km from the main beaches',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Phuket', url: 'https://en.wikivoyage.org/wiki/Phuket' },
    ],
    options: [
      { mode: '🚌 Airport bus', detail: 'Smart bus toward Phuket Town and the west beaches.', fare: '~100–170 THB', tip: 'Slower, but avoids the taxi mark-up.', estimated: true },
      { mode: '📱 Grab', detail: 'Fixed price to your resort; meet at the ride-hail point.', fare: '~500–800 THB to the west beaches', tip: 'Compare with the airport taxi counter.', estimated: true, unchecked: true },
      { mode: '🚕 Metered/airport taxi', detail: 'Official counter in arrivals.', fare: '~600–1,000 THB', tip: 'Confirm it is metered or a fixed official fare, not a tout.', estimated: true, unchecked: true },
    ],
    scam: 'Skip the minibus and limousine touts who quote one price then add “extras”; use the official counter or Grab.',
  },
  krabi: {
    airport: 'Krabi (KBV), ~15 km from Krabi Town, ~30 km to Ao Nang',
    checked: '2026-12-27',
    sources: [
    ],
    options: [
      { mode: '🚐 Shared van / bus', detail: 'Airport shuttle vans to Krabi Town and Ao Nang.', fare: '~90–200 THB', tip: 'The budget option; waits to fill.', estimated: true, unchecked: true },
      { mode: '🚕 Airport taxi', detail: 'Fixed-fare counter in arrivals.', fare: '~350–600 THB to Ao Nang', tip: 'Grab coverage is patchy here.', estimated: true, unchecked: true },
    ],
    scam: 'Agree the fare and destination before loading bags into any van.',
  },
  'koh-samui': {
    airport: 'Koh Samui (USM), small private airport',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Ko Samui', url: 'https://en.wikivoyage.org/wiki/Ko_Samui' },
    ],
    options: [
      { mode: '🚐 Airport minibus', detail: 'Book at the counter in arrivals; about 20 min to Chaweng, longer with several hotel stops.', fare: '~200 THB per person', tip: 'Fixed price per person.', estimated: true },
      { mode: '🚕 Fixed-fare taxi', detail: 'The island runs on agreed fares, not meters.', fare: '~300–600 THB depending on beach', tip: 'Ask your hotel for the going rate first, then agree it with the driver.', estimated: true, unchecked: true },
      { mode: '🏨 Hotel transfer', detail: 'Many stays include or sell a pickup.', fare: 'Varies', tip: 'Often the easiest with luggage; confirm when booking.' },
    ],
    scam: 'Do not expect a metered taxi: always agree the price before you get in.',
  },
  hanoi: {
    airport: 'Hanoi, Noi Bai (HAN), ~30 km north',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Hanoi', url: 'https://en.wikivoyage.org/wiki/Hanoi' },
      { org: 'Thaiest: Hanoi airport bus 86', url: 'https://thaiest.com/vietnam/travel/hanoi-airport-bus-noi-bai-airport-city-center' },
      { org: 'VinWonders: Hanoi airport buses', url: 'https://vinwonders.com/en/wonderpedia/news/hanoi-airport-bus/' },
    ],
    options: [
      { mode: '🚌 Bus 86', detail: 'Express bus to the Old Quarter / Hanoi station.', fare: '~45,000–50,000 VND', tip: 'Sources differ on the fare and on the wait between buses, which is 25 to 45 minutes.', estimated: true },
      { mode: '📱 Grab / Be', detail: 'Fixed app price; use the designated pickup area.', fare: '~250,000–350,000 VND', tip: 'Removes the fare argument.', estimated: true },
      { mode: '🚕 Metered taxi', detail: 'Stick to Mai Linh or Taxi Group from the rank.', fare: '~350,000–450,000 VND', tip: 'Make sure the meter is used.', estimated: true, unchecked: true },
    ],
    scam: 'Avoid unmarked “taxis” touting inside arrivals; overcharging and rigged meters are common. Use bus 86 or Grab.',
  },
  hcmc: {
    airport: 'Ho Chi Minh City, Tan Son Nhat (SGN), ~7 km',
    checked: '2026-12-27',
    sources: [
      { org: 'Thaiest: bus 109', url: 'https://thaiest.com/vietnam/travel/saigon-bus-109-tan-son-nhat-airport-city-center' },
      { org: 'Vietnam Tourism guide: airport to District 1', url: 'https://www.vietnamtourism.com/en/tan-son-nhat-airport-to-district-1-taxi-grab-bus-109-and-real-prices' },
    ],
    options: [
      { mode: '🚌 Bus 109 / 152', detail: 'Air-conditioned bus to the city centre / Ben Thanh.', fare: '~5,000–20,000 VND', tip: 'Sources disagree on whether the city’s 2026 free-bus programme covers airport routes; check at the stop.', estimated: true },
      { mode: '📱 Grab / Be', detail: 'Fixed price; walk to the ride-hail zone (often the multi-storey car park).', fare: '~90,000–250,000 VND', tip: 'Door to door with no haggling.', estimated: true },
      { mode: '🚕 Vinasun / Mai Linh', detail: 'Metered taxi brands from the rank.', fare: '~120,000–280,000 VND', tip: 'Use these two names to avoid clones.', estimated: true },
    ],
    scam: 'Beware look-alike taxi liveries and “broken meter” lines: use Grab or a Vinasun/Mai Linh from the official rank.',
  },
  'da-nang': {
    airport: 'Da Nang (DAD), ~3 km, almost in town',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Da Nang', url: 'https://en.wikivoyage.org/wiki/Da_Nang' },
    ],
    options: [
      { mode: '📱 Grab', detail: 'Short ride into the city or to My Khe beach.', fare: '~60,000–120,000 VND', tip: 'To Hoi An, expect ~300,000–450,000 VND by car (estimate).', estimated: true, unchecked: true },
      { mode: '🚕 Metered taxi', detail: 'Mai Linh / Vinasun from the rank.', fare: '~80,000–150,000 VND', tip: 'Confirm the meter is running.', estimated: true, unchecked: true },
      { mode: '🚐 Shuttle bus to Hoi An', detail: 'About 45 min.', fare: '~130,000 VND per person', tip: 'A cheaper way to Hoi An than a car.', estimated: true },
    ],
    scam: 'For Hoi An, agree the full car price up front: some drivers renegotiate on arrival.',
  },
  'siem-reap': {
    airport: 'Siem Reap–Angkor (SAI), ~50 km from town',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Siem Reap', url: 'https://en.wikivoyage.org/wiki/Siem_Reap' },
      { org: 'Angkor-Thom.org: getting there', url: 'https://angkor-thom.org/getting-there/' },
      { org: 'CambodiaHelp: airports', url: 'https://cambodiahelp.com/airports/' },
    ],
    options: [
      { mode: '🚌 Airport shuttle bus', detail: 'To the city station; ask at the desk about hotel drop-off.', fare: '~US$8 per person', tip: 'Allow an hour or more.', estimated: true },
      { mode: '🛺 Tuk-tuk', detail: 'Agree the fare first; drivers may have to meet you outside.', fare: '~US$15–20', tip: 'The new airport is far out.', estimated: true },
      { mode: '🚕 Airport taxi', detail: 'Official transport desk in arrivals.', fare: '~US$30–40 per car', tip: 'The road toll rose in November 2026, so fares may still move.', estimated: true },
      { mode: '📱 Grab / PassApp', detail: 'App cars and tuk-tuks.', fare: 'Price shown in the app', tip: 'Compare it with the desk.' },
    ],
    scam: 'Confirm whether a quoted price is per person or per vehicle before you agree.',
  },
  'phnom-penh': {
    airport: 'Phnom Penh, Techo (KTI), ~20 km south',
    checked: '2026-12-27',
    sources: [
      { org: 'Techo airport: public transport', url: 'https://www.techoairport.com.kh/transportation/public' },
      { org: 'Hanavi Cambodia: Techo airport', url: 'https://note.com/hanavi_cambodia/n/nc101e7d8fd3c?hl=en' },
      { org: 'CambodiaHelp: airports', url: 'https://cambodiahelp.com/airports/' },
      { org: 'MoveKH: getting around Phnom Penh', url: 'https://movekh.com/guides/getting-around-phnom-penh-ride-hailing-tuk-tuk-expats-2026/' },
    ],
    options: [
      { mode: '🚌 Airport Express Bus', detail: 'To Kouch Kanong Roundabout along Monivong Boulevard, about 05:30–23:30.', fare: '1,500 riel (~US$0.40)', tip: 'No change is given, so carry small riel notes.' },
      { mode: '📱 PassApp / Grab', detail: 'App cars; allow 45–60 min.', fare: '~US$10–20', tip: 'The price shows before you book.', estimated: true },
      { mode: '🛺 Tuk-tuk', detail: 'Agree the fare first.', fare: '~US$10–15', tip: 'One guide says tuk-tuks may not enter the airport, so you may have to walk out to one.', estimated: true },
      { mode: '🚕 Airport taxi', detail: 'From the arrivals area.', fare: '~US$25–35', tip: 'Agree the fare first.', estimated: true },
    ],
    scam: 'Agree the fare before setting off; keep small, clean US dollar notes for change.',
  },
  vientiane: {
    airport: 'Vientiane, Wattay (VTE), ~4 km',
    checked: '2026-12-27',
    sources: [
      { org: 'Vientiane Wattay airport: transportation', url: 'https://www.vientianeairport.com/transportation/' },
      { org: 'Lonely Planet: guide to Vientiane', url: 'https://www.lonelyplanet.com/articles/guide-to-vientiane-laos' },
      { org: 'Wikivoyage: Vientiane', url: 'https://en.wikivoyage.org/wiki/Vientiane' },
    ],
    options: [
      { mode: '🚌 Airport shuttle bus', detail: 'To city-centre hotels and the Central Bus Station, roughly hourly, about 08:20–19:30 by one timetable.', fare: '40,000 LAK', tip: 'Buy at the information desk.' },
      { mode: '🚕 Airport taxi', detail: 'Fixed-price coupon desk just outside arrivals.', fare: '~57,000 LAK (sedan)', tip: 'Buy the coupon at the desk rather than from touts.', estimated: true },
      { mode: '📱 Loca (app)', detail: 'Laos’s local ride-hail app.', fare: '~100,000 LAK', tip: 'Can cost more than the coupon taxi; check before booking.', estimated: true },
    ],
    scam: 'Use the official coupon desk; drivers who approach you may ask about twice as much.',
  },
  'luang-prabang': {
    airport: 'Luang Prabang (LPQ), ~4 km from the peninsula',
    checked: '2026-12-27',
    sources: [
      { org: 'Wikivoyage: Luang Prabang', url: 'https://en.wikivoyage.org/wiki/Luang_Prabang' },
    ],
    options: [
      { mode: '🚕 Airport taxi counter', detail: 'Flat fare at the exit of the arrivals hall; short ride into town.', fare: '~80,000 LAK for 1–2 people', tip: 'The newest figure found is from 2022, so it may be higher now.', estimated: true },
    ],
    scam: 'Fares are fixed at the counter: pay there, not to a tout.',
  },
};

export function getArrival(citySlug) { return ARRIVAL[citySlug] || null; }
