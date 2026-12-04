// Laos — EXTENDED places: lesser-known nature, hot/cool springs, waterfalls,
// viewpoints, national parks/protected areas, quiet river islands and standout
// local food/markets that the popular guides under-cover. Same object shape as
// PLACES_LA. Prices are GUIDANCE ranges; confirm locally (entry fees, boat
// charters and karst-park tolls change yearly and are often cash-only in kip).
// `rating` is a fair consensus synthesised from the cited reviewSources — NOT a
// verbatim copy of any single site. categories: food | culture | nature |
// nightlife | viewpoint | hotspring | waterfall | beach | market | hike | park.
export const PLACES_LA_EXT = [
  {
    id: "la-ext-nam-xay", name: "Nam Xay Viewpoint", city: "Vang Vieng", country: "la",
    recognition: 'A steep karst peak southeast of town whose bare summit rock holds a much-photographed old motorbike prop, looking out over the Nam Song valley and its dawn hot-air balloons.',
    categories: ["viewpoint", "hike", "nature"], budgetTier: "low",
    blurb: "A short but steep karst climb that opens onto the photo most people picture when they think of Vang Vieng: jagged limestone peaks above the Nam Song valley, often with a hot-air balloon drifting past at dawn or dusk. A motorbike sits at the summit as a much-photographed prop.",
    whyItFits: "Suits photographers and active travellers who want the iconic vista without the river-tubing party scene. The climb takes roughly 30-45 minutes and rewards far beyond its effort.",
    priceRange: { low: 20000, typical: 20000, high: 40000, currency: "LAK", note: "Around 20,000 LAK to climb; budget extra for the scooter ride or a tuk-tuk out of town." },
    hours: "Roughly 09:00-17:30 daily; go for sunrise or late afternoon",
    tips: ["Wear grippy shoes — the rock is sharp and gets slick after rain.", "Sunrise overlaps with the balloon launches for the classic shot.", "Bring water and small kip notes for the entrance booth; cards are not accepted."],
    scamWarnings: ["Agree any tuk-tuk fare to the trailhead before setting off, as return pricing is sometimes renegotiated."],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Nam Xay Viewpoint Vang Vieng", coords: { lat: 18.9636, lng: 102.4769 },
    bookHint: "No booking; ride or walk to the base and pay at the booth.", verified: "2026-06",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com" }, { org: "RooWanders", url: "https://www.roowanders.com/nam-xay-viewpoint/" }],
  },
  {
    id: "la-ext-blue-lagoon-3", name: "Blue Lagoon 3", city: "Vang Vieng", country: "la",
    categories: ["nature", "hotspring"], budgetTier: "low",
    blurb: "A round, turquoise spring-fed pool ringed by jungle about 20 km out of town, with bamboo rafts, a rope swing, a horizontal tree-walk over the water and a zip-line. Far quieter than the heavily touristed Blue Lagoon 1.",
    whyItFits: "For travellers who want the cool clear-water swim that Vang Vieng is famous for, minus the day-tripper crowds. The longer drive through rice country is part of the appeal.",
    priceRange: { low: 20000, typical: 40000, high: 80000, currency: "LAK", note: "Around 20,000 LAK entry plus a ~20,000 LAK toll bridge over the Nam Song; small extra for the zip-line." },
    hours: "08:00-18:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (08:00-18:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["The rough road takes about an hour by scooter; ride carefully in the wet season.", "Water is genuinely cold — best swum in the heat of the day.", "Combine it with a Nam Xay sunrise for a full Vang Vieng day."],
    scamWarnings: [],
    rating: 4.3, reviewSources: ["Tripadvisor", "Google Maps consensus", "Backpackers Wanderlust"],
    mapQuery: "Blue Lagoon 3 Vang Vieng", coords: { lat: 18.8869, lng: 102.4036 },
    bookHint: "No booking; pay at the gate. Most riders go independently by scooter.", verified: "2026-06",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com" }, { org: "Backpackers Wanderlust", url: "https://www.backpackerswanderlust.com/blue-lagoon-three-vang-vieng/" }],
  },
  {
    id: "la-ext-pha-daeng-peak", name: "Pha Daeng Peak Viewpoint", city: "Nong Khiaw", country: "la",
    recognition: 'A steep rope-assisted climb from the roadside just southwest of Nong Khiaw village, topping out at a bare rock ledge overlooking the Nam Ou, the village bridge and encircling karst peaks.',
    categories: ["viewpoint", "hike", "nature"], budgetTier: "low",
    blurb: "The most scenic of Nong Khiaw's limestone climbs, delivering a sweeping panorama over the Nam Ou river, the village bridge and an amphitheatre of karst peaks. A steep, root-and-rock trail with rope-assisted sections near the top.",
    whyItFits: "For hikers who want northern Laos at its most cinematic. The roughly 1.5-hour climb is demanding but the summit is one of the finest viewpoints in the country.",
    priceRange: { low: 50000, typical: 50000, high: 50000, currency: "LAK", note: "Around 50,000 LAK trail/entrance fee, collected at the base." },
    hours: "Daylight hours; start before 05:00 for sunrise above the mist",
    tips: ["Carry a head-torch if attempting the pre-dawn sunrise start.", "The trail is genuinely steep — bring water and proper footwear.", "Low river mist in the early morning is the signature Nong Khiaw scene."],
    scamWarnings: [],
    rating: 4.7, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Pha Daeng Peak Viewpoint Nong Khiaw", coords: { lat: 20.5667, lng: 102.6167 },
    bookHint: "No booking; pay the fee at the trailhead booth and climb independently.", verified: "2026-06",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northern-laos/nong-khiaw" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-100-waterfalls", name: "100 Waterfalls Trek", city: "Nong Khiaw", country: "la",
    categories: ["waterfall", "hike", "nature"], budgetTier: "mid",
    blurb: "A guided full-day adventure that starts with a boat ride up the Nam Ou, then wades and scrambles directly up a chain of cascades — clambering over rocks beside (and sometimes through) dozens of small falls rather than merely viewing them.",
    whyItFits: "For adventurous walkers who want a hands-on jungle day and a glimpse of remote Khmu village life. A local guide is required, which also supports the host community of Ban Sop Khan.",
    priceRange: { low: 150000, typical: 300000, high: 450000, currency: "LAK", note: "Group day-tour price per person including boat, local guide and lunch; varies with group size." },
    hours: "Full-day guided departures, typically from around 08:30",
    tips: ["Wear shoes you can soak — you will be wading and scrambling on wet rock.", "Book a day ahead through a Nong Khiaw operator so the boat and guide are arranged.", "Best flow is in and just after the wet season; dry-season levels are gentler."],
    scamWarnings: ["Use a licensed local operator; the route genuinely needs a guide and unguided attempts are discouraged."],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus", "Discover Laos"],
    mapQuery: "100 Waterfalls Trek Nong Khiaw Ban Sop Khan", coords: { lat: 20.6000, lng: 102.6500 },
    bookHint: "Book the day before at a Nong Khiaw trekking agency; the boat departs from the village pier.", verified: "2026-06",
    sources: [{ org: "Discover Laos Today", url: "https://discoverlaos.today/nong-khiaw/thing-to-do/100-waterfalls-trek" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-kong-lor", name: "Kong Lor Cave", city: "Thakhek", country: "la",
    access: { stepFree: "no", note: "Entry is boat-only across a footbridge, and the 7km river-cave passage requires disembarking into shallow water to walk a lit rocky stretch while the boat is hauled up rapids." },
    externalRatings: [
      { site: "Tripadvisor", score: 4.5, scale: 5, count: 352, url: "https://www.tripadvisor.com/Attraction_Review-g10138992-d2306807-Reviews-Kong_Lor_Cave-Phoun_Hin_Boun_Khammouane_Province.html", asOf: "2026-07" },
    ],
    recognition: 'A cave mouth at the end of Ban Kong Lor village where longtail boats enter a 7.5 km river tunnel bored by the Nam Hin Bun through a limestone mountain.',
    localName: "ຖ້ຳກອງລໍ",
    categories: ["nature", "park"], budgetTier: "mid",
    blurb: "A 7.5 km river cave on the Thakhek Loop where a longtail boat motors you through a vast pitch-black limestone tunnel carved by the Nam Hin Bun, emerging into daylight at the far end. The cathedral-scale chambers and underground river are among Southeast Asia's most extraordinary cave experiences.",
    whyItFits: "The natural highlight of the Thakhek Loop and worth the detour for anyone in central Laos, even without a motorbike. Set within the Phou Hin Boun protected area.",
    priceRange: { low: 130000, typical: 200000, high: 320000, currency: "LAK", note: "Boat charter (shared up to three passengers) plus entrance and a small headlamp/life-jacket charge; price is per boat, so split it." },
    hours: "Roughly 08:00-16:00 daily; last boats leave well before dusk",
    tips: ["Bring a dry bag and a torch — the boat can ship water over rapids in places.", "Going early avoids midday tour buses and gives the best water level.", "Stay overnight in Ban Kong Lor village to ride out at opening time."],
    scamWarnings: ["Confirm whether your fare is round-trip; some boatmen quote a one-way price and charge again for the return."],
    rating: 4.7, reviewSources: ["Lonely Planet", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Kong Lor Cave Khammouane Laos", coords: { lat: 17.9333, lng: 104.8167 },
    bookHint: "Arrange the boat on arrival at the Ban Kong Lor cave entrance; no advance booking needed.", verified: "2026-06",
    sources: [{ org: "Green Discovery Laos", url: "https://greendiscoverylaos.com/thakhek/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-tha-falang", name: "Tha Falang (Cool Spring)", city: "Thakhek", country: "la",
    categories: ["nature", "viewpoint"], budgetTier: "low",
    blurb: "A serene bend in a spring-fed river on the Thakhek Loop, where exceptionally clear water turns emerald-blue in the dry season beneath towering grey karst cliffs. A historic colonial-era picnic spot now favoured as a quiet swimming and cool-off stop.",
    whyItFits: "For loop riders and nature lovers who want a tranquil, free swim away from any crowd. The limestone-and-jungle setting is one of the most photogenic on the whole circuit.",
    priceRange: { low: 0, typical: 0, high: 20000, currency: "LAK", note: "Generally free; a small parking or local fee may apply in season." },
    hours: "Daylight hours; clearest water in the dry season (roughly November-April)",
    tips: ["Dry season delivers the vivid blue colour; the wet season turns it muddy and fast.", "Bring everything you need — there are few or no facilities on site.", "Pair it with the nearby caves on the first leg out of Thakhek."],
    scamWarnings: [],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus", "The Roaming Compass"],
    mapQuery: "Tha Falang Thakhek Loop Khammouane", coords: { lat: 17.4667, lng: 104.9500 },
    bookHint: "No booking; ride in on the loop and park at the riverside.", verified: "2026-06",
    sources: [{ org: "The Roaming Compass", url: "https://theroamingcompass.com/laos/riding-the-thakhek-loop-in-laos-your-complete-guide/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-tad-fane", name: "Tad Fane Waterfall", city: "Paksong", country: "la",
    access: { stepFree: "no", note: "Even the main viewpoint, about 100 m from the car park, is reached by a short staircase, and the better gorge and falls overlooks are on short unpaved dirt-and-rock trails that turn muddy and slippery after rain; no paved or step-free route is documented." },
    recognition: 'On the Bolaven Plateau near Paksong, twin side-by-side jets plunge about 120 m into a forested gorge, viewed from a clifftop platform beside a small resort cafe.',
    categories: ["waterfall", "viewpoint", "nature", "park"], budgetTier: "low",
    blurb: "A dramatic twin cascade plunging around 120 m off the Bolaven Plateau escarpment into a forested gorge, framed by a viewpoint within the Dong Hua Sao protected area. On windy days the spray throws up rainbows across the canyon.",
    whyItFits: "The most striking single waterfall on the Bolaven Plateau and an easy stop on the coffee-country loop out of Pakse. A short walk reaches the main viewpoint; longer trails and a zip-line cater to the more adventurous.",
    priceRange: { low: 10000, typical: 20000, high: 30000, currency: "LAK", note: "Small viewpoint entry; zip-line and guided gorge trails cost extra and are booked on site." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Combine it with a Paksong coffee-plantation visit; the plateau is the coffee heartland of Laos.", "The wet season gives the fullest flow but more cloud; dry season offers clearer views.", "Stay for a coffee at the viewpoint cafe overlooking the falls."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Discover Laos"],
    mapQuery: "Tad Fane Waterfall Paksong Bolaven Plateau", coords: { lat: 15.1903, lng: 106.1186 },
    bookHint: "No booking for the viewpoint; arrange zip-line or trekking at the on-site resort.", verified: "2026-06",
    sources: [{ org: "Discover Laos Today", url: "https://discoverlaos.today/paksong-bolaven-plateau/thing-to-do/tad-fane-fane-waterfall" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-tad-lo", name: "Tad Lo Waterfalls & Village", city: "Salavan", country: "la",
    categories: ["waterfall", "nature", "food"], budgetTier: "low",
    blurb: "A laid-back river village on the eastern edge of the Bolaven Plateau, gathered around three falls: the wide Tad Hang beside the guesthouses, Tad Lo just upstream, and the towering ~90 m Tad Soung a few kilometres up the road. Ethnic-minority villages dot the surrounding hills.",
    whyItFits: "For slow travellers who want a hammock-and-waterfall base with genuine local life rather than a tour-bus stop. Riverside guesthouses serve cheap home-cooked Lao food and there is little to do but swim and wander — which is the point.",
    priceRange: { low: 0, typical: 20000, high: 60000, currency: "LAK", note: "Tad Hang and Tad Lo are free to reach; a small fee may apply at Tad Soung. Meals at village guesthouses are inexpensive." },
    hours: "Open access; daylight for the falls",
    tips: ["Ride or hitch the 10 km up to Tad Soung for the most dramatic drop.", "Swim below Tad Hang in the dry season when the current eases.", "Eat at the riverside guesthouse kitchens — simple, fresh Lao cooking at low prices."],
    scamWarnings: [],
    rating: 4.4, reviewSources: ["Travelfish", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Tad Lo Waterfall Salavan Bolaven Plateau", coords: { lat: 15.4333, lng: 106.2333 },
    bookHint: "No booking needed; turn up and choose a riverside guesthouse in Tad Lo village.", verified: "2026-06",
    sources: [{ org: "Travelfish", url: "https://www.travelfish.org/location/laos/southern_laos/salavan/tad_lo" }, { org: "Discover Laos Today", url: "https://discoverlaos.today/salavan-province/thing-to-do/tad-lo-and-tad-hang" }],
  },
  {
    id: "la-ext-don-khon", name: "Don Khon Island & Li Phi Falls", city: "Si Phan Don", country: "la",
    categories: ["nature", "waterfall", "beach"], budgetTier: "low",
    blurb: "The quieter, larger half of the Don Det / Don Khon pair in the 4000 Islands, linked by an old French railway bridge. Bicycle past colonial-era ruins to the thundering Tat Somphamit (Li Phi) falls and out to sandy river spits that serve as the area's makeshift beaches.",
    whyItFits: "For travellers who want the Mekong-island slow life and natural drama without Don Det's backpacker bars. Flat, easy cycling links the bridge, the falls and the southern beaches.",
    priceRange: { low: 35000, typical: 55000, high: 90000, currency: "LAK", note: "Combined bridge-and-Li-Phi-falls island access fee for foreigners; bicycle hire is a few thousand kip extra per day." },
    hours: "Falls accessible during daylight; bridge crossing any time",
    tips: ["Hire a bicycle on Don Det and cross the bridge — the islands are best explored on two wheels.", "Note that the Irrawaddy dolphins are gone from the Lao stretch of the Mekong; treat any 'dolphin tour' claim sceptically.", "Sunset from the Don Khon riverbank or a southern sand spit is the highlight of the day."],
    scamWarnings: ["The Mekong Irrawaddy dolphins were declared locally extinct in Laos in 2022; reject tours promising sightings here."],
    rating: 4.4, reviewSources: ["Lonely Planet", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Don Khon Li Phi Falls Si Phan Don 4000 Islands", coords: { lat: 13.9333, lng: 105.9667 },
    bookHint: "Pay the island fee at the bridge; no advance booking for cycling or the falls.", verified: "2026-06",
    sources: [{ org: "Southeast Asia Backpacker", url: "https://southeastasiabackpacker.com/destinations/laos-2/four-thousand-islands/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-khone-phapheng", name: "Khone Phapheng Falls", city: "Si Phan Don", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.3, scale: 5, count: 256, url: "https://www.tripadvisor.com/Attraction_Review-g1015968-d7653889-Reviews-Khone_Phapheng_Falls-Don_Khong_Champasak_Province.html", asOf: "2026-07" },
    ],
    recognition: 'Near the Cambodian border, a broad thundering wall of Mekong rapids and cascades viewed from riverside platforms in a fenced park reached from Ban Nakasang.',
    localName: "ນ້ຳຕົກຕາດຄອນພະເພັງ",
    categories: ["waterfall", "nature", "viewpoint"], budgetTier: "low",
    blurb: "The most powerful waterfall on the Mekong and, by volume, the largest in Southeast Asia: a vast set of rapids and cascades crashing across the river near the Cambodian border. Viewing platforms and a riverside park let you feel the sheer force up close.",
    whyItFits: "For anyone in the 4000 Islands who wants raw natural spectacle. It is a short trip from Nakasang or the islands and pairs naturally with a Don Khon cycling day.",
    priceRange: { low: 55000, typical: 75000, high: 120000, currency: "LAK", note: "Foreigner park entry; reaching it from the islands adds a boat-and-transfer cost." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Wet-season flow (around June-October) is at its most thunderous.", "Use the upper and lower platforms for different perspectives on the rapids.", "Combine with the islands rather than visiting as a standalone trip from Pakse."],
    scamWarnings: ["Agree the full transfer price (boat plus road) before leaving the islands, as add-on fees are common."],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Renown Travel"],
    mapQuery: "Khone Phapheng Falls Champasak Laos", coords: { lat: 13.9500, lng: 106.0167 },
    bookHint: "Join a half-day tour from the islands or hire a tuk-tuk from Nakasang; pay park entry at the gate.", verified: "2026-06",
    sources: [{ org: "Renown Travel", url: "https://www.renown-travel.com/laos/pakse/si-phan-don.html" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-plain-of-jars-1", name: "Plain of Jars — Site 1 (Thong Hai Hin)", city: "Phonsavan", country: "la",
    access: { stepFree: "no", note: "The most-developed jar site, but the jar clusters sit on a hillside reached by unpaved, sloping dirt-and-grass paths from the car park; visitors must stay on MAG-cleared tracks." },
    externalRatings: [
      { site: "Tripadvisor", score: 4.5, scale: 5, count: 669, url: "https://www.tripadvisor.com/Attraction_Review-g612364-d325753-Reviews-The_Plain_Of_Jars-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    recognition: 'About 10 km from Phonsavan, grassy hillsides scattered with hundreds of giant Iron Age stone jars, flagged walking paths threading between the jars and old bomb craters.',
    categories: ["culture", "nature", "park"], budgetTier: "low",
    blurb: "The largest and most accessible cluster of the UNESCO-listed Plain of Jars: hundreds of giant Iron Age stone jars, some over two metres tall, scattered across rolling grassland. Cleared walking paths thread between the jars and old wartime bomb craters mark the same fields.",
    whyItFits: "For history-minded travellers who want one of Southeast Asia's great archaeological mysteries plus sobering context on the Secret War. Site 1 is a ten-minute drive from Phonsavan and the easiest introduction.",
    priceRange: { low: 15000, typical: 17000, high: 25000, currency: "LAK", note: "Around 15,000 LAK site entry plus a ~2,000 LAK parking fee; other jar sites charge separately." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Stay strictly on the cleared, marker-flagged paths — surrounding ground may still hold unexploded ordnance.", "Visit the local MAG/UXO information centre in Phonsavan first for essential context.", "Hire a guide or join a Phonsavan tour to link Site 1 with the quieter Sites 2 and 3."],
    scamWarnings: [],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Plain of Jars Site 1 Thong Hai Hin Phonsavan", coords: { lat: 19.4308, lng: 103.1503 },
    bookHint: "Pay at the Site 1 ticket booth; arrange a half-day multi-site tour through Phonsavan agencies.", verified: "2026-06",
    sources: [{ org: "Wikivoyage — Plain of Jars", url: "https://en.wikivoyage.org/wiki/Plain_of_Jars" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
{
    id: "la-ext-pak-ou-caves", name: "Pak Ou Caves", city: "Luang Prabang", country: "la",
    access: { stepFree: "no", note: "Reached only by boat onto a floating bamboo dock, then a flight of steps up to the lower cave and 200-plus steep, uneven stone steps to the upper cave; no wheelchair access anywhere on site." },
    recognition: 'Two limestone caves in a cliff facing the Mekong at its junction with the Nam Ou, packed with thousands of small Buddha statues, reached by boat and a stairway from the water.',
    categories: ["culture", "nature"], budgetTier: "low",
    blurb: "Two riverside limestone caves above the confluence of the Mekong and Nam Ou, crammed with thousands of old Buddha statues left by pilgrims over centuries. Reached by a scenic slow-boat trip upriver from Luang Prabang.",
    whyItFits: "For travellers wanting a half-day on the Mekong combined with an atmospheric cave shrine; boats often stop at a whisky-making village en route.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "Cave entry around 20,000-30,000 LAK; the shared slow boat from Luang Prabang is the larger, separate cost." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Take the river boat rather than the road for the scenery; allow most of a morning.", "Bring a torch for the dim upper cave (Tham Theung).", "Combine with the Ban Xang Hai whisky village stop most boats include."],
    scamWarnings: ["Agree the round-trip boat price and stops with the boatman before departing the Luang Prabang pier."],
    rating: 4.3, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Pak Ou Caves Luang Prabang", coords: { lat: 20.0500, lng: 102.2167 },
    bookHint: "Arrange a shared or private boat at the Luang Prabang riverfront; pay cave entry on arrival.", verified: "2026-06",
    sources: [{ org: "Tourism Luang Prabang (official DMO) — Pak Ou Cave (Tham Ting)", url: "https://tourismluangprabang.org/things-to-do/nature/pak-ou-cave-tham-ting/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-wat-phou", name: "Wat Phou (Vat Phou)", city: "Champasak", country: "la",
    access: { stepFree: "no", note: "The lower causeway and baray are flat, but reaching the hillside sanctuary means climbing a long flight of steep, uneven, jagged ancient stone steps with no ramp or alternative route." },
    externalRatings: [
      { site: "Tripadvisor", score: 4.4, scale: 5, count: 812, url: "https://www.tripadvisor.com/Attraction_Review-g1015988-d2011694-Reviews-Wat_Phu-Champasak_Town_Champasak_Province.html", asOf: "2026-07" },
    ],
    recognition: 'A pre-Angkorian Khmer temple stepping up the slope of Phou Kao mountain above the Mekong plain south of Pakse, approached along a causeway past two ruined stone barays.',
    localName: 'ວັດພູ · Wat Phou',
    categories: ["culture", "park", "viewpoint"], budgetTier: "low",
    blurb: "A UNESCO-listed pre-Angkorian Khmer temple complex stepping up a sacred mountainside above the Mekong plain, with a sanctuary, ancient causeways, frangipani-shaded terraces and a sweeping view from the upper shrine.",
    whyItFits: "For history lovers wanting major Khmer architecture without Angkor's crowds, on a quiet day trip from Pakse or Champasak town.",
    priceRange: { low: 50000, typical: 110000, high: 110000, currency: "LAK", note: "Foreigner entry around 50,000-110,000 LAK including the electric shuttle to the lower terraces." },
    hours: "Roughly 08:00-18:00 daily; site museum closes earlier",
    tips: ["Climb to the upper sanctuary early before the heat for the best light and views.", "Wear sturdy shoes; the upper stairs are steep and uneven.", "Visit during the Wat Phou Festival (around the February full moon) for the living pilgrimage."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Wat Phou Champasak Laos", coords: { lat: 14.8483, lng: 105.8217 },
    bookHint: "No booking; pay at the gate. Reachable by tuk-tuk or hire car from Pakse/Champasak.", verified: "2026-06",
    sources: [{ org: "UNESCO World Heritage", url: "https://whc.unesco.org/en/list/481" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-tad-yuang", name: "Tad Yuang Waterfall", city: "Paksong", country: "la",
    recognition: 'On the Bolaven coffee loop near Paksong, a broad roughly 40 m curtain of water with a viewpoint platform and a path leading down to the pool and behind the falls.',
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "A broad, photogenic 40 m waterfall on the Bolaven Plateau, framed by coffee-country forest, with a viewpoint platform and a path leading down to the splash pool and behind the curtain of water.",
    whyItFits: "One of the easiest and prettiest stops on the Bolaven coffee loop, less developed than nearby Tad Fane and good for a short walk and a swim.",
    priceRange: { low: 10000, typical: 15000, high: 20000, currency: "LAK", note: "Small entry/parking fee collected at the gate; bring cash in kip." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Walk the loop trail down to the base and behind the falls when water levels allow.", "Pair it with Tad Fane and a Paksong coffee farm on the same loop.", "Footing is slippery near the pool; wear grippy shoes."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Discover Laos"],
    mapQuery: "Tad Yuang Waterfall Paksong Bolaven", coords: { lat: 15.1900, lng: 106.1300 },
    bookHint: "No booking; ride or drive in on the Bolaven loop and pay at the gate.", verified: "2026-06",
    sources: [{ org: "Tourism Laos — Waterfalls (Tad Yuang Falls)", url: "https://www.tourismlaos.org/waterfalls/" }, { org: "Discover Laos Today — Tad Yuang Waterfall (Nguang Waterfall)", url: "https://discoverlaos.today/paksong-bolaven-plateau/thing-to-do/tad-nguang-nguag-waterfall" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vieng-xai-caves", name: "Vieng Xai Caves", city: "Vieng Xai", country: "la",
    access: { stepFree: "no", note: "Downgraded from partial: every cave chamber (the actual attraction) is entered by staircase over dim, uneven natural rock, and the caves are spread far apart requiring vehicle or bicycle transport rather than being genuinely rollable between; not step-free." },
    categories: ["culture", "nature"], budgetTier: "low",
    blurb: "A network of limestone caves in remote Houaphanh that sheltered the Pathet Lao leadership and thousands of villagers from heavy bombing during the Secret War. An excellent audio-guided tour walks through the hidden hospital, theatre and homes.",
    whyItFits: "For history-minded travellers wanting a powerful, well-presented account of the war years, away from the usual tourist trail.",
    priceRange: { low: 60000, typical: 60000, high: 100000, currency: "LAK", note: "Guided tour with audio guide; morning and afternoon tour times are fixed, so arrive ahead." },
    hours: "Guided tours at set times, typically around 09:00 and 13:00",
    tips: ["Arrive before the scheduled tour start; entry is by guided tour only.", "Bring a light jacket for the cool cave interiors.", "The town is a long haul from Sam Neua; allow a full day or an overnight."],
    scamWarnings: [],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Vieng Xai Caves Houaphanh Laos", coords: { lat: 20.4167, lng: 104.2167 },
    bookHint: "Turn up at the Vieng Xai caves visitor centre ahead of a scheduled tour slot.", verified: "2026-06",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northeastern-laos/vieng-xai" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-bokeo-gibbon", name: "The Gibbon Experience (Bokeo Nature Reserve)", city: "Huay Xai", country: "la",
    access: { stepFree: "no", note: "The multi-day activity is a steep, muddy jungle trek on earth-cut steps plus zipline platforms reached only on foot; the operator advises good fitness, making it unfeasible for wheelchair users." },
    localName: "ປ່າສະຫງວນທຳມະຊາດບໍ່ແກ້ວ",
    categories: ["nature", "hike", "park"], budgetTier: "high",
    blurb: "A multi-day conservation adventure in the Bokeo Nature Reserve where you trek through forest, zip-line between giant trees and sleep in the world's highest tree-houses, listening for the dawn calls of wild black-crested gibbons.",
    whyItFits: "For active travellers wanting a once-in-a-trip jungle experience that directly funds gibbon and forest protection. Two- and three-day options exist.",
    priceRange: { low: 4000000, typical: 5500000, high: 6500000, currency: "LAK", note: "Per-person package (roughly 190-310 USD) including guides, zip-lines, tree-house stay and meals; book well in advance." },
    hours: "Fixed multi-day departures from the Huay Xai office; not a day visit",
    tips: ["Book ahead online; places are limited and sell out in peak season.", "Pack light into a day bag; heavy luggage is stored at the office.", "A reasonable level of fitness is needed for the treks and zip-lines."],
    scamWarnings: ["Book only through the official Gibbon Experience office in Huay Xai; imitators do not access the same reserve."],
    rating: 4.7, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Gibbon Experience Huay Xai Bokeo Laos", coords: { lat: 20.3300, lng: 100.7000 },
    bookHint: "Reserve online in advance via the official Gibbon Experience; check in at the Huay Xai office.", verified: "2026-06",
    sources: [{ org: "Wikipedia — Bokeo Nature Reserve (Nam Kan National Protected Area)", url: "https://en.wikipedia.org/wiki/Bokeo_Nature_Reserve" }, { org: "The Gibbon Experience — Classic tour", url: "https://www.gibbonexperience.org/classic-tour/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-muang-ngoy", name: "Muang Ngoi Neua", city: "Nong Khiaw", country: "la",
    categories: ["nature", "viewpoint", "hike"], budgetTier: "low",
    blurb: "A tiny car-free riverside village reached by boat up the Nam Ou from Nong Khiaw, ringed by karst peaks, with hammock guesthouses, a viewpoint climb and walks out to caves and farming hamlets.",
    whyItFits: "For travellers wanting deep slow-travel calm with no traffic, just the river, the mountains and village life.",
    priceRange: { low: 25000, typical: 40000, high: 60000, currency: "LAK", note: "Shared boat fare from Nong Khiaw per person; cheaper guesthouses and meals are very inexpensive once there." },
    hours: "Boats from Nong Khiaw run mostly mid-morning; confirm the daily departure time",
    tips: ["Check the boat schedule both ways; departures can be limited to once or twice a day.", "Climb the village viewpoint at sunrise for the karst panorama.", "Bring enough cash; there is no ATM in the village."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Muang Ngoi Neua Laos", coords: { lat: 20.7000, lng: 102.6833 },
    bookHint: "Buy a boat ticket at the Nong Khiaw pier; choose a riverside guesthouse on arrival.", verified: "2026-06",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northern-laos/muang-ngoi-neua" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
{
    id: "la-ext-nam-ha-ecotrek", name: "Nam Ha Protected Area Eco-Trek", city: "Luang Namtha", country: "la",
    access: { stepFree: "no", note: "A 10-15km guided jungle trek with steep climbs, muddy riverbanks and rocky ridges on unbuilt forest paths; there is no made-up trail, so it is not navigable by wheelchair." },
    localName: "ປ່າສະຫງວນແຫ່ງຊາດນ້ຳຫ້າ",
    categories: ["nature", "hike", "park"], budgetTier: "mid",
    blurb: "A pioneering community-based trekking programme in the Nam Ha protected area of the far north, where licensed local guides lead one to three day hikes through forest to Akha, Khmu and Lanten villages, with overnights in community lodges.",
    whyItFits: "For travellers who want responsible jungle trekking and genuine hill-village encounters, with fees shared among the host communities.",
    priceRange: { low: 400000, typical: 700000, high: 1400000, currency: "LAK", note: "Per person for a 1 to 3 day guided trek including guide, village homestay and meals; cheaper per head in a group." },
    hours: "Treks booked through Luang Namtha tour offices; multi-day departures",
    tips: ["Book through a licensed Luang Namtha operator that works with the protected-area programme.", "Bring sturdy shoes and a light pack; trails can be muddy in the wet season.", "Group bookings lower the per-person price considerably."],
    scamWarnings: ["Use only licensed operators tied to the Nam Ha community programme so fees reach the villages."],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Nam Ha National Protected Area Luang Namtha", coords: { lat: 20.9500, lng: 101.4000 },
    bookHint: "Book at a licensed trekking office in Luang Namtha town a day or two ahead.", verified: "2026-06",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northern-laos/luang-namtha" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-katamtok", name: "Tad Katamtok Waterfall", city: "Paksong", country: "la",
    categories: ["waterfall", "nature", "viewpoint"], budgetTier: "low",
    blurb: "A remote and rarely visited waterfall on the Bolaven Plateau, plunging around 100 m in a single dramatic drop into a forested gorge, viewed from a quiet clifftop platform reached by rough back-roads.",
    whyItFits: "For adventurous travellers exploring the Bolaven loop who want a spectacular fall almost entirely to themselves, away from the busier cascades.",
    priceRange: { low: 0, typical: 10000, high: 20000, currency: "LAK", note: "Generally free or a small parking fee; the cost is the rough ride to reach it." },
    hours: "Daylight hours; clearest views in the dry season",
    tips: ["The access track is rough, so ride carefully or take a sturdy vehicle.", "There are few facilities, so bring water and snacks.", "Pair it with Tad Yuang and Tad Fane on a fuller Bolaven day."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus", "Discover Laos"],
    mapQuery: "Tad Katamtok Waterfall Bolaven Plateau Laos", coords: { lat: 15.0700, lng: 106.3000 },
    bookHint: "No booking; reach it by motorbike or hire car on the Bolaven loop.", verified: "2026-06",
    sources: [{ org: "Discover Laos Today — Tad Katamtok Waterfall", url: "https://discoverlaos.today/sekong/thing-to-do/tad-katamtok-waterfall" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-dong-natad", name: "Dong Natad Community Forest", city: "Savannakhet", country: "la",
    access: { stepFree: "no", note: "Visited on guided 10-14 km jungle treks over unpaved forest trails, rocky outcrops and bamboo groves; requires moderate fitness and cannot be navigated by wheelchair." },
    categories: ["nature", "culture"], budgetTier: "low",
    blurb: "A sacred old-growth forest and lake near Savannakhet where village-led half- and full-day tours show how locals harvest honey, mushrooms, insects and resin, ending with a home-cooked lunch by the water. A gentle window into rural Lao life.",
    whyItFits: "For travellers wanting easy, low-key community ecotourism and an authentic taste of southern Lao village livelihoods close to a town.",
    priceRange: { low: 100000, typical: 180000, high: 280000, currency: "LAK", note: "Per person for a guided community walk with lunch; lower per head in a small group." },
    hours: "Half- and full-day tours arranged through the Savannakhet eco-guide unit",
    tips: ["Book through the Savannakhet provincial tourism / eco-guide office.", "Combine it with the nearby That Ing Hang stupa.", "Bring insect repellent and water for the forest walk."],
    scamWarnings: [],
    rating: 4.3, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Dong Natad Savannakhet Laos", coords: { lat: 16.6200, lng: 104.8000 },
    bookHint: "Book through the Savannakhet eco-guide / provincial tourism office.", verified: "2026-06",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/southern-laos/savannakhet" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
{
    id: "la-ext-talat-sao", name: "Talat Sao Morning Market", city: "Vientiane", country: "la",
    recognition: 'Vientiane central market, a large multi-storey complex with an adjoining modern mall wing at the Lane Xang and Khu Vieng junction near the bus station.',
    localName: 'ຕະຫຼາດເຊົ້າ · Talat Sao',
    categories: ["market", "culture"], budgetTier: "low",
    blurb: "Vientiane main market, a sprawling complex selling textiles, silver, gold, handicrafts and electronics alongside a modern mall wing and a busy food court.",
    whyItFits: "For travellers wanting Lao textiles and silverware plus a cheap, varied lunch in the capital.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free to enter; bargain on handicrafts and bring kip for the food court." },
    hours: "Roughly 07:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 07:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["The food court is excellent value for a quick Lao lunch.", "Compare prices across stalls before buying textiles or silver."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Talat Sao Morning Market Vientiane", coords: { lat: 17.965, lng: 102.614 },
    bookHint: "No booking; central and walkable.", verified: "2026-06",
    sources: [{ org: "Wikipedia — Talat Sao", url: "https://en.wikipedia.org/wiki/Talat_Sao" }, { org: "Tourism Laos — Vientiane Capital (Talat Sao)", url: "https://www.tourismlaos.org/central-provinces/vientiane-capital/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-phosy-market", name: "Phosy Market (Talat Phosy)", city: "Luang Prabang", country: "la",
    access: { stepFree: "partial", note: "A ground-level market (part covered hall for dry goods and cooked food, part open-air produce under umbrellas) with no stairs, but aisles are narrow and crowded and the wet-market sections have uneven, wet, slippery floors." },
    categories: ["market", "food"], budgetTier: "low",
    blurb: "The largest fresh market in Luang Prabang, where locals shop for produce, herbs, river fish, grilled snacks and Lao coffee well away from the tourist night market.",
    whyItFits: "For travellers wanting an authentic, non-touristy fresh market and a genuine taste of daily Lao life.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free to wander; bring small kip notes for snacks and coffee." },
    hours: "Best in the early morning, daily",
    tips: ["Go early for the freshest produce and the morning food stalls.", "It is a few kilometres from the centre, so take a tuk-tuk or bicycle."],
    scamWarnings: [],
    rating: 4.1, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Phosy Market Luang Prabang", coords: { lat: 19.886, lng: 102.143 },
    bookHint: "No booking; tuk-tuk or bicycle from the old town.", verified: "2026-06",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },

  // --- Phase 5 content batch 4: where to stay + signature experiences (Laos) ---
  {
    id: "la-ext-nongkhiaw-homestay", name: "Nong Khiaw & Muang Ngoi riverside homestay", city: "Nong Khiaw", country: "la",
    categories: ["stay", "nature", "culture"], budgetTier: "low",
    kidFriendly: true, stayType: "homestay", stayDuration: "short",
    activities: ["homestay", "trekking", "kayaking", "viewpoints", "village-life"],
    amenities: ["home-cooked-meals", "shared-bathroom", "river-views"],
    blurb: "Karst peaks rear straight out of the Nam Ou river at Nong Khiaw, and an hour upriver by boat lies road-free Muang Ngoi. Village families host guests for treks to hill-tribe villages, caves and the famous viewpoints.",
    whyItFits: "Northern Laos at its most beautiful and unhurried — for trekkers and families who want river life, viewpoints and a homestay over a hotel.",
    priceRange: { low: 100000, typical: 200000, high: 400000, currency: "LAK", note: "Per person per night; simple homestays and river bungalows. Guided treks and boats are booked separately in the village." },
    hours: "Arrive by boat or bus and check in during the afternoon",
    tips: ["Climb to the Nong Khiaw (Pha Daeng) viewpoint at dawn before it heats up.", "Take the Nam Ou boat to Muang Ngoi for the road-free village experience.", "Carry cash; ATMs are limited and often out of service."],
    scamWarnings: [],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nong Khiaw homestay Nam Ou river", coords: { lat: 20.5667, lng: 102.6167 },
    bookHint: "Book a village homestay + trek on arrival, or a day or two ahead online.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Nong Khiaw (See)", url: "https://en.wikivoyage.org/wiki/Nong_Khiaw#See" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-luangprabang-hostels", name: "Luang Prabang hostels", city: "Luang Prabang", country: "la",
    categories: ["stay", "hostel"], budgetTier: "low",
    kidFriendly: false, stayType: "hostel", stayDuration: "short",
    amenities: ["wifi", "air-con", "lockers", "common-area", "breakfast", "bicycles"],
    blurb: "The UNESCO old town and the streets just across the river hold friendly, good-value hostels — a cheap base for the dawn alms-giving, the night market and day trips to Kuang Si Falls.",
    whyItFits: "The most affordable, social short-stay base in Laos's loveliest town, walkable or a short bike ride from the temples and the river.",
    priceRange: { low: 80000, typical: 150000, high: 350000, currency: "LAK", note: "Per night for a dorm bed; privates run higher. Many rent bicycles and lend gear for the falls." },
    hours: "Check-in typically from 14:00",
    tips: ["Rent a bicycle — the old town is flat and pedestrian-friendly.", "If you watch the dawn alms-giving, stay back and quiet; do not buy sticky rice from touts to offer.", "Book ahead over Lao New Year (Pi Mai, April) when the town fills."],
    scamWarnings: [],
    rating: 4.4, reviewSources: ["Hostelworld", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Luang Prabang hostel old town", coords: { lat: 19.8845, lng: 102.1348 },
    bookHint: "Compare dorms on Hostelworld or Booking; walk-ins are easy outside Pi Mai.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Luang Prabang (Sleep)", url: "https://en.wikivoyage.org/wiki/Luang_Prabang#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-dondet-bungalows", name: "Si Phan Don (4000 Islands) river bungalows", city: "Don Det", country: "la",
    categories: ["stay", "nature", "beach"], budgetTier: "low",
    kidFriendly: true, stayType: "guesthouse", stayDuration: "both",
    activities: ["hammock", "kayaking", "cycling", "dolphin-watching", "waterfalls"],
    amenities: ["river-views", "hammocks", "restaurant", "bicycles"],
    blurb: "Where the Mekong braids into thousands of islets at the Cambodian border, Don Det and Don Khon offer the ultimate slow-down: riverside bungalows with a hammock, sunset over the water, and bikes to the falls and old French railway.",
    whyItFits: "The classic Laos chill-out — dirt-cheap river bungalows for backpackers, plus quieter Don Khon for families; easy to linger for days.",
    priceRange: { low: 80000, typical: 180000, high: 400000, currency: "LAK", note: "Per night; basic fan bungalows are cheapest, riverfront and air-con cost more." },
    hours: "Check-in afternoon; reached by boat from Nakasang",
    tips: ["Don Det's 'sunrise side' is quieter than the party 'sunset side'.", "Cycle to the Li Phi and Khone Phapheng falls and look for rare Irrawaddy dolphins off Don Khon.", "Electricity and wifi can be patchy; bring a power bank."],
    scamWarnings: [],
    rating: 4.3, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Don Det 4000 Islands bungalow Laos", coords: { lat: 13.9226, lng: 105.9403 },
    bookHint: "Many bungalows are walk-in; boats leave from Nakasang pier. Book ahead only in peak season.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Don Det (Sleep)", url: "https://en.wikivoyage.org/wiki/Don_Det#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vientiane-longstay", name: "Vientiane long-stay (serviced apartments)", city: "Vientiane", country: "la",
    categories: ["stay", "apartment"], budgetTier: "mid",
    kidFriendly: true, stayType: "apartment", stayDuration: "long",
    activities: ["long-stay", "cafes", "cycling"],
    amenities: ["wifi", "kitchen", "pool", "laundry"],
    blurb: "Laos's low-key riverside capital has the country's best long-stay options: serviced apartments and small condos near the Mekong promenade, cafés and NGOs, with Thailand a short hop across the Friendship Bridge.",
    whyItFits: "The practical base for a month or more in Laos — quiet, walkable and cheap, with easy visa runs to Nong Khai in Thailand.",
    priceRange: { low: 5000000, typical: 8000000, high: 14000000, currency: "LAK", note: "Per MONTH on a longer lease (roughly 250–650 USD); nightly rates are far higher. Utilities usually extra." },
    hours: "Viewings by appointment",
    tips: ["Negotiate monthly rates directly with the building or a local agent.", "The riverfront and Chao Anouvong areas are the most walkable.", "Wifi is decent in the city but slower than Thailand/Vietnam — check speeds before committing to remote work."],
    scamWarnings: ["View the actual unit and read the lease before paying a deposit."],
    rating: 4.2, reviewSources: ["Google Maps consensus", "Expat community reports"],
    mapQuery: "Vientiane serviced apartment riverside", coords: { lat: 17.9757, lng: 102.6331 },
    bookHint: "Compare monthly listings with local agents; nightly OTAs are poor value for long stays.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Vientiane (Sleep)", url: "https://en.wikivoyage.org/wiki/Vientiane#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }],
  },
  {
    id: "la-ext-vangvieng-outdoors", name: "Vang Vieng outdoor adventures", city: "Vang Vieng", country: "la",
    localName: "ວັງວຽງ",
    categories: ["nature", "hike", "beach"], budgetTier: "mid",
    kidFriendly: true,
    activities: ["kayaking", "tubing", "caving", "lagoons", "hot-air-balloon", "cycling"],
    blurb: "Once infamous for river-tubing party excess, Vang Vieng has reinvented itself as an outdoor playground amid dreamlike karst: kayak and tube the Nam Song, swim the blue lagoons, explore caves, and drift over it all in a dawn hot-air balloon.",
    whyItFits: "The most action-packed stop in Laos, now family-friendly by day — lagoons and caves for kids, balloons and viewpoints for everyone.",
    priceRange: { low: 50000, typical: 200000, high: 600000, currency: "LAK", note: "Tubing/kayak/lagoon entries are cheap (tens of thousands of LAK); balloon and zip-line rides are the pricey splurge." },
    hours: "Activities run daylight hours; balloons at sunrise and sunset",
    tips: ["Do the blue lagoons early — Lagoon 1 is closest and busiest; the further ones are quieter.", "Tubing is tamer and safer now, but wear a life jacket and skip it in high water.", "A sunrise hot-air balloon over the karsts is the signature splurge."],
    scamWarnings: ["Rent scooters from a reputable shop and photograph any existing damage to avoid deposit disputes."],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Vang Vieng blue lagoon Nam Song", coords: { lat: 18.9237, lng: 102.447 },
    bookHint: "Book activities in town on the day; balloons and zip-lines a day ahead in peak season.", verified: "2026-07",
    sources: [{ org: "Wikipedia — Vang Vieng", url: "https://en.wikipedia.org/wiki/Vang_Vieng" }, { org: "Wikivoyage — Vang Vieng (Do)", url: "https://en.wikivoyage.org/wiki/Vang_Vieng#Do" }, { org: "Tourism Laos — Vientiane Province (Vang Vieng)", url: "https://www.tourismlaos.org/central-provinces/vientiane-province/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-mekong-slowboat", name: "Mekong slow boat to Luang Prabang", city: "Huay Xai", country: "la",
    access: { stepFree: "no", note: "Boarding means descending a steep dirt riverbank and crossing narrow planks onto a low wooden long-boat fitted with fixed bench/car seats; there is no level boarding and no accessible facilities aboard." },
    categories: ["nature", "culture", "transport"], budgetTier: "mid",
    kidFriendly: true, stayDuration: "short",
    activities: ["boat", "mekong", "scenic", "villages"],
    blurb: "From Huay Xai on the Thai border, the two-day public slow boat drifts down the Mekong to Luang Prabang, overnighting in the river town of Pakbeng. It is a Southeast Asia rite of passage: riverbank villages, forested gorges and no hurry at all.",
    whyItFits: "A journey that is the destination — the classic, scenic way to arrive in Luang Prabang, and a memorable (if long) day for families who bring snacks and games.",
    priceRange: { low: 500000, typical: 800000, high: 1300000, currency: "LAK", note: "Public two-day slow boat, one way, excluding the Pakbeng guesthouse. Avoid the noisy, unsafe 'speedboats'." },
    hours: "Departs Huay Xai mid-morning; two days with a night in Pakbeng",
    tips: ["Bring a cushion, snacks and water — benches are hard and the day is long.", "Book the boat, not the fast 'speedboat' (loud and dangerous).", "Arrange your Pakbeng guesthouse on arrival; there are plenty."],
    scamWarnings: ["Buy the boat ticket at the pier office or a reputable agent, not from touts quoting inflated 'VIP' fares."],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Huay Xai slow boat pier to Luang Prabang", coords: { lat: 20.276, lng: 100.4128 },
    bookHint: "Buy at the Huay Xai boat pier or via a guesthouse; combine with the Thai border crossing at Chiang Khong.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Huay Xai (Go next)", url: "https://en.wikivoyage.org/wiki/Huay_Xai#Go_next" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-namha-trek", name: "Nam Ha NPA trek & jungle camp (Luang Namtha)", city: "Luang Namtha", country: "la",
    localName: "ປ່າສະຫງວນແຫ່ງຊາດນ້ຳຫ້າ",
    categories: ["stay", "camping", "nature"], budgetTier: "mid",
    kidFriendly: true, stayType: "tent", stayDuration: "short",
    activities: ["trekking", "jungle", "camping", "kayaking", "wildlife", "village-visit"],
    amenities: ["guides", "meals-included", "tent", "homestay-nights"],
    blurb: "The Nam Ha National Protected Area is Laos's pioneering community ecotourism zone: guided one- to three-day treks through rainforest to overnight in simple jungle camps or ethnic-minority villages, with kayaking on the Nam Tha river and fees returning to the guides' communities.",
    whyItFits: "The tent-and-trek end of Laos, done responsibly — an authentic, low-cost wilderness experience. Gentle one-day and river options suit families; multi-day jungle camps suit hardier trekkers.",
    priceRange: { low: 350000, typical: 700000, high: 1500000, currency: "LAK", note: "Guidance, per person. One- to two-day community treks incl. guide, food and a camp or homestay night; longer trips cost more. A larger group lowers the per-person rate." },
    hours: "Trips depart Luang Namtha mornings; book a day ahead",
    tips: ["Book through a licensed Luang Namtha operator or the provincial tourism office, not touts.", "A larger group sharply cuts the per-person price — ask to join an existing departure.", "Go in the November–March dry season; bring a torch, long sleeves and cash."],
    scamWarnings: ["Use only licensed operators — they hold the NPA permits and share fees with the villages."],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nam Ha NPA trekking Luang Namtha", coords: { lat: 20.9490, lng: 101.4025 },
    bookHint: "Book at a licensed Luang Namtha trekking office; join a group to lower the per-person cost.", verified: "2026-07",
    sources: [{ org: "Wikipedia — Nam Ha National Protected Area", url: "https://en.wikipedia.org/wiki/Nam_Ha_National_Protected_Area" }, { org: "Tourism Laos — Luang Namtha Province (Nam Ha National Protected Area)", url: "https://www.tourismlaos.org/northern-provinces/luang-namtha-province/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-luangprabang-resort", name: "Luang Prabang riverside resort", city: "Luang Prabang", country: "la",
    categories: ["stay", "resort"], budgetTier: "high",
    kidFriendly: true, stayType: "resort", stayDuration: "short",
    activities: ["pool", "spa", "cycling", "temples", "boat", "waterfall"],
    amenities: ["pool", "spa", "restaurant", "river-view", "wifi", "bicycles", "airport-transfer"],
    blurb: "UNESCO-listed Luang Prabang wears its with-money tier beautifully: boutique resorts in restored French-Lao villas along the Mekong and Nam Khan, with gardens, pools, spas and river views, a short stroll from the night market and the dawn almsgiving.",
    whyItFits: "The luxury end of Laos, in its most enchanting town — a pool and spa to return to after Kuang Si Falls and temple mornings. Family suites and a gentle pace make it easy with children.",
    priceRange: { low: 900000, typical: 2000000, high: 6000000, currency: "LAK", note: "Guidance, per night. Low end is a smart 3★ with a pool; the high end is 5★ heritage resorts. Peak season (November–February) and festivals push rates up." },
    hours: "Check-in from early afternoon",
    tips: ["Stay on the Nam Khan (quieter) or Mekong (sunset) side, both walkable to the centre.", "Ask the resort to arrange the Kuang Si Falls trip and a sunset Mekong cruise.", "The old-town peninsula is a protected zone — watch the dawn almsgiving respectfully, from a distance."],
    scamWarnings: ["Book directly or via a reputable OTA; confirm airport pickup, as tuk-tuks overcharge from the airport."],
    rating: 4.7, reviewSources: ["Booking.com", "Agoda", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Luang Prabang riverside boutique resort", coords: { lat: 19.8867, lng: 102.1350 },
    bookHint: "Compare Booking/Agoda for the same villa resort; book river-view rooms and transfers ahead in peak season.", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Luang Prabang (Sleep)", url: "https://en.wikivoyage.org/wiki/Luang_Prabang#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vientiane-herbal-sauna", name: "Traditional Lao Herbal Sauna at Wat Sok Pa Luang", city: "Vientiane", country: "la",
    access: { stepFree: "no", note: "Confirmed as a two-storey wooden building raised on tall stilts at the end of a garden path in the grove, with massage on bamboo beds in an open wooden hut; wooden steps up to the deck are unavoidable and there is no level access." },
    recognition: 'A raised wooden herbal-steam hut in the forested grounds of Wat Sok Pa Luang monastery on the southern edge of the city, with shaded rest decks around it.',
    localName: 'ວັດໂສກປາຫຼວງ · Wat Sok Pa Luang',
    categories: ["wellness", "culture"], budgetTier: "low",
    kidFriendly: false,
    activities: ["spa", "massage"],
    blurb: "A long-running temple-run herbal steam sauna in a leafy forest monastery on the edge of Vientiane, where steam is infused with lemongrass, kaffir lime and medicinal herbs. Visitors alternate steam sessions with rest on shaded wooden decks and can add a traditional Lao massage.",
    whyItFits: "It is a distinctive wellness and herbal-sauna experience, an activity not yet represented among the covered cities.",
    priceRange: { low: 15000, typical: 40000, high: 120000, currency: "LAK", note: "Guidance only: covers sauna entry per person; a traditional massage add-on is charged separately per hour per person." },
    hours: "Daily afternoons approximately 13:00 to 19:00",
    tips: ["Bring or rent a sarong and a towel, as you change before entering the steam room", "Drink plenty of water and rest between cycles, as the herbal steam is intense", "Arrive mid-afternoon on a weekday for a quieter, more meditative session"],
    scamWarnings: [],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Wat Sok Pa Luang herbal sauna, Vientiane, Laos", coords: { lat: 17.94, lng: 102.62 },
    bookHint: "Walk in; no reservation is needed for the sauna, though massages are first come first served", verified: "2026-07",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-pakse-bolaven-coffee-tour", name: "Bolaven Plateau Coffee Farm Day Tour from Pakse", city: "Pakse", country: "la",
    categories: ["food", "nature", "culture"], budgetTier: "mid",
    kidFriendly: true,
    activities: ["coffee", "waterfall"],
    blurb: "A guided day loop from Pakse up onto the cool Bolaven Plateau to visit smallholder Arabica and Robusta farms, learn the harvest-to-roast process and taste freshly brewed Lao coffee. Most itineraries pair the farm with a stop at one of the plateau's roadside waterfalls.",
    whyItFits: "It is a signature coffee experience anchored in Pakse, a gateway city thinly covered in the current guide.",
    priceRange: { low: 250000, typical: 400000, high: 700000, currency: "LAK", note: "Guidance only: covers a shared small-group day tour per person including transport, guide and farm coffee tasting; lunch may be extra." },
    hours: "Full-day tours typically depart 08:30 and return late afternoon",
    tips: ["Bring a light layer, as the plateau is noticeably cooler and wetter than Pakse", "Buy roasted beans directly from the farm for the freshest and fairest-priced coffee", "Confirm whether lunch and waterfall entry fees are included when booking"],
    scamWarnings: ["Compare a couple of operators in Pakse, as some rebrand identical loops at inflated prices"],
    rating: 4.5, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Bolaven Plateau coffee farm, Pakse, Champasak, Laos", coords: { lat: 15.12, lng: 105.8 },
    bookHint: "Book through a Pakse guesthouse or tour agency the day before; private car options available", verified: "2026-07",
    sources: [{ org: "Tourism Laos — Champasak Province (Bolaven coffee)", url: "https://www.tourismlaos.org/southern-provinces/champasak-province/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vientiane-khao-piak-sen-shops", name: "Vientiane khao piak sen noodle shops", city: "Vientiane", country: "la",
    categories: ["food"], budgetTier: "low",
    isLocal: true,
    kidFriendly: true,
    blurb: "Morning-only shophouses across central Vientiane ladle out khao piak sen, the Lao comfort classic of hand-cut chewy rice-tapioca noodles in a gingery chicken or pork broth, finished at the table with crispy garlic, herbs, lime and chilli. Look for the busiest doorways around Ban Anou and the old quarter.",
    whyItFits: "Khao piak sen is the breakfast every Vientiane local swears by and it never appears on tourist menus done properly; hitting a morning noodle shop is the fastest way to eat like a resident.",
    priceRange: { low: 20000, typical: 30000, high: 50000, currency: "LAK", note: "Guidance per bowl; a standard bowl runs about 25,000-35,000 LAK, extra meat or a fried breadstick (patongko) for dunking adds 10,000-15,000 LAK." },
    hours: "Daily roughly 06:00-13:00; the best-known shops sell out of noodles by late morning",
    tips: ["Go before 09:00; the broth is richest and the hand-cut noodles freshest early", "Order a patongko fried doughstick to dip in the broth, the classic local move", "Season your own bowl from the caddy: crispy garlic oil, chilli, lime and fish sauce", "Pick whichever shop has the most motorbikes parked outside; locals vote with their wheels"],
    scamWarnings: ["Prices are honest at noodle shops; just confirm the note denominations when paying, as LAK bills have many zeroes"],
    rating: 4.6, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "khao piak sen Vientiane", coords: { lat: 17.97, lng: 102.61 },
    bookHint: "No booking; arrive early, share tables at busy shops", verified: "2026-07",
    sources: [{ org: "Tourism Laos (Ministry of Information, Culture and Tourism)", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vientiane-ban-anou-night-market", name: "Ban Anou night food market", city: "Vientiane", country: "la",
    categories: ["food", "market"], budgetTier: "low",
    isLocal: true,
    kidFriendly: true,
    blurb: "Every evening a short street in the Ban Anou quarter turns into Vientiane's favourite takeaway kitchen: charcoal grills of ping kai (grilled chicken) and Lao sausage, tubs of jeow dips, papaya salad pounded to order, crispy rice salad (nam khao), steamed sticky rice and coconut sweets, all sold by long-standing family stalls.",
    whyItFits: "It is the most concentrated, most local street-food cluster in the capital, ideal for assembling a classic Lao grazing dinner of sticky rice, grilled meat and tam mak hoong in one lane.",
    priceRange: { low: 10000, typical: 30000, high: 60000, currency: "LAK", note: "Guidance per item; skewers and sweets from about 10,000-20,000 LAK, a grilled chicken half or nam khao portion around 35,000-60,000 LAK." },
    hours: "Daily roughly 17:00-22:00; best selection between 18:00 and 20:00",
    tips: ["Ask for tam mak hoong pounded mild (bo pet) unless you genuinely want Lao-level chilli", "Buy sticky rice in a woven basket and eat with your fingers, pinch and dip style", "Most stalls are takeaway; carry your haul two blocks to the Mekong riverfront to eat", "Bring small LAK notes; stalls struggle to change 100,000 bills at peak time"],
    scamWarnings: ["Prices are posted or standard for locals; simply double-check the total when several items are bagged together"],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Ban Anou night market Vientiane", coords: { lat: 17.97, lng: 102.61 },
    bookHint: "No booking; takeaway stalls, come with an appetite and small notes", verified: "2026-07",
    sources: [{ org: "Wikivoyage — Vientiane (Eat)", url: "https://en.wikivoyage.org/wiki/Vientiane#Eat" }, { org: "Tourism Laos (Ministry of Information, Culture and Tourism)", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-luang-prabang-belmond-phou-vao",
    access: { stepFree: "partial", note: "Unlike the older heritage-building hotels on this shortlist, this is a purpose-built modern resort, and general listings describe accessible rooms and wheelchair access across the grounds — but it is explicitly a hilltop property (Phou Vao means 'kite hill'), so expect gentle-to-moderate slopes between pavilions, the pool and reception even where individual paths are paved." },
    afterDark: { openAfterDark: true, lit: true, note: "24-hour front desk confirmed directly, with multilingual staff on hand for evening arrivals — a staffed, lit entrance and driveway follow from reception genuinely operating through the night." },
    recognition: 'A hilltop resort on Phou Vao just outside the old town, its lotus-pond spa and infinity pool looking across the temple roofs toward Mount Phousi.',
    name: "Belmond La Residence Phou Vao",
    city: "Luang Prabang",
    country: "la",
    categories: ["stay", "resort"],
    budgetTier: "high",
    stayType: "resort",
    stayDuration: "short",
    kidFriendly: true,
    isLocal: false,
    blurb: "A hilltop resort on Phou Vao, the 'hill of kites', overlooking Luang Prabang's temple roofs and Mount Phousi, known for its frangipani gardens, rosewood-and-cotton Lao interiors and an infinity pool facing the mountains. It has long been the town's flagship luxury address under the Belmond (formerly Orient-Express) group.",
    whyItFits: "A short, high-budget Luang Prabang stay with space and silence above the old town: sunset pool views toward Phousi, spa pavilions on a lotus pond and a free shuttle down to the night market and temples.",
    activities: [
      "infinity-pool",
      "spa-on-lotus-pond",
      "lao-cooking-class",
      "alms-giving-etiquette-briefing",
      "mount-phousi-views",
      "old-town-shuttle",
    ],
    amenities: [
      "infinity-pool",
      "spa",
      "restaurant",
      "bar",
      "gardens",
      "free-town-shuttle",
      "concierge",
      "airport-transfer",
      "free-wifi",
    ],
    priceRange: {
      low: 7000000,
      typical: 9500000,
      high: 14000000,
      currency: "LAK",
      note: "Guidance for a base Garden Junior Suite per night; pricing is effectively USD-linked (roughly USD 320-650), so LAK figures move with the exchange rate.",
    },
    hours: "Check-in ~14:00, check-out ~12:00",
    tips: [
      "The resort sits on a hill about ten minutes from the old town; use the complimentary shuttle rather than walking in the heat.",
      "Book a sunset table by the infinity pool for the view across to Mount Phousi.",
      "November to February is the cool, dry peak; book well ahead as the property is small.",
      "If you attend the dawn alms-giving, follow the etiquette briefing and keep a respectful distance from the monks.",
    ],
    scamWarnings: [
      "Arrange airport pickup through the resort; unlicensed drivers at Luang Prabang airport may overcharge for the short transfer.",
      "Buy alms-giving offerings only from reputable sources arranged by your hotel; street vendors near the route sell overpriced or spoiled rice to tourists.",
    ],
    rating: 4.7,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    externalRatings: [{ site: "Tripadvisor", score: 4, scale: 5, count: 1027, url: "https://www.tripadvisor.com/Hotel_Review-g295415-d505986-Reviews-Belmond_La_Residence_Phou_Vao-Luang_Prabang_Luang_Prabang_Province.html", asOf: "2026-07" }],
    mapQuery: "Belmond La Residence Phou Vao Luang Prabang",
    coords: { lat: 19.8765, lng: 102.1345 },
    bookHint: "Book directly with Belmond three or more months ahead for November-February, since the resort has few rooms and holiday weeks sell out early.",
    verified: "2026-08",
    sources: [
      { org: "Tourism Laos", url: "https://www.tourismlaos.org" },
      { org: "Tripadvisor", url: "https://www.tripadvisor.com" },
      { org: "Belmond (official)", url: "https://www.belmond.com/hotels/asia/laos/luang-prabang/belmond-la-residence-phou-vao/" },
    ],
  },
  {
    id: "la-ext-vientiane-settha-palace",
    access: { stepFree: "partial", note: "This small (29-room), two-storey 1932 building has NO lift — multiple guest reviews consistently describe an original spiral staircase as the only way to upper-floor rooms, with several travellers flagging it as a real downside. Ground-floor rooms and the garden/pool/restaurant areas should still be reachable at grade; request a ground-floor room explicitly if stairs are a problem." },
    afterDark: { openAfterDark: true, lit: true, note: "24-hour front desk confirmed directly, staffed day and night — a lit entrance and garden approach follow from reception genuinely operating through the night." },
    recognition: 'A restored 1932 French-colonial hotel on Pang Kham Street near the Nam Phou fountain, with a cream facade, shuttered windows and a palm-lined garden pool.',
    name: "Settha Palace Hotel",
    city: "Vientiane",
    country: "la",
    categories: ["stay", "hotel"],
    budgetTier: "high",
    stayType: "hotel",
    stayDuration: "short",
    kidFriendly: true,
    isLocal: false,
    activities: ["colonial-architecture", "poolside-relaxing", "riverfront-strolls", "temple-visits"],
    amenities: ["outdoor-pool", "garden", "restaurant", "bar", "air-con", "wifi"],
    blurb: "Built in 1932 during the French colonial period, the Settha Palace served as one of Vientiane's grand hotels before decades of other uses; it was restored and reopened as a hotel in the late 1990s. Period architecture, antique-styled rooms, a palm-lined pool and a small room count give it an old-world scale that is now rare in the city.",
    whyItFits: "The classic splurge night in Vientiane - colonial-era atmosphere, a quiet garden pool and a walkable position near the city centre fountain and riverfront.",
    priceRange: {
      low: 1800000,
      typical: 2600000,
      high: 3800000,
      currency: "LAK",
      note: "Guidance nightly rates converted from the USD prices the hotel typically quotes; kip figures shift with the exchange rate, so confirm at booking.",
    },
    hours: "Check-in ~14:00, check-out ~12:00",
    tips: [
      "The pool and garden are the quiet heart of the hotel, so build in a lazy afternoon.",
      "La Belle Epoque, the hotel restaurant, serves French and Lao menus in a period dining room.",
      "Pang Kham Street is walkable to the Nam Phou fountain area and the riverfront night market.",
    ],
    scamWarnings: [
      "Tuk-tuks waiting near upscale hotels open with inflated fares; negotiate down and agree the price before boarding.",
      "Rates are commonly quoted in USD; check the day's exchange rate before choosing to pay in kip or by card.",
    ],
    rating: 4.5,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    externalRatings: [{ site: "Tripadvisor", score: 4, scale: 5, count: 520, url: "https://www.tripadvisor.com/Hotel_Review-g293950-d307702-Reviews-Settha_Palace_Hotel-Vientiane_Vientiane_Prefecture.html", asOf: "2026-07" }],
    mapQuery: "Settha Palace Hotel Pang Kham Street Vientiane",
    coords: { lat: 17.968, lng: 102.604 },
    bookHint: "Book via the hotel's official website or a major booking platform a few weeks ahead for the November-February peak; the small room count means it fills early.",
    verified: "2026-08",
    sources: [
      {
        org: "Wikipedia — Settha Palace Hotel",
        url: "https://en.wikipedia.org/wiki/Settha_Palace_Hotel",
      },
      {
        org: "Tourism Laos — Vientiane Capital (Settha Palace Hotel)",
        url: "https://www.tourismlaos.org/central-provinces/vientiane-capital/",
      },
      { org: "Tripadvisor", url: "https://www.tripadvisor.com" },
      { org: "Settha Palace Hotel — The hotel", url: "https://www.setthapalace.com/the-hotel/" },
    ],
  },
  {
    id: "la-ext-si-phan-don-don-det-sunset-strip-kitchens",
    name: "Don Det sunset-strip Lao kitchens",
    city: "Si Phan Don",
    country: "la",
    categories: ["food"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "Riverside Lao kitchens along the western sunset lane of Don Det in Si Phan Don, the 4000 Islands. Family restaurants on stilts over the Mekong serve laap, sticky rice, grilled river fish, papaya salad and fruit shakes as the sun drops behind the islands.",
    whyItFits: "The sunset strip is a recognised stretch of many small kitchens rather than one venue, so travellers can stroll until a menu and a hammock-side table appeal. It is the definitive slow-Laos island eating experience.",
    priceRange: {
      low: 30000,
      typical: 60000,
      high: 120000,
      currency: "LAK",
      note: "Guidance per dish; kip prices shift with the exchange rate, so treat menus as approximate",
    },
    hours: "Daily ~08:00-22:00; sunset dinner tables fill from ~17:30",
    tips: [
      "Arrive before sunset to claim a river-facing deck table",
      "Kitchens are one-family operations — order early and settle into island pace",
      "Carry a mix of kip denominations; change for large notes runs out in the evening",
    ],
    scamWarnings: [
      "Count change carefully — large kip denominations make short-changing easy to miss",
      "Avoid any 'happy' menu items; they contain illegal substances and penalties in Laos are severe",
      "Confirm whether prices are in kip or dollars when a menu shows both",
    ],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Don Det sunset side restaurants Si Phan Don",
    coords: { lat: 13.985, lng: 105.915 },
    bookHint: "No booking — walk the strip and sit down; cash (kip) only, and the nearest reliable ATMs are on the mainland at Nakasang or Pakse",
    verified: "2026-07",
    sources: [
      { org: "Lao National Tourism Administration (Tourism Laos)", url: "https://www.tourismlaos.org" },
      { org: "Tripadvisor", url: "https://www.tripadvisor.com" },
    ],
  },
  {
    id: "la-ext-wat-xieng-thong",
    access: { stepFree: "partial", note: "Entered at grade from the southern street gate and the compound grounds are broadly rollable, but the temple buildings sit on low stepped plinths with raised sills and the northern river approach is a long steep staircase, so no building interiors are step-free." },
    afterDark: { openAfterDark: false, note: "Own listed hours are 08:00-17:00, closing well before dusk in Luang Prabang — the compound is not lit or open for after-dark visits." },
    name: "Wat Xieng Thong",
    city: "Luang Prabang",
    country: "la",
    recognition: "At the northern tip of the peninsula, a temple with dramatically low sweeping roofs almost touching the ground and a coloured-glass tree-of-life mosaic covering the rear wall of the main hall.",
    localName: "ວັດຊຽງທອງ · Wat Xieng Thong",
    categories: ["temple", "culture"],
    budgetTier: "low",
    blurb: "The most revered temple in Luang Prabang, built in 1560 near the tip of the peninsula where the Nam Khan meets the Mekong. Its sweeping low-eaved roofs, gilded facades and a famous tree-of-life glass mosaic on the rear wall make it the finest example of classic Lao temple architecture.",
    whyItFits: "Suits culture-minded travellers who want the single most important temple in the old town, an easy walk from the night market.",
    priceRange: { low: 20000, typical: 30000, high: 30000, currency: "LAK", note: "Small foreigner entry fee collected at the gate; bring kip." },
    hours: "Roughly 08:00-17:00 daily",
    tips: ["Dress modestly with shoulders and knees covered, as it is an active temple.", "Visit late afternoon when tour groups thin and the light on the gilding is warmest.", "Look for the tree-of-life mosaic on the back exterior wall of the sim."],
    scamWarnings: [],
    rating: 4.6,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Wat Xieng Thong Luang Prabang",
    coords: { lat: 19.8955, lng: 102.1409 },
    bookHint: "No booking; pay at the gate and enter on foot.",
    verified: "2026-08",
    sources: [{ org: "Wikipedia — Wat Xieng Thong", url: "https://en.wikipedia.org/wiki/Wat_Xieng_Thong" }, { org: "Tourism Laos — Wat Xiengthong", url: "https://www.tourismlaos.org/2816-2/" }, { org: "UNESCO World Heritage — Town of Luang Prabang", url: "https://whc.unesco.org/en/list/479/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-mount-phousi",
    access: { stepFree: "no", note: "The sacred hilltop is reached only by long stairways (328 steps on the Royal Palace side, 355 on the Nam Khan side) with no ramp or lift, so it is not wheelchair accessible." },
    name: "Mount Phousi",
    city: "Luang Prabang",
    country: "la",
    recognition: "A steep central hill crowned by a slim golden stupa (That Chomsi), reached by long stone staircases that start opposite the Royal Palace Museum.",
    localName: "ພູສີ · Phou Si",
    categories: ["viewpoint", "temple", "hike"],
    budgetTier: "low",
    blurb: "A steep 100 m forested hill rising in the middle of the old town, topped by the gilded That Chomsi stupa and reached by around 300 steps that pass small shrines and Buddha images. It is the classic sunset viewpoint over the Mekong, the Nam Khan and the surrounding karst hills.",
    whyItFits: "Suits everyone who wants the definitive Luang Prabang panorama; the short climb sits right in the centre of the peninsula.",
    priceRange: { low: 20000, typical: 20000, high: 30000, currency: "LAK", note: "Small summit entry fee near the top; the climb itself is otherwise free." },
    hours: "Roughly 06:00-18:00 daily; busiest at sunset",
    tips: ["Go up well before sunset to claim a spot, as the small summit fills quickly.", "Climb from the Nam Khan side and descend the palace side to see both staircases.", "Carry water; the steps are steep in the heat."],
    scamWarnings: [],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Mount Phousi Luang Prabang",
    coords: { lat: 19.8895, lng: 102.1375 },
    bookHint: "No booking; pay the small fee near the summit.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Mount Phou Si", url: "https://en.wikipedia.org/wiki/Mount_Phou_Si" }, { org: "Tourism Laos — Luang Prabang Province (Phousi Mountain)", url: "https://www.tourismlaos.org/northern-provinces/louangphabang-province/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-royal-palace-museum-lpb",
    access: { stepFree: "no", note: "The palace (Haw Kham) is entered up a grand staircase with no documented ramp or lift; shoes must be removed and the galleries sit above ground level, so the building interior is not step-free." },
    afterDark: { openAfterDark: false, note: "Own listed hours are 08:00-11:30 and 13:30-16:00 (often closed Tuesday), closing mid-afternoon — well before dusk, with no after-dark access." },
    name: "Royal Palace Museum (Haw Kham)",
    city: "Luang Prabang",
    country: "la",
    recognition: "A low cream-and-gold palace set behind a formal driveway and palms on Sisavangvong Road, facing the staircase up Mount Phousi.",
    localName: "ຫໍຄຳ · Haw Kham",
    categories: ["museum", "culture"],
    budgetTier: "low",
    blurb: "The former royal palace of the Lao monarchy, built in the early 1900s and now a museum of the kingdom, displaying throne rooms, royal regalia and diplomatic gifts. In an adjacent ornate hall sits the Phra Bang, the sacred gold Buddha image that gives the town its name.",
    whyItFits: "Suits history-minded visitors wanting the story of the Lao kings; it anchors the foot of Mount Phousi at the heart of the old town.",
    priceRange: { low: 30000, typical: 50000, high: 50000, currency: "LAK", note: "Foreigner entry fee; a small extra charge may apply for the vintage car pavilion." },
    hours: "Roughly 08:00-11:30 and 13:30-16:00; often closed Tuesday",
    tips: ["Dress modestly; shoes must be removed and bags left in lockers before entering the palace.", "Photography is not allowed inside the palace interior.", "Combine it with the Mount Phousi climb directly opposite."],
    scamWarnings: [],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Royal Palace Museum Luang Prabang",
    coords: { lat: 19.8886, lng: 102.1356 },
    bookHint: "No booking; buy a ticket at the gate and observe the dress and locker rules.",
    verified: "2026-08",
    sources: [{ org: "Wikipedia — Royal Palace, Luang Prabang (Haw Kham)", url: "https://en.wikipedia.org/wiki/Royal_Palace,_Luang_Prabang" }, { org: "Tourism Laos — Luang Prabang Province (Royal Palace Museum)", url: "https://www.tourismlaos.org/northern-provinces/louangphabang-province/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-patuxai",
    access: { stepFree: "partial", note: "Ramps reach the lower observation deck and surrounding plaza, but the climb to the very top of the monument is via a steep internal staircase." },
    name: "Patuxai Monument",
    city: "Vientiane",
    country: "la",
    recognition: "A large ochre concrete victory arch straddling the wide Lane Xang Avenue, with four towers, ornate Lao carvings and a musical fountain in the park in front.",
    localName: "ປະຕູໄຊ · Patuxai",
    categories: ["culture", "viewpoint"],
    budgetTier: "low",
    blurb: "Vientiane's war-memorial arch, completed in the late 1960s and often likened to a Lao take on the Arc de Triomphe, decorated with Buddhist and mythological motifs. Visitors can climb its internal stairs to a rooftop terrace overlooking the ceremonial Lane Xang Avenue.",
    whyItFits: "Suits first-time visitors wanting the capital's signature monument and a central rooftop view, an easy stroll from Talat Sao.",
    priceRange: { low: 5000, typical: 15000, high: 15000, currency: "LAK", note: "Small fee to climb to the upper terrace; the surrounding park is free." },
    hours: "Roughly 08:00-17:00 daily for the climb; the park is open longer",
    tips: ["Climb to the top terrace for the view straight down Lane Xang Avenue to the Presidential Palace.", "The fountains in the surrounding park run in the cool of the evening.", "It is walkable from Talat Sao and Pha That Luang for a combined loop."],
    scamWarnings: [],
    rating: 4.2,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Patuxai Monument Vientiane",
    coords: { lat: 17.9691, lng: 102.6169 },
    bookHint: "No booking; pay the small climb fee inside the arch.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Patuxai", url: "https://en.wikipedia.org/wiki/Patuxai" }, { org: "Tourism Laos — Vientiane Capital (Patuxay, Victory Monument)", url: "https://www.tourismlaos.org/central-provinces/vientiane-capital/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-wat-sisaket",
    access: { stepFree: "partial", note: "The flat courtyard is broadly navigable but its surface is gravel/paved and can be uneven; the surrounding cloister of Buddha niches and the raised ordination hall (sim) are entered via steps with no ramp." },
    name: "Wat Sisaket",
    city: "Vientiane",
    country: "la",
    recognition: "A walled temple compound on the corner of Lane Xang and Setthathirath, its inner cloister lined with hundreds of tiny Buddha figures set into the walls.",
    localName: "ວັດສີສະເກດ · Wat Sisaket",
    categories: ["temple", "culture"],
    budgetTier: "low",
    blurb: "The oldest surviving temple in Vientiane, built in 1818 in a Siamese style that helped it escape destruction in the 1828 sacking of the city. Its cloister walls hold thousands of small niche Buddha images alongside rows of larger seated statues.",
    whyItFits: "Suits culture travellers wanting the capital's most atmospheric historic temple, across the road from the Ho Phra Keo museum.",
    priceRange: { low: 10000, typical: 30000, high: 30000, currency: "LAK", note: "Small foreigner entry fee; cash in kip." },
    hours: "Roughly 08:00-12:00 and 13:00-16:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-12:00 and 13:00-16:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Walk the shaded cloister to see the thousands of miniature Buddha niches.", "It faces the Ho Phra Keo museum, so visit both together.", "Dress modestly as it remains an active temple."],
    scamWarnings: [],
    rating: 4.4,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Wat Sisaket Vientiane",
    coords: { lat: 17.9642, lng: 102.6098 },
    bookHint: "No booking; pay at the entrance.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Wat Si Saket", url: "https://en.wikipedia.org/wiki/Wat_Si_Saket" }, { org: "Tourism Laos — Vientiane Capital (Sisaket Temple)", url: "https://www.tourismlaos.org/central-provinces/vientiane-capital/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-coffee-bolaven-tad-champee",
    name: "Tad Champee Waterfall",
    city: "Paksong",
    country: "la",
    recognition: "A wide low waterfall on the Bolaven Plateau feeding a broad, calm swimming pool reached by a short forest path from the roadside parking, near KM38 on the Pakse-Paksong road opposite Tad Fane.",
    categories: ["waterfall", "nature"],
    budgetTier: "low",
    blurb: "A quieter Bolaven Plateau waterfall near Paksong where a broad curtain of water drops into a wide swimming pool set among coffee-country forest. A short walk from the parking area reaches the pool, which is calm enough to swim in the dry season.",
    whyItFits: "Suits Bolaven loop riders who want a swimmable, less-crowded fall to pair with the bigger Tad Fane and Tad Yuang.",
    priceRange: { low: 10000, typical: 15000, high: 20000, currency: "LAK", note: "Small entry or parking fee collected at the gate; bring kip." },
    hours: "Daylight hours; best water clarity in the dry season",
    tips: ["The pool is one of the more swimmable on the plateau in the dry months.", "Combine it with Tad Fane and Tad Yuang on a single Bolaven loop day.", "Facilities are basic, so carry water and small kip notes."],
    scamWarnings: [],
    rating: 4.2,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Tad Champee Waterfall Paksong Bolaven",
    coords: { lat: 15.192, lng: 106.128 },
    bookHint: "No booking; ride in on the loop and pay at the gate.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Bolaven Plateau (Waterfalls)", url: "https://en.wikivoyage.org/wiki/Bolaven_Plateau#Waterfalls" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-savannakhet-dinosaur-museum",
    name: "Savannakhet Dinosaur Museum",
    city: "Savannakhet",
    country: "la",
    recognition: "A modest single-storey museum on Khanthabouli Road in central Savannakhet, its frontage marked with dinosaur imagery and fossil displays inside.",
    categories: ["museum", "culture"],
    budgetTier: "low",
    blurb: "A small provincial museum in downtown Savannakhet displaying fossils and dinosaur bones excavated from sites across the surrounding province, one of Laos's richest fossil regions. Exhibits are presented with the help of French palaeontologists who have long worked the local digs.",
    whyItFits: "Suits curious travellers and families passing through Savannakhet who want an offbeat, low-cost stop the guidebooks under-cover.",
    priceRange: { low: 5000, typical: 15000, high: 20000, currency: "LAK", note: "Small entry fee; cash in kip." },
    hours: "Roughly 08:00-12:00 and 13:00-16:00; often closed Sunday",
    tips: ["Staff can explain the provincial dig sites; a small guide donation is appreciated.", "It is walkable within the old French quarter grid.", "Combine it with a wander of Savannakhet's colonial streets and riverfront."],
    scamWarnings: [],
    rating: 3.9,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Savannakhet Dinosaur Museum Laos",
    coords: { lat: 16.5636, lng: 104.7503 },
    bookHint: "No booking; pay at the door during opening hours.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia (Lao) — ຫໍພິພິດທະພັນໄດໂນເສົາ", url: "https://lo.wikipedia.org/wiki/%E0%BA%AB%E0%BB%8D%E0%BA%9E%E0%BA%B4%E0%BA%9E%E0%BA%B4%E0%BA%94%E0%BA%97%E0%BA%B0%E0%BA%9E%E0%BA%B1%E0%BA%99%E0%BB%84%E0%BA%94%E0%BB%82%E0%BA%99%E0%BB%80%E0%BA%AA%E0%BA%BB%E0%BA%B2" }, { org: "Wikivoyage — Savannakhet (See)", url: "https://en.wikivoyage.org/wiki/Savannakhet#See" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-that-ing-hang",
    access: { stepFree: "partial", note: "The stupa stands on three stepped terrace bases that cannot be rolled onto, but the surrounding compound courtyard is broadly flat, so a wheelchair user can approach and circle it at ground level. Expect a raised threshold at the entrance and shoe removal near the shrine." },
    name: "That Ing Hang Stupa",
    city: "Savannakhet",
    country: "la",
    recognition: "A tapering white-and-gold stupa richly decorated with stucco reliefs, standing in a walled compound in rice country northeast of Savannakhet.",
    localName: "ທາດອິງຮັງ · That Ing Hang",
    categories: ["temple", "culture"],
    budgetTier: "low",
    blurb: "A revered gold-tipped stupa about 13 km northeast of Savannakhet town, one of the holiest religious monuments in southern Laos. Its ornate stucco-decorated tower dates in its present form to the sixteenth century and draws a major pilgrimage festival each dry season.",
    whyItFits: "Suits culture travellers wanting the south's most important stupa on a short trip out of Savannakhet, well off the northern tourist trail.",
    priceRange: { low: 0, typical: 10000, high: 20000, currency: "LAK", note: "Generally free or a small donation; transport from town is the main cost." },
    hours: "Daylight hours daily",
    tips: ["Dress modestly; women are traditionally asked not to enter the inner enclosure.", "The annual festival falls around the December-January full moon and is the liveliest time to visit.", "Hire a tuk-tuk from Savannakhet and agree the round trip and waiting time."],
    scamWarnings: [],
    rating: 4.2,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "That Ing Hang Stupa Savannakhet",
    coords: { lat: 16.6333, lng: 104.8333 },
    bookHint: "No booking; arrange a return tuk-tuk from Savannakhet town.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia (Lao) — ພຣະທາດ ອິງຮັງ", url: "https://lo.wikipedia.org/wiki/%E0%BA%9E%E0%BA%A3%E0%BA%B0%E0%BA%97%E0%BA%B2%E0%BA%94_%E0%BA%AD%E0%BA%B4%E0%BA%87%E0%BA%AE%E0%BA%B1%E0%BA%87" }, { org: "Wikivoyage — Savannakhet (See)", url: "https://en.wikivoyage.org/wiki/Savannakhet#See" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-tham-chang-cave",
    name: "Tham Chang Cave",
    city: "Vang Vieng",
    country: "la",
    recognition: "A cave reached by a blue footbridge across the Nam Song and a long concrete staircase up the cliff, with a railed viewpoint terrace at the entrance.",
    localName: "ຖ້ຳຈັງ · Tham Chang",
    categories: ["nature", "viewpoint"],
    budgetTier: "low",
    blurb: "An illuminated limestone cave in the cliff behind the Vang Vieng Resort, reached by a footbridge over the Nam Song and a steep staircase. A viewing platform at the cave mouth looks out over the river and karst valley, and a cold spring at the base is popular for a swim.",
    whyItFits: "Suits families and casual visitors wanting an easy, central cave and viewpoint without a long hike or rough drive.",
    priceRange: { low: 15000, typical: 25000, high: 40000, currency: "LAK", note: "Cave entry plus a small bridge toll; the spring swim may be a separate small fee." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["The staircase is steep but short; the viewpoint at the mouth is the main reward.", "The cold spring pool at the foot of the cliff is refreshing on a hot day.", "It is within walking or short cycling distance of central Vang Vieng."],
    scamWarnings: [],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Tham Chang Cave Vang Vieng",
    coords: { lat: 18.9153, lng: 102.4436 },
    bookHint: "No booking; pay at the bridge and cave entrance.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Tham Jang", url: "https://en.wikipedia.org/wiki/Tham_Jang" }, { org: "Tourism Laos — Vientiane Province (Tham Chang Cave)", url: "https://www.tourismlaos.org/central-provinces/vientiane-province/" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-blue-lagoon-1",
    access: { stepFree: 'no' },
    name: "Blue Lagoon 1 (Tham Poukham)",
    city: "Vang Vieng",
    country: "la",
    recognition: "A vivid turquoise pool at the base of a cliff with a big tree overhanging the water, wooden platforms and a rope swing, below the mouth of the Tham Poukham cave.",
    categories: ["nature", "viewpoint"],
    budgetTier: "low",
    blurb: "The original and most famous Vang Vieng swimming spot, a bright blue-green spring-fed pool about 7 km west of town at the foot of a karst cliff. Above it a short but steep climb reaches Tham Poukham, a cave holding a reclining golden Buddha.",
    whyItFits: "Suits swimmers and day-trippers wanting the classic lagoon with a tree rope-swing plus a cave to explore, on an easy scooter ride from town.",
    priceRange: { low: 10000, typical: 20000, high: 40000, currency: "LAK", note: "Small lagoon entry; a torch rental or guide for the cave costs a little extra." },
    hours: "Roughly 08:00-18:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-18:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Go early or late in the day to avoid the busiest crowds at this most-visited lagoon.", "Climb up to Tham Poukham cave for the reclining Buddha and a valley view.", "Bring a torch or head-torch for the cave and grippy shoes for the climb."],
    scamWarnings: ["Confirm which of the numbered blue lagoons your driver is heading to, as touts sometimes substitute a different one."],
    rating: 4.1,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Blue Lagoon 1 Tham Poukham Vang Vieng",
    coords: { lat: 18.9231, lng: 102.3789 },
    bookHint: "No booking; ride out by scooter and pay at the gate.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Tham Phu Kham", url: "https://en.wikipedia.org/wiki/Tham_Phu_Kham" }, { org: "Wikivoyage — Vang Vieng (See)", url: "https://en.wikivoyage.org/wiki/Vang_Vieng#See" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-buddha-cave-thakhek",
    access: { stepFree: "no", note: "The cave sits high on a cliff and is reached only by a steep concrete/bamboo staircase, and the entrance is a tiny hole you must duck and squeeze through \u2014 impossible for a wheelchair user." },
    name: "Buddha Cave (Tham Pa Fa)",
    city: "Thakhek",
    country: "la",
    recognition: "A cave high in a limestone cliff northeast of Thakhek off Route 12, reached by a steep concrete staircase, holding rows of small bronze Buddha figures behind a rail.",
    localName: "ຖ້ຳພະ · Tham Pha",
    categories: ["culture", "nature", "temple"],
    budgetTier: "low",
    blurb: "A cliff-side cave near Thakhek discovered in 2004 when a villager found scores of centuries-old bronze Buddha images stored inside, reached by a steep staircase up the limestone face. It has since become an active pilgrimage shrine and an easy first stop on the Thakhek Loop.",
    whyItFits: "Suits loop riders and culture travellers wanting a short, atmospheric cave shrine close to Thakhek town.",
    priceRange: { low: 5000, typical: 15000, high: 20000, currency: "LAK", note: "Small entry and parking fee; a sarong may be required and can be rented." },
    hours: "Daylight hours; can flood in the peak wet season",
    tips: ["Dress modestly; the cave is an active shrine and a sarong may be required.", "The access road can flood after heavy rain, so check conditions in the wet season.", "It sits near the start of the Thakhek Loop, so combine it with the first-day caves."],
    scamWarnings: [],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Buddha Cave Tham Pa Fa Thakhek Khammouane",
    coords: { lat: 17.42, lng: 104.95 },
    bookHint: "No booking; pay the small fee at the base of the staircase.",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos — Caves (Tham Pa Fa, Khammouane)", url: "https://www.tourismlaos.org/caves/" }, { org: "Wikivoyage — Thakhek (The Thakhek Loop)", url: "https://en.wikivoyage.org/wiki/Thakhek#The_Thakhek_Loop" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-plain-of-jars-2",
    access: { stepFree: "no", note: "The jars sit on top of two low hills split by the access road, reached by stone steps up from an uneven, rocky path; the ground turns muddy and slippery when wet. Not passable for a wheelchair." },
    name: "Plain of Jars — Site 2 (Hai Hin Phu Salato)",
    city: "Phonsavan",
    country: "la",
    recognition: "Two low tree-covered hills reached by a short walk from a rural car park, with big stone jars scattered under the shade and flagged safe paths between them.",
    categories: ["culture", "nature", "hike"],
    budgetTier: "low",
    blurb: "A quieter cluster of the UNESCO Plain of Jars set on two wooded hillocks about 25 km south of Phonsavan, where dozens of large Iron Age stone jars sit among trees. Its forested, elevated setting makes it more atmospheric and far less crowded than Site 1.",
    whyItFits: "Suits history travellers who want the jars without tour buses; it pairs naturally with the nearby Site 3 on a half-day loop.",
    priceRange: { low: 10000, typical: 15000, high: 20000, currency: "LAK", note: "Site entry plus a small parking fee; charged separately from Site 1." },
    hours: "Roughly 08:00-17:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Stay strictly on the marked, cleared paths, as unexploded ordnance can remain off-trail.", "Combine Site 2 with the nearby Site 3 on a single trip from Phonsavan.", "A guide or Phonsavan tour links the sites and adds war-era context."],
    scamWarnings: [],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Plain of Jars Site 2 Phu Salato Phonsavan",
    coords: { lat: 19.3833, lng: 103.1667 },
    bookHint: "Pay at the site booth; arrange a multi-site tour or driver in Phonsavan.",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos — Xieng Khouang Province (Jar Site 2)", url: "https://www.tourismlaos.org/northern-provinces/xiangkhouang-province/" }, { org: "Wikipedia — Plain of Jars", url: "https://en.wikipedia.org/wiki/Plain_of_Jars" }, { org: "Wikivoyage — Plain of Jars (See)", url: "https://en.wikivoyage.org/wiki/Plain_of_Jars#See" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-don-khong-island",
    name: "Don Khong Island",
    city: "Si Phan Don",
    country: "la",
    recognition: "A broad flat Mekong island with two main villages (Muang Khong and Muang Saen), a riverfront lined with older shophouses and a modern bridge linking it to the mainland.",
    localName: "ດອນໂຂງ",
    categories: ["nature", "stay", "culture"],
    budgetTier: "low",
    blurb: "The largest island in the 4000 Islands and the most laid-back, with sleepy riverside villages, old French-era buildings and quiet lanes ideal for cycling between rice paddies and temples. It offers a calmer, more local alternative to backpacker-heavy Don Det and Don Khon.",
    whyItFits: "Suits slow travellers who want Mekong-island life at its most peaceful, with easy flat cycling and genuine village calm.",
    priceRange: { low: 60000, typical: 150000, high: 350000, currency: "LAK", note: "Per-night guidance for a simple guesthouse room; bicycle hire is a few thousand kip a day." },
    hours: "Open access; guesthouses check in during the afternoon",
    tips: ["Rent a bicycle to loop the quiet lanes between rice fields and village temples.", "Muang Khong on the east side has the main cluster of guesthouses and river views.", "Bring enough cash, as banking on the island is limited."],
    scamWarnings: [],
    rating: 4.2,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Don Khong Island Muang Khong Si Phan Don",
    coords: { lat: 14.1167, lng: 105.85 },
    bookHint: "Reach it by road bridge or boat; choose a guesthouse in Muang Khong on arrival.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Khong Island", url: "https://en.wikipedia.org/wiki/Khong_Island" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-wat-phou-champasak-town",
    name: "Champasak Town Riverside",
    city: "Champasak",
    country: "la",
    recognition: "A single sleepy road along the Mekong with a small roundabout fountain, low colonial-era shophouses and guesthouse verandas facing the river.",
    localName: "ຈຳປາສັກ",
    categories: ["culture", "stay", "food"],
    budgetTier: "low",
    blurb: "A quiet one-street town strung along the west bank of the Mekong, lined with faded French-colonial and traditional Lao wooden houses and a scattering of guesthouses. It is the natural base for visiting Wat Phou, a short ride to the south.",
    whyItFits: "Suits travellers who want to overnight near Wat Phou in a sleepy riverside village rather than day-tripping from Pakse.",
    priceRange: { low: 60000, typical: 150000, high: 350000, currency: "LAK", note: "Per-night guidance for a riverside guesthouse; simple room, meals extra and inexpensive." },
    hours: "Open access; guesthouses and riverside cafes keep daytime and evening hours",
    tips: ["Base here overnight to reach Wat Phou early before the day-trippers arrive from Pakse.", "Rent a bicycle to explore the colonial-era street and riverbank.", "Sunset drinks on a riverside veranda are the town's main evening event."],
    scamWarnings: [],
    rating: 4.1,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Champasak town riverside Laos",
    coords: { lat: 14.8933, lng: 105.8722 },
    bookHint: "No booking needed off-peak; reachable by bus, boat or tuk-tuk from Pakse.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — Champasak (town)", url: "https://en.wikipedia.org/wiki/Champasak_(town)" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-taec-lpb",
    access: { stepFree: "no", note: "Housed in a raised 1920s former French judge's villa at the foot of Phousi Hill, reached up a steep drive; multiple independent sources confirm several steps to enter and exhibition levels sit above ground with no documented lift or ramp." },
    name: "Traditional Arts and Ethnology Centre (TAEC)",
    city: "Luang Prabang",
    country: "la",
    recognition: "A restored two-storey villa on a lane below Mount Phousi, marked as the TAEC, with an artisan fair-trade shop and small cafe attached.",
    categories: ["museum", "culture"],
    budgetTier: "low",
    blurb: "A well-curated independent museum in the old town dedicated to the diverse ethnic groups of Laos, displaying textiles, costumes, tools and household objects with clear English explanations. A fair-trade shop and cafe support the artisan communities represented in the collection.",
    whyItFits: "Suits travellers wanting real context on Laos's ethnic diversity beyond temples, in a compact, air-conditioned old-town museum.",
    priceRange: { low: 25000, typical: 40000, high: 50000, currency: "LAK", note: "Foreigner entry fee; the shop and cafe are separate." },
    hours: "Roughly 09:00-18:00; often closed Monday",
    tips: ["Allow an hour for the well-labelled ethnic textile and costume displays.", "The shop sells fairly traded handicrafts direct from the featured communities.", "It is a short walk uphill from the Royal Palace Museum and night market."],
    scamWarnings: [],
    rating: 4.5,
    reviewSources: ["Tripadvisor", "Google Maps consensus", "Lonely Planet"],
    mapQuery: "Traditional Arts and Ethnology Centre Luang Prabang",
    coords: { lat: 19.8869, lng: 102.1361 },
    bookHint: "No booking; pay entry at the door during opening hours.",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos — Luang Prabang Province (TAEC)", url: "https://www.tourismlaos.org/northern-provinces/louangphabang-province/" }, { org: "Traditional Arts and Ethnology Centre — Visitor information", url: "https://www.taeclaos.org/visitors-information/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-that-dam-vientiane",
    access: { stepFree: "yes", note: "The Black Stupa sits on a traffic roundabout viewable from level paved pathways; the approach is accessible and there is no climbing involved." },
    name: "That Dam (Black Stupa)",
    city: "Vientiane",
    country: "la",
    recognition: "A tall, dark, bell-shaped brick stupa stripped of its gilding, standing alone on a small roundabout amid cafes near the US embassy area.",
    localName: "ທາດດຳ · That Dam",
    categories: ["culture"],
    budgetTier: "low",
    blurb: "A large weathered brick stupa standing on a roundabout in central Vientiane, its darkened, moss-flecked surface giving it the name Black Stupa. Local legend holds that a protective seven-headed naga once dwelt within to guard the city.",
    whyItFits: "Suits city walkers wanting a quick, free landmark with a legend attached, ringed by cafes in the diplomatic quarter.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free to view from the surrounding roundabout at any time." },
    hours: "Open at all times; viewed from the exterior",
    tips: ["There is nothing to enter; it is a quick photo stop viewed from the roundabout.", "Surrounding cafes make it an easy break on a central walking loop.", "Pair it with nearby Wat Sisaket and the riverfront."],
    scamWarnings: [],
    rating: 3.8,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "That Dam Black Stupa Vientiane",
    coords: { lat: 17.9672, lng: 102.6083 },
    bookHint: "No booking; it stands on a public roundabout.",
    verified: "2026-07",
    sources: [{ org: "Wikipedia — That Dam", url: "https://en.wikipedia.org/wiki/That_Dam" }, { org: "Tourism Laos — Vientiane Capital (That Dam, Black Stupa)", url: "https://www.tourismlaos.org/central-provinces/vientiane-capital/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-vangvieng-riverside-guesthouses",
    name: "Riverside guesthouses, Vang Vieng",
    city: "Vang Vieng",
    country: "la",
    categories: ["stay", "guesthouse", "nature"],
    stayType: "guesthouse",
    stayDuration: "short",
    kidFriendly: true,
    amenities: ["river-views", "wifi", "restaurant", "balcony", "bicycles"],
    budgetTier: "low",
    blurb: "A dense cluster of family-run guesthouses and small bungalow places lines the Nam Song riverbank on the western edge of Vang Vieng town, most with balconies or decks facing the limestone karsts. They sit a block or two off the busy main street, walkable to tour agencies, cafes and the toll bridge to the lagoons.",
    whyItFits: "The most convenient and best-value short-stay base in Vang Vieng, with karst-and-river views yet a short stroll to activities. Choosing the riverbank row rather than a single named property keeps the recommendation stable as businesses change hands.",
    priceRange: { low: 100000, typical: 250000, high: 600000, currency: "LAK", note: "Per night; a simple fan or air-con double at a riverbank guesthouse. Riverfront rooms and newer builds cost more; dorms and back rooms are cheaper." },
    hours: "Check-in typically from 14:00",
    tips: ["Ask for a river-facing room for the karst-and-sunset view, which is the whole point of staying on this side.", "The riverbank blocks are quieter than the main bar street a short walk inland.", "Book ahead over Lao New Year (Pi Mai, April) and the cool-season peak when the town fills."],
    scamWarnings: ["Rent scooters from a reputable shop and photograph any existing damage to avoid deposit disputes on return."],
    rating: 4.2,
    reviewSources: ["Booking.com", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Vang Vieng riverside guesthouse Nam Song",
    coords: { lat: 18.9235, lng: 102.4455 },
    bookHint: "Compare riverbank guesthouses on Booking or Agoda; walk-ins are easy outside the April and cool-season peaks.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Vang Vieng (Sleep)", url: "https://en.wikivoyage.org/wiki/Vang_Vieng#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Travelfish", url: "https://www.travelfish.org" }],
  },
  {
    id: "la-ext-vangvieng-riverside-food",
    access: { stepFree: "partial", note: "Food and souvenir stalls line a flat central-town street with some outdoor seating, browsable on the level, but the surface is mixed paved/dirt and getting down toward the riverside means curbs and uneven ground." },
    name: "Vang Vieng riverside & night-market food stalls",
    city: "Vang Vieng",
    country: "la",
    categories: ["food", "market", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "In the evening the lanes near the old market and the Nam Song riverbank in central Vang Vieng fill with charcoal grills and food stalls: ping kai grilled chicken, Lao sausage, papaya salad pounded to order, sticky rice, fruit shakes and cheap noodle soups. It is where locals and budget travellers assemble a grazing dinner away from the pricier tourist restaurants.",
    whyItFits: "The cheapest, most local way to eat in Vang Vieng, and a stable cluster of many stalls rather than one venue, so travellers can wander until a grill appeals. It fills the town's gap for genuine street food over sit-down cafes.",
    priceRange: { low: 10000, typical: 35000, high: 70000, currency: "LAK", note: "Guidance per item; skewers and sticky rice from about 10,000-20,000 LAK, a grilled chicken half or a papaya-salad-and-rice plate around 30,000-60,000 LAK." },
    hours: "Daily roughly 17:00-22:00; best selection between 18:00 and 20:00",
    tips: ["Ask for tam mak hoong (papaya salad) pounded mild unless you genuinely want Lao-level chilli.", "Buy sticky rice in its woven basket and eat with your fingers, pinch-and-dip style.", "Carry small kip notes; stalls struggle to change large bills at peak time."],
    scamWarnings: ["Agree the price before ordering at unmarked stalls, as a higher rate is sometimes quoted to foreigners."],
    rating: 4.1,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Vang Vieng night market food stalls Nam Song",
    coords: { lat: 18.9243, lng: 102.4462 },
    bookHint: "No booking; walk the market lanes and riverbank after dusk with small notes and an appetite.",
    verified: "2026-07",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-pakse-town-guesthouses",
    name: "Guesthouses around the town centre, Pakse",
    city: "Pakse",
    country: "la",
    categories: ["stay", "guesthouse"],
    stayType: "guesthouse",
    stayDuration: "short",
    kidFriendly: true,
    amenities: ["wifi", "air-con", "restaurant", "tour-desk", "airport-transfer"],
    budgetTier: "low",
    blurb: "Pakse, the gateway to southern Laos, has a compact grid of budget and mid-range guesthouses in the town centre between Route 13 and the Sedone and Mekong rivers, many run by families who also rent motorbikes for the Bolaven Loop. They cluster within easy walking distance of Daoheuang Market, tour desks and the riverfront.",
    whyItFits: "The practical base for the Bolaven Plateau, Wat Phou and the 4000 Islands, with cheap central rooms and loop-ready motorbike hire. A town-centre cluster keeps the recommendation stable as individual guesthouses open and close.",
    priceRange: { low: 90000, typical: 200000, high: 450000, currency: "LAK", note: "Per night; a simple fan or air-con double at a central guesthouse. Newer mid-range rooms and river-view hotels cost more." },
    hours: "Check-in typically from 14:00",
    tips: ["Many guesthouses rent the motorbikes people use for the two- or three-day Bolaven Loop; check the bike over before signing.", "Stay near the centre to walk to Daoheuang Market, tour agencies and the bus links.", "Confirm whether onward bus or minivan tickets booked through your guesthouse include the town transfer."],
    scamWarnings: ["Inspect any rental motorbike and photograph existing damage before the Bolaven Loop to avoid deposit disputes on return.", "Agree tuk-tuk fares from the bus terminals into town in advance, as arrival pricing is often inflated."],
    rating: 4.1,
    reviewSources: ["Booking.com", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Pakse town centre guesthouse Champasak Laos",
    coords: { lat: 15.1198, lng: 105.7987 },
    bookHint: "Compare central guesthouses on Booking or Agoda; walk-ins are straightforward outside peak season.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Pakse (Sleep)", url: "https://en.wikivoyage.org/wiki/Pakse#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Travelfish", url: "https://www.travelfish.org" }],
  },
  {
    id: "la-ext-pakse-daoheuang-food",
    access: { stepFree: "partial", note: "A large sprawling covered market zoned by product with a food court, all on one broadly flat concrete level (no stairs), but aisles are narrow and crowded and entrances may carry low thresholds or curbs." },
    name: "Daoheuang Market food court, Pakse",
    city: "Pakse",
    country: "la",
    localName: "ຕະຫຼາດດາວເຮືອງ · Talat Dao Heuang",
    categories: ["food", "market", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "Daoheuang Market (also called the New Pakse Market) is the largest market in southern Laos, and along one edge runs a busy food court with a barbecue section of grilled meats, skewers and sticky rice plus rows of stir-fry and noodle stalls. It is an all-day place to eat cheaply among locals shopping for produce, coffee and regional specialities.",
    whyItFits: "The single best spot in Pakse to eat like a resident, with a huge range of Lao dishes at market prices in one covered area. As a long-standing landmark market it is a stable, easy-to-find anchor for street food.",
    priceRange: { low: 10000, typical: 35000, high: 70000, currency: "LAK", note: "Guidance per dish; a bowl of noodles or a rice plate runs about 20,000-40,000 LAK, grilled meats and a spread of sides a little more." },
    hours: "Roughly 07:00-18:00 daily; food court busiest at lunchtime",
    tips: ["Head to the barbecue and grill section for ping kai, skewers and sticky rice.", "Buy a bag of freshly roasted Bolaven coffee here at fair market prices.", "Bring small kip notes; stalls are cash-only and change for big bills is limited."],
    scamWarnings: ["Prices are generally standard for locals; simply confirm the total when several items are bagged together."],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Daoheuang Market Pakse Champasak",
    coords: { lat: 15.1058, lng: 105.8067 },
    bookHint: "No booking; go for lunch with small notes and an empty stomach.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Pakse (See)", url: "https://en.wikivoyage.org/wiki/Pakse#See" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-pakse-ban-tong-night-market",
    access: { stepFree: "partial", note: "Food stalls line a flat riverfront promenade you can browse on the level, but there are no tables or chairs \u2014 to sit and eat you must move onto the riverbank via steps or slopes down toward the Mekong." },
    name: "Pakse riverside night market food stalls",
    city: "Pakse",
    country: "la",
    categories: ["food", "market", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "In the evening a riverside night market sets up near the Sedone in central Pakse, with food stalls where you can watch light meals, grilled snacks, papaya salad and sweets prepared in front of you. There is no table service, so most people graze while strolling the riverfront.",
    whyItFits: "A relaxed, local evening-eating cluster that complements the daytime Daoheuang food court, ideal for a cheap riverside dinner. A stall-lined riverfront market is a stable anchor rather than a single vendor.",
    priceRange: { low: 10000, typical: 30000, high: 60000, currency: "LAK", note: "Guidance per item; skewers and sweets from about 10,000-20,000 LAK, a grilled snack or salad plate around 30,000-50,000 LAK." },
    hours: "Daily roughly 17:00-22:00; best around 18:00-20:00",
    tips: ["Most stalls are takeaway, so buy a spread and eat looking over the river.", "Pair grilled meat and sticky rice with a pounded papaya salad for the classic Lao trio.", "Carry small kip notes, as change for large bills runs out at peak time."],
    scamWarnings: ["Confirm the total when several items are bundled together, as tallies are done by eye."],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Pakse riverside night market food Sedone",
    coords: { lat: 15.1183, lng: 105.7936 },
    bookHint: "No booking; walk the riverfront in the early evening with small notes.",
    verified: "2026-07",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-paksong-plateau-lodges",
    name: "Bolaven Plateau lodges & homestays, Paksong",
    city: "Paksong",
    country: "la",
    categories: ["stay", "homestay", "nature"],
    stayType: "homestay",
    stayDuration: "short",
    kidFriendly: true,
    amenities: ["home-cooked-meals", "coffee", "garden", "waterfall-access", "shared-bathroom"],
    budgetTier: "low",
    blurb: "Around Paksong, the cool coffee-growing heart of the Bolaven Plateau, smallholder families and simple eco-lodges offer farm homestays and cabins amid Arabica and Robusta plots and near the plateau's waterfalls. Hosts typically walk guests through the harvest-to-roast process and cook home-style Lao meals.",
    whyItFits: "The only way to overnight up on the plateau itself rather than day-tripping from Pakse, waking to cool mountain air, coffee farms and falls like Tad Fane and Tad Yuang nearby. A cluster of farmstays and lodges is a stable recommendation as individual operators change.",
    priceRange: { low: 80000, typical: 180000, high: 400000, currency: "LAK", note: "Per person per night at a farm homestay or simple lodge; meals are often included or very cheap. Newer eco-cabins cost more." },
    hours: "Arrive by afternoon; the plateau is cool and can be misty",
    tips: ["Bring a warm layer, as Paksong is markedly cooler and wetter than Pakse below.", "Ask your host to arrange a coffee-farm walk and buy roasted beans direct at the fairest price.", "A hire motorbike or car lets you link Tad Fane, Tad Yuang and Tad Champee from your base."],
    scamWarnings: [],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Paksong Bolaven Plateau homestay coffee farm Laos",
    coords: { lat: 15.1712, lng: 106.2154 },
    bookHint: "Arrange a farmstay through a Pakse tour desk or on arrival in Paksong; some eco-lodges take online bookings.",
    verified: "2026-07",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-paksong-market-food",
    name: "Paksong market morning food stalls",
    city: "Paksong",
    country: "la",
    categories: ["food", "market", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "The morning market in Paksong town is the plateau's everyday kitchen, with stalls ladling hot noodle soups and khao piak, grilling skewers and selling sticky rice, fresh produce and just-roasted local coffee. It is a genuinely local spot where Bolaven farmers shop and eat before the mist lifts.",
    whyItFits: "A cheap, authentic breakfast-and-coffee stop for anyone riding the Bolaven Loop, and the town's most reliable eating cluster. A market rather than a named cafe keeps the recommendation stable.",
    priceRange: { low: 10000, typical: 30000, high: 55000, currency: "LAK", note: "Guidance per item; a bowl of noodle soup or khao piak runs about 20,000-35,000 LAK, skewers and coffee a little extra." },
    hours: "Best in the early morning, daily; quieter by early afternoon",
    tips: ["Go early for the freshest noodles and the morning grill; the plateau chill makes a hot bowl welcome.", "Buy a bag of freshly roasted Paksong coffee direct from a market seller.", "Bring small kip notes, as stalls are cash-only."],
    scamWarnings: [],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Paksong market food Bolaven Plateau Laos",
    coords: { lat: 15.1789, lng: 106.2148 },
    bookHint: "No booking; arrive early with small notes for breakfast on the loop.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Paksong (Eat)", url: "https://en.wikivoyage.org/wiki/Paksong#Eat" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-thakhek-square-guesthouses",
    name: "Guesthouses around the Fountain Square, Thakhek",
    city: "Thakhek",
    country: "la",
    categories: ["stay", "guesthouse"],
    stayType: "guesthouse",
    stayDuration: "short",
    kidFriendly: true,
    amenities: ["wifi", "air-con", "restaurant", "motorbike-hire", "river-views"],
    budgetTier: "low",
    blurb: "Thakhek's old town clusters around the Fountain Square a few steps back from the Mekong, and the surrounding blocks hold most of the town's budget and mid-range guesthouses, several of which run the motorbike hire and maps used for the Thakhek Loop. The square and riverside promenade, with sunset views across to Thailand, are right on the doorstep.",
    whyItFits: "The obvious launch pad for the Thakhek Loop and Kong Lor Cave, with cheap central rooms, loop bikes and the night market and river a short walk away. A square-and-old-town cluster stays accurate as individual guesthouses change hands.",
    priceRange: { low: 80000, typical: 180000, high: 400000, currency: "LAK", note: "Per night; a simple fan or air-con double near the square. Riverfront and newer rooms cost more; dorm beds are cheaper." },
    hours: "Check-in typically from 14:00",
    tips: ["Several square-side guesthouses rent the motorbikes and hold the log-books used to plan the Thakhek Loop.", "Rooms near the Mekong promenade catch the sunset over Thailand.", "The night market and riverside food are within a short walk of the square."],
    scamWarnings: ["Check any Loop motorbike over and photograph existing damage before setting off to avoid deposit disputes on return."],
    rating: 4.1,
    reviewSources: ["Booking.com", "Tripadvisor", "Google Maps consensus"],
    mapQuery: "Thakhek Fountain Square guesthouse Khammouane Laos",
    coords: { lat: 17.4045, lng: 104.8046 },
    bookHint: "Compare town-centre guesthouses on Booking or Agoda; walk-ins are easy outside peak season.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Thakhek (Sleep)", url: "https://en.wikivoyage.org/wiki/Thakhek#Sleep" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Travelfish", url: "https://www.travelfish.org" }],
  },
  {
    id: "la-ext-thakhek-night-market-food",
    name: "Thakhek riverside night market food stalls",
    city: "Thakhek",
    country: "la",
    categories: ["food", "market", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "Steps from the town-centre square and the Mekong, Thakhek's evening night market sets up food stalls of grilled meats, Lao sausage, papaya salad, sticky rice, noodle soups and fruit shakes. Many travellers and locals buy a spread and carry it to the riverside promenade to eat as the sun sets over Thailand.",
    whyItFits: "The town's most concentrated and cheapest local eating, right beside the square where visitors are already based, and a natural pre-Loop dinner. A riverside market cluster is a stable anchor rather than one stall.",
    priceRange: { low: 10000, typical: 30000, high: 60000, currency: "LAK", note: "Guidance per item; skewers and sweets from about 10,000-20,000 LAK, a grilled portion or noodle bowl around 30,000-55,000 LAK." },
    hours: "Daily roughly 17:00-22:00; best around 18:00-20:00",
    tips: ["Buy grilled chicken and sticky rice and eat it on the Mekong promenade for the sunset.", "Ask for papaya salad pounded mild unless you want serious chilli.", "Carry small kip notes; change for large bills is limited in the evening."],
    scamWarnings: ["Confirm the total when several items are bagged together, as tallies are done by eye."],
    rating: 4,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Thakhek night market riverside food Khammouane",
    coords: { lat: 17.4038, lng: 104.8032 },
    bookHint: "No booking; walk from the square to the riverside in the early evening with small notes.",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Thakhek (Eat)", url: "https://en.wikivoyage.org/wiki/Thakhek#Eat" }, { org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com" }],
  },
  {
    id: "la-ext-nongkhiaw-bridge-food",
    name: "Nong Khiaw bridge evening food stalls",
    city: "Nong Khiaw",
    country: "la",
    categories: ["food", "streetfood"],
    isLocal: true,
    kidFriendly: true,
    budgetTier: "low",
    blurb: "At dusk a short strip of food stalls and simple terrace kitchens sets up near the Nam Ou bridge in Nong Khiaw, the smell of grilling river fish and fresh herbs drifting over the road. Alongside the stalls, tiny family eateries serve or lam stew, laap, sticky rice and noodle soups to trekkers coming off the viewpoints.",
    whyItFits: "The most local and affordable way to eat in a village where sit-down restaurants are few, and a stable cluster around the bridge rather than one venue. It fills Nong Khiaw's street-food gap for travellers already based on the riverbank.",
    priceRange: { low: 15000, typical: 40000, high: 80000, currency: "LAK", note: "Guidance per item; a skewer or sticky-rice snack from about 15,000-25,000 LAK, a bowl of or lam or laap with rice around 40,000-70,000 LAK." },
    hours: "Daily roughly 17:00-21:30; grills fire up around dusk",
    tips: ["Try or lam, the northern Lao stew of buffalo, herbs and mushrooms, at a bridge-side kitchen.", "Grilled Nam Ou river fish with sticky rice is the signature snack.", "Bring cash in small notes; the village has limited banking."],
    scamWarnings: [],
    rating: 4.2,
    reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nong Khiaw bridge food stalls Nam Ou",
    coords: { lat: 20.5668, lng: 102.6172 },
    bookHint: "No booking; walk to the bridge strip at dusk with small kip notes.",
    verified: "2026-07",
    sources: [{ org: "Lao National Tourism Administration", url: "https://www.tourismlaos.org" }, { org: "Travelfish", url: "https://www.travelfish.org" }],
  },
  {
    id: "la-ext-nam-song-riverside-bars",
    name: "Nam Song riverside bars",
    city: "Vang Vieng",
    country: "la",
    recognition: "Bamboo-and-timber bar decks stepping down to a shallow river with dramatic limestone peaks behind, beanbags and hammocks facing west for the sunset.",
    localName: "ແມ່ນ້ຳຊອງ · Nam Song",
    categories: ["nightlife", "bars", "riverside", "backpacker", "sunset"],
    budgetTier: "low",
    kidFriendly: false,
    blurb: "Vang Vieng's nightlife has grown up around the Nam Song riverfront and the town centre — sunset bars over the water with karst-mountain views, chilled riverside decks and a handful of late traveller bars.",
    whyItFits: "The reliable heart of a night out in this backpacker town, a cluster of riverside and town bars that has survived the wild-tubing era into a tamer, scenic drinking scene.",
    priceRange: { low: 100000, typical: 350000, high: 700000, currency: "LAK", note: "Beerlao ~15,000-25,000 LAK, cocktails 40,000-70,000, buckets more. Note: many bars quote in Thai baht or US dollars too; carry small kip." },
    hours: "Riverside bars from afternoon into evening; a town-wide curfew means most close around 23:00-23:30.",
    tips: ["Claim a riverside deck for the sunset over the karsts — the main event here is the view, not late clubbing.", "The curfew is real; plan for an early-ish night.", "Carry small kip notes; card payment is rare."],
    scamWarnings: ["Ignore 'happy' / 'special' menus offering drugs (opium, mushrooms, weed): illegal, dangerous and a known cause of traveller hospitalisations and arrests here.", "River activities have a history of serious injuries and drownings — do not tube, swim or cliff-jump while drinking, and check water levels.", "Confirm prices, as some bars quote in baht or USD and give poor change."],
    mapQuery: "Nam Song riverside bars Vang Vieng",
    coords: { lat: 18.9235, lng: 102.448 },
    bookHint: "Walk-in; no booking needed.",
    verified: "2026-07",
    sources: [{ org: "Travelfish — Food and drink in Vang Vieng (Kangaroo Sunset, Gary's, Sakura)", url: "https://www.travelfish.org/eatandmeet/laos/vientiane_and_surrounds/vientiane/vang_vieng/eat" }, { org: "Wikivoyage — Vang Vieng (Drink)", url: "https://en.wikivoyage.org/wiki/Vang_Vieng#Drink" }],
  },
  {
    id: "la-ext-utopia-bar-the-late-bowling-alley-scene",
    name: "Utopia bar & the late bowling-alley scene",
    city: "Luang Prabang",
    country: "la",
    recognition: "Utopia: a hidden riverside garden bar of low cushions and wooden decks above the Nam Khan. The after-hours spot: a plain roadside bowling alley outside town, packed with travellers and cheap Beerlao late at night.",
    localName: "ຢູໂທເປຍ · Utopia",
    categories: ["nightlife", "bars", "riverside", "backpacker", "after-hours"],
    budgetTier: "low",
    kidFriendly: false,
    blurb: "Luang Prabang has a strict late curfew, so its evening scene centres on the riverside Utopia bar (cushions, volleyball, Nam Khan views) until the town closes, after which everyone piles into the out-of-town bowling alley — the only legal late spot.",
    whyItFits: "The definitive Luang Prabang night out and a well-known institution: a chilled riverside bar followed by the famously surreal after-curfew bowling alley, both durable fixtures of the town's nightlife.",
    priceRange: { low: 100000, typical: 350000, high: 600000, currency: "LAK", note: "Beerlao ~15,000-20,000 LAK, cocktails 40,000-70,000; bowling ~a few dollars a game plus drinks. A cheap night unless you keep buying rounds after the curfew rush." },
    hours: "Utopia and town bars close for the ~23:30 curfew; the bowling alley (a short tuk-tuk out of town) runs to ~01:00-02:00.",
    tips: ["Head to Utopia for sunset over the Nam Khan before the curfew empties the centre.", "For the after-party, share a tuk-tuk to the bowling alley — everyone goes to the same place, so you will find a group.", "Respect the curfew and keep noise down; this is a UNESCO heritage town."],
    scamWarnings: ["Drugs are illegal and enforced; avoid anyone offering them, especially around the late scene.", "Tuk-tuks overcharge for the bowling-alley run — agree a per-person fare and share the ride.", "Watch your drink and belongings in the late-night crush at the alley."],
    mapQuery: "Utopia bar & the late bowling-alley scene Luang Prabang",
    coords: { lat: 19.8842, lng: 102.1378 },
    bookHint: "Walk-in; no booking. Just show up at Utopia and follow the crowd afterwards.",
    verified: "2026-07",
    sources: [{ org: "Travelfish — Food and drink in Luang Prabang (Utopia, bowling alley)", url: "https://www.travelfish.org/eatandmeet/laos/northern_laos/luang_prabang/luang_prabang/eat" }, { org: "Wikivoyage — Luang Prabang (Drink)", url: "https://en.wikivoyage.org/wiki/Luang_Prabang#Drink" }],
  },
  {
    id: "la-ext-bor-pen-nyang-riverfront-bar-strip",
    name: "Bor Pen Nyang riverfront bar strip",
    city: "Vientiane",
    country: "la",
    recognition: "A tall bar building rising above the low Fa Ngum Road shophouses near the riverside park, with a breezy open rooftop full of drinkers facing the wide Mekong and the sunset.",
    localName: "ບໍ່ເປັນຫຍັງ · Bor Pen Nyang",
    categories: ["nightlife", "bars", "rooftop", "riverside", "live-sport"],
    budgetTier: "low",
    kidFriendly: false,
    blurb: "Anchored by the multi-storey Bor Pen Nyang bar (rooftop views over the Mekong to Thailand), this stretch of Fa Ngum Road behind the riverside park is Vientiane's main after-dark cluster of bars, pool tables and live-sport screens.",
    whyItFits: "Vientiane's best-known going-out anchor and a stable bar zone distinct from the riverside night market, giving a relaxed capital-city evening with a rooftop Mekong sunset.",
    priceRange: { low: 100000, typical: 350000, high: 650000, currency: "LAK", note: "Beerlao ~15,000-25,000 LAK, cocktails 40,000-70,000, food cheap. Rooftop drinks are barely pricier than street level." },
    hours: "From late afternoon to around midnight (Vientiane has a curfew, so most bars wind down by ~23:30).",
    tips: ["Go up to the Bor Pen Nyang rooftop for sunset over the Mekong with Thailand on the far bank.", "The name means 'no worries' in Lao — the pace matches it, so do not expect a late club.", "Pair it with a stroll along the adjacent riverside park and its food stalls first."],
    scamWarnings: ["Low-hassle, but still check your tab and count change.", "Respect the curfew; do not push staff to stay open.", "Agree tuk-tuk fares before riding back after dark."],
    mapQuery: "Bor Pen Nyang riverfront bar strip Vientiane",
    coords: { lat: 17.962, lng: 102.6065 },
    bookHint: "Walk-in; no booking needed.",
    verified: "2026-07",
    sources: [{ org: "Travelfish — Bor Pen Nyang, Vientiane", url: "https://www.travelfish.org/eatandmeet_profile/laos/vientiane_and_surrounds/vientiane/vientiane/931" }, { org: "Wikivoyage — Vientiane (Drink)", url: "https://en.wikivoyage.org/wiki/Vientiane#Drink" }],
  },
  {
    id: "la-ext-phou-fa-viewpoint-phongsali",
    access: { stepFree: 'no' },
    name: "Phou Fa Mountain Viewpoint",
    city: "Phongsali",
    country: "la",
    recognition: "You know you have arrived at the long tree-shaded stone staircase on the edge of town; near the top a ticket booth sits before the final section, and the gold stupa and white Buddha mark the summit.",
    localName: "ພູຟ້າ (Phou Fa / Phu Fa)",
    categories: ["viewpoint", "hike"],
    budgetTier: "low",
    blurb: "A 1,625 m stupa-topped peak reached by a shaded staircase of over 400 steps, crowning the remote mountain town of Phongsali. The summit holds a golden stupa and a white Buddha with sweeping views over the town and surrounding ranges.",
    whyItFits: "For active travellers based in far-north Phongsali who want the definitive town viewpoint; the trailhead is in town and the climb takes about 40-45 minutes.",
    priceRange: { low: 10000, typical: 20000, high: 30000, currency: "LAK", note: "Small summit-section entry fee; extra charge to drive up by car or motorbike. Fees change." },
    hours: "Daylight hours; best at sunrise or late afternoon",
    tips: ["Climb early morning or about an hour before sunset to avoid the midday heat and catch the best light.", "Bring water and small kip notes for the ticket collected near the top.", "An alternative path descends to the Hat Sa road near a tea factory 2 km east of town if you want a loop."],
    scamWarnings: ["Confirm whether the fee is per person or covers the drive-up road before paying, and expect the price to change."],
    rating: 4.4,
    reviewSources: ["Lonely Planet", "Google Maps consensus"],
    mapQuery: "Phou Fa mountain, Phongsali, Laos",
    coords: { lat: 21.6875, lng: 102.1075 },
    verified: "2026-07",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/phongsali/attractions/phu-fa/a/poi-sig/1432818/1314801" }, { org: "Tourism Laos (official)", url: "https://www.tourismlaos.org/northern-provinces/phongsali-province/" }],
  },
  {
    id: "la-ext-chom-ong-cave-oudomxai",
    name: "Chom Ong Cave",
    city: "Oudomxai (Muang Xai)",
    country: "la",
    recognition: "You have arrived at the Khmu village of Ban Chom Ong, where a community guide meets you; it is roughly a 45-minute walk to the dark cliff-foot entrance where the passage opens into vast echoing galleries.",
    localName: "ຖ້ຳຈອມອອງ (Tham Chom Ong)",
    categories: ["nature", "hike"],
    budgetTier: "mid",
    blurb: "The longest cave system in northern Laos, with over 16 km of surveyed river and fossil passages up to 30 m high, set beside the Khmu village of Ban Chom Ong. Guided walks explore headlamp-lit chambers and an underground river.",
    whyItFits: "For adventurous travellers from Muang Xai wanting a half- or full-day nature trip; the cave lies about 45 km from town, reached by rough road plus a short walk from Ban Chom Ong.",
    priceRange: { low: 50000, typical: 100000, high: 250000, currency: "LAK", note: "Community guide, entry and lamp; transfer from Muang Xai is extra. Prices change — arrange via the Oudomxai tourism office." },
    hours: "Guided visits by arrangement, daytime; dry-season access is easiest",
    tips: ["Arrange a guide and transport through the Oudomxai Provincial Tourism Office in Muang Xai — the road is rough and best in the dry season.", "Wear sturdy shoes and bring a headtorch; passages are muddy and unlit.", "Budget most of a day for the round trip from Muang Xai."],
    scamWarnings: ["Use the official provincial tourism office or a licensed operator rather than an unvetted roadside offer, and confirm exactly what the guide fee covers."],
    rating: 4.3,
    reviewSources: ["Tripadvisor", "Travelfish"],
    mapQuery: "Chom Ong Cave, Oudomxai, Laos",
    coords: { lat: 20.682, lng: 101.865 },
    verified: "2026-07",
    sources: [{ org: "Wikipedia", url: "https://en.wikipedia.org/wiki/Chom_Ong" }, { org: "Travelfish", url: "https://www.travelfish.org/sight_profile/laos/northern_laos/udomxai/udomxai/4098" }],
  },
  {
    id: "la-ext-muang-sing-morning-market",
    name: "Muang Sing Morning Market",
    city: "Muang Sing",
    country: "la",
    recognition: "You have arrived at the covered market stalls in the town centre, filled before dawn with hill-tribe women in silver-coined Akha headdresses and embroidered Tai Dam dress ladling noodles and laying out greens.",
    localName: "ຕະຫຼາດເຊົ້າ ເມືອງສິງ (Talat Sao Muang Sing)",
    categories: ["market", "food"],
    budgetTier: "low",
    blurb: "A dawn produce-and-food market where Akha, Tai Dam, Tai Lue and Yao traders from surrounding hill villages gather in traditional dress. Come for fresh produce, forest foods and a bowl of khao soi, the northern Lao noodle soup.",
    whyItFits: "For culturally curious, early-rising travellers in remote Muang Sing near the China border; it is in the town centre and best from about 6 to 8 am.",
    priceRange: { low: 10000, typical: 25000, high: 50000, currency: "LAK", note: "A bowl of noodles or a snack costs little; bring small kip notes. Prices change." },
    hours: "Daily, roughly 06:00-08:00 (busiest at dawn)",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Daily, roughly 06:00-08:00 (busiest at dawn)), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Arrive by about 06:30 for the fullest market and the best noodle stalls before they pack up.", "Always ask before photographing people; many hill-tribe traders prefer not to be photographed.", "Bring small change — there are no card payments."],
    scamWarnings: ["Agree handicraft prices before buying and expect gentle bargaining; do not pay to photograph anyone who has not clearly agreed."],
    rating: 4.2,
    reviewSources: ["Lonely Planet", "Google Maps consensus"],
    mapQuery: "Muang Sing morning market, Luang Namtha, Laos",
    coords: { lat: 21.1836, lng: 101.154 },
    verified: "2026-07",
    sources: [{ org: "Wikipedia", url: "https://en.wikipedia.org/wiki/Muang_Sing" }, { org: "EcotourismLaos (official)", url: "https://www.ecotourismlaos.com/index.php/eco-attractions/handicrafts/222-muang-sing-handicraft-market" }],
  },
  {
    id: "la-ext-nam-dee-waterfall-luang-namtha",
    name: "Nam Dee Waterfall",
    city: "Luang Namtha",
    country: "la",
    recognition: "You have arrived at Ban Nam Dee, a Lanten village of women in black indigo cloth trimmed with pink; a visitor gate and short forest path lead in about 5 minutes to a bridge facing the cascade.",
    localName: "ນ້ຳຕົກຕາດນ້ຳດີ (Tad Nam Dee)",
    categories: ["waterfall", "nature"],
    budgetTier: "low",
    blurb: "A tiered forest waterfall about 6 km northeast of Luang Namtha, reached through the Lanten village of Ban Nam Dee ('good water'), known for indigo dyeing and bamboo paper-making. A short walk and swing-bridge loop climb above the falls.",
    whyItFits: "For travellers based in Luang Namtha wanting an easy half-day of nature plus a village cultural stop; a short bicycle or tuk-tuk ride out of town.",
    priceRange: { low: 10000, typical: 20000, high: 30000, currency: "LAK", note: "Small village entry fee; bike or tuk-tuk hire is extra. Prices change." },
    hours: "Daylight hours; strongest flow in the wet season (June-October)",
    tips: ["Visit in or just after the rainy season — the falls can dry up between November and May.", "Combine it with the Lanten village to see indigo dyeing and bamboo paper-making.", "Take the roughly 1-hour swing-bridge loop above the falls if the trail is open and dry."],
    scamWarnings: ["Agree the tuk-tuk fare and whether it includes the wait before setting off, and expect the small gate fee to change."],
    rating: 4.1,
    reviewSources: ["Tripadvisor", "Luang Namtha tourism office"],
    mapQuery: "Nam Dee Waterfall, Luang Namtha, Laos",
    coords: { lat: 20.995, lng: 101.443 },
    verified: "2026-07",
    sources: [{ org: "Luang Namtha Tourism (official)", url: "https://luangnamthatourism.org/nam-dee-community-forest-waterfall/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com/Attraction_Review-g424933-d9858507-Reviews-Nam_Dee_Waterfall-Luang_Namtha_Luang_Namtha_Province.html" }],
  },
  {
    id: "la-ext-tham-pha-tok-nong-khiaw",
    name: "Tham Pha Tok (Pha Tok Caves)",
    city: "Nong Khiaw",
    country: "la",
    recognition: "You know you have arrived at the roadside ticket hut past the paddy fields; a wooden stairway climbs the cliff to a cave mouth about 30 m up, with old bomb-crater dips near the base.",
    localName: "ຖ້ຳຜາຕົກ (Tham Pha Tok)",
    categories: ["culture", "nature"],
    budgetTier: "low",
    blurb: "A limestone cliff riddled with caves where villagers and Pathet Lao forces sheltered for years from bombing during the Indochina war, divided into former hospital, military and administrative sections. Reached across rice paddies about 2.5 km east of Nong Khiaw.",
    whyItFits: "For history-minded travellers in Nong Khiaw wanting a short, meaningful walk; a flat 2.5 km stroll from the bridge, doable on foot or by bicycle.",
    priceRange: { low: 10000, typical: 15000, high: 20000, currency: "LAK", note: "Small entry fee collected at the hut. Fees change." },
    hours: "Daylight hours; best accessed in the dry season",
    tips: ["Bring your own torch — rental lamps at the entrance are weak.", "Wear shoes with grip; the wooden stairs and cave floors are steep and can be slippery.", "Go in the dry season, as the paddy approach floods and the caves are hard to reach when wet."],
    scamWarnings: ["Buy the ticket at the official hut; be wary of anyone collecting a separate 'guide fee' along the path that you did not agree to."],
    rating: 4,
    reviewSources: ["Lonely Planet", "Tripadvisor"],
    mapQuery: "Tham Pha Tok cave, Nong Khiaw, Laos",
    coords: { lat: 20.572, lng: 102.64 },
    verified: "2026-07",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northern-laos/nong-khiaw/attractions/tham-pha-thok/a/poi-sig/1350416/356929" }, { org: "Discover Laos Today", url: "https://discoverlaos.today/nong-khiaw/thing-to-do/tham-phatok-phatok-cave" }],
  },
  {
    id: "la-ext-elephant-conservation-center-sayaboury",
    name: "Elephant Conservation Center (Sayaboury)",
    city: "Sainyabuli (Xayaboury)",
    country: "la",
    recognition: "You have arrived when the road ends at the lakeshore reception on the Nam Tien reservoir and you cross the water by boat to the forested camp and elephant hospital.",
    localName: "ສູນອະນຸລັກຊ້າງ ໄຊຍະບູລີ (Sun Anulak Sang, Sayaboury)",
    categories: ["nature", "park"],
    budgetTier: "high",
    blurb: "A no-riding conservation sanctuary on the Nam Tien reservoir, home to the country's only elephant hospital and a herd of rescued elephants across hundreds of hectares of forest, running a program that rewilds elephants into protected areas. Visits are multi-day, ethical, observation-based stays.",
    whyItFits: "For travellers who want a responsible, no-riding elephant experience; it sits about 30 km from Sainyabuli town, roughly a 2 to 3 hour drive southwest of Luang Prabang, and must be pre-booked.",
    priceRange: { low: 200, typical: 350, high: 600, currency: "USD", note: "All-inclusive 2-3 day packages covering transfer, lodging, meals and guides. Prices change — book directly in advance." },
    hours: "By reservation only; multi-day packages, typically 2-3 days",
    tips: ["Book well ahead directly with the centre — it does not take casual walk-ins, and packages include the transfer from Luang Prabang.", "Choose it precisely because it is no-riding: expect observation, forest walks and bathing, not elephant rides.", "Bring insect repellent, a rain layer and closed shoes for the forest and lake setting."],
    scamWarnings: ["Book only through the official Elephant Conservation Center; avoid any third party advertising 'elephant rides' here, as it is a no-riding facility."],
    rating: 4.6,
    reviewSources: ["Tripadvisor", "Official site"],
    mapQuery: "Elephant Conservation Center, Nam Tien lake, Sayaboury, Laos",
    coords: { lat: 19.297, lng: 101.785 },
    bookHint: "Reserve multi-day packages in advance via elephantconservationcenter.com; transfer from Luang Prabang is included.",
    verified: "2026-07",
    sources: [{ org: "Elephant Conservation Center (official)", url: "https://www.elephantconservationcenter.com/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com/Attraction_Review-g2642380-d2624675-Reviews-Elephant_Conservation_Center-Sayaboury_Sainyabuli_Province.html" }],
  },
  {
    id: "la-ext-wat-sin-jong-jaeng-pak-beng",
    name: "Wat Sin Jong Jaeng",
    city: "Pak Beng",
    country: "la",
    recognition: "You have arrived at a modest temple above the main road with a weathered, repainted facade; look for the faded mural of a moustached man holding an umbrella near the entrance.",
    localName: "ວັດສິນຈົງແຈ້ງ (Wat Sin Jong Jaeng)",
    categories: ["temple", "culture"],
    budgetTier: "low",
    blurb: "Pak Beng's hillside temple dating from the French colonial era, its faded murals still showing a moustached, umbrella-carrying figure thought to depict an early French visitor. A quiet spot to stretch your legs and watch the sun set over the Mekong during the slow-boat overnight stop.",
    whyItFits: "For slow-boat travellers overnighting in Pak Beng between Huay Xai and Luang Prabang who want a short, free cultural walk; it is a brief uphill stroll from the main street.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Entry is free; a small donation is appreciated." },
    hours: "Daylight hours; sunset (around 17:00) is the local favourite",
    tips: ["Come around 17:00 for sunset over the Mekong once the boat has docked for the night.", "Dress modestly, covering shoulders and knees, and remove shoes before entering the hall.", "Monks here often welcome a chat to practise English; be respectful and unhurried."],
    scamWarnings: ["The temple itself is free; ignore anyone demanding an 'entry fee' at the gate."],
    rating: 4,
    reviewSources: ["Lonely Planet", "Google Maps consensus"],
    mapQuery: "Wat Sin Jong Jaeng, Pak Beng, Laos",
    coords: { lat: 19.8865, lng: 101.129 },
    verified: "2026-07",
    sources: [{ org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/pak-beng/attractions/wat-sin-jong-jaeng/a/poi-sig/1353950/1303266" }, { org: "The Crazy Tourist", url: "https://www.thecrazytourist.com/15-best-things-to-do-in-pak-beng-laos/" }],
  },
  {
    id: "la-ext-phanoi-viewpoint-muang-ngoi",
    access: { stepFree: 'no' },
    name: "Phanoi Viewpoint",
    city: "Muang Ngoi",
    country: "la",
    recognition: "You have arrived at the marked trail entrance and ticket point at the north edge of the village; bamboo handrails guide the steep rocky climb, and a wooden bench shelter marks the summit.",
    localName: "ຈຸດຊົມວິວຜານ້ອຍ (Pha Noi Viewpoint)",
    categories: ["viewpoint", "hike"],
    budgetTier: "low",
    blurb: "A steep 30-minute jungle scramble to a two-level lookout above car-free Muang Ngoi, giving a panorama over the village and a bend of the Nam Ou River hemmed by karst peaks. A shaded bench shelter waits at the top.",
    whyItFits: "For active travellers in tiny, road-free Muang Ngoi, reached by boat up the Nam Ou, who want the village's best sunrise or sunset view; the trailhead is at the north end of town.",
    priceRange: { low: 20000, typical: 20000, high: 30000, currency: "LAK", note: "Around 20,000 kip entry collected at the trailhead. Fees change." },
    hours: "Daylight hours; popular for both sunrise and sunset",
    tips: ["Allow about 30 minutes up over steep, rooty ground; wear proper shoes and carry water.", "Go for sunrise to beat the heat, or late afternoon for sunset, and bring a torch for the descent if you stay late.", "Two lookouts exist; climb to the higher one for the full Nam Ou panorama."],
    scamWarnings: ["Pay the posted fee at the trailhead only; there is no guide requirement for this short, marked walk."],
    rating: 4.4,
    reviewSources: ["Tripadvisor", "AllTrails"],
    mapQuery: "Phanoi Viewpoint, Muang Ngoi, Laos",
    coords: { lat: 20.7195, lng: 102.641 },
    verified: "2026-07",
    sources: [{ org: "AllTrails", url: "https://www.alltrails.com/trail/laos/luang-prabang/phanoi-viewpoint" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com/Attraction_Review-g1732900-d13494304-Reviews-Muang_Ngoi_Neua_Viewpoint-Muang_Ngoi_Neua_Luang_Prabang_Province.html" }],
  },
  {
    "id": "la-ext-plain-of-jars-site-3",
    "name": "Plain of Jars - Site 3 (Hai Hin Lat Khai)",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "The quietest of the jar fields: after a 10-15 minute walk over rice paddies and a couple of bamboo footbridges, a shady hillock above Lat Khai village holds roughly 150 moss-flecked stone jars, MAG red-and-white cleared-path markers running between them.",
    "categories": [
      "archaeology",
      "history",
      "nature",
      "hike"
    ],
    "budgetTier": "low",
    "blurb": "The third of the visitable Plain of Jars clusters and the least crowded, reached on foot from a small ticket booth through working rice fields and up a wooded rise. Around 150 Iron-Age sandstone jars (roughly 2,000 years old) sit among the trees; a local family runs a simple noodle-soup stall by the entrance. Part of the wider Plain of Jars UNESCO World Heritage inscription (2019). The area was heavily bombed in the Secret War, so cleared paths matter here.",
    "whyItFits": "For travellers who want the jars without the day-tripper crowds of Site 1, plus a short scenic walk and a village setting.",
    "priceRange": {
      "low": 10000,
      "typical": 15000,
      "high": 20000,
      "currency": "LAK",
      "note": "~10,000-15,000 LAK site entry; tuk-tuk or a Plain of Jars tour is the real cost."
    },
    "hours": "Roughly 08:00-17:00 daily; best October-February when the plateau is dry and cool",
    "tips": [
      "Combine with Site 2 (Hai Hin Phu Salato) nearby on one loop.",
      "Stay strictly between the MAG red-and-white markers; the ground off-path is not guaranteed UXO-cleared.",
      "Wear shoes that cope with mud after rain; the paddy path gets slick.",
      "Carry small kip for entry and the village noodle stall; no cards."
    ],
    "scamWarnings": [
      "Agree your tuk-tuk or driver's total price (and wait time) before leaving Phonsavan."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Tourism Laos"
    ],
    "mapQuery": "Plain of Jars Site 3 Hai Hin Lat Khai Phonsavan",
    "coords": {
      "lat": 19.3639,
      "lng": 103.1719
    },
    "bookHint": "No advance booking; pay at the booth, or join a half-/full-day jars tour from Phonsavan.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "UNESCO World Heritage Centre",
        "url": "https://whc.unesco.org/en/list/1587/"
      },
      {
        "org": "Tourism Laos (official)",
        "url": "https://www.tourismlaos.org/northern-provinces/xiangkhouang-province/"
      },
      {
        "org": "The Roaming Compass",
        "url": "https://theroamingcompass.com/laos/how-to-visit-the-plain-of-jars-in-laos-an-essential-guide/"
      }
    ]
  },
  {
    "id": "la-ext-muang-khoun-ruins",
    "name": "Muang Khoun (Old Xieng Khuang) Ruins",
    "city": "Muang Khoun",
    "country": "la",
    "recognition": "A sleepy town 35 km southeast of Phonsavan where the giant seated Buddha of roofless Wat Phia Wat sits open to the sky, and the brick-and-stucco stub of the 1576 That Foun stupa rises from a hilltop - both scarred survivors of wartime bombing.",
    "categories": [
      "history",
      "culture",
      "ruins",
      "temple"
    ],
    "budgetTier": "low",
    "blurb": "Muang Khoun was the royal capital of the Phuan kingdom and, later, the French provincial seat, until US bombing during the Second Indochina War flattened it and the capital moved to Phonsavan. What remains is quietly moving: the exposed brick Buddha and columns of Wat Phia Wat, the plundered 16th-century That Foun stupa, and fragments of colonial buildings. It pairs naturally with the jar sites on a Phonsavan day loop.",
    "whyItFits": "History-minded travellers get the human backstory behind the Plain of Jars region in an unhurried, low-key setting.",
    "priceRange": {
      "low": 10000,
      "typical": 15000,
      "high": 20000,
      "currency": "LAK",
      "note": "Small entry at the temple sites (~10,000-20,000 LAK); transport from Phonsavan is the main expense."
    },
    "hours": "Daylight hours daily; ~1 hour drive each way from Phonsavan",
    "tips": [
      "Best combined with Plain of Jars Site 1 on the way back to Phonsavan.",
      "Dress modestly at Wat Phia Wat - it is still an active place of respect.",
      "Do not wander into brush or fields around the ruins; the district was heavily bombed."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Rough Guides",
      "Tripadvisor",
      "Travelfish"
    ],
    "mapQuery": "Muang Khoun Wat Phia Wat Xieng Khouang",
    "coords": {
      "lat": 19.335,
      "lng": 103.3711
    },
    "bookHint": "No booking; hire a tuk-tuk/driver or add it to a jars tour.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Rough Guides",
        "url": "https://www.roughguides.com/laos/northeast/muang-khoun-old-xieng-khuang/"
      },
      {
        "org": "Xieng Khouang Tourism (official)",
        "url": "https://xiengkhouangtourism.org/ancient-ruins-of-the-phuan-kingdom/"
      }
    ]
  },
  {
    "id": "la-ext-tham-piu-cave",
    "name": "Tham Piu Cave War Memorial",
    "city": "Muang Kham",
    "country": "la",
    "recognition": "A hillside cave above Muang Kham reached by a stone stairway past a memorial temple whose statue shows a grieving man cradling a limp child - inside, a bare rock chamber marks where a 1968 airstrike killed hundreds of civilians sheltering below.",
    "categories": [
      "history",
      "memorial",
      "cave"
    ],
    "budgetTier": "low",
    "blurb": "On 24 November 1968 a rocket fired from a US jet struck this cave, killing the villagers who had turned it into an underground refuge - a village, school, clinic and all. Declared a national memorial in 2001, it is now a place of quiet remembrance rather than a polished museum: a climb to the blackened cave mouth, a small display, and the memorial temple at the base. It sits on the Phonsavan-Sam Neua road, often combined with the Muang Kham hot springs.",
    "whyItFits": "Gives sober, first-hand context to the Secret War for travellers heading northeast toward Vieng Xai and Sam Neua.",
    "priceRange": {
      "low": 0,
      "typical": 10000,
      "high": 15000,
      "currency": "LAK",
      "note": "Small entry or donation (~10,000 LAK); transport is the main cost."
    },
    "hours": "Daylight hours daily; about 60-70 km east of Phonsavan near Muang Kham",
    "tips": [
      "Treat it as a memorial: keep voices low and photography respectful.",
      "The stairway is steep; bring water in the hot months.",
      "Easy to pair with the Muang Kham hot springs on the same run.",
      "Stay on the built path - the surrounding hills are UXO-affected."
    ],
    "rating": 4.4,
    "reviewSources": [
      "Lonely Planet",
      "Tripadvisor"
    ],
    "mapQuery": "Tham Piu Cave memorial Muang Kham Xieng Khouang",
    "coords": {
      "lat": 19.5806,
      "lng": 103.4972
    },
    "bookHint": "No booking; visit independently by hired vehicle or on a northeast route tour.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/northern-laos/xieng-khuang-province/attractions/tham-piu/a/poi-sig/1351141/1334268"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g3312575-d7702313-Reviews-Tham_Piu_Cave-Xieng_Khouang_Xiangkhouang_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-mag-uxo-centre-phonsavan",
    "name": "MAG UXO Visitor Information Centre",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "A small storefront on Route 7 near central Phonsavan, its window and shelves lined with defused cluster-bomb casings and bomblets, with survivor stories on the walls and nightly documentary screenings.",
    "categories": [
      "history",
      "museum",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "Run by the Mines Advisory Group, this free centre explains why Xieng Khouang is among the most UXO-contaminated places on earth - more than half a million bombing missions were flown over Laos in 1964-1973 and a large share of the cluster munitions failed to explode. Displays, survivor testimony and evening documentary screenings put the whole region in context, and the shop sells crafts that fund clearance work. The essential first stop before heading out to the jars.",
    "whyItFits": "Frames every other Xieng Khouang sight; understanding the UXO risk here is genuinely useful before rural walks.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free entry; donations fund clearance work."
    },
    "hours": "Daily, roughly 10:00-20:00; documentary screenings most evenings",
    "tips": [
      "Come before your jars trip so the cleared-path markers make sense.",
      "Time your visit for an evening documentary screening.",
      "The shop's silk bags and purses support UXO survivors - a fair place to buy gifts.",
      "Bring a little cash for a donation; card facilities are unreliable."
    ],
    "rating": 4.6,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet"
    ],
    "mapQuery": "MAG UXO Visitor Information Centre Phonsavan",
    "coords": {
      "lat": 19.4494,
      "lng": 103.214
    },
    "bookHint": "No booking; walk in during opening hours.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "MAG International (official)",
        "url": "https://www.maginternational.org/laos-visitor-centres/"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/northern-laos/phonsavan/attractions/uxo-information-centre-mag/a/poi-sig/1350292/356935"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g612364-d7349432-Reviews-MAG_UXO_Visitor_Information_Centre-Phonsavan_Xiangkhouang_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-nam-nern-night-safari",
    "name": "Nam Nern Night Safari (Nam Et-Phou Louey NPA)",
    "city": "Viengthong (Muang Hiam)",
    "country": "la",
    "recognition": "An award-winning community ecotour that starts at the Nam Et-Phou Louey visitor centre in Viengthong: a long-tail boat carries you upriver to a bamboo ranger camp, then drifts back after dark with a spotlight to scan the banks for wildlife.",
    "categories": [
      "wildlife",
      "nature",
      "ecotourism",
      "boat"
    ],
    "budgetTier": "high",
    "blurb": "Inside one of Laos's largest protected areas, this Wildlife Conservation Society-linked project pays local villagers - many former hunters - to guide, boat and cook, with bonuses tied to the wildlife guests actually see, which funds conservation. Expect a river journey, a bonfire barbecue, a night in a simple hut with mosquito nets, and a slow spotlit float back. Be realistic: you may see sambar deer, civets and abundant birdlife, but big cats and other rare species are very seldom seen. Getting to Viengthong is a long haul on mountain roads.",
    "whyItFits": "The region's standout responsible-wildlife experience for travellers who value genuine community conservation over guaranteed sightings.",
    "priceRange": {
      "low": 95,
      "typical": 160,
      "high": 260,
      "currency": "USD",
      "note": "Per-person cost falls sharply with group size (roughly US$95-260 for the 1-night safari); includes boat, guide, meals and camp."
    },
    "hours": "Scheduled 1-night / 24-hour departures; drier months (November-March) are best; book ahead",
    "tips": [
      "Manage expectations - sightings vary hugely and the value is the conservation model, not a zoo-like guarantee.",
      "Book through the official Nam Et-Phou Louey ecotourism unit; it is the only legitimate access to the core zone.",
      "Budget a full day of travel each way to reach Viengthong (Muang Hiam).",
      "Bring a head torch, insect repellent, and clothes that can get wet and muddy."
    ],
    "scamWarnings": [
      "Book only via the official park ecotourism office - do not pay strangers claiming to arrange 'the same' trip."
    ],
    "rating": 4.6,
    "reviewSources": [
      "Audley Travel",
      "Tripadvisor",
      "Nam Et-Phou Louey (official)"
    ],
    "mapQuery": "Nam Et-Phou Louey visitor centre Viengthong Houaphanh",
    "coords": {
      "lat": 20.32,
      "lng": 103.63
    },
    "bookHint": "Reserve in advance through namet.org / the Viengthong ecotourism office.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Nam Et-Phou Louey National Park (official)",
        "url": "https://www.namet.org/wildlife-tours/"
      },
      {
        "org": "Audley Travel",
        "url": "https://www.audleytravel.com/us/laos/things-to-do/nam-nern-night-safari"
      }
    ]
  },
  {
    "id": "la-ext-hintang-standing-stones",
    "name": "Hintang Archaeological Park (Standing Stones)",
    "city": "Houameuang (near Sam Neua)",
    "country": "la",
    "recognition": "A remote forest ridge reached down a rough spur off Route 6, where blade-like slabs of schist stand upright in clusters among flat stone discs - the main, easiest-reached group is San Kong Phan (Suan Hin, the 'stone garden').",
    "categories": [
      "archaeology",
      "history",
      "nature",
      "hike"
    ],
    "budgetTier": "low",
    "blurb": "Over 1,500 menhirs and around 150 stone discs, scattered in some 70 groups along a mountain ridge, mark Iron/Bronze-Age burial sites first surveyed by Madeleine Colani in 1931. Atmospheric and almost empty of visitors, but genuinely off the beaten track: the access road is steep, rough and often impassable in heavy rain, and the site is a long, winding drive from Sam Neua.",
    "whyItFits": "A true adventurer's payoff - one of Southeast Asia's great megalith fields, seen without crowds, en route between the Plain of Jars and Sam Neua.",
    "priceRange": {
      "low": 0,
      "typical": 10000,
      "high": 20000,
      "currency": "LAK",
      "note": "Little or no entry fee; a 4WD or capable motorbike and the access road are the real cost."
    },
    "hours": "Daylight hours; go in the dry season (November-March) - the spur road is treacherous when wet",
    "tips": [
      "Attempt the access track only in dry conditions and ideally with 4WD or an experienced rider.",
      "San Kong Phan is the most accessible cluster; others need a real hike along the ridge.",
      "Set out early - it is a long, slow mountain drive from Sam Neua.",
      "Stay on visible paths between stone groups.",
      "Bring water and snacks; there are no facilities at the stones."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Lonely Planet",
      "Travelfish",
      "Laotian Times"
    ],
    "mapQuery": "Hintang Archaeological Park San Kong Phan Houaphanh",
    "coords": {
      "lat": 20.145,
      "lng": 103.63
    },
    "bookHint": "No booking; arrange a driver/4WD in Sam Neua or ride Route 6 yourself.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/northern-laos/sam-neua/attractions/hintang-archaeological-park/a/poi-sig/1351127/356921"
      },
      {
        "org": "Travelfish",
        "url": "https://www.travelfish.org/sight_profile/laos/northern_laos/hua_phan/sam_neua/341"
      }
    ]
  },
  {
    "id": "la-ext-sam-neua-morning-market",
    "name": "Sam Neua Morning Market",
    "city": "Sam Neua",
    "country": "la",
    "recognition": "A green-netted covered market in the centre of Sam Neua where highland shoppers carry tall woven bamboo baskets, produce and banana flowers spread on ground tarps, and stalls of Tai Daeng and Hmong supplementary-weft textiles line the edges.",
    "categories": [
      "market",
      "culture",
      "craft",
      "food"
    ],
    "budgetTier": "low",
    "blurb": "Houaphanh's main trading hub and one of northern Laos's most rewarding markets to wander. It mixes fresh highland produce and foraged forest goods with the province's real draw - handwoven textiles from Tai Daeng and other communities famous for the discontinuous supplementary-weft technique. Come early for the food stalls and the fullest textile selection. A natural base stop before or after Vieng Xai and Hintang.",
    "whyItFits": "The best place in the northeast to see everyday highland life and buy authentic, locally woven Houaphanh silk directly.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free to browse; bring kip for textiles (prices vary widely) and market food."
    },
    "hours": "Busiest early morning, roughly 06:00-10:00; quieter through midday",
    "tips": [
      "Arrive by 07:00 for the liveliest trade and best-stocked textile stalls.",
      "Bargain politely; ask whether a piece is handwoven and naturally dyed.",
      "Try the market food stalls for a cheap local breakfast.",
      "Carry small kip notes - vendors rarely change large bills and cards are not accepted."
    ],
    "scamWarnings": [
      "'Antique' or 'hand-dyed' textiles are sometimes machine-made or chemically dyed - inspect the reverse and weave before paying premium prices."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Audley Travel",
      "Travel Dojo"
    ],
    "mapQuery": "Sam Neua morning market Houaphanh",
    "coords": {
      "lat": 20.4178,
      "lng": 104.0489
    },
    "bookHint": "No booking; walk in.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Audley Travel",
        "url": "https://www.audleytravel.com/laos/places-to-go/sam-neau"
      },
      {
        "org": "Travel Dojo",
        "url": "https://www.traveldojo.com/sam-neua/"
      }
    ]
  },
  {
    "id": "la-ext-ban-napia-spoon-village",
    "name": "Ban Napia Spoon Village",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "A stilt-house village in a farming valley outside Phonsavan where families melt down war scrap in simple backyard kilns and pour it into wooden moulds - you will see spoons, bracelets and bottle-openers cooling on the ground and offered for sale.",
    "categories": [
      "culture",
      "craft",
      "history"
    ],
    "budgetTier": "low",
    "blurb": "In Ban Napia, villagers turn the aluminium of downed aircraft and (historically) bomb scrap into spoons and trinkets - a striking, sobering example of life continuing atop the Secret War's debris. Visitors can watch a pour and buy directly from makers. Be aware of the ethical weight: handling war scrap has killed and maimed collectors, so buy from established makers rather than encouraging risky scavenging, and never handle unidentified metal yourself.",
    "whyItFits": "A short, high-impact add-on to a jars day that puts a human, hopeful face on the region's UXO legacy.",
    "priceRange": {
      "low": 0,
      "typical": 20000,
      "high": 50000,
      "currency": "LAK",
      "note": "No fixed fee; buy a spoon/bracelet (~10,000-30,000 LAK) directly from a maker to support the village."
    },
    "hours": "Roughly daylight hours; casual - it is a working village, not a fixed attraction",
    "tips": [
      "Easily combined with Plain of Jars Site 1 on the same loop.",
      "Buy from the makers themselves so income stays in the village.",
      "Ask before photographing people or their kilns.",
      "Never touch or pick up loose metal scrap yourself."
    ],
    "scamWarnings": [
      "Souvenirs sold as 'made from real bombs' may be ordinary aluminium; buy for the craft and the cause, not the war-relic label."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Atlas Obscura",
      "Tripadvisor"
    ],
    "mapQuery": "Ban Napia spoon village Phonsavan",
    "coords": {
      "lat": 19.4028,
      "lng": 103.1583
    },
    "bookHint": "No booking; visit independently or as a stop on a Plain of Jars tour.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Atlas Obscura",
        "url": "https://www.atlasobscura.com/places/ban-napia-unexploded-bomb-spoons-village"
      },
      {
        "org": "The Star",
        "url": "https://www.thestar.com.my/lifestyle/living/2024/07/01/transforming-bombs-into-spoons"
      }
    ]
  },
  {
    "id": "la-ext-mulberries-silk-farm",
    "name": "Mulberries Organic Silk Farm",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "A green farm just outside Phonsavan with rows of mulberry trees, silkworm-rearing huts, natural-dye vats bubbling with indigo and jackfruit, and weavers at looms - all explained on a free guided tour.",
    "categories": [
      "craft",
      "culture",
      "silk"
    ],
    "budgetTier": "low",
    "blurb": "A fair-trade, non-profit silk enterprise founded in 1993 that walks visitors through the whole chain - silkworms and cocoons, reeling, natural plant dyeing, and hand-weaving - while creating income for local women. The free tour is genuinely informative and low-pressure, ending at a shop of scarves, bags and runners. A relaxed, ethical half-hour to an hour near town.",
    "whyItFits": "A wholesome, socially responsible stop that shows how the region's famous textiles are actually made.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free guided tour; silk scarves and bags for sale in the shop."
    },
    "hours": "Monday-Saturday, roughly 08:00-16:00; guided tours during the working day",
    "tips": [
      "Tours run through the working day; late afternoon may catch fewer active stages.",
      "Buying from the shop directly supports the weavers and the fair-trade model.",
      "Ask which natural dye plant made each colour - the staff enjoy explaining.",
      "It is a short tuk-tuk ride from central Phonsavan."
    ],
    "rating": 4.4,
    "reviewSources": [
      "Tripadvisor",
      "Mulberries (official)"
    ],
    "mapQuery": "Mulberries Organic Silk Farm Phonsavan",
    "coords": {
      "lat": 19.4419,
      "lng": 103.2033
    },
    "bookHint": "No booking needed for the standard tour; groups can contact the farm ahead.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Mulberries (official)",
        "url": "https://mulberries.org/mulberries-organic-silk-farm/"
      },
      {
        "org": "Just Gone Wandering",
        "url": "https://justgonewandering.com/visiting-mulberries-organic-silk-farm-in-phonsavan-laos/"
      }
    ]
  },
  {
    "id": "la-ext-nong-tang-lake",
    "name": "Nong Tang Lake (Muang Sui)",
    "city": "Muang Sui",
    "country": "la",
    "recognition": "A calm natural lake ringed by grey limestone karsts on Route 7 west of Phonsavan, at the edge of the old town of Muang Sui, with a Buddha-image cave (Tham Pha) and temple ruins nearby.",
    "categories": [
      "nature",
      "lake",
      "viewpoint"
    ],
    "budgetTier": "low",
    "blurb": "A scenic, low-key stop about 48 km west of Phonsavan where soaring karst cliffs meet a quiet lake used by local fishers and picnickers. The old town of Muang Sui around it carries war-era history and temple ruins, and the nearby Tham Pha cave holds a cluster of Buddha images. A pleasant leg-stretch and photo stop for anyone travelling the Phonsavan-Luang Prabang road or exploring west of the jars.",
    "whyItFits": "A restful natural counterpoint to the region's heavier war-history sights, with almost no crowds.",
    "priceRange": {
      "low": 0,
      "typical": 10000,
      "high": 20000,
      "currency": "LAK",
      "note": "Little or no entry; any boat or local guide is extra."
    },
    "hours": "Daylight hours; calmest and clearest in the dry season",
    "tips": [
      "Combine with the drive toward Muang Sui / west of Phonsavan rather than a special trip.",
      "Bring a picnic - facilities are minimal.",
      "Ask locally before scrambling around ruins or into Tham Pha cave, and keep to trodden ground.",
      "Morning light is best on the karsts for photos."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Tripadvisor",
      "Tourism Laos"
    ],
    "mapQuery": "Nong Tang Lake Muang Sui Xieng Khouang",
    "coords": {
      "lat": 19.49,
      "lng": 102.885
    },
    "bookHint": "No booking; visit independently by hired vehicle or motorbike.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g3312575-d13531880-Reviews-Nong_Tang_Lake-Xieng_Khouang_Xiangkhouang_Province.html"
      },
      {
        "org": "Tourism Laos (official)",
        "url": "https://www.tourismlaos.org/northern-provinces/xiangkhouang-province/"
      }
    ]
  },
  {
    "id": "la-ext-phonsavan-guesthouses",
    "name": "Guesthouses & small hotels around central Phonsavan",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "The cluster of family-run guesthouses and modest hotels along and just off Route 7 (the main tourist strip), within a short walk of the market, ATMs and jars-tour agencies.",
    "categories": [
      "stay"
    ],
    "budgetTier": "low",
    "stayType": "guesthouse",
    "blurb": "Phonsavan's accommodation is concentrated on the central Route 7 strip and the side road toward the market - practical, walkable and close to tour operators, the MAG centre and restaurants. Expect clean, simple budget rooms with a handful of mid-range hotels; travellers typically use them as a one- or two-night base for the Plain of Jars. Nothing luxurious, but reliable and central. Note the plateau gets genuinely cold on winter nights, so check for blankets/heating.",
    "whyItFits": "A stable, sensible base for exploring the jars and northeast without hunting a specific business.",
    "priceRange": {
      "low": 12,
      "typical": 22,
      "high": 45,
      "currency": "USD",
      "note": "Budget guesthouses ~US$12-18; mid-range hotels ~US$25-45; quoted in USD on booking sites."
    },
    "hours": "N/A - accommodation",
    "tips": [
      "Base yourself on or just off Route 7 to walk to tours, the market and the MAG centre.",
      "Ask for extra blankets or heating from November-February; nights on the plateau are cold.",
      "Book ahead only in peak season; otherwise arrive and compare rooms in person.",
      "Confirm whether jars-tour pickup is included when you book."
    ],
    "scamWarnings": [
      "Confirm the room rate and what a bundled 'jars tour' actually includes before paying, to avoid surprise add-ons."
    ],
    "rating": 3.9,
    "reviewSources": [
      "Travelfish",
      "Tripadvisor",
      "Booking.com"
    ],
    "mapQuery": "Phonsavan guesthouses Route 7 town centre",
    "coords": {
      "lat": 19.455,
      "lng": 103.211
    },
    "bookHint": "Walk-in comparison works off-season; book online in peak months.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish",
        "url": "https://www.travelfish.org/accommodation/laos/northern_laos/xieng_khuang/phonsavan/all"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Hotels-g612364-Phonsavan_Xiangkhouang_Province-Hotels.html"
      }
    ]
  },
  {
    "id": "la-ext-phonsavan-restaurant-scene",
    "name": "Phonsavan restaurant & bar scene (Route 7)",
    "city": "Phonsavan",
    "country": "la",
    "recognition": "The travellers' eating strip along Route 7 - most famously Craters Bar & Restaurant, decked out with genuine defused bomb casings, plus bamboo-lined Bamboozle and the Indian kitchen Nisha nearby.",
    "categories": [
      "food",
      "nightlife"
    ],
    "budgetTier": "low",
    "blurb": "Phonsavan's compact dining strip is where jars-day travellers regroup over Lao and Western plates and cold Beerlao. Craters is the landmark, its walls hung with war-era shell casings; Bamboozle does hearty Lao-Western comfort food in a bamboo interior; Nisha covers well-priced Indian and vegetarian dishes. Portions are generous, prices low, and it is the easiest place in town to swap route notes for Sam Neua, Vieng Xai and Hintang.",
    "whyItFits": "A reliable, budget-friendly cluster to eat well and meet other travellers between the region's long drives.",
    "priceRange": {
      "low": 18000,
      "typical": 45000,
      "high": 90000,
      "currency": "LAK",
      "note": "Mains roughly 18,000-50,000 LAK; a meal with a Beerlao stays well under 100,000 LAK."
    },
    "hours": "Most open late morning through evening daily; individual hours vary",
    "tips": [
      "Craters is the meet-up landmark for trip-swapping and tour tips.",
      "Nisha is the pick for vegetarians and cheap curries with fresh naan.",
      "Bring cash; card acceptance is patchy across the strip.",
      "Evenings can be chilly in winter - some rooms are unheated, so bring a layer."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Travelfish",
      "Tripadvisor"
    ],
    "mapQuery": "Craters Restaurant Phonsavan Route 7",
    "coords": {
      "lat": 19.4525,
      "lng": 103.216
    },
    "bookHint": "No booking; walk in.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish",
        "url": "https://www.travelfish.org/eatandmeet/laos/northern_laos/xieng_khuang/phonsavan/eat"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Restaurants-g612364-Phonsavan_Xiangkhouang_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-xe-bang-fai-cave",
    "name": "Xe Bang Fai Cave (Tham Khoun Xe)",
    "city": "Boualapha",
    "country": "la",
    "recognition": "You board a longtail at a remote jungle river mouth and glide into a black cavern so vast the beam of a headtorch cannot reach the ceiling — a river tunnel over 100 m high in the Hin Nam No karst.",
    "categories": [
      "cave",
      "adventure",
      "boat",
      "nature",
      "river"
    ],
    "budgetTier": "high",
    "blurb": "One of the largest active river caves on earth: the Xe Bang Fai river runs for roughly 7 km through a pitch-black limestone tunnel with chambers up to 200 m wide, now inside the UNESCO-listed Hin Nam No National Park (inscribed July 2025). Reaching it is a genuine expedition — a long drive to Boualapha, a boat and a licensed guide — and it is only safe in the dry season when the river is low. This is a committing, weather-dependent adventure rather than a roadside stop.",
    "whyItFits": "For adventurous, fit travellers with time and budget who want a world-class wild-cave expedition well off the standard trail.",
    "priceRange": {
      "low": 800000,
      "typical": 2000000,
      "high": 4500000,
      "currency": "LAK",
      "note": "Guided trip only, dry season; cost swings sharply with group size and operator (roughly from 800,000 LAK per person in a full group up to several million solo). Confirm current rates and inclusions with a Thakhek operator or the Hin Nam No ecotourism office."
    },
    "hours": "Dry season only (roughly November-April); multi-day guided trips depart by arrangement, not on demand.",
    "tips": [
      "Go only in the dry season (roughly November-April); the river is dangerous when high.",
      "Book through a reputable Thakhek operator or the Hin Nam No office and confirm guide, boat and safety gear.",
      "It is a long trip out to Boualapha - allow 2-3 days and expect basic village conditions.",
      "Bring a strong headtorch, dry-bags and sturdy sandals."
    ],
    "scamWarnings": [
      "Confirm exactly what the quoted price covers (transport, boat, guide, food, park fees) before paying.",
      "Do not attempt to reach or enter the cave without a licensed guide."
    ],
    "rating": 4.6,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Hin Nam No National Park"
    ],
    "mapQuery": "Tham Khoun Xe Xe Bang Fai Cave Boualapha Laos",
    "coords": {
      "lat": 17.3733,
      "lng": 105.8372
    },
    "bookHint": "Book ahead through a Thakhek operator (e.g. Green Discovery) or the Hin Nam No ecotourism office; not a walk-up.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Xe_Bang_Fai_River"
      },
      {
        "org": "Laos Insider",
        "url": "https://laosinsider.com/laos-travel-guide/xe-bang-fai-cave/"
      }
    ]
  },
  {
    "id": "la-ext-that-sikhottabong",
    "name": "That Sikhottabong",
    "city": "Thakhek",
    "country": "la",
    "recognition": "A gleaming white-and-gold lotus-bud stupa standing alone on the Mekong bank about 6 km south of Thakhek, its four-sided base ringed by a walled temple compound.",
    "localName": "ພະທາດສີໂຄດຕະບອງ",
    "categories": [
      "temple",
      "culture",
      "landmark",
      "riverfront"
    ],
    "budgetTier": "low",
    "blurb": "Khammouane's most revered stupa: a gilded lotus-bud tower on the Mekong, founded by tradition in the early Sikhottabong kingdom and remodelled by later Lao kings. It is an easy short trip from Thakhek and comes alive during the full-moon festival of the third lunar month (usually February).",
    "whyItFits": "For culture-minded visitors and anyone basing in Thakhek who wants the province's key sacred site in a short outing.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free entry; donations welcome."
    },
    "hours": "Daily, roughly 08:00-18:00; busiest during the February full-moon festival.",
    "tips": [
      "Dress modestly - shoulders and knees covered - as it is an active place of worship.",
      "Visit near sunset for the light on the Mekong.",
      "Time your visit for the February full-moon festival for the full atmosphere, but expect crowds."
    ],
    "scamWarnings": [
      "Agree any tuk-tuk fare from town before setting off."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "That Sikhottabong Thakhek Laos",
    "coords": {
      "lat": 17.3502,
      "lng": 104.8071
    },
    "bookHint": "No booking; just arrive.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/That_Sikhottabong"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g7741494-d12161422-Reviews-That_Sikhottabong-Thakhek_Khammouane_Province.html"
      },
      {
        "org": "OpenStreetMap — Ban Sikhottabong (map position)",
        "url": "https://www.openstreetmap.org/node/2791090723"
      }
    ]
  },
  {
    "id": "la-ext-tham-nang-aen",
    "name": "Tham Nang Aen Cave",
    "city": "Thakhek",
    "country": "la",
    "recognition": "A wide cave mouth entered through a ceremonial wooden gateway, its chambers washed in coloured neon with a small boat waiting on an underground pool.",
    "categories": [
      "cave",
      "nature",
      "family"
    ],
    "budgetTier": "low",
    "blurb": "A big, easy show-cave 18 km northeast of Thakhek on Route 12, fitted with concrete walkways, coloured lighting and a small underground lake you can tour by boat. Some travellers find the neon kitschy, but it is a low-effort first cave and a popular half-day trip from town; carry a torch as the lights can fail during power cuts.",
    "whyItFits": "For families and first-time cavers wanting an easy, well-lit cave with a fun boat ride close to town.",
    "priceRange": {
      "low": 10000,
      "typical": 20000,
      "high": 100000,
      "currency": "LAK",
      "note": "Roughly 10,000-20,000 LAK entry; the underground boat ride costs extra (around 50,000-100,000 LAK per boat)."
    },
    "hours": "Daily, roughly 08:00-17:00.",
    "afterDark": {
      "openAfterDark": false,
      "note": "From this entry's own listed hours (Daily, roughly 08:00-17:00), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark."
    },
    "tips": [
      "Carry a backup torch - the internal lighting sometimes cuts out.",
      "The boat ride on the underground pool costs extra and is worth it.",
      "Combine it with Tham Xang and Tha Falang on a Route 12 half-day."
    ],
    "scamWarnings": [
      "Confirm the boat price per boat, not per person, before boarding."
    ],
    "rating": 3.9,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Tham Nang Aen Cave Thakhek Laos",
    "coords": {
      "lat": 17.44,
      "lng": 104.955
    },
    "bookHint": "No booking; pay at the gate.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g7741494-d9785961-Reviews-Tham_Nang_Aen_Cave-Thakhek_Khammouane_Province.html"
      },
      {
        "org": "Love Laos",
        "url": "https://love-laos.com/tham-nang-aen-cave/"
      }
    ]
  },
  {
    "id": "la-ext-tham-xang-elephant-cave",
    "name": "Tham Xang (Elephant Cave, Thakhek)",
    "city": "Thakhek",
    "country": "la",
    "recognition": "A working temple-cave east of Thakhek where, down a passage behind a large golden Buddha, a stalagmite has formed the unmistakable head and trunk of an elephant.",
    "categories": [
      "cave",
      "temple",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "A small pilgrimage cave-temple east of Thakhek on Route 12, named for a stalagmite behind the main Buddha shrine that has grown into the shape of an elephant's head and trunk. It is quick and free to visit and pairs naturally with the other Route 12 caves. Note this is the Khammouane Tham Xang - not the similarly named cave near Vang Vieng - and the 'elephant' is a rock formation, not a live-animal attraction.",
    "whyItFits": "For travellers on the Route 12 cave circuit who like quick, free, spiritually significant stops.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free; a small donation at the shrine is customary."
    },
    "hours": "Daily, daylight hours.",
    "tips": [
      "Look behind the main golden Buddha for the elephant-shaped stalagmite.",
      "Remove shoes at the shrine and dress respectfully.",
      "A very quick stop - pair it with the other Route 12 caves."
    ],
    "rating": 3.8,
    "reviewSources": [
      "Lonely Planet",
      "Google Maps consensus"
    ],
    "mapQuery": "Tham Xang Elephant Cave Thakhek Khammouane Laos",
    "coords": {
      "lat": 17.402,
      "lng": 104.845
    },
    "bookHint": "No booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish",
        "url": "https://www.travelfish.org/sight_profile/laos/southern_laos/khammuan/tha_khaek/640"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/tha-khaek"
      }
    ]
  },
  {
    "id": "la-ext-thakhek-loop",
    "name": "The Thakhek Loop",
    "city": "Thakhek",
    "country": "la",
    "recognition": "Signposted from Thakhek's centre, the Route 12/8/13 motorbike circuit past towering grey karst walls, rice plains and cave turn-offs - you will pass other riders on rented semi-autos with roll-bags strapped on.",
    "categories": [
      "road-trip",
      "adventure",
      "nature",
      "motorbike"
    ],
    "budgetTier": "low",
    "blurb": "The classic central-Laos motorbike circuit - roughly 450-476 km over 3-4 days on Routes 12, 8 and 13 - linking Thakhek, the karst caves, the Nam Theun 2 reservoir, Lak Sao and Kong Lor. It is the region's signature experience for confident riders, but it involves long days, variable road surfaces, roadworks and sparse fuel and repair stops, so plan the route and check your bike carefully.",
    "whyItFits": "For confident motorbikers and road-trippers wanting a multi-day karst adventure at their own pace.",
    "priceRange": {
      "low": 100000,
      "typical": 150000,
      "high": 250000,
      "currency": "LAK",
      "note": "Bike hire from Thakhek roughly 100,000-200,000 LAK/day for a semi-auto plus fuel; total cost also depends on 3-4 nights of budget guesthouses along the way."
    },
    "hours": "Rideable year-round; best in the November-March dry season. Ride in daylight only.",
    "tips": [
      "Check brakes, tyres and lights before renting, and photograph any existing damage.",
      "Carry cash - ATMs are scarce once you leave Thakhek and Lak Sao.",
      "Ride in daylight only; livestock, potholes and roadworks are common.",
      "Pack a light layer - the Nakai plateau turns cool and wet."
    ],
    "scamWarnings": [
      "Agree the rental terms, deposit and damage policy in writing; some shops overcharge for scratches.",
      "Leave a cash deposit rather than your passport if the shop allows it."
    ],
    "rating": 4.7,
    "reviewSources": [
      "Lonely Planet",
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Thakhek Loop start Thakhek Laos",
    "coords": {
      "lat": 17.4085,
      "lng": 104.8007
    },
    "bookHint": "No booking for the route; reserve a bike a day ahead in high season.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Novo-Monde",
        "url": "https://www.novo-monde.com/en/thakhek-loop-konglor-cave/"
      },
      {
        "org": "360nomad",
        "url": "https://360nomad.org/thakhek-loop-the-complete-guide/"
      }
    ]
  },
  {
    "id": "la-ext-tham-pha-chan",
    "access": { "stepFree": "no" },
    "name": "Tham Pha Chan",
    "city": "Thakhek",
    "country": "la",
    "recognition": "A colossal cave portal about 60 m high with a shallow river running straight through the mountain, a small Buddha image set high on the far wall.",
    "categories": [
      "cave",
      "nature",
      "swimming",
      "adventure"
    ],
    "budgetTier": "low",
    "blurb": "A cathedral-scale cave arch north of Thakhek where a river flows about 600 m clean through the mountain beneath a small hillside Buddha image, with the swimmable Nam Don resurgence lagoon nearby. It sits at the end of a rough track off Route 13, so most people arrive with a guide or a capable bike, and the walk-through is reliable only in the dry season.",
    "whyItFits": "For active loop riders and cave lovers happy to tackle a rough track for a dramatic, uncrowded cave and a swim.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "No fixed entry fee; your cost is transport or a guide - arrange a tuk-tuk or guide at the Thakhek Tourist Information Centre."
    },
    "hours": "Daylight only; the river passage is passable mainly in the dry season (roughly November-April).",
    "tips": [
      "Best in the dry season when you can walk the river passage.",
      "The final track is rough - come by capable bike, tuk-tuk or with a guide from the Thakhek Tourist Information Centre.",
      "Bring water shoes and a torch; the Nam Don lagoon nearby is good for a swim."
    ],
    "scamWarnings": [
      "Fix the tuk-tuk or guide round-trip fare in advance, including waiting time."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Lonely Planet",
      "Google Maps consensus"
    ],
    "mapQuery": "Tham Pha Chan cave Khammouane Laos",
    "coords": {
      "lat": 17.65,
      "lng": 104.85
    },
    "bookHint": "Arrange transport or a guide at the Thakhek Tourist Information Centre.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/tha-khaek"
      },
      {
        "org": "Novo-Monde",
        "url": "https://www.novo-monde.com/en/thakhek-loop-konglor-cave/"
      }
    ]
  },
  {
    "id": "la-ext-nam-kading-npa",
    "name": "Nam Kading NPA",
    "city": "Pakkading",
    "country": "la",
    "recognition": "Steep forested limestone gorges closing in on the jade-green Nam Kading river where it meets the Mekong at Pakkading, crossed by the Route 13 bridge.",
    "categories": [
      "nature",
      "wildlife",
      "river",
      "protected-area"
    ],
    "budgetTier": "mid",
    "blurb": "A rugged protected area of steep forested karst around the Nam Kading river in Bolikhamsai, rich in hornbills, gibbons and other wildlife but with almost no visitor infrastructure. There is no ticketed entry or marked trail system; access is essentially by private boat and local guide from Pakkading, and off-path travel carries UXO risk. It suits self-reliant naturalists rather than casual sightseers.",
    "whyItFits": "For serious birders and wilderness travellers comfortable arranging their own boat and guide with no facilities.",
    "priceRange": {
      "low": 200000,
      "typical": 500000,
      "high": 1200000,
      "currency": "LAK",
      "note": "No formal entry fee or tourism set-up; your cost is a privately negotiated boat and guide from Pakkading, which varies widely by group and duration."
    },
    "hours": "No set hours; day access by boat only, safest in the dry season.",
    "tips": [
      "There is no visitor centre or ticket office - arrange a boat and guide in Pakkading.",
      "Go with a local guide and stay on established routes; central Laos still has unexploded ordnance (UXO) off-trail.",
      "Best wildlife chances are early morning from the water.",
      "Bring everything you need; there are no shops or facilities inside."
    ],
    "scamWarnings": [
      "Negotiate the full boat and guide price clearly before departing."
    ],
    "reviewSources": [
      "Lonely Planet",
      "Wikipedia",
      "Ecotourism Laos"
    ],
    "mapQuery": "Nam Kading National Protected Area Pakkading Laos",
    "coords": {
      "lat": 18.3,
      "lng": 104.1
    },
    "bookHint": "Arrange a boat and guide locally in Pakkading; no formal booking exists.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Nam_Kading_National_Protected_Area"
      },
      {
        "org": "Ecotourism Laos",
        "url": "https://www.ecotourismlaos.com/namkading"
      }
    ]
  },
  {
    "id": "la-ext-nakai-nam-theun-reservoir",
    "name": "Nakai Plateau & Nam Theun 2 Reservoir",
    "city": "Nakai",
    "country": "la",
    "recognition": "A vast pale-blue lake on the Nakai plateau bristling with thousands of bleached dead tree trunks reflected in still water.",
    "categories": [
      "nature",
      "viewpoint",
      "boat",
      "landscape"
    ],
    "budgetTier": "low",
    "blurb": "A haunting, man-made landscape on the Nakai plateau: the Nam Theun 2 hydropower reservoir flooded a forest in 2008, leaving thousands of bleached dead trees standing in pale water. Guesthouses in Nakai can arrange boat rides, and short hikes and the Song Sou waterfall lie nearby. Be aware the lake displaced more than 6,000 villagers - a history worth understanding before you photograph the 'ghost forest'.",
    "whyItFits": "For photographers and slow travellers drawn to eerie, off-beat landscapes and willing to reflect on the dam's human cost.",
    "priceRange": {
      "low": 5000,
      "typical": 100000,
      "high": 400000,
      "currency": "LAK",
      "note": "Reservoir viewpoints are free; boat rides are arranged (and negotiated) via Nakai guesthouses; the nearby Song Sou waterfall charges around 5,000 LAK parking."
    },
    "hours": "Daytime; the visitor centre keeps roughly business hours.",
    "tips": [
      "Dawn and dusk give the best reflections on the dead-tree 'ghost forest'.",
      "Arrange boat rides through Nakai guesthouses and agree the price first.",
      "The plateau is cooler and wetter than the lowlands - bring a layer and rain cover.",
      "Stay on roads and paths; UXO remains a risk off established ground."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Atlas Obscura",
      "Google Maps consensus"
    ],
    "mapQuery": "Nam Theun 2 reservoir Nakai Laos flooded forest",
    "coords": {
      "lat": 17.66,
      "lng": 105.1
    },
    "bookHint": "Arrange boat rides via Nakai guesthouses; no central booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Atlas Obscura",
        "url": "https://www.atlasobscura.com/places/flooded-trees-nam-theun-ii-laos"
      },
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Nam_Theun_2_Dam"
      }
    ]
  },
  {
    "id": "la-ext-paksan-riverfront",
    "name": "Paksan Mekong Riverfront",
    "city": "Paksan",
    "country": "la",
    "recognition": "A sleepy Mekong esplanade at the mouth of the Nam San, looking straight across to Bueng Kan in Thailand, with a gilded temple or two along the bank.",
    "categories": [
      "riverfront",
      "town",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "The low-key capital of Bolikhamsai, a Mekong town at the mouth of the Nam San facing Bueng Kan in Thailand. There is little to 'do' beyond a quiet riverside stroll, a couple of temples and a border crossing, but it is a pleasant, tout-free pause on Route 13 or the start of the Route 8 road toward the Vietnam border.",
    "whyItFits": "For overlanders and slow travellers wanting a genuine, unpolished Mekong town and border stop.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free; a low-key riverfront town with no admission."
    },
    "hours": "Riverfront always open; liveliest around sunset.",
    "tips": [
      "Come at sunset for the best of the Mekong and the Thai lights opposite.",
      "This is a transit town - keep expectations modest and enjoy the calm.",
      "It is the jumping-off point for Route 8 to the Vietnam border at Nam Phao."
    ],
    "rating": 3.5,
    "reviewSources": [
      "Google Maps consensus",
      "Tourism Laos"
    ],
    "mapQuery": "Paksan riverfront Bolikhamsai Laos",
    "coords": {
      "lat": 18.3841,
      "lng": 103.6577
    },
    "bookHint": "No booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tourism Laos",
        "url": "https://www.tourismlaos.org/central-provinces/bolikhamsai-province/"
      },
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Bolikhamxai_Province"
      }
    ]
  },
  {
    "id": "la-ext-thakhek-french-quarter",
    "name": "Thakhek French Colonial Quarter",
    "city": "Thakhek",
    "country": "la",
    "recognition": "Faded French-era shophouses and shuttered villas around the central fountain circle and the old Mekong customs frontage, a block back from the river.",
    "categories": [
      "culture",
      "heritage",
      "architecture",
      "town",
      "riverfront"
    ],
    "budgetTier": "low",
    "blurb": "The old riverside heart of Thakhek keeps a cluster of faded French-colonial shophouses, shuttered villas and the former customs frontage around the central fountain circle. It is a short, atmospheric wander - best in soft morning or evening light - rather than a formal attraction, and rewards travellers who enjoy decaying-colonial character and a riverside coffee stop.",
    "whyItFits": "For travellers who enjoy colonial architecture, photography and unhurried town wandering.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free to wander; a self-guided stroll."
    },
    "hours": "Always open; pleasant in early morning or at sunset.",
    "tips": [
      "Wander early morning or at golden hour for photos of the colonial facades.",
      "Grab a coffee at a fountain-square cafe and watch the town wake up.",
      "Many buildings are private or derelict - admire them from the street."
    ],
    "rating": 3.8,
    "reviewSources": [
      "Lonely Planet",
      "Google Maps consensus"
    ],
    "mapQuery": "Thakhek fountain square old town Laos",
    "coords": {
      "lat": 17.4046,
      "lng": 104.801
    },
    "bookHint": "No booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Thakhek"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/tha-khaek"
      }
    ]
  },
  {
    "id": "la-ext-wat-phabat-phonsan",
    "name": "Wat Phabat Phonsan",
    "city": "Thaphabat",
    "country": "la",
    "recognition": "A hilltop temple off Route 13 sheltering a large gold-leafed 'Buddha footprint' pressed into the rock, busy with Lao pilgrims travelling between Vientiane and Paksan.",
    "categories": [
      "temple",
      "culture",
      "landmark",
      "pilgrimage"
    ],
    "budgetTier": "low",
    "blurb": "A popular roadside pilgrimage temple in Bolikhamsai, roughly 80 km south of Vientiane on Route 13, built around a large 'Buddha footprint' impression in the rock that pilgrims cover in gold leaf. Lao travellers routinely stop here for a safe-journey blessing, and the January full-moon festival draws big crowds; it is an easy, free cultural break between Vientiane and Paksan.",
    "whyItFits": "For culturally curious road-trippers wanting an authentic Lao pilgrimage stop on the Vientiane-Paksan highway.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free; a small offering is customary if you wish to pay respects."
    },
    "hours": "Daily, roughly 08:00-17:00; major festival on the January full moon.",
    "tips": [
      "Dress modestly and remove shoes before entering the footprint shrine.",
      "A small offering of flowers or incense is customary if you wish to pay respects.",
      "Easy to fold into the drive between Vientiane and Paksan."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Tourism Laos",
      "Google Maps consensus"
    ],
    "mapQuery": "Wat Phabat Phonsan Bolikhamsai Laos",
    "coords": {
      "lat": 18.33,
      "lng": 103.13
    },
    "bookHint": "No booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tourism Laos",
        "url": "https://www.tourismlaos.org/central-provinces/bolikhamsai-province/"
      },
      {
        "org": "Hidden Land Travel",
        "url": "https://hiddenlandtravel.com/wat-phabat/"
      }
    ]
  },
  {
    "id": "la-ext-tad-faek",
    "name": "Tad Faek Waterfall",
    "city": "Sekong",
    "country": "la",
    "recognition": "A wide, low rock ledge where the Xe Nam Noy-side river drops only about 5 metres into a broad swimming pool, edged by simple bamboo-and-thatch salas and a small local eatery, roughly 14 km south of Sekong town.",
    "categories": [
      "waterfall",
      "swimming",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "Tad Faek is a broad, gentle cascade on the eastern edge of the Bolaven Plateau, popular with Lao families for picnicking and swimming rather than for height. The wide upper pool is calm enough for a dip; the lower boulder pool is locally said to hold sharp-toothed pa pao (puffer) fish, so people mostly swim in the upper basin. Rustic bamboo shelters and a small restaurant sit at the water's edge, with staff typically leaving by around 17:00.",
    "whyItFits": "Suits Bolaven-loop riders and families wanting an easy, uncrowded roadside swim spot in under-visited Sekong Province.",
    "priceRange": {
      "low": 5000,
      "typical": 10000,
      "high": 20000,
      "currency": "LAK",
      "note": "Small nominal entry/parking fee; tube rental extra. Cash (kip) only."
    },
    "hours": "Daylight hours; food and staff usually gone by around 17:00",
    "tips": [
      "Best flow and swimming are in the cooler dry months (roughly November-February); the river runs high and muddy in the July-September rains.",
      "Bring your own snacks and water in case the small restaurant has closed for the day.",
      "Stick to the upper pool for swimming; the lower pool is rocky and reportedly holds biting puffer fish.",
      "Fuel up in Sekong town first, as there are no reliable pumps at the falls."
    ],
    "scamWarnings": [
      "Agree any tuk-tuk or share-taxi fare from Sekong before setting off; there is little onward transport once you are dropped."
    ],
    "rating": 3.9,
    "reviewSources": [
      "Wearelao",
      "limited traveller reports"
    ],
    "mapQuery": "Tad Faek Waterfall Sekong Laos",
    "coords": {
      "lat": 15.2451,
      "lng": 106.7513
    },
    "bookHint": "No booking; pay the small fee at the site. Bamboo shelters are first-come.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wearelao (Sekong Waterfalls)",
        "url": "https://wearelao.com/standard-page/sekong-waterfalls/"
      }
    ]
  },
  {
    "id": "la-ext-tad-hua-khon",
    "name": "Tad Hua Khon Waterfall",
    "city": "Sekong",
    "country": "la",
    "recognition": "A wide sheet of the Xe Nam Noy river spilling over a broad ledge, reached by a short forest path past picnic salas, a few kilometres beyond Tad Faek south of Sekong.",
    "categories": [
      "waterfall",
      "swimming",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "Tad Hua Khon is the more striking of Sekong's roadside falls, a wide curtain of water on the plateau's eastern rim with swimming holes and a short path through the trees. Local accounts link its name to a wartime tragedy, so it carries some solemnity for nearby communities. It is a common stop on the 'big loop' between Paksong, Sekong and Attapeu.",
    "whyItFits": "Gives loop riders a genuinely scenic, swimmable waterfall in a province most travellers skip entirely.",
    "priceRange": {
      "low": 5000,
      "typical": 10000,
      "high": 20000,
      "currency": "LAK",
      "note": "Small entry/parking fee, cash only. No card facilities."
    },
    "hours": "Daylight hours; quietest early morning",
    "tips": [
      "The falls are widest just after the rains (roughly August-November); flow drops noticeably by March-April.",
      "Wear grippy sandals for the wet rocks around the swimming holes.",
      "Combine it with Tad Faek nearby for an easy half-day from Sekong town.",
      "Carry small kip for the entry booth and any drinks."
    ],
    "scamWarnings": [
      "If hiring a driver from Sekong, fix the round-trip price and waiting time in advance."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Wearelao",
      "limited traveller reports"
    ],
    "mapQuery": "Tad Hua Khon Waterfall Sekong Laos",
    "coords": {
      "lat": 15.205,
      "lng": 106.77
    },
    "bookHint": "No booking; pay at the booth on arrival.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Wearelao (Sekong Waterfalls)",
        "url": "https://wearelao.com/standard-page/sekong-waterfalls/"
      }
    ]
  },
  {
    "id": "la-ext-nong-fa-lake",
    "name": "Nong Fa Crater Lake",
    "city": "Attapeu",
    "country": "la",
    "recognition": "A near-circular, startlingly sky-blue crater lake ringed by forest high in the Dong Ampham conservation area of far north-east Attapeu, close to the Vietnamese border.",
    "localName": "ໜອງຟ້າ",
    "categories": [
      "lake",
      "nature",
      "viewpoint",
      "remote"
    ],
    "budgetTier": "mid",
    "blurb": "Nong Fa ('Blue Lake') is a remote highland lake whose vivid blue water and reputed great depth have made it a minor legend; American pilots operating near the Ho Chi Minh Trail are said to have called it 'Dollar Lake' for its round shape. Locals traditionally avoid bathing here, tied to a guardian-spirit belief. Reaching it is a genuine expedition deep into a protected forest, not a casual day trip.",
    "whyItFits": "A bucket-list reward for hardy overlanders and 4WD/adventure-motorbike travellers who want the wildest corner of the deep south-east.",
    "priceRange": {
      "low": 0,
      "high": 0,
      "currency": "LAK",
      "note": "No fixed entry fee, but expect significant cost for a 4WD or dirt-bike and a local guide/permit arrangement; budget for a full-day charter from Attapeu town. Cash only."
    },
    "hours": "Daytime only; access is weather-dependent",
    "tips": [
      "Attempt only in the dry season (roughly December-April); rains turn the forest tracks to impassable mud.",
      "Arrange a local guide and check current access/permit rules in Attapeu town first, as this is a sensitive border and conservation zone.",
      "This region was heavily bombed and remains UXO-affected; never leave established tracks or dig, and follow your guide exactly.",
      "Go self-sufficient: carry fuel, water, food and a basic repair kit, as there are no services near the lake."
    ],
    "scamWarnings": [
      "Confirm the guide/driver's total price, fuel and what the fee covers before departing Attapeu; there is no way to renegotiate once out in the forest.",
      "Be wary of anyone promising easy access in the wet season."
    ],
    "rating": 4.2,
    "reviewSources": [
      "GT-Rider motorcycle forum",
      "limited traveller reports (remote site)"
    ],
    "mapQuery": "Nong Fa Lake Attapeu Laos",
    "coords": {
      "lat": 15.1061,
      "lng": 107.4235
    },
    "bookHint": "No online booking; arrange transport, guide and any permit through operators or the tourism office in Attapeu town.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "GT-Rider",
        "url": "https://www.gt-rider.com/se-asia-motorcycling/"
      },
      {
        "org": "Tourism Laos (Attapeu Province)",
        "url": "https://www.tourismlaos.org/southern-provinces/attapeu-province/"
      },
      {
        "org": "Wikipedia — Nong Fa Lake (map position)",
        "url": "https://en.wikipedia.org/wiki/Nong_Fa_Lake"
      },
      {
        "org": "OpenStreetMap — Nong Fa (map position)",
        "url": "https://www.openstreetmap.org/way/276269655"
      }
    ]
  },
  {
    "id": "la-ext-beung-kiat-ngong",
    "name": "Beung Kiat Ngong Wetland & Kiet Ngong Village",
    "city": "Kiet Ngong",
    "country": "la",
    "recognition": "A broad reed-and-marsh wetland at the foot of Phou Asa hill beside the stilted village of Ban Kiet Ngong, gateway to the Xe Pian protected area about 56 km south of Pakse, where domesticated elephants have long worked the fields.",
    "categories": [
      "wildlife",
      "nature",
      "village",
      "wetland",
      "birdwatching"
    ],
    "budgetTier": "low",
    "blurb": "Beung Kiat Ngong is Laos's first Ramsar-listed wetland and the community jump-off point for the Xe Pian NPA, one of the country's most important protected areas for birds and large mammals. Ban Kiet Ngong is a traditional village long associated with working elephants, and community-run walks, canoe trips and birdwatching are the ethical draw. Historic elephant-back rides raise welfare concerns; where possible choose observation, walking or community-managed elephant projects over riding.",
    "whyItFits": "For nature-minded travellers who want low-impact, community-based wildlife and wetland experiences away from the Pakse day-tripper crowds.",
    "priceRange": {
      "low": 20000,
      "typical": 100000,
      "high": 400000,
      "currency": "LAK",
      "note": "Small village/wetland entry; guided walks, canoe trips and multi-day treks are priced per group and are the main cost. Cash only."
    },
    "hours": "Village accessible any time; guided activities and birdwatching best at dawn",
    "tips": [
      "Arrange guides through the village or the Pakse tourism information office; all Xe Pian treks should use a local guide.",
      "Prefer walking, canoeing or observing elephants over riding them, for the animals' welfare.",
      "Dawn is best for birdlife over the wetland; bring binoculars and mosquito repellent.",
      "Stay overnight in a village homestay or nearby ecolodge to catch morning and evening wildlife activity."
    ],
    "scamWarnings": [
      "Agree the guide, activity and price clearly before starting; freelance touts sometimes overquote.",
      "Decline any offer involving wildlife handling or feeding beyond sanctioned community elephant activities."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Ecotourism Laos",
      "Tripadvisor"
    ],
    "mapQuery": "Ban Kiet Ngong Xe Pian Laos",
    "coords": {
      "lat": 14.135,
      "lng": 106.183
    },
    "bookHint": "Book guides/homestays on arrival in the village or via the Pakse Provincial Tourism office; no reliable online booking.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Ecotourism Laos",
        "url": "https://www.ecotourismlaos.com/"
      },
      {
        "org": "Wikipedia (Beung Kiat Ngong Wetlands)",
        "url": "https://en.wikipedia.org/wiki/Beung_Kiat_Ngong_Wetlands"
      }
    ]
  },
  {
    "id": "la-ext-phou-asa",
    "name": "Phou Asa Mountain Ruins",
    "city": "Kiet Ngong",
    "country": "la",
    "recognition": "A flat-topped hill above Ban Kiet Ngong crowned by a ring of roughly 100 stubby stone pillars, each capped with a flat slab, encircling a ruined shrine with sweeping views over the Xe Pian wetlands.",
    "categories": [
      "history",
      "hike",
      "viewpoint",
      "ruins"
    ],
    "budgetTier": "low",
    "blurb": "Phou Asa is an enigmatic hilltop ruin above Kiet Ngong: a rough ring of over a hundred plate-topped stone columns whose purpose (temple or 19th-century rebel stronghold) is still debated. The short climb rewards you with a panorama across the wetlands, forest and the Bolaven Plateau's edge. It is usually visited together with the village and wetland below.",
    "whyItFits": "A mysterious, low-effort archaeological viewpoint that pairs perfectly with the Kiet Ngong wetland for history-minded travellers.",
    "priceRange": {
      "low": 20000,
      "typical": 50000,
      "high": 100000,
      "currency": "LAK",
      "note": "Nominal site/guide fee arranged in the village; cash only. Elephant-ride ascents may be offered but are best declined on welfare grounds."
    },
    "hours": "Daylight; go early morning or late afternoon to avoid midday heat",
    "tips": [
      "It is a short but exposed climb, roughly 20-40 minutes on foot; wear a hat and carry water.",
      "Take a village guide, both for the path and to hear the competing legends about the ruins.",
      "Late afternoon light is best for photos over the wetland.",
      "Skip the elephant-back ascent and walk instead, for the animals' sake."
    ],
    "scamWarnings": [
      "Fix the guide fee before climbing; confirm whether it is per person or per group."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Tripadvisor",
      "Discover Laos"
    ],
    "mapQuery": "Phou Asa Wat Phou Asa Kiet Ngong Laos",
    "coords": {
      "lat": 14.14,
      "lng": 106.19
    },
    "bookHint": "No booking; arrange a guide at Ban Kiet Ngong.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g670161-d1219397-Reviews-Phou_Asa_Mountain-Pakse_Champasak_Province.html"
      },
      {
        "org": "Discover Laos",
        "url": "https://discoverlaos.today/"
      }
    ]
  },
  {
    "id": "la-ext-tad-soung",
    "access": { "stepFree": "no" },
    "name": "Tad Soung Waterfall",
    "city": "Tad Lo",
    "country": "la",
    "recognition": "The tall upstream member of the Tad Lo cluster: the Xe Set river plunging off a high cliff, reached by a short walk to a rock viewpoint above the valley, distinct from the low, swimmable main Tad Lo/Tad Hang falls.",
    "categories": [
      "waterfall",
      "viewpoint",
      "hike",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "Tad Soung is the highest of the waterfalls around Tad Lo village, a dramatic near-vertical drop of the Xe Set best seen from the clifftop viewpoint above. In the dry season the flow thins to threads, but in and after the rains it becomes genuinely spectacular. Scrambling to the base is rough and only for the sure-footed; most visitors enjoy it from the top.",
    "whyItFits": "Gives Tad Lo visitors a big-drop, big-view waterfall beyond the well-trodden village pools, without a long journey.",
    "priceRange": {
      "low": 0,
      "typical": 10000,
      "high": 20000,
      "currency": "LAK",
      "note": "Little or no fixed fee; a small parking/access charge at times. Cash only."
    },
    "hours": "Daylight; morning light favours the viewpoint",
    "tips": [
      "Go in or shortly after the rainy season (roughly July-November) for the fullest flow; it is a trickle by March-April.",
      "The clifftop viewpoint is an easy short walk; descending toward the base is a rough scramble, not recommended alone or in the wet.",
      "Reach it by rented bike or a guide from Tad Lo village.",
      "Combine with the main Tad Lo and Tad Hang falls for a full waterfall day."
    ],
    "scamWarnings": [
      "If hiring a guide or moto-taxi from Tad Lo, agree the fare and waiting time first."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Discover Laos",
      "Travelfish"
    ],
    "mapQuery": "Tad Soung Waterfall Tad Lo Salavan Laos",
    "coords": {
      "lat": 15.43,
      "lng": 106.412
    },
    "bookHint": "No booking; ride or walk up from Tad Lo village.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish (Tad Lo)",
        "url": "https://www.travelfish.org/location/laos/southern_laos/salavan/tad_lo"
      },
      {
        "org": "Discover Laos",
        "url": "https://discoverlaos.today/"
      }
    ]
  },
  {
    "id": "la-ext-attapeu-riverfront",
    "name": "Attapeu Town Riverfront",
    "city": "Attapeu",
    "country": "la",
    "recognition": "A sleepy, tree-lined provincial capital (Samakhixay) set in a wide green valley near the meeting of the Xe Kong, Xe Kaman and Xe Xou rivers, with a busy early-morning market and low-key riverside lanes.",
    "categories": [
      "town",
      "riverfront",
      "market",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "Attapeu, officially Muang Samakhixay, is a relaxed and rarely visited town in Laos's far south-east, ringed by mountains where several rivers meet. The main draws are the atmosphere and the dawn market, where traders from several ethnic groups buy and sell. It works best as a friendly base for the surrounding rivers, temples and the long approach toward Nong Fa.",
    "whyItFits": "A genuinely off-the-map provincial town for slow travellers who want everyday Lao life rather than sights ticked off a list.",
    "priceRange": {
      "low": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Wandering the riverfront and market is free; you only pay for food, drinks and any boat hire. Cash only."
    },
    "hours": "Market busiest around 06:00-08:00; riverfront pleasant at dusk",
    "tips": [
      "Visit the market at first light for the widest range of produce and the best people-watching.",
      "Bring cash from Pakse; ATMs and card acceptance are limited this far south-east.",
      "Use the town as a staging post for Nong Fa and Xe Pian access rather than expecting big-ticket sights.",
      "Nong Lom, a small lake a few kilometres out, is a popular local picnic spot."
    ],
    "scamWarnings": [
      "Agree any river-boat or tuk-tuk charter price and route before boarding."
    ],
    "rating": 3.8,
    "reviewSources": [
      "Tourism Laos",
      "limited traveller reports"
    ],
    "mapQuery": "Attapeu town Samakhixay Laos",
    "coords": {
      "lat": 14.808,
      "lng": 106.834
    },
    "bookHint": "No booking needed; guesthouses in town are walk-in.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tourism Laos",
        "url": "https://www.tourismlaos.org/southern-provinces/attapeu-province/"
      }
    ]
  },
  {
    "id": "la-ext-salavan-town",
    "name": "Salavan Town & Markets",
    "city": "Salavan",
    "country": "la",
    "recognition": "A quiet provincial capital on the northern rim of the Bolaven Plateau whose daytime morning market is the main pulse of town, framed by highland farms and minority villages.",
    "categories": [
      "town",
      "market",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "Salavan is a low-key provincial town that most travellers only pass through, useful as a base for Tad Lo, the Xe Set and surrounding ethnic-minority villages. The lively morning market is the main draw, alongside easygoing riverside walks and access to Bolaven coffee country. It rewards travellers who value atmosphere and local life over headline attractions.",
    "whyItFits": "A practical, authentic highland base for reaching Tad Lo, Tad Soung and Bolaven villages without any tourist gloss.",
    "priceRange": {
      "low": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Markets and town walks are free; pay only for food, transport and lodging. Cash only."
    },
    "hours": "Morning market from around 06:00",
    "tips": [
      "Rent a motorbike here to reach Tad Lo and nearby villages, but carry plenty of kip for fuel.",
      "Stock up on cash in Pakse or Salavan town, as smaller towns beyond have few ATMs.",
      "Ask locally before venturing off-road; parts of the province remain UXO-affected.",
      "Expect a functional town rather than a scenic destination in its own right."
    ],
    "scamWarnings": [
      "Fix motorbike-rental condition and fuel level at pickup and photograph any existing damage."
    ],
    "rating": 3.6,
    "reviewSources": [
      "Tourism Laos",
      "Travelfish"
    ],
    "mapQuery": "Salavan town Laos",
    "coords": {
      "lat": 15.717,
      "lng": 106.417
    },
    "bookHint": "No booking needed; town guesthouses are walk-in.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish",
        "url": "https://www.travelfish.org/location/laos/southern_laos/salavan/salavan"
      },
      {
        "org": "Tourism Laos",
        "url": "https://www.tourismlaos.org/"
      }
    ]
  },
  {
    "id": "la-ext-tad-tayicseua",
    "name": "Tad Tayicseua Waterfall Valley",
    "city": "Paksong",
    "country": "la",
    "recognition": "A remote forested valley on the far eastern Bolaven holding a chain of several waterfalls linked by jungle trails, reached down a rough dirt track past coffee plantations, with a simple viewpoint guesthouse at the trailhead.",
    "categories": [
      "waterfall",
      "hike",
      "nature",
      "adventure"
    ],
    "budgetTier": "low",
    "blurb": "Tad Tayicseua is a cluster of waterfalls (often described as seven) in a deep, forested valley on the little-visited eastern edge of the Bolaven Plateau. A network of trails links the falls through dense jungle and coffee farms, and a rustic guesthouse at the rim makes a memorable overnight. The final approach is a rough dirt road, so it stays quiet.",
    "whyItFits": "For active travellers who want to trade the standard loop viewpoints for a full day of jungle waterfall hiking well off the beaten track.",
    "priceRange": {
      "low": 10000,
      "typical": 20000,
      "high": 40000,
      "currency": "LAK",
      "note": "Small entry/parking fee at the trailhead; guide and simple room extra. Cash only."
    },
    "hours": "Daylight hours; allow several hours to hike the full trail circuit",
    "tips": [
      "Come in the dry season (roughly November-March); the last dirt kilometres and the trails get treacherous in the rains, when a dirt bike or 4WD is needed.",
      "Wear proper shoes and start early, as the full circuit is a real half-day hike.",
      "Consider a local guide for the trails, which are steep, slippery and easy to lose.",
      "Fuel and food are scarce nearby, so arrive topped up and carry water and snacks."
    ],
    "scamWarnings": [
      "Confirm the entry fee and any guide charge at the trailhead before starting the hike."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Tripadvisor",
      "traveller blogs"
    ],
    "mapQuery": "Tad Tayicseua waterfall Bolaven Plateau Laos",
    "coords": {
      "lat": 15.13,
      "lng": 106.4
    },
    "bookHint": "Rooms/guides arranged on arrival; there is a basic trailhead guesthouse.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g3680578-d13436034-Reviews-Tad_Tayicseua-Paksong_Champasak_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-sekong-riverfront",
    "name": "Sekong Town & Xe Kong Riverfront",
    "city": "Sekong",
    "country": "la",
    "recognition": "A small, ethnically diverse provincial capital on the wide Xe Kong river below the plateau, with a produce market, riverside eateries and longtail boats that can be hired for scenic runs.",
    "categories": [
      "town",
      "riverfront",
      "market",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "Sekong (Xekong) is one of Laos's most ethnically diverse provinces, and its riverside capital is the natural base for the Tad Faek and Tad Hua Khon falls and the big Bolaven loop toward Attapeu. The town itself is modest; its pleasures are the market, riverside food stalls, and the chance to arrange a longtail boat along the Xe Kong. It suits travellers who enjoy quiet, workaday towns over attractions.",
    "whyItFits": "A convenient, authentic launch point for eastern-Bolaven waterfalls and river trips that almost no foreign travellers reach.",
    "priceRange": {
      "low": 0,
      "typical": 100000,
      "high": 400000,
      "currency": "LAK",
      "note": "Town and market are free; a hired longtail boat is negotiated per trip. Cash only."
    },
    "hours": "Market from early morning; riverfront pleasant late afternoon",
    "tips": [
      "Use Sekong as your base for Tad Faek and Tad Hua Khon, both a short ride south.",
      "Negotiate longtail-boat trips at the river; agree the route, duration and price up front.",
      "Bring enough cash from Pakse, as banking options are limited.",
      "The dry season (November-February) gives the most comfortable weather and river conditions."
    ],
    "scamWarnings": [
      "Fix any boat-charter price and turnaround time clearly before departure to avoid disputes on the water."
    ],
    "rating": 3.7,
    "reviewSources": [
      "Tourism Laos",
      "limited traveller reports"
    ],
    "mapQuery": "Sekong town Xe Kong river Laos",
    "coords": {
      "lat": 15.348,
      "lng": 106.729
    },
    "bookHint": "No booking; guesthouses are walk-in, boats arranged at the riverside.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tourism Laos",
        "url": "https://www.tourismlaos.org/southern-provinces/xekong-province/"
      }
    ]
  },
  {
    "id": "la-ext-don-daeng-island",
    "name": "Don Daeng Island",
    "city": "Champasak",
    "country": "la",
    "recognition": "A long, car-free Mekong island facing Champasak town, ringed by a sandy track past stilt houses, an old brick stupa and rice fields, with Wat Phou's sacred mountain (Phou Kao) on the western skyline.",
    "categories": [
      "island",
      "nature",
      "culture",
      "cycling"
    ],
    "budgetTier": "low",
    "blurb": "A quiet river island inside the Wat Phou UNESCO buffer zone, with no cars, community homestays and the upscale La Folie Lodge. Cycle the ~8 km ring track past temples and paddies, and watch the sunset over the Mekong. Genuinely peaceful, but facilities are minimal.",
    "whyItFits": "Suits slow travellers and cyclists who want authentic river-island life beside the UNESCO site without the day-tripper crowds.",
    "priceRange": {
      "low": 20000,
      "typical": 80000,
      "high": 150000,
      "currency": "LAK",
      "note": "Short boat crossing ~20,000-30,000 LAK; village homestays ~50,000-100,000 LAK; La Folie Lodge is a separate upscale property quoted in USD."
    },
    "hours": "Island access year-round; boats run in daylight, roughly 07:00-18:00.",
    "tips": [
      "Bring cash; there are no ATMs on the island.",
      "Rent a bicycle from your homestay to circle the island.",
      "Dry season (Nov-Feb) is best; tracks get muddy in the rains.",
      "Arrange crossings from Champasak's Wat Muang Kang pier."
    ],
    "scamWarnings": [
      "Agree the boat fare per person or per boat before departing."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Google Maps consensus"
    ],
    "mapQuery": "Don Daeng Island Champasak",
    "coords": {
      "lat": 14.85,
      "lng": 105.885
    },
    "bookHint": "Homestays arranged on arrival or via Champasak guesthouses; La Folie Lodge books online.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet (Southern Laos)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos"
      },
      {
        "org": "Tripadvisor (La Folie Lodge)",
        "url": "https://www.tripadvisor.com/Hotel_Review-g12363855-d1047965-Reviews-La_Folie_Lodge-Don_Daeng_Island_Champasak_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-uo-moung-tomo-temple",
    "name": "Uo Moung (Tomo Temple)",
    "city": "Champasak",
    "country": "la",
    "recognition": "Moss-covered sandstone Khmer ruins in forest on the Mekong's east bank, reached by a short boat hop and a path, with carved lintels and a sacred spring — far quieter than Wat Phou across the water.",
    "localName": "ວັດອູໂມງ",
    "categories": [
      "ruins",
      "temple",
      "history",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "A ninth-century pre-Angkorian Khmer sanctuary (also spelled Oup Moung/Tomo), historically linked to Wat Phou. Scattered laterite and sandstone blocks and a few carved lintels sit among the trees. Atmospheric and little-visited, with no real facilities.",
    "whyItFits": "For history-minded travellers who have done Wat Phou and want its overgrown, crowd-free companion site.",
    "priceRange": {
      "low": 10000,
      "typical": 20000,
      "high": 20000,
      "currency": "LAK",
      "note": "Small site donation/fee ~10,000-20,000 LAK; boat charter across the Mekong is extra and negotiable."
    },
    "hours": "Daylight hours; no fixed schedule — go with a boatman.",
    "tips": [
      "Combine it with Wat Phou by boat in a single trip.",
      "Wear covered shoes; ground is uneven and there can be snakes.",
      "Dry-season access is easier; the path can flood in the rains.",
      "Bring water — there is little shade and no shop."
    ],
    "scamWarnings": [
      "Fix the return boat fare and wait time in advance so you are not stranded."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet"
    ],
    "mapQuery": "Oup Moung Tomo Temple Champasak",
    "coords": {
      "lat": 14.795,
      "lng": 105.856
    },
    "bookHint": "No booking; charter a boat from Champasak or the Wat Phou area.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet (Southern Laos)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos"
      }
    ]
  },
  {
    "id": "la-ext-ban-kiet-ngong-wetland",
    "name": "Ban Kiet Ngong & Beung Kiat Ngong Wetland",
    "city": "Kiet Ngong",
    "country": "la",
    "recognition": "A stilted village beside Laos's largest Ramsar wetland, with dugout channels and reed beds at the edge of Xe Pian, buffalo in the marsh and the community's small elephant herd.",
    "categories": [
      "wetland",
      "nature",
      "wildlife",
      "village"
    ],
    "budgetTier": "low",
    "blurb": "The Ramsar-listed Beung Kiat Ngong wetland fronts a community-based-tourism village that is the gateway to Phou Asa and Xe Pian. Expect birdlife, buffalo and a few working village elephants. Kingfisher Ecolodge is here. It is a working landscape, not a manicured park.",
    "whyItFits": "For nature and slow travellers who want genuine community ecotourism and wildlife over more temples.",
    "priceRange": {
      "low": 20000,
      "typical": 100000,
      "high": 300000,
      "currency": "LAK",
      "note": "Community fees and guided wetland walks from ~20,000 LAK; longer treks and elephant programmes cost more."
    },
    "hours": "Village accessible year-round; the wetland is fullest during and after the rains (Jun-Oct); birdlife is best in the cooler months.",
    "tips": [
      "Base at or eat at Kingfisher Ecolodge and book guides through the village CBT office.",
      "Ethics note: elephant riding is increasingly discouraged — ask for walking-with or observation options.",
      "Bring mosquito repellent for the wetland.",
      "Confirm exactly what a trek or activity includes before you set off."
    ],
    "scamWarnings": [
      "Confirm what a trek or elephant activity includes, and its price, before paying."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Travelfish"
    ],
    "mapQuery": "Ban Kiet Ngong wetland Champasak",
    "coords": {
      "lat": 14.6167,
      "lng": 106.2333
    },
    "bookHint": "Arrange on arrival via the village CBT office or Kingfisher Ecolodge.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Kingfisher Ecolodge",
        "url": "https://kingfisherecolodge.com/"
      },
      {
        "org": "Discover Laos Today",
        "url": "https://discoverlaos.today/post/xe-pian-national-protected-area-wetlands-and-elephants"
      }
    ]
  },
  {
    "id": "la-ext-xe-pian-npa",
    "name": "Xe Pian National Protected Area",
    "city": "Kiet Ngong",
    "country": "la",
    "recognition": "A vast lowland forest-and-wetland reserve southeast of Pakse, entered via Kiet Ngong or Ban Phapho, with guided walking trails, dry dipterocarp forest and dawn birdsong.",
    "localName": "ປ່າສະຫງວນແຫ່ງຊາດເຊປຽນ",
    "categories": [
      "nature",
      "wildlife",
      "hike",
      "reserve"
    ],
    "budgetTier": "mid",
    "blurb": "One of Laos's most important protected areas, home to hornbills, gibbons and lowland forest, visited on guided day treks or overnights from Kiet Ngong. Be realistic: hunting pressure means large-mammal sightings are rare, and the appeal is the forest and birdlife, not a safari.",
    "whyItFits": "For adventurous nature travellers who want real NPA trekking rather than a manicured park.",
    "priceRange": {
      "low": 150000,
      "typical": 400000,
      "high": 500000,
      "currency": "LAK",
      "note": "Guided treks typically ~150,000-500,000+ LAK depending on length and group size; a guide and permit are required."
    },
    "hours": "Guided trips depart in the morning; overnight camps available; dry season (Nov-Apr) is best for the trails.",
    "tips": [
      "Always go with an authorised local guide — for navigation, community benefit and UXO safety.",
      "Do not stray off marked paths; southern Laos has residual UXO.",
      "Manage expectations — large mammals are scarce due to poaching.",
      "The cooler dry months are the most comfortable for walking."
    ],
    "scamWarnings": [
      "Book through the village CBT or a reputable Pakse operator, not roadside touts."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Lonely Planet",
      "Tripadvisor",
      "Travelfish"
    ],
    "mapQuery": "Xe Pian National Protected Area Laos",
    "coords": {
      "lat": 14.4,
      "lng": 106.35
    },
    "bookHint": "Book via the Kiet Ngong CBT office, Kingfisher Ecolodge, or a licensed Pakse agency.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Discover Laos Today",
        "url": "https://discoverlaos.today/post/xe-pian-national-protected-area-wetlands-and-elephants"
      },
      {
        "org": "Lonely Planet (Southern Laos)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos"
      }
    ]
  },
  {
    "id": "la-ext-dong-hua-sao-npa",
    "name": "Dong Hua Sao NPA (Tree Top Explorer)",
    "city": "Pakse",
    "country": "la",
    "recognition": "Waterfall-cut forest on the Bolaven Plateau's southwest escarpment, experienced on Green Discovery's multi-day circuit of canopy ziplines, a via ferrata by a falls, and forest treehouses.",
    "localName": "ປ່າສະຫງວນແຫ່ງຊາດດົງຫົວສາວ",
    "categories": [
      "nature",
      "adventure",
      "zipline",
      "reserve"
    ],
    "budgetTier": "high",
    "blurb": "A national protected area on the southwest edge of the Bolaven Plateau. The established way in is Green Discovery's 2-3 day Tree Top Explorer, combining ziplines, canopy walks, via ferrata and treehouse stays with village involvement. It is physically demanding and weather-dependent.",
    "whyItFits": "For adventure travellers wanting an immersive multi-day canopy experience with genuine conservation credentials.",
    "priceRange": {
      "low": 200,
      "typical": 250,
      "high": 320,
      "currency": "USD",
      "note": "Green Discovery quotes in USD; roughly USD 200-320 for the 2-3 day tour including guides, meals and gear."
    },
    "hours": "Scheduled multi-day departures from Pakse, subject to minimum numbers; run mainly in the drier months.",
    "tips": [
      "Book ahead through Green Discovery's Pakse office.",
      "You need reasonable fitness — long walks and exposure to heights.",
      "Departures can be cancelled if too few sign up or in heavy rain.",
      "Bring quick-dry clothing and sturdy footwear."
    ],
    "scamWarnings": [
      "Book directly with Green Discovery or a bonded agent to avoid overpriced resellers."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet"
    ],
    "mapQuery": "Dong Hua Sao NPA Tree Top Explorer Laos",
    "coords": {
      "lat": 15.05,
      "lng": 106.15
    },
    "bookHint": "Reserve through Green Discovery's Pakse office in advance.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Southern Laos (official tourism)",
        "url": "https://www.southern-laos.com/travel-directory/tree-top-explorer/"
      },
      {
        "org": "Discover Laos Today",
        "url": "https://discoverlaos.today/paksong-bolaven-plateau/thing-to-do/tree-top-explorer"
      }
    ]
  },
  {
    "id": "la-ext-kayaking-si-phan-don",
    "name": "Kayaking Don Det & Don Khon",
    "city": "Don Det",
    "country": "la",
    "recognition": "Guided paddling trips launching from Don Det/Don Khon guesthouses, threading braided Mekong channels and islets, usually finishing near the Li Phi rapids and the border dolphin pool.",
    "categories": [
      "kayaking",
      "boat",
      "nature",
      "adventure"
    ],
    "budgetTier": "mid",
    "blurb": "A popular 4000 Islands activity: guided kayak day tours weave between islands, past rapids and bamboo fishing traps, often combined with a walk to Li Phi falls and a boat out to the border pool. Operator safety and skill vary, so choose carefully.",
    "whyItFits": "For active travellers who want to see Si Phan Don from the water rather than from a hammock.",
    "priceRange": {
      "low": 250000,
      "typical": 400000,
      "high": 500000,
      "currency": "LAK",
      "note": "Day tours roughly 250,000-500,000 LAK (about USD 12-25), usually including guide, kayak and lunch/transfers."
    },
    "hours": "Morning departures; a full day is ~6-8 hrs; high-water months (Aug-Oct) bring stronger currents.",
    "tips": [
      "Choose an operator who provides life jackets and a sober, attentive guide.",
      "The Mekong is powerful — avoid cheap trips near the falls in high water.",
      "Dry season is calmer and safer for paddling.",
      "Bring a dry bag, sun protection and water.",
      "The 'dolphin' leg is scenery only — resident Irrawaddy dolphins are effectively gone on the Lao side."
    ],
    "scamWarnings": [
      "Confirm the itinerary and whether the dolphin-pool boat and any entry fee are included before paying."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Google Maps consensus"
    ],
    "mapQuery": "kayaking Don Det Don Khon 4000 Islands",
    "coords": {
      "lat": 13.955,
      "lng": 105.941
    },
    "bookHint": "Book at guesthouses or tour desks on Don Det or Don Khon a day ahead.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet (Si Phan Don)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos/si-phan-don"
      }
    ]
  },
  {
    "id": "la-ext-anlong-cheuteal-dolphin-pool",
    "name": "Anlong Cheuteal Dolphin Pool (Mekong Border)",
    "city": "Don Khon",
    "country": "la",
    "recognition": "A deep-water pool at the Lao-Cambodian border off Don Khon's southern tip, reached by boat from Ban Hang Khon — historically the northernmost home of the Mekong's Irrawaddy dolphins.",
    "categories": [
      "wildlife",
      "boat",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "Be honest with yourself before going: this trans-boundary pool was long the last place to glimpse Irrawaddy dolphins in Lao waters, but the resident dolphins are gone — the last one at Anlong Chheuteal died in 2022 and the species is effectively extinct on the Lao side. Boats still run at sunset, but sightings are now extremely unlikely; the remaining fewer-than-100 Mekong dolphins live downstream around Kratie in Cambodia. Go for the river scenery and the conservation story, not a guaranteed dolphin.",
    "whyItFits": "For travellers who want an honest, low-key border boat trip and to understand the dolphins' plight — not a wildlife guarantee.",
    "priceRange": {
      "low": 60000,
      "typical": 100000,
      "high": 100000,
      "currency": "LAK",
      "note": "Shared boat ~60,000-100,000 LAK per person depending on group size; agree the price before boarding."
    },
    "hours": "Late-afternoon/sunset trips from Ban Hang Khon; the low-water dry season (Dec-May) was historically when dolphins were most visible.",
    "tips": [
      "Be realistic: Lao-side dolphins are effectively gone (the last died in 2022).",
      "To actually see Irrawaddy dolphins, visit Kampi near Kratie in Cambodia instead.",
      "Insist the boat keeps its distance and cuts the engine near any animal — engines and gill nets are what killed them.",
      "Bring binoculars and manage expectations."
    ],
    "scamWarnings": [
      "Some operators still market 'guaranteed dolphins' — this is misleading.",
      "Confirm the price per person, not a vague per-boat figure."
    ],
    "rating": 3.6,
    "reviewSources": [
      "Tripadvisor",
      "WWF",
      "IUCN Cetacean Specialist Group"
    ],
    "mapQuery": "Anlong Cheuteal dolphin pool Ban Hang Khon Don Khon",
    "coords": {
      "lat": 13.912,
      "lng": 105.972
    },
    "bookHint": "Arrange the boat at Ban Hang Khon on Don Khon; no advance booking needed.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "IUCN Cetacean Specialist Group",
        "url": "https://iucn-csg.org/mekong-dolphins/"
      },
      {
        "org": "Cambodianess (last Anlong Chheuteal dolphin)",
        "url": "https://cambodianess.com/article/last-irrawaddy-dolphin-in-anlong-chheuteal-section-of-mekong-river-dies"
      }
    ]
  },
  {
    "id": "la-ext-ban-saphai-don-kho",
    "name": "Ban Saphai & Don Kho Weaving Village",
    "city": "Pakse",
    "country": "la",
    "recognition": "A riverside weaving village about 15 km north of Pakse and its facing island Don Kho, where you hear looms clacking under stilt houses and can watch silk and cotton being handwoven.",
    "categories": [
      "culture",
      "village",
      "handicraft",
      "island"
    ],
    "budgetTier": "low",
    "blurb": "A cluster of Mekong villages known for traditional Lao silk and cotton weaving. A short boat hop reaches Don Kho island, with an old temple, homestays and weaving demonstrations. A calm half-day escape from Pakse.",
    "whyItFits": "For culture travellers and textile shoppers who want authentic handwoven cloth bought directly from the weavers.",
    "priceRange": {
      "low": 10000,
      "typical": 30000,
      "high": 30000,
      "currency": "LAK",
      "note": "Boat to Don Kho ~10,000-30,000 LAK return; textiles are priced individually and buying supports the weavers."
    },
    "hours": "Daytime; weavers work mainly in the mornings; boats run in daylight hours.",
    "tips": [
      "Buy directly from weavers for fair prices and to support the community.",
      "Combine the visit with a Mekong sunset.",
      "Bring cash; card payment is not available.",
      "Dry season makes the boat crossing easier."
    ],
    "scamWarnings": [
      "Agree the return boat fare before crossing to Don Kho."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Tripadvisor",
      "Lonely Planet",
      "Travelfish"
    ],
    "mapQuery": "Ban Saphai Don Kho weaving village Pakse",
    "coords": {
      "lat": 15.22,
      "lng": 105.81
    },
    "bookHint": "No booking; hire a tuk-tuk from Pakse and a boat at the Ban Saphai pier.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet (Southern Laos)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos"
      }
    ]
  },
  {
    "id": "la-ext-wat-phou-salao",
    "name": "Wat Phou Salao (Golden Buddha, Pakse)",
    "city": "Pakse",
    "country": "la",
    "recognition": "A large golden seated Buddha on a hill across the Mekong from Pakse, reached by a long stairway or a road, giving the best overview of the town and river — especially at sunset.",
    "categories": [
      "temple",
      "viewpoint",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "A hilltop temple with a big modern golden Buddha overlooking Pakse and the confluence of the Mekong and Xe Don. Free to visit and popular for sunset. Reach it by a stair climb or drive to the top.",
    "whyItFits": "For travellers wanting a free, easy sunset viewpoint and a living local temple close to Pakse.",
    "priceRange": {
      "low": 0,
      "high": 0,
      "currency": "LAK",
      "note": "Free to enter; donations welcome. Budget a small tuk-tuk fare from central Pakse."
    },
    "hours": "Daily, roughly dawn to dusk; go in the late afternoon for sunset.",
    "tips": [
      "Dress modestly (cover shoulders and knees) — it is an active temple.",
      "Come for sunset but arrange your tuk-tuk return in advance.",
      "Climb the stairway for the view, or take the road to the top.",
      "Bring water; the climb is hot in the afternoon."
    ],
    "scamWarnings": [
      "Agree the tuk-tuk round-trip fare, including waiting time, before setting off."
    ],
    "rating": 4.2,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Wat Phou Salao Pakse golden Buddha",
    "coords": {
      "lat": 15.1,
      "lng": 105.79
    },
    "bookHint": "No booking; walk, cycle or take a tuk-tuk.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet (Pakse)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos/pakse"
      }
    ]
  },
  {
    "id": "la-ext-don-som-island",
    "name": "Don Som Island",
    "city": "Nakasang",
    "country": "la",
    "recognition": "A large, largely un-touristed island in the 4000 Islands between Don Khong and Don Det, with dirt tracks through rice fields and stilt villages and only simple riverside bungalows.",
    "categories": [
      "island",
      "nature",
      "village",
      "cycling"
    ],
    "budgetTier": "low",
    "stayType": "guesthouse",
    "blurb": "A quieter alternative to Don Det and Don Khon, with basic homestays and bungalows, cycling on rough tracks, and farming-and-fishing daily life. Restaurants are few and electricity can be limited or solar-only in places — this is for travellers who genuinely want the quiet.",
    "whyItFits": "For independent travellers wanting Si Phan Don without the party scene or the crowds.",
    "priceRange": {
      "low": 50000,
      "typical": 100000,
      "high": 120000,
      "currency": "LAK",
      "note": "Simple bungalows ~50,000-120,000 LAK; boat transfer from Nakasang or neighbouring islands is extra."
    },
    "hours": "Boats run in daylight only; bring what you need, as shops are minimal.",
    "tips": [
      "Bring cash and a torch — power can be limited or solar.",
      "Stock up on snacks and water before crossing.",
      "Dry season is best for cycling the dirt tracks.",
      "Arrange your onward boat in advance, as services are infrequent."
    ],
    "scamWarnings": [
      "Confirm boat fares and pickup times, as ad-hoc transfers can be overpriced."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Tripadvisor",
      "Travelfish",
      "Google Maps consensus"
    ],
    "mapQuery": "Don Som Island Si Phan Don",
    "coords": {
      "lat": 14.05,
      "lng": 105.94
    },
    "bookHint": "Bungalows arranged on arrival; boats from Nakasang or nearby islands.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Travelfish (Si Phan Don)",
        "url": "https://www.travelfish.org/location/laos/southern_laos/si_phan_don"
      },
      {
        "org": "Lonely Planet (Si Phan Don)",
        "url": "https://www.lonelyplanet.com/laos/southern-laos/si-phan-don"
      }
    ]
  },
  {
    "id": "la-ext-wat-si-muang",
    "name": "Wat Si Muang",
    "city": "Vientiane",
    "country": "la",
    "recognition": "A busy, living temple at the east end of Setthathirath Road, marked by a gilded seated Buddha out front and a constant stream of locals bringing marigolds, incense and offerings to the city's guardian pillar inside.",
    "localName": "ວັດສີເມືອງ",
    "categories": [
      "temple",
      "culture",
      "spiritual"
    ],
    "budgetTier": "low",
    "blurb": "Vientiane's most actively worshipped temple, built around the lak muang (city pillar) that is believed to house the capital's guardian spirit. Unlike the museum-like Sisaket, this is a working temple where you will see genuine daily merit-making, blessings and offerings. Respectful visitors are welcome inside the ordination hall.",
    "whyItFits": "Gives travellers a real, living-faith counterpoint to the historic monuments nearby, and it sits within easy reach of Sisaket and Haw Pha Kaeo for a central-Vientiane temple loop.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 20000,
      "currency": "LAK",
      "note": "No entry fee; a small donation (5,000-20,000 LAK) is customary if you receive a blessing or buy an offering tray."
    },
    "hours": "Roughly 06:00-19:00 daily; mornings and early evening are the most active for worship",
    "tips": [
      "Cover shoulders and knees and remove shoes before entering the hall.",
      "This is an active place of worship, not a tourist site; keep voices low and ask before photographing people praying.",
      "Monks or lay attendants may tie a white blessing string on your wrist for a small donation."
    ],
    "scamWarnings": [
      "Agree the fare with any tuk-tuk before boarding; drivers waiting outside temples often quote inflated tourist prices."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus",
      "Lonely Planet"
    ],
    "mapQuery": "Wat Si Muang Vientiane",
    "coords": {
      "lat": 17.9575,
      "lng": 102.6206
    },
    "bookHint": "No booking; simply walk in during opening hours.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g293950-Wat_Si_Muang-Vientiane_Vientiane_Prefecture.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vientiane"
      }
    ]
  },
  {
    "id": "la-ext-haw-pha-kaeo",
    "name": "Haw Pha Kaeo (Ho Phra Keo)",
    "city": "Vientiane",
    "country": "la",
    "recognition": "A single ornate former royal temple raised on a terraced stone platform in a walled garden, its outer gallery lined with bronze Buddha images, standing directly across Setthathirath Road from Wat Sisaket.",
    "localName": "ຫໍພະແກ້ວ",
    "categories": [
      "temple",
      "museum",
      "culture"
    ],
    "budgetTier": "low",
    "blurb": "Originally built in the 16th century to house the Emerald Buddha (now in Bangkok), Haw Pha Kaeo was destroyed and rebuilt and today serves as a museum of Lao religious art. The exterior gallery of bronze Buddhas and the calm garden are the highlight; interior displays are modest. It pairs naturally with a visit to Wat Sisaket opposite.",
    "whyItFits": "Adds historical and art-lover depth to central Vientiane without duplicating Sisaket, and the shaded garden is a genuine respite from the midday heat.",
    "priceRange": {
      "low": 30000,
      "typical": 30000,
      "high": 30000,
      "currency": "LAK",
      "note": "Around 30,000 LAK entry; cash only, small notes preferred."
    },
    "hours": "Roughly 08:00-12:00 and 13:00-16:00; closed over the lunch break and on some public holidays",
    "tips": [
      "Photography inside the hall is often restricted; ask or check signage first.",
      "Combine with Wat Sisaket across the road on a single morning walk.",
      "Interior labelling is limited; a guidebook or guide adds a lot of context."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Haw Pha Kaeo Vientiane",
    "coords": {
      "lat": 17.9626,
      "lng": 102.6108
    },
    "bookHint": "No booking; pay at the gate.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g293950-Haw_Pha_Kaew-Vientiane_Vientiane_Prefecture.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vientiane"
      }
    ]
  },
  {
    "id": "la-ext-lao-national-museum",
    "name": "Lao National Museum",
    "city": "Vientiane",
    "country": "la",
    "recognition": "A state history museum whose galleries move from prehistoric and Khmer-era artefacts through French colonial rule to the revolutionary period, heavy on photographs, dioramas and captioned displays.",
    "categories": [
      "museum",
      "culture",
      "history"
    ],
    "budgetTier": "low",
    "blurb": "The national collection covers Lao history from ancient times through the colonial era and the revolutionary struggle. Displays are earnest and text-led rather than slick, but it is one of the few places in Vientiane to get a chronological overview of the country. Note that the collection has been relocating from its long-running Samsenthai Road building to a large new national museum complex, so confirm the current site locally before setting out.",
    "whyItFits": "Fills the history-context gap for travellers who want more than temples, and works well on a hot afternoon.",
    "priceRange": {
      "low": 30000,
      "typical": 30000,
      "high": 30000,
      "currency": "LAK",
      "note": "Around 30,000 LAK; cash only."
    },
    "hours": "Typically 08:00-12:00 and 13:00-16:00, but hours are irregular during the relocation; confirm on the day",
    "tips": [
      "Confirm the current building and opening hours at your guesthouse before travelling; the museum has been moving premises.",
      "English labelling is patchy and the tone is state-narrative; treat it as one perspective.",
      "Allow about an hour; it is compact."
    ],
    "reviewSources": [
      "Google Maps consensus",
      "Tripadvisor"
    ],
    "mapQuery": "Lao National Museum Vientiane",
    "coords": {
      "lat": 17.9662,
      "lng": 102.6069
    },
    "bookHint": "No booking; pay at the entrance.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g293950-Lao_National_Museum-Vientiane_Vientiane_Prefecture.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vientiane"
      }
    ]
  },
  {
    "id": "la-ext-wat-ong-teu",
    "name": "Wat Ong Teu Mahawihan",
    "city": "Vientiane",
    "country": "la",
    "recognition": "A large working monastery on Setthathirath Road, named for the heavy bronze 'weighty Buddha' inside its hall, and home to one of the country's main Buddhist teaching centres with young monks often studying in the grounds.",
    "localName": "ວັດອົງຕື້ມະຫາວິຫານ",
    "categories": [
      "temple",
      "culture",
      "spiritual"
    ],
    "budgetTier": "low",
    "blurb": "One of Vientiane's most important monasteries and a seat of Buddhist learning, centred on a large 16th-century bronze Buddha. It is a genuinely active study temple, so you will often see novices and monks around the grounds. Quieter and less touristed than Sisaket, it rewards a respectful wander.",
    "whyItFits": "Rounds out a central temple walk with a living monastic community rather than a museum piece, and it is free.",
    "priceRange": {
      "low": 0,
      "typical": 0,
      "high": 10000,
      "currency": "LAK",
      "note": "Free; a small donation is welcome."
    },
    "hours": "Roughly 06:00-18:00 daily",
    "afterDark": {
      "openAfterDark": false,
      "note": "From this entry's own listed hours (Roughly 06:00-18:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark."
    },
    "tips": [
      "Dress modestly and remove shoes before entering the hall.",
      "It sits beside Wat Inpeng, so you can see both in one short stop.",
      "Do not disturb monks who are studying or chanting."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Google Maps consensus",
      "Tripadvisor"
    ],
    "mapQuery": "Wat Ong Teu Mahawihan Vientiane",
    "coords": {
      "lat": 17.9648,
      "lng": 102.6088
    },
    "bookHint": "No booking; walk in during daylight hours.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g293950-Wat_Ong_Teu-Vientiane_Vientiane_Prefecture.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vientiane"
      }
    ]
  },
  {
    "id": "la-ext-nam-phu-guesthouses",
    "name": "Mid-range guesthouses around Nam Phu (Fountain Square), Vientiane",
    "city": "Vientiane",
    "country": "la",
    "recognition": "A cluster of small hotels and guesthouses on the lanes radiating from the round fountain plaza of Nam Phu, ringed by cafes and restaurants a couple of blocks back from the Mekong.",
    "categories": [
      "stay",
      "guesthouse"
    ],
    "budgetTier": "mid",
    "stayType": "guesthouse",
    "blurb": "The Nam Phu (Fountain Square) area is central Vientiane's most convenient mid-range base: a walkable knot of guesthouses and small hotels surrounded by restaurants, cafes and bars, a short stroll from the river, the night market and the main temples. Rooms here are generally clean air-conditioned doubles rather than backpacker dorms.",
    "whyItFits": "Gives a stable, walkable mid-range lodging cluster in the capital as an area recommendation rather than a single fragile business, filling a stay gap for Vientiane.",
    "priceRange": {
      "low": 250000,
      "typical": 450000,
      "high": 900000,
      "currency": "LAK",
      "note": "Roughly USD 20-45 (approx 250,000-900,000 LAK) for a mid-range double; book direct for better rates."
    },
    "hours": "Reception hours vary by property; most offer 24h or late check-in on request",
    "tips": [
      "Being central, this area can get street noise at night; ask for a room away from bars.",
      "Walkable to the riverside night market, Nam Phu restaurants and the central temples.",
      "Confirm whether breakfast and airport transfer are included when you book."
    ],
    "scamWarnings": [
      "Book direct or via a reputable platform; ignore touts at the bus station steering you to a specific place for a commission."
    ],
    "reviewSources": [
      "Booking.com",
      "Google Maps consensus",
      "Tripadvisor"
    ],
    "mapQuery": "Nam Phu Fountain Square Vientiane",
    "coords": {
      "lat": 17.9642,
      "lng": 102.61
    },
    "bookHint": "Book individual guesthouses via Booking.com/Agoda or by contacting them directly.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vientiane"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Hotels-g293950-Vientiane_Vientiane_Prefecture-Hotels.html"
      }
    ]
  },
  {
    "id": "la-ext-wat-mai-suwannaphumaham",
    "name": "Wat Mai Suwannaphumaham",
    "city": "Luang Prabang",
    "country": "la",
    "recognition": "A five-tiered red-and-gold roofed temple on Sisavangvong Road right beside the Royal Palace Museum, its front veranda covered in gilded relief panels depicting the Ramayana and village life.",
    "localName": "ວັດໃໝ່ສຸວັນນະພູມາ",
    "categories": [
      "temple",
      "culture",
      "spiritual"
    ],
    "budgetTier": "low",
    "blurb": "One of Luang Prabang's largest and most richly decorated temples, distinguished by its sweeping multi-tiered roof and the ornate gilt-relief facade of its sim. Historically the residence of the head of Lao Buddhism, it sits immediately next to the Royal Palace, making it an easy add-on. During Pi Mai (Lao New Year) the Prabang Buddha is displayed here.",
    "whyItFits": "A standout peninsula temple not yet in the app, right on the main street and pairable with the Royal Palace and Mount Phousi.",
    "priceRange": {
      "low": 20000,
      "typical": 20000,
      "high": 30000,
      "currency": "LAK",
      "note": "Around 20,000-30,000 LAK entry; cash only."
    },
    "hours": "Roughly 08:00-17:00 daily",
    "afterDark": {
      "openAfterDark": false,
      "note": "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark."
    },
    "tips": [
      "The gilded front veranda is best photographed in soft morning or late-afternoon light.",
      "Cover shoulders and knees; a scarf or sarong helps.",
      "Combine with the Royal Palace Museum next door and the night market that sets up on this street at dusk."
    ],
    "rating": 4.3,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus",
      "Lonely Planet"
    ],
    "mapQuery": "Wat Mai Suwannaphumaham Luang Prabang",
    "coords": {
      "lat": 19.8895,
      "lng": 102.1355
    },
    "bookHint": "No booking; pay at the entrance.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g295415-Wat_Mai-Luang_Prabang_Luang_Prabang_Province.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/luang-prabang"
      }
    ]
  },
  {
    "id": "la-ext-wat-wisunarat",
    "name": "Wat Wisunarat (Wat Visoun) & That Makmo",
    "city": "Luang Prabang",
    "country": "la",
    "recognition": "The oldest operating temple in Luang Prabang, recognisable by the rounded, melon-shaped 'watermelon stupa' (That Makmo) standing in front of a broad hall on the southeast side of the peninsula.",
    "categories": [
      "temple",
      "culture",
      "history"
    ],
    "budgetTier": "low",
    "blurb": "Founded in the early 16th century, Wat Wisunarat is Luang Prabang's oldest temple still in use. Its signature is That Makmo, the distinctive hemispherical 'watermelon stupa', alongside a hall that once displayed a collection of Buddha images and ordination markers. It is quieter than the peninsula-tip temples and rounds out the town's heritage circuit.",
    "whyItFits": "Adds a genuinely historic, less-crowded temple to Luang Prabang and an unusual stupa form travellers will not see elsewhere in town.",
    "priceRange": {
      "low": 20000,
      "typical": 20000,
      "high": 20000,
      "currency": "LAK",
      "note": "Around 20,000 LAK entry; cash only."
    },
    "hours": "Roughly 08:00-17:00 daily",
    "afterDark": {
      "openAfterDark": false,
      "note": "From this entry's own listed hours (Roughly 08:00-17:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark."
    },
    "tips": [
      "It sits at the base of Mount Phousi's south side, so it is easy to combine with a Phousi climb.",
      "Modest dress and shoes-off inside the hall as at every temple here.",
      "Early morning is quietest and coolest."
    ],
    "rating": 4.1,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus",
      "Lonely Planet"
    ],
    "mapQuery": "Wat Wisunarat That Makmo Luang Prabang",
    "coords": {
      "lat": 19.8863,
      "lng": 102.1399
    },
    "bookHint": "No booking; pay at the gate.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g295415-Wat_Wisunarat-Luang_Prabang_Luang_Prabang_Province.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/luang-prabang"
      }
    ]
  },
  {
    "id": "la-ext-ock-pop-tok",
    "name": "Ock Pop Tok Living Crafts Centre",
    "city": "Luang Prabang",
    "country": "la",
    "recognition": "A riverside weaving and natural-dye workshop set in leafy gardens on the Mekong south of the centre, where you can watch artisans at floor looms and dye vats and see finished silk in the shop and cafe.",
    "categories": [
      "culture",
      "workshop",
      "shopping"
    ],
    "budgetTier": "low",
    "blurb": "A well-run social enterprise dedicated to Lao textiles, natural dyeing and traditional weaving. Visiting the garden centre, watching the weavers and browsing the fair-trade shop is free, and a free tuk-tuk shuttles from town; hands-on half- and full-day classes (weaving, natural dye, batik) are the paid draw. Nearby Ban Xang Khong village is a traditional weaving and saa (mulberry) paper-making hamlet worth pairing on the same trip.",
    "whyItFits": "A meaningful, ethical craft experience beyond temples and waterfalls, suited to travellers who want to make something and support local artisans.",
    "priceRange": {
      "low": 0,
      "typical": 55,
      "high": 130,
      "currency": "USD",
      "note": "Visiting the centre is free (free tuk-tuk from town); half-day classes from roughly USD 39, full-day from around USD 65-130. Operator quotes USD."
    },
    "hours": "Centre roughly 08:00-18:00 daily; classes run on set morning/afternoon schedules — book ahead",
    "tips": [
      "Book classes a day or more in advance, especially in peak season (Nov-Feb).",
      "Use the free tuk-tuk shuttle from the Ock Pop Tok office in town rather than paying a private driver.",
      "The riverside cafe is a pleasant lunch stop even if you only visit; pair with Ban Xang Khong village nearby."
    ],
    "scamWarnings": [
      "Book through the official Ock Pop Tok office or website; some drivers push unaffiliated 'weaving village' stops for commission."
    ],
    "rating": 4.6,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus",
      "Lonely Planet"
    ],
    "mapQuery": "Ock Pop Tok Living Crafts Centre Luang Prabang",
    "coords": {
      "lat": 19.8735,
      "lng": 102.1262
    },
    "bookHint": "Book classes via ockpoptok.com or at their in-town office; catch the free shuttle from there.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Ock Pop Tok",
        "url": "https://www.ockpoptok.com"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g295415-Ock_Pop_Tok-Luang_Prabang_Luang_Prabang_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-living-land-farm",
    "kidFriendly": true,
    "name": "Living Land Farm",
    "city": "Luang Prabang",
    "country": "la",
    "recognition": "A community organic rice farm in the paddies a few kilometres outside town, where guests wade into flooded fields with a water buffalo named Rambo and work through the traditional stages of rice growing.",
    "categories": [
      "culture",
      "workshop",
      "nature",
      "food"
    ],
    "budgetTier": "mid",
    "blurb": "A hands-on community farm where the signature 'Rice Experience' walks you through the traditional steps of Lao rice cultivation — ploughing with the buffalo, planting, threshing, milling and tasting — in a genuinely fun, muddy, educational half-day. It is consistently one of Luang Prabang's top-rated experiences and supports local farming families and scholarships.",
    "whyItFits": "A standout active, family-friendly and ethical experience that gets travellers out of town and into rural Lao life; a strong non-temple option.",
    "priceRange": {
      "low": 25,
      "typical": 66,
      "high": 66,
      "currency": "USD",
      "note": "The full Rice Experience is around USD 66; shorter/child rates are lower. Operator quotes USD; includes hotel pickup on some bookings."
    },
    "hours": "Morning and afternoon sessions daily; the full rice experience runs about 3-4 hours — book ahead",
    "tips": [
      "Book in advance; sessions are capped and sell out in high season.",
      "Wear clothes and sandals you do not mind getting muddy; you will be in the paddy.",
      "Confirm whether hotel pickup is included or you need your own tuk-tuk to the farm."
    ],
    "scamWarnings": [
      "Book through the official Living Land operator; unrelated 'rice farm tours' of variable quality are sold around town."
    ],
    "rating": 4.8,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Living Land Farm Luang Prabang",
    "coords": {
      "lat": 19.8848,
      "lng": 102.1048
    },
    "bookHint": "Book via livinglandlao.org or a reputable Luang Prabang tour desk.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Living Land",
        "url": "https://www.livinglandlao.org"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g295415-Living_Land_Company-Luang_Prabang_Luang_Prabang_Province.html"
      }
    ]
  },
  {
    "id": "la-ext-sakkaline-guesthouses",
    "name": "Heritage guesthouses along Sakkaline & Sisavangvong Road, Luang Prabang",
    "city": "Luang Prabang",
    "country": "la",
    "recognition": "Restored teak-and-shophouse guesthouses lining the main peninsula street between the Royal Palace and Wat Xieng Thong, most with wooden shutters, small verandas and courtyard gardens inside the UNESCO-protected old town.",
    "categories": [
      "stay",
      "guesthouse"
    ],
    "budgetTier": "mid",
    "stayType": "guesthouse",
    "blurb": "The peninsula's main axis (Sisavangvong becoming Sakkaline as it runs northeast toward Wat Xieng Thong) is lined with converted heritage houses offering mid-range rooms inside the UNESCO World Heritage zone. Staying here puts the night market, temples, cafes and the Mekong all within a short walk, in atmospheric restored buildings rather than modern blocks.",
    "whyItFits": "Provides a stable mid-range heritage stay cluster in the old town as an area recommendation, distinct from hostels and riverside resorts, filling a Luang Prabang lodging gap.",
    "priceRange": {
      "low": 300000,
      "typical": 650000,
      "high": 1500000,
      "currency": "LAK",
      "note": "Roughly USD 25-75 (approx 300,000-1,500,000 LAK) for a mid-range heritage double; rates rise sharply in peak season (Nov-Feb) and over Pi Mai."
    },
    "hours": "Reception hours vary by property; many are small and appreciate advance notice of late arrival",
    "tips": [
      "Rooms facing the street can catch night-market and early alms-round noise; ask for a quieter rear or courtyard room.",
      "Book well ahead for December-February and Lao New Year (mid-April); the peninsula fills up.",
      "Everything is walkable, but note the peninsula has a nightly quiet curfew, so plan late arrivals."
    ],
    "scamWarnings": [
      "Reserve directly or via a reputable platform; ignore tuk-tuk touts at the bus station or airport steering you to a specific guesthouse for commission."
    ],
    "reviewSources": [
      "Booking.com",
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Sakkaline Road guesthouses Luang Prabang",
    "coords": {
      "lat": 19.8925,
      "lng": 102.1408
    },
    "bookHint": "Book individual heritage guesthouses via Booking.com/Agoda or contact them directly.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/luang-prabang"
      },
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Hotels-g295415-Luang_Prabang_Luang_Prabang_Province-Hotels.html"
      }
    ]
  },
  {
    "id": "la-ext-tham-nam-water-cave",
    "name": "Tham Nam (Water Cave)",
    "city": "Vang Vieng",
    "country": "la",
    "recognition": "A low, water-filled cave mouth in the karst west of the Nam Song, entered by floating in on an inner tube and pulling yourself along a fixed rope with a headlamp, usually as part of the local 'cave tubing' loop.",
    "categories": [
      "cave",
      "adventure",
      "nature"
    ],
    "budgetTier": "low",
    "blurb": "One of Vang Vieng's classic outdoor experiences: you lie on an inner tube and haul yourself into a flooded cave along a rope, headlamp on, through cool underground passages. It is often sold combined with kayaking, ziplining or the Blue Lagoon, but can be done as a standalone with the local guides at the entrance. Physical, a little cramped, and great fun in the right conditions.",
    "whyItFits": "A distinctive adventure not in the app, giving active travellers an underground counterpart to the town's viewpoints and lagoons.",
    "priceRange": {
      "low": 50000,
      "typical": 80000,
      "high": 150000,
      "currency": "LAK",
      "note": "Roughly 50,000-150,000 LAK for entry plus tube/headlamp hire; often bundled into combo tours."
    },
    "hours": "Daylight hours only, roughly 09:00-16:30; access depends on water levels",
    "tips": [
      "Water is cold and the passage narrow; not ideal if you are claustrophobic or a weak swimmer, though life jackets are provided.",
      "In peak wet season (Aug-Sep) high water can make the cave unsafe or closed, and in the dry months levels drop — ask locally about conditions.",
      "Leave valuables at your guesthouse or in a dry bag; phones get wet."
    ],
    "scamWarnings": [
      "Agree the total price (entry + tube + headlamp) with the guides at the mouth before starting, and confirm what any 'combo' ticket actually includes."
    ],
    "rating": 4.0,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus",
      "Lonely Planet"
    ],
    "mapQuery": "Tham Nam Water Cave Vang Vieng",
    "coords": {
      "lat": 18.9218,
      "lng": 102.4135
    },
    "bookHint": "Book via a Vang Vieng tour agency for a combo, or pay the guides at the cave entrance.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g303901-Water_Cave-Vang_Vieng_Vientiane_Province.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vang-vieng"
      }
    ]
  },
  {
    "id": "la-ext-kaeng-nyui-waterfall",
    "name": "Kaeng Nyui Waterfall",
    "city": "Vang Vieng",
    "country": "la",
    "recognition": "A modest multi-tier jungle waterfall reached by a short forest walk a few kilometres east of town, past a small ticket booth and picnic shelters, with a shallow plunge pool at the base.",
    "categories": [
      "waterfall",
      "nature",
      "hike"
    ],
    "budgetTier": "low",
    "blurb": "A low-key alternative to the busy lagoons: a small waterfall east of Vang Vieng set in forest, reached via a short, easy walk from the car park. It is more about the leafy setting and a cooling dip than a dramatic cascade, and it is far quieter than the Blue Lagoons. Best after rain, when the flow is strongest.",
    "whyItFits": "A quiet, cheap nature stop for travellers wanting greenery away from the tubing and lagoon crowds, and it is close enough for a half-day.",
    "priceRange": {
      "low": 10000,
      "typical": 15000,
      "high": 20000,
      "currency": "LAK",
      "note": "Around 10,000-20,000 LAK entry, plus a small parking fee; cash only."
    },
    "hours": "Daylight hours, roughly 08:00-17:00",
    "afterDark": {
      "openAfterDark": false,
      "note": "From this entry's own listed hours (Daylight hours, roughly 08:00-17:00), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark."
    },
    "tips": [
      "Flow is strong in and just after the rainy season (Aug-Nov) and can be a trickle in the dry months (Feb-Apr) — set expectations accordingly.",
      "The access road is rough dirt; a scooter or hired tuk-tuk is easiest and can get slippery when wet.",
      "Wear grippy shoes for the short forest path and bring water; there are few facilities."
    ],
    "scamWarnings": [
      "Fix the tuk-tuk fare to the trailhead and back before setting off, as it is not walkable from town."
    ],
    "rating": 3.9,
    "reviewSources": [
      "Tripadvisor",
      "Google Maps consensus"
    ],
    "mapQuery": "Kaeng Nyui Waterfall Vang Vieng",
    "coords": {
      "lat": 18.9305,
      "lng": 102.498
    },
    "bookHint": "No booking; pay at the booth on arrival.",
    "verified": "2026-06",
    "sources": [
      {
        "org": "Tripadvisor",
        "url": "https://www.tripadvisor.com/Attraction_Review-g303901-Kaeng_Nyui_Waterfall-Vang_Vieng_Vientiane_Province.html"
      },
      {
        "org": "Lonely Planet",
        "url": "https://www.lonelyplanet.com/laos/vang-vieng"
      }
    ]
  },

  {
    id: "la-ext-luang-prabang-night-market-food", name: "Luang Prabang night market food alley", city: "Luang Prabang", country: "la",
    categories: ["food", "market"], budgetTier: "low",
    isLocal: true, kidFriendly: true,
    blurb: "Every evening a lane off the handicraft night market on Sisavangvong Road (running down toward the Mekong) fills with charcoal grills and food stalls. Look for ping kai (marinated grilled chicken), ping pa (grilled river fish) and Lao sausage eaten with sticky rice and jeow chilli dips, plus Luang Prabang khao soi (rice noodles under a savoury pork-and-tomato sauce), kanom krok coconut pancakes and French-influenced baguette sandwiches.",
    whyItFits: "It is the easiest, cheapest way to eat properly Lao food in Luang Prabang, and the famous pile-your-plate vegetarian buffet stalls make it a rare street-food spot where vegans and vegetarians eat well for a few dollars.",
    priceRange: { low: 15000, typical: 40000, high: 80000, currency: "LAK", note: "Guidance per person: the vegetarian buffet plate runs about 15,000-25,000 LAK, a grilled-meat-and-sticky-rice plate 30,000-60,000 LAK. Kip prices move with inflation, so confirm locally." },
    hours: "Daily roughly 17:30-22:30; grills are busiest and freshest from about 18:30",
    tips: ["The vegetarian buffet is one fixed price for a heaped plate, but it is not reheated to order, so go when a stall looks freshly stocked", "Ping kai and Lao sausage are cooked to order, so expect a short wait at the grill", "Carry small kip notes; most stalls cannot change large bills", "Eat where the queue is Lao, not only tourists, for the better grills"],
    scamWarnings: ["Agree the price before a grilled item is weighed or bagged, as a few stalls quote higher to obvious tourists", "Fruit-shake stalls occasionally use sweetened syrup and ice of unknown source; ask for no syrup and bottled-water ice if you are cautious"],
    rating: 4.4, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Luang Prabang night market food alley", coords: { lat: 19.889, lng: 102.135 },
    bookHint: "No booking; walk in and order at the grill", verified: "2026-07",
    sources: [{ org: "Tourism Luang Prabang (official)", url: "https://tourismluangprabang.org/things-to-do/arts-and-shopping/night-market/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com/Attraction_Review-g295415-d1727836-Reviews-Luang_Prabang_Night_Market-Luang_Prabang_Luang_Prabang_Province.html" }],
  },
  {
    id: "la-ext-phonsavan-fresh-market-food", name: "Phonsavan fresh market and night-market eats", city: "Phonsavan", country: "la",
    categories: ["food", "market"], budgetTier: "low",
    isLocal: true, kidFriendly: true,
    blurb: "Phonsavan, the base for the Plain of Jars, eats at two markets. The Phoukam Garden fresh market (best in the morning) is ringed by sit-down diners ladling noodle soups (feu and khao poon) and barbecue stalls, alongside cooked curries, salads and spring rolls. After dark a small night market sells grilled meats, sticky rice and fruit shakes. Local specialities lean to laap (minced-meat salad) and hearty Xieng Khuang noodle soups.",
    whyItFits: "Xieng Khuang is a highland province with its own cool-climate produce, so eating at the town markets is both the cheapest option and the most genuinely local meal between Plain of Jars sites.",
    priceRange: { low: 15000, typical: 35000, high: 70000, currency: "LAK", note: "Guidance per person: a bowl of noodle soup about 25,000-40,000 LAK, a barbecue-and-sticky-rice plate 35,000-60,000 LAK. Confirm locally; kip prices shift with inflation." },
    hours: "Fresh market daily about 06:00-18:00 (best before 09:00); night market from roughly 17:30",
    tips: ["Come to the fresh market early; the soup and barbecue stalls around its edge are at their best in the morning", "This is highland Laos, so evenings are cold in the cool season; a hot noodle soup is the local move", "Some regional delicacies at the market are very unusual (fermented and foraged items); point at cooked, recognisable dishes if you prefer to play it safe"],
    scamWarnings: ["Prices at the markets are generally honest; simply confirm the note denominations when paying, as kip bills carry many zeroes"],
    rating: 4.1, reviewSources: ["Travelfish", "Google Maps consensus"],
    mapQuery: "Phoukam Garden market Phonsavan", coords: { lat: 19.457, lng: 103.218 },
    bookHint: "No booking; arrive and order at the stalls", verified: "2026-07",
    sources: [{ org: "Travelfish", url: "https://www.travelfish.org/eatandmeet/laos/northern_laos/xieng_khuang/phonsavan/eat" }, { org: "Lonely Planet", url: "https://www.lonelyplanet.com/laos/northern-laos/phonsavan/attractions/fresh-food-market/a/poi-sig/480140/356935" }],
  },
  {
    id: "la-ext-luang-namtha-night-market-food", name: "Luang Namtha night market food stalls", city: "Luang Namtha", country: "la",
    categories: ["food", "market"], budgetTier: "low",
    isLocal: true, kidFriendly: true,
    blurb: "The night market in the centre of Luang Namtha has two halves: a front row of grilled chicken, papaya salad and fruit smoothies aimed at visitors, and a back section of Lao small plates, sausages and soups where locals eat. Try northern khao soi (rice noodles in a rich, slightly tart pork-and-tomato sauce), sindad cook-your-own barbecue hotpot, grilled pork and chicken with sticky rice, and forest-gathered ingredients you will not see further south.",
    whyItFits: "Luang Namtha is the launch point for Nam Ha trekking, and the night market is where trekkers refuel cheaply on genuinely northern Lao food; the back stalls in particular are as local as it gets in town.",
    priceRange: { low: 15000, typical: 40000, high: 80000, currency: "LAK", note: "Guidance per person: a bowl or small plate about 25,000-45,000 LAK, a shared sindad barbecue 60,000-100,000 LAK for two. Kip prices move with inflation; confirm locally." },
    hours: "Daily roughly 17:00-22:00",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Daily roughly 17:00-22:00), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Walk past the first tourist-facing row to the back stalls for the more authentic Lao small plates and soups", "Sindad barbecue is designed to share; order one grill between two or more people", "Some stalls sell adventurous items (insects, foraged forest food); nothing obliges you to try them, so order what appeals"],
    scamWarnings: ["Prices are usually fair; confirm the total before handing over a large kip note, as change can be slow"],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Luang Namtha night market", coords: { lat: 20.948, lng: 101.404 },
    bookHint: "No booking; walk in and order at the stalls", verified: "2026-07",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g424933-d2031506-Reviews-Night_Market-Luang_Namtha_Luang_Namtha_Province.html" }, { org: "Ethnic Travel Laos", url: "https://ethnictravellaos.com/luangnamtha-where-to-eat/" }],
  },
  {
    id: "la-ext-rental-vientiane", name: "Scooter & bicycle rental, Vientiane", city: "Vientiane", country: "la",
    categories: ["rental", "transport"], budgetTier: "low",
    blurb: "The laid-back capital is flat and easy for a hired bicycle or small scooter along the Mekong riverfront and out to the Buddha Park.",
    whyItFits: "For covering Vientiane's spread-out riverside sights without relying on tuk-tuks.",
    priceRange: { low: 60000, typical: 110000, high: 200000, currency: "LAK", note: "Per day for a scooter; bicycles cheaper." },
    hours: "Roughly 08:00-18:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-18:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Wear the helmet - it is the law across the region and it saves lives; insist on one that fits and fasten it.", "Photograph the bike from every side before you ride off and point out existing scratches to the shop, so you are not billed for old damage.", "Check the brakes, tyres, lights and horn before leaving, and refuse any bike that feels wrong.", "Do not leave your passport as a deposit - offer a cash deposit or a photocopy instead; passport-for-deposit disputes are a common, costly scam.", "Carry the licence your travel insurance requires - most policies pay out only if you hold the correct category, often an International Driving Permit; ride within your experience."],
    coords: { lat: 17.966, lng: 102.611 }, mapQuery: "scooter rental Vientiane",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos", url: "https://www.tourismlaos.org/" }, { org: "Travelfish", url: "https://www.travelfish.org/" }, { org: "Wanderlog - Style Motorbikes Vientiane (Google Maps hours)", url: "https://wanderlog.com/place/details/13397598/style-motorbikes-vientiane-helmet-and-bike-shop" }],
  },
  {
    id: "la-ext-rental-vang-vieng", name: "Scooter & buggy rental, Vang Vieng", city: "Vang Vieng", country: "la",
    categories: ["rental", "transport"], budgetTier: "low",
    blurb: "Scooters, bicycles and side-by-side buggies are hired all over the centre for the lagoons, caves and viewpoints ringing the karst valley.",
    whyItFits: "For reaching the blue lagoons and caves scattered around the countryside.",
    priceRange: { low: 60000, typical: 120000, high: 250000, currency: "LAK", note: "Per day; scooters from ~60,000 LAK, side-by-side buggies much more." },
    tips: ["The buggies are fun but the dirt tracks get treacherous in the rains - go slowly and never ride the river roads after dark.", "Wear the helmet - it is the law across the region and it saves lives; insist on one that fits and fasten it.", "Photograph the bike from every side before you ride off and point out existing scratches to the shop, so you are not billed for old damage.", "Check the brakes, tyres, lights and horn before leaving, and refuse any bike that feels wrong.", "Do not leave your passport as a deposit - offer a cash deposit or a photocopy instead; passport-for-deposit disputes are a common, costly scam.", "Carry the licence your travel insurance requires - most policies pay out only if you hold the correct category, often an International Driving Permit; ride within your experience."],
    coords: { lat: 18.9237, lng: 102.447 }, mapQuery: "scooter rental Vang Vieng",
    verified: "2026-07",
    sources: [{ org: "Wikivoyage — Vang Vieng (Get around)", url: "https://en.wikivoyage.org/wiki/Vang_Vieng#Get_around" }, { org: "Tourism Laos", url: "https://www.tourismlaos.org/" }, { org: "Travelfish", url: "https://www.travelfish.org/" }],
  },
  {
    id: "la-ext-rental-pakse", name: "Motorbike rental, Pakse (Bolaven loop)", city: "Pakse", country: "la",
    categories: ["rental", "transport"], budgetTier: "low",
    blurb: "The gateway to the Bolaven Plateau loop, where shops hire semi-automatic and manual motorbikes robust enough for the waterfalls, coffee farms and cool highland roads.",
    whyItFits: "For riding the multi-day Bolaven loop, one of Laos's best road trips.",
    priceRange: { low: 90000, typical: 150000, high: 250000, currency: "LAK", note: "Per day for a semi-automatic; loop-ready bikes a little more." },
    hours: "Roughly 08:00-18:00 daily",
    afterDark: { openAfterDark: false, note: "From this entry's own listed hours (Roughly 08:00-18:00 daily), which end at or before typical dusk in the region (about 17:45-18:45 by season), so a visit does not run past dark." },
    tips: ["Hire a bike with good tyres and brakes, budget two to three days, and carry cash - ATMs are scarce on the plateau.", "Wear the helmet - it is the law across the region and it saves lives; insist on one that fits and fasten it.", "Photograph the bike from every side before you ride off and point out existing scratches to the shop, so you are not billed for old damage.", "Check the brakes, tyres, lights and horn before leaving, and refuse any bike that feels wrong.", "Do not leave your passport as a deposit - offer a cash deposit or a photocopy instead; passport-for-deposit disputes are a common, costly scam.", "Carry the licence your travel insurance requires - most policies pay out only if you hold the correct category, often an International Driving Permit; ride within your experience."],
    coords: { lat: 15.1202, lng: 105.782 }, mapQuery: "scooter rental Pakse",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos", url: "https://www.tourismlaos.org/" }, { org: "Travelfish", url: "https://www.travelfish.org/" }, { org: "Style Motorbikes Laos - Pakse shop", url: "https://stylemotorbikes-laos.com/style-motorbikes-pakse-motorbike-rental/" }],
  },
  {
    id: "la-ext-rental-luang-prabang",
    name: "Bicycle & scooter rental, Luang Prabang",
    city: "Luang Prabang",
    country: "la",
    categories: ["rental", "transport"],
    budgetTier: "low",
    blurb: "The old town is compact and flat, perfect for a bicycle among the temples and the night market, while a scooter reaches Kuang Si Falls and the outlying villages.",
    whyItFits: "For getting around the peninsula and out to the waterfalls at your own pace.",
    priceRange: { low: 20000, typical: 50000, high: 150000, currency: "LAK", note: "Per day: a plain bicycle around 20,000 LAK and a mountain bike nearer 50,000 LAK; an automatic scooter roughly 100,000-120,000 LAK, more for a manual 150cc." },
    hours: "Roughly 08:00-20:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 08:00-20:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Cycle the peninsula between the Mekong and the Nam Khan early for the quiet temples; ride to Kuang Si Falls only if you are a confident rider.", "Wear the helmet - it is the law across the region and it saves lives; insist on one that fits and fasten it.", "Photograph the bike from every side before you ride off and point out existing scratches, so you are not billed for old damage.", "Check the brakes, tyres, lights and horn before leaving, and refuse any bike that feels wrong.", "Do not leave your passport as a deposit - offer a cash deposit or a photocopy instead; passport-for-deposit disputes are a common, costly scam.", "Carry the licence your travel insurance requires - most policies pay out only if you hold the correct category, often an International Driving Permit; ride within your experience."],
    coords: { lat: 19.8845, lng: 102.1348 },
    mapQuery: "bicycle rental Luang Prabang",
    verified: "2026-07",
    sources: [{ org: "ScootScoot - Scooter rental in Luang Prabang", url: "https://scootscoot.app/blog/guides/scooter-rental-luang-prabang" }, { org: "Nomadasaurus - Kuang Si Falls, Luang Prabang", url: "https://www.nomadasaurus.com/kuang-si-falls-luang-prabang-laos/" }, { org: "Wanderlog - Anousay Motorbike Rental (Google Maps hours)", url: "https://wanderlog.com/place/details/5100121/anousay-motorbike-rental" }],
  },
  {
    id: "la-ext-rental-thakhek",
    name: "Motorbike rental, Thakhek (Thakhek Loop)",
    city: "Thakhek",
    country: "la",
    categories: ["rental", "transport"],
    budgetTier: "low",
    blurb: "Thakhek is the start of the famous 3-4 day Thakhek Loop, around 500 km through karst country to the 7km Kong Lor river cave, with a couple of trusted rental shops in the town centre.",
    whyItFits: "For one of Southeast Asia's great motorbike journeys, past caves, lagoons and dramatic limestone scenery.",
    priceRange: { low: 100000, typical: 120000, high: 200000, currency: "LAK", note: "Per day for a semi-automatic; the full loop takes 3-4 days." },
    hours: "Roughly 07:00-20:00 daily; exact hours vary by shop",
    tips: ["Ride the loop counter-clockwise on Highways 12, 1E and 8, with the 42km detour to Kong Lor Cave, and allow at least four days.", "Fuel up whenever you can on the eastern stretch, carry warm and waterproof layers for the highlands, and expect sparse breakdown help.", "Wear the helmet - it is the law across the region and it saves lives; insist on one that fits and fasten it.", "Photograph the bike from every side before you ride off and point out existing scratches, so you are not billed for old damage.", "Check the brakes, tyres, lights and horn before leaving, and refuse any bike that feels wrong.", "Do not leave your passport as a deposit - offer a cash deposit or a photocopy instead; passport-for-deposit disputes are a common, costly scam.", "Carry the licence your travel insurance requires - most policies pay out only if you hold the correct category, often an International Driving Permit; ride within your experience."],
    coords: { lat: 17.411, lng: 104.851 },
    mapQuery: "motorbike rental Thakhek Loop",
    verified: "2026-07",
    sources: [{ org: "Tourism Laos", url: "https://www.tourismlaos.org" }, { org: "Evendo - Wang Wang Motor Rental, Thakhek", url: "https://evendo.com/locations/laos/thakhek/landmark/wang-wang-motor-rental" }, { org: "Evendo - Mad Monkey Motorcycle, Thakhek", url: "https://evendo.com/locations/laos/thakhek/shop/mad-monkey-motorcycle" }]
  },

  // --- Phase 6 content batch: named food & stay for thin overnight hubs (Nong Khiaw, Luang Namtha, Savannakhet, Phonsavan, Pakse) ---
  {
    id: "la-ext-nongkhiaw-deens-indian-food", name: "Deen's Indian Food", city: "Nong Khiaw", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 328, url: "https://www.tripadvisor.com/Restaurant_Review-g1520128-d1550577-Reviews-Deen_s_Indian_Food-Nong_Khiaw_Luang_Prabang_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "low",
    isLocal: false, kidFriendly: true,
    blurb: "A long-running Indian restaurant just south of the Nong Khiaw bridge, run by an owner originally from India who has cooked here for years. Curries, dal, papadams and malai kofta are made fresh to order and served with rice or naan.",
    whyItFits: "A welcome change of cuisine after days of Lao noodle soups, and reliably one of the best-reviewed sit-down meals in the village.",
    priceRange: { low: 20000, typical: 45000, high: 80000, currency: "LAK", note: "Per person for a curry, rice and a drink; sharing a thali plate costs more." },
    hours: "Roughly 07:00-22:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 07:00-22:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Order the malai kofta or a chicken curry with garlic naan — the house specialities.", "Go a little early for dinner in high season, as the small dining room fills up.", "It sits on the main road just south of the bridge, an easy walk from most guesthouses."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Deen's Indian Food Nong Khiaw", coords: { lat: 20.5715, lng: 102.6182 },
    bookHint: "Walk in; no reservations taken.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g1520128-d1550577-Reviews-Deen_s_Indian_Food-Nong_Khiaw_Luang_Prabang_Province.html" }],
  },
  {
    id: "la-ext-nongkhiaw-delilahs-place", name: "Delilah's Place", city: "Nong Khiaw", country: "la",
    categories: ["food", "cafe"], budgetTier: "low",
    isLocal: false, kidFriendly: true,
    blurb: "A long-standing cafe on Nong Khiaw's main street known for a big breakfast menu, homemade cakes and desserts, and the village's only pool table. A relaxed spot to write postcards or watch a film between treks.",
    whyItFits: "The village's go-to all-day cafe for travellers wanting good coffee, baked goods and a comfortable place to linger, distinct from the riverside grill stalls.",
    priceRange: { low: 15000, typical: 35000, high: 60000, currency: "LAK", note: "Per person for a breakfast plate or cake and a coffee; fuller meals cost a little more." },
    hours: "Roughly 07:00-21:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 07:00-21:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["The homemade cakes and desserts are the reason regulars keep coming back.", "Good spot for a proper Western breakfast before an early trek or viewpoint climb.", "The attached rooms make it a useful landmark for meeting up on the main street."],
    scamWarnings: [],
    rating: 3.8, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Delilah's Place Nong Khiaw", coords: { lat: 20.5670, lng: 102.6165 },
    bookHint: "Walk in; no reservations taken.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g1520128-d2520313-Reviews-Delilah_s_Place-Nong_Khiaw_Luang_Prabang_Province.html" }],
  },
  {
    id: "la-ext-nongkhiaw-vongmany", name: "Vongmany", city: "Nong Khiaw", country: "la",
    categories: ["food", "restaurant"], budgetTier: "low",
    isLocal: true, kidFriendly: true,
    blurb: "A family-run restaurant and guesthouse in the village serving straightforward, well-cooked Lao food — laap, stir-fries, soups and rice dishes — praised by travellers as some of the best home-style Lao cooking in Nong Khiaw.",
    whyItFits: "For travellers wanting a genuinely Lao (rather than Western-leaning) sit-down meal cooked by a local family, a useful counterpoint to the village's Indian and Western menus.",
    priceRange: { low: 20000, typical: 40000, high: 70000, currency: "LAK", note: "Per person for a rice dish or soup and a drink." },
    hours: "Roughly 07:00-21:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 07:00-21:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Ask what is fresh that day — the small kitchen cooks to order rather than running a big menu.", "It also rents simple rooms if you want to stay where you eat.", "A good option when the more touristy strip nearer the bridge is full."],
    scamWarnings: [],
    rating: 3.7, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Vongmany Restaurant Nong Khiaw", coords: { lat: 20.5660, lng: 102.6170 },
    bookHint: "Walk in; no reservations needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g1520128-d2065446-Reviews-Vongmany-Nong_Khiaw_Luang_Prabang_Province.html" }],
  },
  {
    id: "la-ext-nongkhiaw-mandala-ou-resort", name: "Mandala Ou Resort", city: "Nong Khiaw", country: "la",
    categories: ["stay", "resort"], budgetTier: "high",
    stayType: "resort", stayDuration: "short", kidFriendly: true,
    amenities: ["riverfront", "restaurant", "garden", "fan-or-air-con", "organic-farm"],
    blurb: "An eco-focused riverside resort about 1 km from the village centre, built from wood and stone bungalows set in landscaped gardens above the Nam Ou. Grows much of its own produce and looks straight across the river to the karst peaks.",
    whyItFits: "Nong Khiaw's top-rated place to stay for travellers wanting a quiet, scenic splurge after a day on the viewpoints, without leaving the village behind entirely.",
    priceRange: { low: 900000, typical: 1500000, high: 2400000, currency: "LAK", note: "Per night for a river-view bungalow; rates vary by season and room category." },
    hours: "Check-in typically from 14:00",
    tips: ["It is a flat 15-minute walk or short tuk-tuk ride from the village centre and bus station.", "Ask about the organic garden and farm-to-table dinner menu.", "Book ahead in the November-February high season, as the resort has few rooms."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Mandala Ou Resort Nong Khiaw", coords: { lat: 20.5696, lng: 102.6107 },
    bookHint: "Book direct through the resort's website or via Booking.com/Agoda ahead of high season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g1520128-d5457346-Reviews-Mandala_Ou_Resort-Nong_Khiaw_Luang_Prabang_Province.html" }],
  },
  {
    id: "la-ext-nongkhiaw-riverside-resort", name: "Nong Kiau Riverside", city: "Nong Khiaw", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 416, url: "https://www.tripadvisor.com/Hotel_Review-g1520128-d1550304-Reviews-Nong_Kiau_Riverside-Nong_Khiaw_Luang_Prabang_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "resort"], budgetTier: "mid",
    stayType: "resort", stayDuration: "short", kidFriendly: true,
    amenities: ["riverfront", "restaurant", "terrace", "fan-or-air-con"],
    blurb: "Individual teak-and-thatch cabins on stilts cantilevered along the Nam Ou at the south end of the village bridge, one of the original riverside lodges in Nong Khiaw and still one of its best-known. Its own restaurant overlooks the water and karst peaks opposite.",
    whyItFits: "A long-established, dependable riverside base right by the bridge — walkable to the viewpoint trailhead and the village centre, with the classic Nong Khiaw river-and-karst view from every cabin.",
    priceRange: { low: 350000, typical: 550000, high: 900000, currency: "LAK", note: "Per night for a standard riverside cabin; larger or premium cabins cost more." },
    hours: "Check-in typically from 13:00",
    tips: ["Ask for a cabin facing directly across the river for the best karst view.", "The on-site restaurant is a pleasant sunset spot even if you are not staying here.", "It sits at the south end of the bridge, an easy walk from the bus stop."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nong Kiau Riverside Nong Khiaw", coords: { lat: 20.5704, lng: 102.6174 },
    bookHint: "Book direct via nongkiau.com or through Booking.com/Agoda, especially in high season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g1520128-d1550304-Reviews-Nong_Kiau_Riverside-Nong_Khiaw_Luang_Prabang_Province.html" }],
  },

  {
    id: "la-ext-luangnamtha-bamboo-lounge", name: "Bamboo Lounge", city: "Luang Namtha", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.2, scale: 5, count: 280, url: "https://www.tripadvisor.com/Restaurant_Review-g424933-d3245866-Reviews-Bamboo_Lounge-Luang_Namtha_Luang_Namtha_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant", "cafe"], budgetTier: "mid",
    isLocal: false, kidFriendly: true,
    blurb: "A social-enterprise restaurant on the main road in central Luang Namtha, serving woodfired pizza, homemade pasta, big breakfasts and real espresso. All-local ethnic-minority staff train here in hospitality and English, and profits fund a books-in-schools programme.",
    whyItFits: "Top-rated in town for travellers wanting reliable Western comfort food and fast wifi between Nam Ha treks, with a concrete community benefit to the bill.",
    priceRange: { low: 40000, typical: 80000, high: 150000, currency: "LAK", note: "Per person for a pizza or pasta and a drink; breakfasts and sandwiches cost less." },
    hours: "Daily roughly 10:00-22:00",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Daily roughly 10:00-22:00), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["The woodfired pizza and cocktails are the standout order.", "Vegan and gluten-free options are clearly marked on the menu.", "It sits on the main road near the town centre, an easy walk from most guesthouses."],
    scamWarnings: [],
    rating: 4.2, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Bamboo Lounge Luang Namtha", coords: { lat: 20.9490, lng: 101.4040 },
    bookHint: "Walk in; no reservations needed outside of large groups.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g424933-d3245866-Reviews-Bamboo_Lounge-Luang_Namtha_Luang_Namtha_Province.html" }],
  },
  {
    id: "la-ext-luangnamtha-zuela-restaurant", name: "Zuela Restaurant", city: "Luang Namtha", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 185, url: "https://www.tripadvisor.com/Restaurant_Review-g424933-d2147303-Reviews-Zuela_Restaurant-Luang_Namtha_Luang_Namtha_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "low",
    isLocal: false, kidFriendly: true,
    blurb: "A long-running backpacker restaurant opposite the night market, open from early morning for a wide breakfast and bakery menu, then a big all-day spread of cheap Lao, Thai and Western dishes such as fried rice, noodles and meat-and-veg curries.",
    whyItFits: "A dependable, low-cost all-rounder in the town centre for trekkers refuelling before or after a Nam Ha Protected Area trip.",
    priceRange: { low: 15000, typical: 35000, high: 60000, currency: "LAK", note: "Per person for a rice or noodle dish; the apple muffins and bakery items are a few thousand kip each." },
    hours: "Daily roughly 06:30-22:00",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Daily roughly 06:30-22:00), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Try the apple muffin and bakery items with breakfast.", "It doubles as a guesthouse and motorbike-rental point if you need either.", "Located directly opposite the night market, an easy central landmark."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Zuela Restaurant Luang Namtha", coords: { lat: 20.9490, lng: 101.4038 },
    bookHint: "Walk in; no reservations needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g424933-d2147303-Reviews-Zuela_Restaurant-Luang_Namtha_Luang_Namtha_Province.html" }],
  },
  {
    id: "la-ext-luangnamtha-zuela-guesthouse", name: "Zuela Guesthouse", city: "Luang Namtha", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 382, url: "https://www.tripadvisor.com/Hotel_Review-g424933-d1405832-Reviews-Zuela_Guesthouse-Luang_Namtha_Luang_Namtha_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "low",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["restaurant", "bicycle-rental", "motorbike-rental", "tour-desk", "wifi", "fan-or-air-con"],
    blurb: "A well-known budget guesthouse directly across from the Luang Namtha night market, with simple clean rooms, an on-site restaurant and its own bicycle and motorbike rental and trekking desk.",
    whyItFits: "A reliable, centrally located budget base for organising Nam Ha treks, bike hire and onward transport, all from one compound.",
    priceRange: { low: 100000, typical: 180000, high: 350000, currency: "LAK", note: "Per night for a simple fan or air-con room; prices rise a little in high season." },
    hours: "Check-in typically from 13:00",
    tips: ["Book direct rather than through an agency for the best rate.", "Staff can arrange bicycle, motorbike hire and treks on site.", "Being right across from the night market makes it an easy evening food stop."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Zuela Guesthouse Luang Namtha", coords: { lat: 20.9491, lng: 101.4036 },
    bookHint: "Book direct by phone/Facebook, or via Booking.com/Agoda.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g424933-d1405832-Reviews-Zuela_Guesthouse-Luang_Namtha_Luang_Namtha_Province.html" }],
  },
  {
    id: "la-ext-luangnamtha-boat-landing", name: "The Boat Landing Guest House", city: "Luang Namtha", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 95, url: "https://www.tripadvisor.com/Hotel_Review-g424933-d325837-Reviews-The_Boat_Landing_Guest_House-Luang_Namtha_Luang_Namtha_Province.html", asOf: "2026-07" },
    ],
    access: { stepFree: "no", note: "Bamboo bungalows are raised on stilts with wooden steps, and several reviews note traditional squat toilets rather than Western fixtures; not step-free." },
    categories: ["stay", "guesthouse"], budgetTier: "mid",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["riverfront", "restaurant", "garden", "front-desk"],
    blurb: "A pioneering eco-lodge on the banks of the Nam Tha river about 6-7 km south of town near the airport, run with the local Kalom family and long known for its restaurant of authentic northern Lao dishes rarely found on tourist menus. Bamboo bungalows are simple but full of river-view character.",
    whyItFits: "For travellers who want to swap the town centre for a genuinely local riverside setting and one of the region's most respected sustainable-tourism restaurants.",
    priceRange: { low: 350000, typical: 550000, high: 900000, currency: "LAK", note: "Per night for a bamboo river-view bungalow; older or garden-facing rooms cost less." },
    hours: "Check-in typically from 14:00",
    tips: ["The restaurant is worth the trip even without staying, for genuinely local Lao dishes cooked by the Kalom family.", "It is a few kilometres from town, so arrange a tuk-tuk or your own transport.", "Expect a simpler, more rustic style than in-town guesthouses — bring an open mind about traditional bathrooms."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "The Boat Landing Guest House Luang Namtha", coords: { lat: 20.8850, lng: 101.4050 },
    bookHint: "Book direct by phone/email or via Booking.com/Agoda ahead of arrival, since it is out of town.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g424933-d325837-Reviews-The_Boat_Landing_Guest_House-Luang_Namtha_Luang_Namtha_Province.html" }],
  },
  {
    id: "la-ext-luangnamtha-thoulasith-guesthouse", name: "Thoulasith Guesthouse", city: "Luang Namtha", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 183, url: "https://www.tripadvisor.com/Hotel_Review-g424933-d1748985-Reviews-Thoulasith_Guesthouse-Luang_Namtha_Luang_Namtha_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "low",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["wifi", "fan-or-air-con", "front-desk", "convenience-store"],
    blurb: "A quiet, well-located budget guesthouse in central Luang Namtha with light, clean rooms, TVs, private bathrooms and a choice of fan or air-con — a straightforward base for exploring the town and arranging Nam Ha treks.",
    whyItFits: "A dependable, centrally placed budget option for travellers who want simple, comfortable rooms without the price step-up of the resort-style stays.",
    priceRange: { low: 90000, typical: 160000, high: 280000, currency: "LAK", note: "Per night for a fan or air-con double room." },
    hours: "Check-in typically from 13:00",
    tips: ["Rooms with air-con cost a little more and are worth it in the hot season.", "Central location makes it an easy walk to the night market and bus station.", "Ask staff for advice on trekking agencies, as they know the town well."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Thoulasith Guesthouse Luang Namtha", coords: { lat: 20.9500, lng: 101.4010 },
    bookHint: "Book via Booking.com/Agoda, or walk in outside peak season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g424933-d1748985-Reviews-Thoulasith_Guesthouse-Luang_Namtha_Luang_Namtha_Province.html" }],
  },

  {
    id: "la-ext-savannakhet-lao-deam", name: "Savan Lao Deam", city: "Savannakhet", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 25, url: "https://www.tripadvisor.com/Restaurant_Review-g811038-d1379185-Reviews-Savan_Lao_Deam-Savannakhet_Savannakhet_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "mid",
    isLocal: true, kidFriendly: true,
    blurb: "A large open-sided restaurant built out over the Mekong a couple of kilometres north of central Savannakhet, serving Lao and Thai dishes to a view straight across the river to Thailand. Popular for a sunset dinner with a mango shake or a cold Beerlao.",
    whyItFits: "The most scenic sit-down dinner in Savannakhet, and a natural way to make use of the town's quiet riverfront setting.",
    priceRange: { low: 30000, typical: 60000, high: 120000, currency: "LAK", note: "Per person for a main dish and a drink; sharing several dishes costs more." },
    hours: "Roughly 10:00-22:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 10:00-22:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Time your visit for sunset over the Mekong.", "It is a couple of kilometres north of the centre, so take a tuk-tuk or rented bike.", "Order a Mekong fish dish if available — a house strength."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Savan Lao Deam restaurant Savannakhet", coords: { lat: 16.5750, lng: 104.7460 },
    bookHint: "Walk in, or ask your guesthouse to arrange a tuk-tuk; no advance booking needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g811038-d1379185-Reviews-Savan_Lao_Deam-Savannakhet_Savannakhet_Province.html" }],
  },
  {
    id: "la-ext-savannakhet-lao-house-restaurant", name: "Lao House Restaurant", city: "Savannakhet", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.9, scale: 5, count: 15, url: "https://www.tripadvisor.com/Restaurant_Review-g811038-d7929629-Reviews-Lao_House_Restaurant-Savannakhet_Savannakhet_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "low",
    isLocal: true, kidFriendly: true,
    blurb: "A central Savannakhet restaurant on Road No. 9 serving mostly Lao dishes alongside some Thai and Vietnamese standards — a straightforward, unpretentious sit-down meal within walking distance of the old French quarter.",
    whyItFits: "A convenient, centrally located dinner option for travellers based in the old town near the museums and riverfront.",
    priceRange: { low: 25000, typical: 45000, high: 80000, currency: "LAK", note: "Per person for a rice or noodle dish and a drink." },
    hours: "Roughly 08:00-21:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 08:00-21:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["It is an easy walk from the Dinosaur Museum and the old French quarter.", "Ask staff for the Lao specialities rather than the more generic Thai/Vietnamese dishes.", "Good option for a quiet, unhurried dinner away from the riverfront crowd."],
    scamWarnings: [],
    rating: 3.9, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Lao House Restaurant Savannakhet", coords: { lat: 16.5636, lng: 104.7503 },
    bookHint: "Walk in; no reservations needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g811038-d7929629-Reviews-Lao_House_Restaurant-Savannakhet_Savannakhet_Province.html" }],
  },
  {
    id: "la-ext-savannakhet-savan-resorts", name: "Savan Resorts", city: "Savannakhet", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 122, url: "https://www.tripadvisor.com/Hotel_Review-g811038-d1492807-Reviews-Savan_Resorts-Savannakhet_Savannakhet_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "resort", "hotel"], budgetTier: "high",
    stayType: "resort", stayDuration: "short", kidFriendly: true,
    amenities: ["restaurant", "casino", "pool", "air-con", "wifi", "entertainment"],
    blurb: "A large lifestyle resort and casino complex on the edge of Savannakhet with 400-plus rooms, mixed Lane Xang and southern-Lao-inspired architecture, and an in-house cafe serving Lao, Indian, Mexican and American food at reasonable prices.",
    whyItFits: "The most comfortable, full-facility stay in the Savannakhet area for travellers wanting a resort-style room rather than a simple guesthouse, including for a visa-run overnight.",
    priceRange: { low: 950000, typical: 1300000, high: 2000000, currency: "LAK", note: "Per night for a standard room; rates vary with promotions and season." },
    hours: "Check-in typically from 14:00",
    tips: ["It sits on the edge of town, so factor in a short tuk-tuk or taxi ride to the old French quarter.", "The casino draws a mixed crowd of visa-run visitors and regional gamblers, if that matters to you.", "Book directly or through a major booking site for the best promotional rate."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Savan Resorts Savannakhet", coords: { lat: 16.6125, lng: 104.7756 },
    bookHint: "Book via the resort's website or Booking.com/Agoda.", verified: "2026-08",
    sources: [{ org: "Savan Resorts (official)", url: "https://www.savanresorts.com/" }, { org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g811038-d1492807-Reviews-Savan_Resorts-Savannakhet_Savannakhet_Province.html" }],
  },
  {
    id: "la-ext-savannakhet-leena-guesthouse", name: "Leena Guesthouse", city: "Savannakhet", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 108, url: "https://www.tripadvisor.com/Hotel_Review-g811038-d1960991-Reviews-Leena_Guesthouse-Savannakhet_Savannakhet_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "low",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["air-con", "hot-water", "bicycle-rental", "laundry", "wifi", "tour-desk"],
    blurb: "A family-run budget guesthouse in central Savannakhet with air-conditioned rooms, hot showers, bicycle rental and a helpful, English-speaking owner used to arranging onward travel and dining tips.",
    whyItFits: "A straightforward, well-located budget base for travellers overnighting in Savannakhet en route between Vientiane and southern Laos.",
    priceRange: { low: 90000, typical: 160000, high: 300000, currency: "LAK", note: "Per night for a fan or air-con double room." },
    hours: "Check-in typically from 13:00",
    tips: ["Hire a bicycle here to reach That Ing Hang or the riverfront.", "The owner can help plan onward bus connections south to Pakse or north to Vientiane.", "Ask for a room away from the street if noise is a concern."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Leena Guesthouse Savannakhet", coords: { lat: 16.5604, lng: 104.7527 },
    bookHint: "Book via Booking.com/Agoda, or walk in outside peak season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g811038-d1960991-Reviews-Leena_Guesthouse-Savannakhet_Savannakhet_Province.html" }],
  },
  {
    id: "la-ext-savannakhet-souannavong-guesthouse", name: "Souannavong Guesthouse", city: "Savannakhet", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 43, url: "https://www.tripadvisor.com/Hotel_Review-g811038-d4555571-Reviews-Souannavong_Guesthouse-Savannakhet_Savannakhet_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "low",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["air-con", "hot-water", "wifi", "restaurant"],
    blurb: "A small, friendly guesthouse on Saenna Road in central Savannakhet, run by an owner who speaks English, French and Lao/Thai and is known for going out of her way with directions and dining recommendations.",
    whyItFits: "A dependable, well-located budget option with a genuinely helpful host, for travellers who value local advice over resort facilities.",
    priceRange: { low: 80000, typical: 140000, high: 260000, currency: "LAK", note: "Per night for a simple air-con room." },
    hours: "Check-in typically from 13:00",
    tips: ["Ask the owner for restaurant and transport recommendations — reviewers specifically praise this.", "Rooms are basic, so this suits travellers prioritising location and hospitality over comfort.", "Central Saenna Road location is an easy walk to the old quarter."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Souannavong Guesthouse Savannakhet", coords: { lat: 16.5610, lng: 104.7520 },
    bookHint: "Book via Booking.com/Agoda, or walk in outside peak season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g811038-d4555571-Reviews-Souannavong_Guesthouse-Savannakhet_Savannakhet_Province.html" }],
  },

  {
    id: "la-ext-phonsavan-nisha-restaurant", name: "Nisha Restaurant", city: "Phonsavan", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.1, scale: 5, count: 186, url: "https://www.tripadvisor.com/Restaurant_Review-g612364-d1167059-Reviews-Nisha_Restaurant-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "low",
    isLocal: false, kidFriendly: true,
    blurb: "A long-running Indian restaurant on Route 7 in Phonsavan, run by an Indian owner who has lived in Laos for two decades. Serves curries, dal and fresh-baked bread, and is the only halal option in town, within walking distance of the market and bus station.",
    whyItFits: "A reliable, well-priced change of cuisine between Plain of Jars visits, and one of the most consistently reviewed restaurants in Phonsavan.",
    priceRange: { low: 18000, typical: 30000, high: 55000, currency: "LAK", note: "Per person for a curry and rice or naan; vegetarian dishes cost less than meat ones." },
    hours: "Roughly 07:00-21:30 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 07:00-21:30 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Order breakfast the night before if you have an early onward bus — the owner will pack it for you.", "It is the only halal restaurant in Phonsavan.", "Located on Route 7, an easy walk from the market and most guesthouses."],
    scamWarnings: [],
    rating: 4.1, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nisha Restaurant Phonsavan", coords: { lat: 19.4501, lng: 103.2201 },
    bookHint: "Walk in; no reservations needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g612364-d1167059-Reviews-Nisha_Restaurant-Phonsavan_Xiangkhouang_Province.html" }],
  },
  {
    id: "la-ext-phonsavan-bamboozle", name: "Bamboozle Restaurant & Bar", city: "Phonsavan", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 261, url: "https://www.tripadvisor.com/Restaurant_Review-g612364-d2452059-Reviews-Bamboozle_Restaurant_Bar-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "mid",
    isLocal: false, kidFriendly: true,
    blurb: "A bamboo-themed restaurant and bar in Phonsavan popular with both travellers and locals, serving homemade pizzas, burgers, tofu laap and a wider international-and-Asian menu alongside a good drinks list.",
    whyItFits: "The most sociable place in Phonsavan for an evening meal or a drink, with a broader international menu than the town's other options.",
    priceRange: { low: 40000, typical: 80000, high: 150000, currency: "LAK", note: "Per person for a pizza or burger and a drink." },
    hours: "Roughly 11:00-22:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 11:00-22:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["The 12-inch homemade pizzas and burgers are the standout order.", "Good place to meet other travellers before or after a Plain of Jars day tour.", "Service can be slow at busy times — order early if you have a bus to catch."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Bamboozle Restaurant Bar Phonsavan", coords: { lat: 19.4570, lng: 103.2150 },
    bookHint: "Walk in; no reservations needed.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g612364-d2452059-Reviews-Bamboozle_Restaurant_Bar-Phonsavan_Xiangkhouang_Province.html" }],
  },
  {
    id: "la-ext-phonsavan-kongkeo-guesthouse", name: "Kong Keo Guesthouse & Tours", city: "Phonsavan", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 133, url: "https://www.tripadvisor.com/Hotel_Review-g612364-d2006245-Reviews-Kong_Keo_Guesthouse_Tours-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "low",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["tour-desk", "hot-water", "campfire", "restaurant"],
    blurb: "A Phonsavan institution down a lane near the market and bus station, long directed by Mr Kong himself, who guides the guesthouse's own Plain of Jars and war-history tours and gathers guests around an evening fireplace to talk Lao history.",
    whyItFits: "For travellers who want the guided-tour-plus-guesthouse combination in one place, with the owner's deep local knowledge as the main draw.",
    priceRange: { low: 100000, typical: 180000, high: 320000, currency: "LAK", note: "Per night for a basic room with private bathroom; tours are booked and paid separately." },
    hours: "Check-in typically from 13:00",
    tips: ["Book the guesthouse's own Plain of Jars tour directly with Mr Kong for the local-history angle.", "Join the evening fireplace gathering — it is part of the guesthouse's character.", "Rooms are basic; this is a stay for the tours and atmosphere rather than luxury."],
    scamWarnings: ["Confirm the exact tour itinerary and group size before paying, as some tours run only once a minimum group size is reached."],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Kong Keo Guesthouse Phonsavan", coords: { lat: 19.4509, lng: 103.2214 },
    bookHint: "Walk in, or book via Booking.com/Agoda ahead of high season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g612364-d2006245-Reviews-Kong_Keo_Guesthouse_Tours-Phonsavan_Xiangkhouang_Province.html" }],
  },
  {
    id: "la-ext-phonsavan-maly-hotel", name: "Maly Hotel", city: "Phonsavan", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 51, url: "https://www.tripadvisor.com/Hotel_Review-g612364-d504488-Reviews-Maly_Hotel-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "hotel"], budgetTier: "mid",
    stayType: "hotel", stayDuration: "short", kidFriendly: true,
    amenities: ["wifi", "air-con", "restaurant", "breakfast-included"],
    blurb: "An established Phonsavan hotel with large, if dated, rooms, reverse-cycle air conditioning and free wifi, set a little away from the town centre. Breakfast is included in the room rate.",
    whyItFits: "A step up in room size from the budget guesthouses for travellers who want more space and don't mind an older building.",
    priceRange: { low: 400000, typical: 550000, high: 800000, currency: "LAK", note: "Per night for a standard double room, breakfast included." },
    hours: "Check-in typically from 14:00",
    tips: ["Rooms are large but dated — check a couple before settling in if you can.", "It is some distance from the main tourist strip, so factor in a short tuk-tuk ride.", "Breakfast is basic; supplement with a stop at a market stall or cafe in town."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Maly Hotel Phonsavan", coords: { lat: 19.4600, lng: 103.2100 },
    bookHint: "Book via Booking.com/Agoda, or call ahead directly.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g612364-d504488-Reviews-Maly_Hotel-Phonsavan_Xiangkhouang_Province.html" }],
  },
  {
    id: "la-ext-phonsavan-vansana-plain-of-jars", name: "Vansana Plain of Jars Hotel", city: "Phonsavan", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 347, url: "https://www.tripadvisor.com/Hotel_Review-g612364-d951022-Reviews-Vansana_Plain_of_Jars_Hotel-Phonsavan_Xiangkhouang_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "hotel"], budgetTier: "mid",
    stayType: "hotel", stayDuration: "short", kidFriendly: true,
    amenities: ["wifi", "air-con", "restaurant", "bar"],
    blurb: "A mid-range hotel on the edge of Phonsavan built in a traditional style, with straightforward air-conditioned rooms and an in-house restaurant and bar, one of the larger and longer-established hotels serving the Plain of Jars trade.",
    whyItFits: "A dependable mid-range option with more hotel-style facilities than the town's guesthouses, useful for groups or families visiting the Plain of Jars.",
    priceRange: { low: 550000, typical: 800000, high: 1200000, currency: "LAK", note: "Per night for a standard double room." },
    hours: "Check-in typically from 14:00",
    tips: ["It sits a little out from the town centre, so confirm transfer options when booking.", "The restaurant and bar are convenient if you would rather not go back into town for dinner.", "Book ahead in the dry season (roughly November-March), the region's high season."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Vansana Plain of Jars Hotel Phonsavan", coords: { lat: 19.4550, lng: 103.2050 },
    bookHint: "Book via Booking.com/Agoda or the hotel's own booking channels.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g612364-d951022-Reviews-Vansana_Plain_of_Jars_Hotel-Phonsavan_Xiangkhouang_Province.html" }],
  },

  {
    id: "la-ext-pakse-dok-mai-lao-caffe", name: "Dok Mai Lao Caffe Restaurant", city: "Pakse", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.7, scale: 5, count: 388, url: "https://www.tripadvisor.com/Restaurant_Review-g670161-d4185848-Reviews-Dok_Mai_Lao_Caffe_Restaurant-Pakse_Champasak_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant", "cafe"], budgetTier: "mid",
    isLocal: false, kidFriendly: true,
    blurb: "Pakse's top-rated restaurant, a genuinely Italian kitchen on a quiet central street with a hidden garden dining area out back. An Italian chef makes crisp woodfired pizza and fresh pasta with imported Italian cheese, a surprising find in southern Laos.",
    whyItFits: "The best-reviewed restaurant in Pakse and a favourite pre- or post-Bolaven Loop treat for travellers craving proper Italian cooking.",
    priceRange: { low: 60000, typical: 100000, high: 180000, currency: "LAK", note: "Per person for a pizza or pasta dish and a drink." },
    hours: "Roughly 11:00-22:00 daily",
    afterDark: { openAfterDark: true, note: "From this entry's own listed hours (Roughly 11:00-22:00 daily), which run past typical dusk in the region (about 17:45-18:45 by season). Lighting is not recorded." },
    tips: ["Ask to be seated in the garden out back — most of the atmosphere is there rather than at the street-front tables.", "The pizza and homemade pasta are the reason it is ranked #1 in town.", "It is walkable from most central Pakse guesthouses and the market."],
    scamWarnings: [],
    rating: 4.7, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Dok Mai Lao Caffe Restaurant Pakse", coords: { lat: 15.1213, lng: 105.8019 },
    bookHint: "Walk in; reservations helpful for larger groups in high season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g670161-d4185848-Reviews-Dok_Mai_Lao_Caffe_Restaurant-Pakse_Champasak_Province.html" }],
  },
  {
    id: "la-ext-pakse-le-panorama", name: "Le Panorama Rooftop Restaurant", city: "Pakse", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 323, url: "https://www.tripadvisor.com/Restaurant_Review-g670161-d2623608-Reviews-Le_Panorama-Pakse_Champasak_Province.html", asOf: "2026-07" },
    ],
    categories: ["food", "restaurant"], budgetTier: "mid",
    isLocal: false, kidFriendly: true,
    blurb: "The 7th-floor rooftop restaurant of the Pakse Hotel, with a wraparound view over the city, the Mekong and the surrounding mountains. Serves Lao, Western and fusion dishes plus good pizza, with a daily happy hour on drinks.",
    whyItFits: "The best sunset view over Pakse of any restaurant in town, a natural spot for a final evening before or after the Bolaven Loop.",
    priceRange: { low: 60000, typical: 120000, high: 220000, currency: "LAK", note: "Per person for a main course and a drink; happy hour (17:00-18:00) takes 20% off drinks." },
    hours: "Daily from about 16:30; happy hour 17:00-18:00",
    tips: ["Arrive for sunset and stay for the happy hour on drinks.", "The pizza is a reliable order alongside the Lao and fusion mains.", "It is on the 7th floor of the Pakse Hotel in the town centre — take the lift up."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Le Panorama Rooftop Restaurant Pakse Hotel", coords: { lat: 15.1198, lng: 105.7987 },
    bookHint: "Walk in, or call the Pakse Hotel ahead for a table at sunset.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g670161-d2623608-Reviews-Le_Panorama-Pakse_Champasak_Province.html" }],
  },
  {
    id: "la-ext-pakse-residence-sisouk", name: "Residence Sisouk", city: "Pakse", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.3, scale: 5, count: 366, url: "https://www.tripadvisor.com/Hotel_Review-g670161-d1953906-Reviews-Residence_Sisouk-Pakse_Champasak_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "hotel"], budgetTier: "high",
    stayType: "hotel", stayDuration: "short", kidFriendly: true,
    amenities: ["restaurant", "wifi", "air-con", "colonial-architecture"],
    blurb: "A small boutique hotel in a restored colonial building in Pakse's old French quarter, with hardwood floors and staircases, tastefully furnished rooms and a ground-floor cafe-restaurant. Widely regarded as the best small hotel in town.",
    whyItFits: "Pakse's top-rated boutique stay, for travellers wanting colonial-era character and genuine hospitality over a big chain hotel.",
    priceRange: { low: 650000, typical: 900000, high: 1400000, currency: "LAK", note: "Per night for a standard room; larger suites cost more." },
    hours: "Check-in typically from 14:00",
    tips: ["It is a short walk from the bus station and Wat Luang, in the old French quarter.", "Book ahead — the hotel has few rooms and fills quickly in high season.", "The ground-floor cafe-restaurant is worth a stop even if you stay elsewhere."],
    scamWarnings: [],
    rating: 4.3, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Residence Sisouk Pakse", coords: { lat: 15.1195, lng: 105.7973 },
    bookHint: "Book direct via residence-sisouk.com or through Booking.com/Agoda well ahead of high season.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g670161-d1953906-Reviews-Residence_Sisouk-Pakse_Champasak_Province.html" }],
  },
  {
    id: "la-ext-pakse-xuanmai-garden-resort", name: "Xuanmai Garden Resort", city: "Pakse", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 4.0, scale: 5, count: 56, url: "https://www.tripadvisor.com/Hotel_Review-g670161-d11869336-Reviews-Xuanmai_Garden_Resort-Pakse_Champasak_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "guesthouse"], budgetTier: "mid",
    stayType: "guesthouse", stayDuration: "short", kidFriendly: true,
    amenities: ["garden", "wifi", "parking", "restaurant"],
    blurb: "A quiet garden guesthouse a few kilometres from central Pakse, with large, clean rooms around a leafy compound run by an especially attentive owner who helps with bus tickets, tours and questions.",
    whyItFits: "A relaxed, good-value alternative to the town-centre cluster for travellers who don't mind a short motorbike or tuk-tuk ride in for meals and the market.",
    priceRange: { low: 300000, typical: 450000, high: 650000, currency: "LAK", note: "Per night for a garden room; credit cards are not accepted, so bring cash." },
    hours: "Check-in typically from 13:00",
    tips: ["It sits about 4 km from the centre, so renting a motorbike or arranging a tuk-tuk is worthwhile.", "Cash only — there is no card payment on site.", "Ask the owner for help with onward bus tickets and Bolaven tour planning."],
    scamWarnings: [],
    rating: 4.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Xuanmai Garden Resort Pakse", coords: { lat: 15.1182, lng: 105.8485 },
    bookHint: "Book via Booking.com/Agoda, or call ahead directly.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g670161-d11869336-Reviews-Xuanmai_Garden_Resort-Pakse_Champasak_Province.html" }],
  },
  {
    id: "la-ext-pakse-champasak-grand-hotel", name: "Champasak Grand Hotel", city: "Pakse", country: "la",
    externalRatings: [
      { site: "Tripadvisor", score: 3.0, scale: 5, count: 301, url: "https://www.tripadvisor.com/Hotel_Review-g670161-d1206679-Reviews-Champasak_Grand_Hotel-Pakse_Champasak_Province.html", asOf: "2026-07" },
    ],
    categories: ["stay", "hotel"], budgetTier: "mid",
    stayType: "hotel", stayDuration: "short", kidFriendly: true,
    amenities: ["pool", "restaurant", "gym", "wifi", "air-con", "riverfront"],
    blurb: "The largest hotel in Pakse, a 215-room riverfront property near the Lao-Nippon Bridge with views over the Mekong, three restaurants, a pool and a fitness centre — a full-facility business hotel rather than a boutique stay.",
    whyItFits: "For travellers wanting hotel-standard facilities (pool, gym, multiple restaurants) and Mekong views, at a larger scale than Pakse's guesthouses and small hotels.",
    priceRange: { low: 850000, typical: 1100000, high: 1600000, currency: "LAK", note: "Per night for a standard river-view room; rates vary with promotions." },
    hours: "Check-in typically from 14:00",
    tips: ["Ask for a room facing the Mekong for the view.", "It is a little out from the old French-quarter guesthouse cluster, so factor in a short tuk-tuk to the centre.", "The pool and gym are useful if you want downtime between Bolaven Loop days."],
    scamWarnings: [],
    rating: 3.0, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Champasak Grand Hotel Pakse", coords: { lat: 15.1320, lng: 105.7950 },
    bookHint: "Book via Booking.com/Agoda or the hotel's own website.", verified: "2026-08",
    sources: [{ org: "Tripadvisor", url: "https://www.tripadvisor.com/Hotel_Review-g670161-d1206679-Reviews-Champasak_Grand_Hotel-Pakse_Champasak_Province.html" }],
  },
  // Task #142 "do it all" pass, continued: Laos (7 towns), same combined "money, health &
  // connectivity" card shape as the Cambodia block just shipped, one card per town.
  // Country-wide facts (ATM fees, Unitel/Lao Telecom SIM pricing, the Kip's non-
  // convertibility) hold across all 7; only the named hospital/clinic is genuinely
  // town-specific. Caught one bad source this pass: a search for Nong Khiaw's nearest
  // hospital returned "cross into Thailand at Nong Khai/Udon Thani" - geographically
  // wrong, since Nong Khai is near VIENTIANE, hundreds of km from Nong Khiaw's actual
  // location in Luang Prabang province. Discarded that claim and used the correct,
  // already-sourced fact instead (Luang Prabang is the real regional hospital hub) -
  // same "don't trust a source that fails a basic sanity check" discipline as Run 10's
  // rating catch, just applied to a geography claim instead of arithmetic.
  {
    id: "la-ext-vientiane-practical", name: "Vientiane practical: money, health & connectivity", city: "Vientiane", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "The Lao Kip (LAK) is the working currency and cannot be exchanged outside Laos, so budget to spend or reconvert any large surplus before leaving. BCEL ATMs are the most reliable and widespread; foreign cards pay roughly 20,000-40,000 LAK per withdrawal (some banks add a further 2-4%), with daily limits typically 1-2 million LAK (up to 3 million at BFL) - no fee-free ATM exists. Unitel is the largest, most reliable network for a tourist SIM (from about 9-31 USD-equivalent for a data package); Lao Telecom is the alternative. For health, Mahosot, Setthathirat and Mittaphab hospitals plus the newer Alliance International Medical Centre give the capital genuinely better options than anywhere else in the country.",
    whyItFits: "The orientation card for money, connectivity and health in the capital - the one city in Laos where 'go to a real hospital' doesn't mean leaving town.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; Alliance International Medical Centre and the main hospitals run daytime hours with emergency departments available around the clock.",
    tips: ["Use a BCEL ATM where possible - the most reliable and widely distributed network for foreign cards.", "Don't leave Laos with a large stash of unspent Kip - it is a non-convertible currency and cannot be exchanged once you're across the border.", "Alliance International Medical Centre is the newest, most modern option with English-speaking staff if choosing where to go matters to you.", "Hospitals in Laos generally require a cash deposit before treatment begins - keep this in mind for anything beyond routine care."],
    scamWarnings: ["No ATM in Laos is fee-free for foreign cards - treat any claim otherwise with suspicion."],
    mapQuery: "Alliance International Medical Centre Vientiane", coords: { lat: 17.9757, lng: 102.6331 },
    bookHint: "No booking for ATMs/SIM; hospitals take emergency walk-ins and phone-ahead scheduled visits.", verified: "2026-08",
    sources: [{ org: "ASocialNomad — Laos ATM Fees 2026", url: "https://asocialnomad.com/laos/laos-costs-money/" }, { org: "Asian Nomad Hub — Laos SIM Cards & eSIMs 2026", url: "https://asiannomadhub.com/blog/laos-sim-cards-esims-2026-guide" }, { org: "Inside Laos — Hospitals in Vientiane", url: "https://inside-laos.com/vientiane/healthcare/hospitals/" }],
  },
  {
    id: "la-ext-luangprabang-practical", name: "Luang Prabang practical: money, health & connectivity", city: "Luang Prabang", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos (roughly 20,000-40,000 LAK per foreign-card withdrawal), with Unitel and Lao Telecom SIM counters around the old town. Luang Prabang Provincial Hospital on Route 13 north of town runs a 24-hour emergency room with X-ray and blood-lab facilities; the private Lao-Viet Friendship Clinic offers faster service and English-speaking doctors for less urgent needs. As the country's main tourist hub outside Vientiane, this is one of the better-equipped towns in Laos medically, though still a step below the capital.",
    whyItFits: "The orientation card for money, connectivity and health in the country's most-visited town outside the capital.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; Luang Prabang Provincial Hospital runs a 24-hour emergency room (071-212-049); Lao-Viet Friendship Clinic keeps standard daytime clinic hours.",
    tips: ["Luang Prabang Provincial Hospital's emergency room (071-212-049) is the standard call for anything urgent.", "The private Lao-Viet Friendship Clinic is the faster, English-speaking option for non-emergency care.", "Bring or withdraw enough Kip here before heading onward to smaller towns like Nong Khiaw, which have fewer ATMs.", "Hospitals in Laos generally require a cash deposit before treatment - budget for this even with insurance."],
    scamWarnings: [],
    mapQuery: "Luang Prabang Provincial Hospital", coords: { lat: 19.8845, lng: 102.1348 },
    bookHint: "No booking for ATMs/SIM; the hospital ER and Lao-Viet Friendship Clinic both take walk-ins.", verified: "2026-08",
    sources: [{ org: "Inside Laos — Hospitals in Luang Prabang", url: "https://inside-laos.com/luang-prabang/healthcare/hospitals/" }, { org: "Trails of Indochina — Laos Medical Facilities", url: "https://www.trailsofindochina.com/wp-content/uploads/2019/02/Laos_MEDICAL-FACILITIES.pdf" }],
  },
  {
    id: "la-ext-vangvieng-practical", name: "Vang Vieng practical: money, health & connectivity", city: "Vang Vieng", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos, with Unitel and Lao Telecom SIM counters along the main tourist strip. Vang Vieng District Hospital (+856 23 511 019) is a small facility that handles typical issues - stomach problems, broken bones, flu - competently, alongside the private Thang Long Vang Vieng International Clinic, but serious or complex cases need transfer to Vientiane, about 3-4 hours south by road.",
    whyItFits: "The orientation card for a town whose adventure-tourism activities (tubing, kayaking, ziplining) mean minor injuries are common, but real trauma care means Vientiane.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; Vang Vieng District Hospital and Thang Long International Clinic keep standard hours with emergency care available.",
    tips: ["Vang Vieng District Hospital (+856 23 511 019) handles common injuries and illness well - it's the right first call for anything short of a serious trauma.", "Thang Long Vang Vieng International Clinic is the private alternative many tourists use.", "For serious injuries from tubing, kayaking or ziplining accidents, transfer to Vientiane (3-4 hours by road) is the realistic next step - travel insurance with evacuation cover matters here specifically.", "Confirm your insurance covers adventure-activity injuries before doing anything higher-risk here - this is a genuinely common gap in standard policies."],
    scamWarnings: [],
    mapQuery: "Vang Vieng District Hospital", coords: { lat: 18.9237, lng: 102.4470 },
    bookHint: "No booking for ATMs/SIM; the district hospital and Thang Long clinic both take walk-ins.", verified: "2026-08",
    sources: [{ org: "Inside Laos — Healthcare in Vang Vieng", url: "https://inside-laos.com/vang-vieng/healthcare/" }, { org: "SafetyWing — Thang Long Vang Vieng International Clinic", url: "https://safetywing.com/nomad-care-map/laos/vang-vieng_vientiane/thang-long-vang-vieng-international-clinic" }],
  },
  {
    id: "la-ext-pakse-practical", name: "Pakse practical: money, health & connectivity", city: "Pakse", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos, with Unitel and Lao Telecom SIM counters around the old French-quarter guesthouse cluster. Champasak Provincial Hospital is the main public facility for southern Laos but sits below Western standards; the adjoining International Poly Clinic (also known as Pakse International Clinic) is the region's leading private option, with English-speaking staff, X-ray and lab testing, and modern facilities - the standard recommendation for tourists over the public hospital.",
    whyItFits: "The orientation card for the southern gateway town, and the honest steer toward the private clinic over the public hospital for anything beyond a minor complaint.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; International Poly Clinic keeps standard daytime clinic hours with emergency capability.",
    tips: ["Head to the International Poly Clinic (Pakse International Clinic), not the public Champasak Provincial Hospital, for anything beyond a minor complaint - it is the standard advice from travellers and expats alike.", "Bring a passport photocopy if you do need to use Champasak Provincial Hospital.", "Pakse is the usual base before the Bolaven Plateau loop - sort cash and a SIM here before heading out, since coverage and ATMs thin out on the loop itself."],
    scamWarnings: [],
    mapQuery: "International Poly Clinic Pakse", coords: { lat: 15.1202, lng: 105.7820 },
    bookHint: "No booking for ATMs/SIM; International Poly Clinic takes walk-ins.", verified: "2026-08",
    sources: [{ org: "Wanderlog — Champasak Provincial Hospital, Pakse", url: "https://wanderlog.com/place/details/5763875/champasak-provincial-hospital" }, { org: "SafetyWing — Best Doctors and Hospitals in Pakse", url: "https://safetywing.com/nomad-care-map/laos/pakse_champasak-province" }],
  },
  {
    id: "la-ext-savannakhet-practical", name: "Savannakhet practical: money, health & connectivity", city: "Savannakhet", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos, with Unitel and Lao Telecom SIM counters around the city centre. Savannakhet Provincial Hospital (Ban Thahae) runs a 24-hour emergency department with a broad range of services, including ICU and orthopedic surgery, but foreigners are generally steered toward private care for anything serious - Dr Sisouphanh Clinic in the city centre is the commonly recommended private option, alongside Savannakhet-International Hospital for specialised needs like dialysis.",
    whyItFits: "The orientation card for a Mekong-border town that has real public hospital infrastructure, but where private care is still the recommended route for visitors.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; Savannakhet Provincial Hospital's outpatient department runs Mon-Fri 08:00-12:00 and 13:30-16:30, with 24-hour emergency response separately.",
    tips: ["Dr Sisouphanh Clinic (city centre, private) is the commonly recommended stop for visitors over the public hospital for non-emergency care.", "Savannakhet Provincial Hospital's emergency department and ambulance service run 24 hours, separate from its Mon-Fri outpatient hours.", "Savannakhet sits on a Mekong crossing to Thailand - if care needs exceed what's available locally, Mukdahan across the river or onward to a larger Thai city is a realistic option for those with the right visa/insurance."],
    scamWarnings: [],
    mapQuery: "Savannakhet Provincial Hospital", coords: { lat: 16.5560, lng: 104.7520 },
    bookHint: "No booking for ATMs/SIM; Savannakhet Provincial Hospital and Dr Sisouphanh Clinic both take walk-ins.", verified: "2026-08",
    sources: [{ org: "VFMatch — Savannakhet Hospital Facility", url: "https://vfmatch.org/explore/facilities/60ec6a045f0539007d1da54b" }, { org: "Expat Exchange — Health Care in Savannakhet", url: "https://www.expatexchange.com/ctryguide/10970/69/Laos/Health-Care-in-Savannakhet-Health-Care-in-Savannakhet" }],
  },
  {
    id: "la-ext-nongkhiaw-practical", name: "Nong Khiaw practical: money, health & connectivity", city: "Nong Khiaw", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos, though Nong Khiaw is small enough that ATMs and SIM top-up points are limited to a couple of spots near the bridge and bus station - sort cash and data in Luang Prabang before arriving if possible. This is a genuinely remote riverside village: local medical care is limited to a basic district health centre at most, and the honest answer for anything beyond a minor complaint is the roughly 2-3 hour road journey back to Luang Prabang Provincial Hospital, the real regional hospital hub - not a border crossing into Thailand, which sits hundreds of kilometres away near Vientiane and is not a realistic option from here.",
    whyItFits: "The honest orientation card for one of Laos's most remote hub towns - what genuinely exists locally, and exactly where 'real medical care' means going instead.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK where available; a Unitel tourist SIM data package runs from about 9 USD-equivalent, best bought in Luang Prabang given Nong Khiaw's limited shop selection." },
    hours: "The few ATMs near the bridge/bus station keep no guaranteed extended hours - don't rely on withdrawing late at night.",
    tips: ["Withdraw cash and buy a SIM in Luang Prabang before heading to Nong Khiaw - options here are genuinely limited.", "For anything beyond a minor complaint, the realistic plan is the 2-3 hour road trip back to Luang Prabang Provincial Hospital, not a local facility.", "Comprehensive travel insurance with medical evacuation cover matters more here than almost anywhere else covered in this app, given the genuine remoteness.", "Boat and trekking activities out of Nong Khiaw (to Muang Ngoi and beyond) go further from any medical care still - factor this into how remote an activity you choose."],
    scamWarnings: [],
    mapQuery: "Nong Khiaw bus station", coords: { lat: 20.5667, lng: 102.6167 },
    bookHint: "No booking for ATMs/SIM; for anything serious, head to Luang Prabang Provincial Hospital.", verified: "2026-08",
    sources: [{ org: "Travelfish — Healthcare in Laos", url: "https://www.travelfish.org/beginners_detail/laos/23" }, { org: "Inside Laos — Hospitals in Luang Prabang", url: "https://inside-laos.com/luang-prabang/healthcare/hospitals/" }],
  },
  {
    id: "la-ext-phonsavan-practical", name: "Phonsavan practical: money, health & connectivity", city: "Phonsavan", country: "la",
    categories: ["practical", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Same nationwide Kip/ATM-fee picture as the rest of Laos, with Unitel and Lao Telecom SIM counters in the town centre. Xieng Khouang Provincial Hospital is unusually well-equipped for a provincial facility - it has an X-ray machine and a small ICU, general surgery and infectious-disease care, and runs a long-standing partnership with Switzerland's Cantonal Hospital Winterthur (the Swiss Laos Hospital Project) that has raised its standard of care. Phonsavan Inter Hospital is a further private option in town.",
    whyItFits: "The orientation card for the Plain of Jars gateway town, which - thanks to a long-running Swiss hospital partnership - has better local medical infrastructure than its remote location might suggest.",
    priceRange: { low: 20000, typical: 30000, high: 40000, currency: "LAK", note: "ATM withdrawal fee roughly 20,000-40,000 LAK; a Unitel tourist SIM data package runs from about 9 USD-equivalent." },
    hours: "ATMs 24h; Xieng Khouang Provincial Hospital and Phonsavan Inter Hospital (+856 20 98 115 115) both run daytime hours with emergency capability.",
    tips: ["Xieng Khouang Provincial Hospital's Swiss-partnered infrastructure (X-ray, small ICU) makes it a genuinely reasonable first stop, unusually for a provincial hospital in Laos.", "Phonsavan Inter Hospital (+856 20 98 115 115) is the private alternative in town.", "UXO (unexploded ordnance) remains a real, specific local hazard around the Plain of Jars - stay strictly on marked paths, since this is not just generic caution but a documented risk unique to this province."],
    scamWarnings: [],
    mapQuery: "Xieng Khouang Provincial Hospital Phonsavan", coords: { lat: 19.4500, lng: 103.2000 },
    bookHint: "No booking for ATMs/SIM; both hospitals take walk-in emergencies.", verified: "2026-08",
    sources: [{ org: "Swiss Laos Hospital Project — Locations", url: "https://www.swisslaos.ch/en/locations/" }, { org: "VFMatch — Phonsavan Inter Hospital Facility", url: "https://vfmatch.org/explore/facilities/69855cf8fc75342c9fa3d15e" }],
  },
  // Task #142 transport-gap pass, continued: the 3 Laos towns that showed 0
  // transport-family entries in the same fresh live audit (Nong Khiaw, Phonsavan,
  // Savannakhet). Same combined single-card shape as the Vietnam block just shipped.
  {
    id: "la-ext-nongkhiaw-transport", name: "Nong Khiaw practical: getting there and around", city: "Nong Khiaw", country: "la",
    categories: ["transport", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Nong Khiaw has no airport or rail link - the standard route in is a 4-5 hour bus or minivan from Luang Prabang (from around $3 for the cheapest mini bus up to about $13 for a more comfortable minivan, with roughly 7 services a day). From Nong Khiaw itself, a scheduled boat up the Nam Ou River to Muang Ngoi leaves the jetty around 11:00 (roughly 25,000-40,000 kip per person as of the most recent pricing, though this has shifted before and is worth confirming at the ticket office); a private charter at another time runs 80,000-120,000 kip. Within Nong Khiaw village itself, everything is walkable - there's little need for a tuk-tuk beyond reaching the bus station or jetty with luggage.",
    whyItFits: "The orientation card for a remote riverside hub with no airport or rail: the realistic road route in, and the river route onward to Muang Ngoi.",
    priceRange: { low: 25000, typical: 60000, high: 120000, currency: "LAK", note: "The Luang Prabang bus/minivan runs $3-13 (roughly 65,000-280,000 kip). The scheduled Muang Ngoi boat runs roughly 25,000-40,000 kip per person; a private charter runs 80,000-120,000 kip." },
    hours: "Buses/minivans from Luang Prabang run through the day; the scheduled Muang Ngoi boat leaves around 11:00, with return boats from Muang Ngoi around 08:00 and 14:00.",
    tips: ["Book the Luang Prabang-Nong Khiaw bus or minivan a day ahead in high season - there are only about 7 services a day.", "Confirm the Muang Ngoi boat's current price and departure time at the Nong Khiaw jetty ticket office - fares have shifted before and online figures can lag.", "A private charter boat is the only way to reach Muang Ngoi outside the roughly 11:00 scheduled departure.", "Nong Khiaw village itself is small enough to walk everywhere - save any vehicle hire for day trips further out."],
    scamWarnings: [],
    mapQuery: "Nong Khiaw bus station", coords: { lat: 20.5667, lng: 102.6167 },
    bookHint: "Bus/minivan tickets bookable online or via a Luang Prabang travel agent; boat tickets are bought same-day at the Nong Khiaw jetty.", verified: "2026-08",
    sources: [{ org: "Bookaway — Nong Khiaw to Luang Prabang", url: "https://www.bookaway.com/routes/laos/nong-khiaw-to-luang-prabang" }, { org: "Orange Wayfarer — Boat Trip Nong Khiaw to Muang Ngoi", url: "https://www.orangewayfarer.com/nong-khiaw-to-muang-ngoi/" }, { org: "Tourism Luang Prabang — Misty Mountains: Nong Khiaw to Muang Ngoi", url: "https://tourismluangprabang.org/recommended-trips/day-trips/misty-mountains-nong-khiaw-to-muang-ngoi/" }],
  },
  {
    id: "la-ext-phonsavan-transport", name: "Phonsavan practical: getting there and Plain of Jars transport", city: "Phonsavan", country: "la",
    categories: ["transport", "info"], budgetTier: "mid", kidFriendly: true,
    blurb: "Phonsavan has its own small airport (XKH) with a roughly 30-minute flight from Vientiane (from about $40-86 one-way) - a fast option worth the premium given the alternative is a 12-13 hour bus or minivan (from about $20). Once in town, reaching the Plain of Jars sites means a guided tour (transport, guide and often a driver included), a hired tuk-tuk, or a self-drive scooter (roughly 80,000 kip/day for a single-rider 80cc, 120,000 kip/day plus fuel for a 125cc suitable for two - a valid driving licence and helmet are required). Whichever way you go, UXO (unexploded ordnance) is a genuine, documented hazard here, not generic caution: stick strictly to paths marked as cleared by MAG (Mines Advisory Group) or NPA, at every jar site without exception.",
    whyItFits: "The orientation card for reaching a genuinely remote province and then moving safely between its jar sites, where UXO makes 'just wander off the path' a real and specific danger rather than boilerplate advice.",
    priceRange: { low: 20, typical: 55, high: 86, currency: "USD", note: "Bus/minivan from Vientiane runs from about $20 (12-13 hours); flight runs $40-86 (about 30 minutes). Local scooter hire runs roughly 80,000-120,000 kip/day plus fuel; a guided tour typically bundles transport into one price." },
    hours: "The Vientiane-Phonsavan flight typically operates daily; bus/minivan services run mostly daytime departures.",
    tips: ["Fly if the schedule allows it - 30 minutes versus 12-13 hours on the road is a large trade for a moderate fare difference.", "A guided tour is the simplest way to see multiple jar sites in a day without arranging your own transport.", "If self-driving a rented scooter, carry your driving licence and wear the helmet provided - both are checked and expected.", "Never step off a path marked as cleared by MAG or NPA at any Plain of Jars site - this is real, not routine caution, and applies across the whole province, not just the main tourist sites."],
    scamWarnings: [],
    mapQuery: "Phonsavan Xieng Khouang Airport", coords: { lat: 19.4500, lng: 103.2000 },
    bookHint: "Book flights online in advance; bus/minivan and scooter/tuk-tuk hire can usually be arranged same-day in town.", verified: "2026-08",
    sources: [{ org: "Bookaway — Vientiane to Phonsavan", url: "https://www.bookaway.com/routes/laos/vientiane-to-phonsavan" }, { org: "ASocialNomad — The Plain of Jars: How to Take a Tour", url: "https://asocialnomad.com/laos/plain-of-jars/" }, { org: "TripAdvisor — The Plain of Jars, Phonsavan", url: "https://www.tripadvisor.com/Attraction_Review-g612364-d325753-Reviews-The_Plain_Of_Jars-Phonsavan_Xiangkhouang_Province.html" }],
  },
  {
    id: "la-ext-savannakhet-transport", name: "Savannakhet practical: getting there and around", city: "Savannakhet", country: "la",
    categories: ["transport", "info"], budgetTier: "low", kidFriendly: true,
    blurb: "Savannakhet sits on the Mekong directly across from Mukdahan, Thailand, linked by the Second Thai-Lao Friendship Bridge (opened 2006) - a roughly 15-minute drive from Mukdahan city to the border, with buses reported to clear Thai immigration in under 5 minutes before crossing. This is also a working freight corridor on the East-West Economic Corridor (through to Da Nang, Vietnam, one way, and the Thai-Myanmar border the other), so it stays busy, though passenger processing itself runs smoothly. Within Laos, buses connect south to Pakse (about 247km, roughly 5 hours, 40,000 kip) and north to Vientiane (about 495km - a local bus takes roughly 10 hours for 75,000 kip, or a VIP night bus takes about 8 hours for 120,000 kip).",
    whyItFits: "The orientation card for a genuine Thailand-Laos land crossing point, plus the two realistic domestic bus routes onward from here.",
    priceRange: { low: 40000, typical: 75000, high: 120000, currency: "LAK", note: "Savannakhet-Pakse bus runs about 40,000 kip (5 hours). Savannakhet-Vientiane runs 75,000 kip on a local day bus (10 hours) or 120,000 kip on a VIP night bus (8 hours)." },
    hours: "The Friendship Bridge crossing itself runs long hours for freight; passenger buses and immigration processing generally run daytime and evening (VIP night bus departs around 21:00).",
    tips: ["If crossing from Mukdahan, budget for a working freight corridor - expect some slow-downs even though passenger/bus processing itself is reported as quick.", "Take the VIP night bus to Vientiane over the local day bus if the schedule allows - two hours faster for roughly 45,000 kip more.", "Buses to Pakse run several times a day (07:00, 09:00, 10:30, 14:00, 17:30) - there's no need to book far ahead outside peak season.", "Savannakhet's old quarter itself is compact and walkable - a vehicle is really only needed for the border crossing or the onward bus routes."],
    scamWarnings: [],
    mapQuery: "Savannakhet bus station", coords: { lat: 16.5560, lng: 104.7520 },
    bookHint: "Cross-border buses and domestic routes can be booked via a local agent or bought same-day at the bus station.", verified: "2026-08",
    sources: [{ org: "Border Crossing Hub — Mukdahan-Savannakhet Friendship Bridge II", url: "https://bordercrossinghub.com/mukdahan-savannakhet-friendship-bridge-ii-border-crossing/" }, { org: "Bookaway — Savannakhet to Vientiane", url: "https://www.bookaway.com/routes/laos/savannakhet-to-vientiane" }, { org: "Bookaway — Pakse to Savannakhet", url: "https://www.bookaway.com/routes/laos/pakse-to-savannakhet" }],
  },
  // ---- Run 15: hub-town coverage close-out (task #218) - Vang Vieng, Savannakhet and Nong Khiaw gaps, researched and cited 2026-08 ----
  {
    id: "la-ext-vangvieng-wat-kang-wat-that", name: "Wat Kang & Wat That, Vang Vieng", city: "Vang Vieng", country: "la",
    categories: ["temple", "culture", "heritage"], budgetTier: "low", kidFriendly: true,
    localName: "Wat Kang / Wat That",
    access: { stepFree: "partial", note: "Both temple compounds are flat, open ground that can be crossed without steps; the ordination halls themselves are raised on a low stepped platform." },
    afterDark: { openAfterDark: false, note: "Working village temples with daylight visiting only; there is no evening opening and no lighting in the compounds." },
    blurb: "Vang Vieng is sold as karst, tubing and balloons, and almost nobody notices that it is also an old Lao town with two working temples in the middle of it. Wat Kang's ordination hall dates from 1938 and is painted inside with murals telling Lao stories; a seated Buddha and a reclining Buddha rest in their own pavilions, four small Buddhas and a chedi stand in front, and a drum tower marks what was traditionally the centre of the settlement. Wat That, a few streets away, is the larger and better-kept of the two and is known for its golden stupa.",
    whyItFits: "The one genuinely cultural half-hour in a town that otherwise sells only adrenaline, and it costs nothing.",
    priceRange: { low: 0, typical: 0, high: 20000, currency: "LAK", note: "No entrance charge at either temple. A small donation in the box is customary." },
    hours: "Daylight hours daily; early morning is when the monks are about and the light is best",
    tips: ["Take the two together - they are a short walk apart in the old part of town, west of the main strip.", "These are active monasteries, not monuments: cover shoulders and knees, remove shoes before entering a hall, and do not point your feet at a Buddha image.", "Early morning gives you the almsgiving round and an empty compound; by mid-morning the heat and the tour traffic arrive.", "The old US-built airstrip, known as Lima Site 6, still dominates the eastern side of town and is worth a look on the way back for the other half of Vang Vieng's history."],
    scamWarnings: [],
    rating: 4.1, reviewSources: ["Lonely Planet", "Google Maps consensus"],
    mapQuery: "Wat Kang Vang Vieng", coords: { lat: 18.9235, lng: 102.4470 },
    bookHint: "No booking; walk in.", verified: "2026-08",
    sources: [{ org: "Lonely Planet - Wat Kang", url: "https://www.lonelyplanet.com/laos/northern-laos/vang-vieng/attractions/wat-kang/a/poi-sig/1354104/356933" }, { org: "Laos Life - Wat Kang, Vang Vieng", url: "https://www.laoslife.info/wat-kang-vang-vieng/" }],
  },
  {
    id: "la-ext-savannakhet-talat-savanxay", name: "Talat Savanxay (Savannakhet main market)", city: "Savannakhet", country: "la",
    categories: ["market", "food", "shopping"], budgetTier: "low", kidFriendly: true,
    localName: "Talat Savanxay",
    access: { stepFree: "partial", note: "A covered ground-level market with a level entrance, but the interior aisles are narrow and crowded and the produce section is often wet underfoot." },
    afterDark: { openAfterDark: false, note: "Closes at about 17:00 - a daytime market, busiest in the morning." },
    blurb: "Savannakhet's main covered market, a hundred metres east of the bus station, and the practical centre of the town. Fresh greens, meat and river fish in the morning; cheap cooked food through the middle of the day; and aisles of imported Thai and Vietnamese goods that show exactly where this Mekong border town sits between its two neighbours. Handicrafts and souvenirs occupy one end.",
    whyItFits: "Savannakhet is a slow, half-empty colonial town where the market is the one place with real energy, and it sits right next to the bus station most travellers pass through anyway.",
    priceRange: { low: 10000, typical: 30000, high: 80000, currency: "LAK", note: "A plate of cooked food runs roughly 15,000-35,000 LAK. Produce is sold by weight; handicrafts are negotiable." },
    hours: "Roughly 06:00-17:00 daily; busiest in the morning when locals shop",
    tips: ["Go before 09:00 for the real market - by afternoon it is mostly the dry-goods aisles.", "It is a hundred metres from the main bus station, which makes it the obvious way to fill a wait between connections.", "The prepared-food section in the middle of the day is the cheapest sit-down meal in town.", "Carry small kip notes; cards are not used and change for large notes is scarce."],
    scamWarnings: [],
    rating: 3.9, reviewSources: ["Wikivoyage", "Google Maps consensus"],
    mapQuery: "Talat Savanxay Savannakhet", coords: { lat: 16.5600, lng: 104.7540 },
    bookHint: "No booking; walk in.", verified: "2026-08",
    sources: [{ org: "Wikivoyage - Savannakhet", url: "https://en.wikivoyage.org/wiki/Savannakhet" }, { org: "SoiDB Laos - Talad Savanxay", url: "https://www.soidb.com/savannakhet/market/talad-savanxay.html" }],
  },
  {
    id: "la-ext-nongkhiaw-morning-market", name: "Nong Khiaw morning market", city: "Nong Khiaw", country: "la",
    categories: ["market", "food", "culture"], budgetTier: "low", kidFriendly: true,
    access: { stepFree: "partial", note: "An open-ground village market on flat but unpaved earth, which is passable slowly in the dry season and muddy after rain." },
    afterDark: { openAfterDark: false, note: "A pre-dawn to late-morning market that is finished by about 11:00; there is nothing here in the evening." },
    blurb: "Nong Khiaw's market opens in the dark and is over before most guests have had breakfast. Villagers come down from the surrounding hills with fresh produce, river fish, bagged curry paste, dried noodles and forest greens; there are Hmong embroidery and hill-tribe baskets at one end, and stalls doing noodle soup, fried rice and baguettes for less than the guesthouse cafes charge. Saturday is the big day and is visibly livelier than a weekday.",
    whyItFits: "The one hour of the day when Nong Khiaw is a working Lao village rather than a viewpoint-and-kayak town, and it is over by the time the boats leave.",
    priceRange: { low: 10000, typical: 25000, high: 60000, currency: "LAK", note: "A bowl of noodle soup or a filled baguette runs roughly 15,000-35,000 LAK - cheaper than anything on the main street." },
    hours: "Roughly 05:00-11:00, with the best of it before 08:00. Trading days are not perfectly consistent; Saturday is the big market day",
    tips: ["Set an alarm - by 09:00 the good produce has gone and by 11:00 the market has packed up.", "Eat breakfast here rather than at the guesthouse; the noodle stalls are better and a fraction of the price.", "Hmong embroidery and baskets are made locally and are worth buying here rather than in Luang Prabang.", "Carry small kip notes. There is one unreliable ATM in Nong Khiaw, so arrive with cash from Luang Prabang."],
    scamWarnings: [],
    rating: 4.2, reviewSources: ["Tripadvisor", "Google Maps consensus"],
    mapQuery: "Nong Khiaw morning market Laos", coords: { lat: 20.5670, lng: 102.6170 },
    bookHint: "No booking; walk in before 08:00.", verified: "2026-08",
    sources: [{ org: "Adventures of Jellie - Nong Khiaw complete guide", url: "https://www.adventuresofjellie.com/laos/nong-khiaw-the-complete-guide" }, { org: "Take Your Backpack - Nong Khiaw village guide", url: "https://www.takeyourbackpack.com/backpacking-in-laos/visit-nong-khiaw/" }],
  },
  // ---- ATTAPEU PROVINCE — first entry for this province; previously zero curated
  // places existed here. Found by check-place-fields-style coverage analysis against
  // regions.la.js's own 18-province list, not chosen arbitrarily.
  {
    id: "la-ext-xaysetha-stupa", name: "Xaysetha Stupa", city: "Xaysetha", country: "la",
    recognition: "A weathered brick-and-stucco stupa inside an old pagoda compound beside National Highway 11, in the small river town of Xaysetha a few kilometres east of Attapeu town — look for the whitewashed chedi rising above the temple wall on the north side of the road.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "One of the oldest religious structures recorded in Attapeu province: regional tourism sources date the pagoda and its stupa at Xaysetha to the 16th century (1579), well before Attapeu town itself grew into the provincial capital. Xaysetha district sits on the road toward the remote Phou Keua-Bo Y crossing into Vietnam's Kon Tum province, so most travellers only pass through rather than stop — this is one of the few things in the district worth the five minutes.",
    whyItFits: "For travellers already in Attapeu province - most plausibly en route to or from the Phou Keua/Bo Y border crossing to Vietnam - who want a brief, genuinely old cultural stop rather than driving straight through Xaysetha district.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free to enter, as is standard for Lao temple compounds; no source consulted specifically documents a fee or donation custom at this site, so treat that as convention rather than a confirmed local fact." },
    hours: "Daylight hours; no fixed opening times were found in any source consulted",
    tips: ["This is a working temple, not a museum - dress modestly and remove shoes before entering any hall.", "Combine with a stop in Attapeu town itself; there is little else in Xaysetha district to detain a traveller.", "Treat the 1579 construction date as the figure regional tourism sources report, not as independently verified - documentation on this specific site is thin online."],
    scamWarnings: [],
    mapQuery: "Xaysetha stupa pagoda, Attapeu province, Laos",
    coords: { lat: 14.8144, lng: 106.9344 },
    verified: "2026-09",
    sources: [{ org: "Vivutravel - Attapeu travel guide", url: "https://www.vivutravel.com/laos-travel-destinations/attapeu-travel-guide" }, { org: "Wikipedia - Xaysetha", url: "https://en.wikipedia.org/wiki/Xaysetha" }, { org: "GT-Rider - Phou Keua/Bo Y border crossing", url: "https://www.gt-rider.com/se-asia-motorcycling/threads/border-crossing-laos-to-vietnam-phou-keua-attapeu-l-bo-y-ngoc-hoi-v.13876/" }],
  },

  // ---- A2c Laos fill, 2026-12: new sourced records for one-record towns (Muang Ngoi, Pak Beng, Don Khon, Tad Lo,
  // Muang Sing, Sam Neua, Vieng Xai, Phongsali, Oudomxai, Paksan, Sainyabuli, Muang Khoun). Prices marked ESTIMATED where
  // no source gives a figure; coordinates from OpenStreetMap, Wikipedia or Wikidata.
{
    id: "la-ext-tham-kang-cave-muang-ngoi", name: "Tham Kang Cave", city: "Muang Ngoi", country: "la",
    recognition: "A cave mouth in the limestone hillside north of Muang Ngoi village, reached on foot beyond a toll point; a restaurant sits close to the entrance.",
    categories: ["nature", "culture", "hike"], budgetTier: "low",
    blurb: "A cave north of Muang Ngoi Neua that served as a bomb shelter during the Vietnam War era, according to Wikipedia and Wikivoyage. Wikivoyage places it about 50 minutes on foot north of town and says no guide is needed. One guide describes the cave as undeveloped and unlit, so a torch is needed.",
    whyItFits: "For visitors staying in car-free Muang Ngoi who want a half-day walk with a wartime-history stop, on the same route that continues to Ban Na.",
    priceRange: { low: 10000, typical: 10000, high: 10000, currency: "LAK", note: "Wikivoyage reports a 10,000 kip toll to enter; an OpenStreetMap ticket note records the same figure for 2019. Fees change; confirm on arrival." },
    hours: "No fixed hours found in any source consulted; treat as daylight only",
    tips: ["Bring a torch: one guide describes the cave as undeveloped and unlit.", "Wikivoyage says the toll ticket covers the cave; one other guide says it also covers the villages beyond, so keep the ticket.", "Wikivoyage gives the walk from town as about 50 minutes; sources differ on the exact time."],
    scamWarnings: [],
    mapQuery: "Tham Kang Cave, Muang Ngoi Neua, Laos", coords: { lat: 20.7011, lng: 102.6930 },
    bookHint: "No booking; pay the toll at the gate.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Muang Ngoi Neua", url: "https://en.wikivoyage.org/wiki/Muang_Ngoi_Neua" }, { org: "Wikipedia - Muang Ngoi Neua", url: "https://en.wikipedia.org/wiki/Muang_Ngoi_Neua" }, { org: "OpenStreetMap Nominatim - Tham Kang Cave node 2952335624", url: "https://nominatim.openstreetmap.org/search?q=cave&format=json&limit=15&countrycodes=la&viewbox=102.55,20.80,102.75,20.62&bounded=1" }],
  },
  {
    id: "la-ext-ban-na-village-muang-ngoi", name: "Ban Na village", city: "Muang Ngoi", country: "la",
    recognition: "A small rice-field village on the Nam Ou side, reached by a footpath that passes the Tham Kang caves; Wikipedia says it lies about an hour beyond them.",
    categories: ["culture", "hike", "nature"], budgetTier: "low",
    blurb: "Ban Na is the nearest of the villages walked to from Muang Ngoi Neua. Wikivoyage says it lies about 30 minutes past Tham Kang Cave across rice fields, with Huay Bo about 20 minutes further across the river, and lists guesthouse rates of 50-100k kip per bungalow in the surrounding villages. One guide says Ban Na has a cafe on the route.",
    whyItFits: "For visitors who want a low-key village walk through rice fields from Muang Ngoi rather than a viewpoint climb.",
    priceRange: { low: 10000, typical: 10000, high: 100000, currency: "LAK", note: "ESTIMATED from sources: the 10,000 kip toll reported by Wikivoyage (one guide says it covers the villages) up to the 50-100k kip bungalow rates Wikivoyage gives for the surrounding villages if staying overnight. Confirm locally." },
    hours: "No fixed hours found in any source consulted",
    tips: ["Wikivoyage describes the route as continuing past Tham Kang Cave, so the two combine into one walk.", "Sources disagree on timing: Wikipedia says about an hour beyond the caves, Wikivoyage says about 30 minutes; allow the longer figure.", "Carry water and cash in kip; no source consulted lists card payment."],
    scamWarnings: [],
    mapQuery: "Ban Na, Muang Ngoi Neua, Laos", coords: { lat: 20.6962, lng: 102.7109 },
    bookHint: "No booking needed for a day walk.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Muang Ngoi Neua", url: "https://en.wikivoyage.org/wiki/Muang_Ngoi_Neua" }, { org: "Wikipedia - Muang Ngoi Neua", url: "https://en.wikipedia.org/wiki/Muang_Ngoi_Neua" }, { org: "OpenStreetMap Nominatim - Ban Na village way 291840145", url: "https://nominatim.openstreetmap.org/search?q=Ban+Na&format=json&limit=10&countrycodes=la&viewbox=102.5,20.8,102.8,20.6&bounded=1" }],
  },
  {
    id: "la-ext-mekong-elephant-park-pak-beng", name: "Mekong Elephant Park", city: "Pak Beng", country: "la",
    recognition: "A non-riding elephant sanctuary on the Mekong bank opposite Pak Beng, entered after a river crossing.",
    categories: ["nature", "park"], budgetTier: "high",
    blurb: "An elephant sanctuary opposite Pak Beng in Oudomxay Province. Discover Laos Today says it was established in 2008, offers no elephant riding, bathing or performances, and keeps group sizes small. Wikipedia describes a sanctuary in Pak Beng that opened in November 2017 with four elephants; the two sources give different dates, so treat the founding year as unresolved.",
    whyItFits: "For slow-boat travellers with an extra day in Pak Beng who want a non-riding elephant visit rather than another temple stop.",
    priceRange: { low: 1250000, typical: 1450000, high: 1850000, currency: "LAK", note: "ESTIMATED. Discover Laos Today lists tours from 58 USD (half day, no lunch), 68 USD (half day with lunch) and 87 USD (full day); converted at roughly 21,500 LAK per USD, which is an assumption. No entry fee for walk-ins was found." },
    hours: "Discover Laos Today: park daily from 9:00 onwards; restaurant and bar 9:30-16:00; tours and administration roughly 7:30-16:30",
    tips: ["Discover Laos Today says advance booking is highly recommended.", "Elephant riding, bathing and performances are not offered.", "Wikivoyage lists the camp as a non-riding sanctuary with an environmental purpose.", "Confirm current prices with the operator; the figures above come from a third-party listing."],
    scamWarnings: [],
    mapQuery: "Mekong Elephant Park, Pak Beng, Laos", coords: { lat: 19.8883, lng: 101.1293 },
    bookHint: "Book ahead through the park or its partner lodge; Discover Laos Today recommends advance booking.", verified: "2026-12",
    sources: [{ org: "Discover Laos Today - Mekong Elephant Park Sanctuary", url: "https://discoverlaos.today/oudomxay/thing-to-do/mekong-elephant-park-sanctuary" }, { org: "Wikipedia - Pak Beng", url: "https://en.wikipedia.org/wiki/Pak_Beng" }, { org: "Wikivoyage - Pakbeng", url: "https://en.wikivoyage.org/wiki/Pakbeng" }, { org: "OpenStreetMap Nominatim - Mekong Elephant Park way 654728718", url: "https://nominatim.openstreetmap.org/search?q=Pak+Beng+elephant&format=json&limit=5&countrycodes=la" }],
  },
  {
    id: "la-ext-don-khon-steam-locomotive", name: "Don Khon steam locomotive (Eloise)", city: "Don Khon", country: "la",
    recognition: "A small steam locomotive on a short stub of track under a protective shed at the former maintenance depot in Ban Khon.",
    categories: ["culture", "heritage"], budgetTier: "low",
    blurb: "Wikipedia says a steam locomotive named Eloise, built by Orenstein & Koppel in 1911, stands at the former maintenance depot in Ban Khon and is described as the only steam locomotive still in existence in Laos. It is a relic of the French portage railway that opened on Don Khon in 1893 and whose last train reportedly ran in 1940 or 1949.",
    whyItFits: "For visitors cycling Don Khon who want the one surviving piece of rolling stock from the colonial portage railway.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No entry fee found in any source consulted for the locomotive itself. Wikivoyage says the railway bridge is free (February 2024); the separate island fee mentioned in the existing Don Khon record is not confirmed here." },
    hours: "No fixed hours found in any source consulted",
    tips: ["Wikipedia says the trackbed and a 170 metre viaduct remain and can be walked or cycled.", "Wikivoyage describes the former railway trail as starting at the bridge and passing the old locomotives.", "Wikipedia notes the article is under-cited, so treat the 1911 build year and the only-locomotive claim as reported, not independently confirmed."],
    scamWarnings: [],
    mapQuery: "Old locomotive Ban Khon Don Khon Laos", coords: { lat: 13.9622, lng: 105.9219 },
    bookHint: "No booking; open access.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Don Det-Don Khon railway", url: "https://en.wikipedia.org/wiki/Don_Det%E2%80%93Don_Khon_railway" }, { org: "Wikivoyage - Don Khon", url: "https://en.wikivoyage.org/wiki/Don_Khon" }, { org: "OpenStreetMap Nominatim - Old locomotive & history node 650353572", url: "https://nominatim.openstreetmap.org/search?q=locomotive&format=json&limit=10&viewbox=105.89,13.98,105.95,13.92&bounded=1" }],
  },
  {
    id: "la-ext-don-det-don-khon-french-railway-bridge", name: "Old French railway bridge (Don Det to Don Khon)", city: "Don Khon", country: "la",
    recognition: "A concrete railway-era bridge with the rails removed, carrying foot, bicycle and scooter traffic between Don Det and Don Khon.",
    categories: ["culture", "heritage", "viewpoint"], budgetTier: "low",
    blurb: "The bridge links the two islands and was built for the French portage railway. Discover Laos Today dates it to 1910 in one section and the early 1900s in another; Wikipedia gives a 170 metre concrete viaduct and says the rails have been removed. Visitors walk, cycle or ride scooters across it, with views over the Mekong.",
    whyItFits: "The practical crossing between Don Det and Don Khon, and the start of the former railway trail.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Wikivoyage: the bridge is free (February 2024). Discover Laos Today lists no fee. A separate island or falls fee may apply elsewhere on Don Khon." },
    hours: "Discover Laos Today: open 24 hours daily, year-round",
    tips: ["Discover Laos Today suggests early morning and late afternoon, and the dry season from November to April.", "Information signs beside the bridge explain the railway history, per Discover Laos Today.", "Wikipedia does not state whether the road bridge is the original railway structure; the sources differ on details."],
    scamWarnings: [],
    mapQuery: "Don Det Don Khon French railway bridge Laos", coords: { lat: 13.9636, lng: 105.9208 },
    bookHint: "No booking; open access.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Don Det-Don Khon railway", url: "https://en.wikipedia.org/wiki/Don_Det%E2%80%93Don_Khon_railway" }, { org: "Discover Laos Today - Old French Railway Bridge", url: "https://discoverlaos.today/pakse/thing-to-do/old-french-railway-bridge-at-four-thousand-island" }, { org: "Wikivoyage - Don Khon", url: "https://en.wikivoyage.org/wiki/Don_Khon" }],
  },
  {
    id: "la-ext-tad-hang-waterfall", name: "Tad Hang Waterfall", city: "Tad Lo", country: "la",
    recognition: "A wide river cascade beside Tad Lo village, with Tad Lo itself about 500 metres upstream.",
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "Discover Laos Today describes Tad Hang as one of the best places in the area for swimming and relaxing, with the Tad Lo fall approximately 500 meters upstream. Wikivoyage says it is close to the village and reachable on foot.",
    whyItFits: "The easiest fall to reach from the Tad Lo guesthouses, for a swim or a short riverside walk.",
    priceRange: { low: 0, typical: 10000, high: 10000, currency: "LAK", note: "ESTIMATED. No source states an admission fee; one guide cites parking near the entrance at about 10,000 LAK. Confirm locally." },
    hours: "Discover Laos Today: open daily 06:00-18:00",
    tips: ["Discover Laos Today advises caution near strong currents.", "Wikivoyage says swimming conditions vary with season, rainfall and river level and advises asking locally.", "Walk upstream about 500 metres to reach Tad Lo, per Discover Laos Today."],
    scamWarnings: [],
    mapQuery: "Tad Hang Waterfall, Tad Lo, Salavan, Laos", coords: { lat: 15.5321, lng: 106.2715 },
    bookHint: "No booking needed.", verified: "2026-12",
    sources: [{ org: "Discover Laos Today - Tad Lo and Tad Hang", url: "https://discoverlaos.today/salavan-province/thing-to-do/tad-lo-and-tad-hang" }, { org: "Wikivoyage - Tat Lo", url: "https://en.wikivoyage.org/wiki/Tat_Lo" }, { org: "OpenStreetMap Nominatim - Tad Hang waterfall node 3916712955", url: "https://nominatim.openstreetmap.org/search?q=Tad+Hang&format=json&limit=5&countrycodes=la" }],
  },
{
    id: "la-ext-nam-keo-waterfall-muang-sing", name: "Nam Keo Waterfall", city: "Muang Sing", country: "la",
    recognition: "A narrow, steep multi-tiered waterfall deep in forest south of Muang Sing, reached by a guided excursion or trek rather than a signed roadside stop; the cascade is about 2 km from the That Xieng Tung stupa.",
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "A multi-tiered waterfall in the forest around Muang Sing, described by Wikivoyage as about 2 km from That Xieng Tung. It is usually visited on a guided tour from the Muang Sing Ecoguide Service or as part of an Akha village experience, and appears as a stop on a day trek that also includes the That Xieng Tung stupa.",
    whyItFits: "For travellers already based in Muang Sing who want a nature stop that combines easily with the hill-village and stupa circuit rather than a stand-alone drive.",
    priceRange: { low: 10000, typical: 25000, high: 50000, currency: "LAK", note: "ESTIMATED. No source consulted states an entrance fee or guide price for Nam Keo; the range reflects small village or gate fees at comparable northern Lao waterfalls, and a guided tour will cost more. Confirm locally." },
    hours: "No fixed hours found in any source consulted; visit in daylight",
    tips: ["Wikivoyage lists a guided tour from the Muang Sing Ecoguide Service or the Akha Experience as the way to reach it; ask there about current routes and fees.", "Combine with That Xieng Tung, about 2 km away, in one trip.", "A day trek source describes the falls as narrow but steep, so wear shoes with grip."],
    scamWarnings: ["No source consulted documents a fee, so agree what a guide or village gate charge covers before setting out."],
    mapQuery: "Nam Keo Waterfall, Muang Sing, Luang Namtha, Laos", coords: { lat: 21.12, lng: 101.1784 },
    bookHint: "Arrange through the Muang Sing Ecoguide Service or a guesthouse; no online booking found.",
    verified: "2026-12",
    sources: [{ org: "Wikivoyage - Muang Sing (See)", url: "https://en.wikivoyage.org/wiki/Muang_Sing" }, { org: "OpenStreetMap node 4738030721 (Nam Keo Waterfall, coordinates)", url: "https://www.openstreetmap.org/node/4738030721" }, { org: "Wikipedia - Muang Sing", url: "https://en.wikipedia.org/wiki/Muang_Sing" }],
  },
  {
    id: "la-ext-wat-xieng-chai-muang-sing", name: "Wat Xieng Chai (Wat Sing Jai)", city: "Muang Sing", country: "la",
    recognition: "The old temple compound in the Xieng Chai quarter of Muang Sing, behind the Muangsing Guest House; Wikivoyage calls it the old wat (Wat Luang) among more than 27 temples in the town.",
    categories: ["temple", "culture"], budgetTier: "low",
    blurb: "Wikipedia describes Wat Sing Jai (Wat Xieng Jai) as the principal temple of Muang Sing, and Wikivoyage names Vat Xieng Chai (Wat Luang) as the old wat of the town. Wikipedia adds that a museum associated with it is closed to visitors for fear of theft, so the visit is of the temple grounds only.",
    whyItFits: "For visitors in Muang Sing who want the town's main historic temple, a short walk from the centre and the central market area.",
    priceRange: { low: 0, typical: 5000, high: 20000, currency: "LAK", note: "ESTIMATED. No source consulted states an entry fee or donation custom; Lao temples commonly take voluntary donations, and a donation is the assumed cost here." },
    hours: "No fixed hours found in any source consulted; visit in daylight",
    tips: ["Dress modestly and remove shoes before entering any hall.", "Wikipedia reports that the temple museum is closed to visitors, so do not plan around it.", "Combine with the morning market and the other Muang Sing temples such as Wat Namkeo Luang."],
    scamWarnings: [],
    mapQuery: "Wat Xieng Chai, Muang Sing, Luang Namtha, Laos", coords: { lat: 21.1899, lng: 101.1507 },
    verified: "2026-12",
    sources: [{ org: "Wikipedia - Muang Sing", url: "https://en.wikipedia.org/wiki/Muang_Sing" }, { org: "Wikivoyage - Muang Sing (See)", url: "https://en.wikivoyage.org/wiki/Muang_Sing" }, { org: "OpenStreetMap node 1193909468 (Wat Xieng Chai, coordinates)", url: "https://www.openstreetmap.org/node/1193909468" }],
  },
  {
    id: "la-ext-independence-monument-sam-neua", name: "Independence Monument", city: "Sam Neua", country: "la",
    recognition: "A hilltop monument at the northwestern edge of Sam Neua, about 1 km from the town centre on Phati Road, with informational displays on the grounds about the province's revolutionary history.",
    categories: ["culture", "viewpoint", "history"], budgetTier: "low",
    blurb: "A monument completed in 1978 to commemorate national liberation and independence, standing on a hilltop with views over Sam Neua and the surrounding mountains. WeAreLao lists it among the town's heritage sites; Wikipedia lists it under See also for Xam Neua.",
    whyItFits: "For visitors passing through Sam Neua on the way to Vieng Xai who want a short, central viewpoint and some local historical context.",
    priceRange: { low: 5000, typical: 10000, high: 20000, currency: "LAK", note: "ESTIMATED. The Discover Laos page does not state an entrance fee; the range is a placeholder based on small site fees elsewhere in northern Laos, and entry may well be free. Confirm locally." },
    hours: "Daily 06:00-18:00 per Discover Laos (one source only); sunrise and late afternoon suggested",
    tips: ["Discover Laos suggests 06:00-08:00 for sunrise or 16:30-18:00 for sunset, and allows 30 to 60 minutes.", "Treat the monument as a national historical site and dress and behave respectfully.", "Combine with the Vieng Xai caves and Hintang Archaeological Park as day trips."],
    scamWarnings: [],
    mapQuery: "Independence Monument, Xam Neua, Houaphanh, Laos", coords: { lat: 20.4206, lng: 104.0415 },
    verified: "2026-12",
    sources: [{ org: "Discover Laos - Independence Monument", url: "https://discoverlaos.today/houaphanh-province/thing-to-do/independence-monument" }, { org: "WeAreLao - Houaphanh's Top Attractions", url: "https://wearelao.com/?p=8695" }, { org: "Wikipedia - Xam Neua", url: "https://en.wikipedia.org/wiki/Xam_Neua" }, { org: "OpenStreetMap node 5375887224 (Independence Monument, coordinates)", url: "https://www.openstreetmap.org/node/5375887224" }],
  },
  {
    id: "la-ext-wat-phoxaysanalam-sam-neua", name: "Wat Phoxaysanalam (Wat Pho Xai)", city: "Sam Neua", country: "la",
    recognition: "A temple at the northern end of Sam Neua on Phati Road, near the confluence of the Nam Hang and Nam Xam rivers and across from the weaving houses; a stair leads up to it.",
    categories: ["temple", "culture"], budgetTier: "low",
    blurb: "WeAreLao calls Vat Phoxaysanalam Xam Neua's most sacred temple. Its principal feature is a Buddha statue dated 1565 that weighs 3,850 kg, and the grounds hold stupas and monks' houses (kuti). Wikipedia shows Wat Pho Xai in a photograph caption for Xam Neua.",
    whyItFits: "For visitors in Sam Neua wanting the town's main active temple, close to the weaving houses and riverside on the north side of town.",
    priceRange: { low: 0, typical: 5000, high: 20000, currency: "LAK", note: "ESTIMATED. No source consulted states an entry fee or donation custom; a voluntary donation is the assumed cost." },
    hours: "No fixed hours found in any source consulted; visit in daylight",
    tips: ["Dress modestly and remove shoes before entering any hall.", "Pair with the nearby weaving houses cluster, which WeAreLao places across the road.", "The coordinates used are from the OpenStreetMap node for the stair to the temple, so the compound itself lies within a short walk of that point."],
    scamWarnings: [],
    mapQuery: "Wat Phoxaysanalam, Xam Neua, Houaphanh, Laos", coords: { lat: 20.4199, lng: 104.0422 },
    verified: "2026-12",
    sources: [{ org: "WeAreLao - Houaphanh's Buddhist Temples and Shrines", url: "https://wearelao.com/?p=8481" }, { org: "WeAreLao - Houaphanh's Top Attractions", url: "https://wearelao.com/?p=8695" }, { org: "Wikipedia - Xam Neua", url: "https://en.wikipedia.org/wiki/Xam_Neua" }, { org: "OpenStreetMap node 5375887225 (Stair to Wat Phoxaysanalam, coordinates)", url: "https://www.openstreetmap.org/node/5375887225" }],
  },
  {
    id: "la-ext-nam-nua-waterfall-vieng-xai", name: "Nam Nua Waterfall", city: "Vieng Xai", country: "la",
    recognition: "A two-tier cascade in a narrow forested gorge just off Route 6 between Sam Neua and Vieng Xai, reached by a short access road and walking trail from the highway.",
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "Discover Laos describes a two-tier waterfall plunging approximately 80 metres down rocky cliffs in forested limestone country; WeAreLao lists Nam Noua Waterfall as a tiered fall of about 80 metres near the Viengxay Caves. A motorcycle forum places it on the north side of Route 6, just before the Vieng Xai turn-off.",
    whyItFits: "For visitors travelling between Sam Neua and the Vieng Xai caves who want a one to two hour nature stop on the same road.",
    priceRange: { low: 5000, typical: 10000, high: 20000, currency: "LAK", note: "ESTIMATED. The Discover Laos page states no entrance fee; the range is a placeholder based on small site fees elsewhere in northern Laos. Confirm locally." },
    hours: "Daily 08:00-17:00 per Discover Laos (one source only)",
    tips: ["Discover Laos recommends November to February for clear scenery and July to October for the strongest flow.", "Wear shoes with good grip and take care on wet, slippery rocks.", "Bring drinking water and insect repellent; allow 1 to 2 hours."],
    scamWarnings: [],
    mapQuery: "Nam Nouan Waterfall, Vieng Xai, Houaphanh, Laos", coords: { lat: 20.4543, lng: 104.1851 },
    verified: "2026-12",
    sources: [{ org: "Discover Laos - Nam Nua Waterfall", url: "https://discoverlaos.today/houaphanh-province/thing-to-do/nam-nua-waterfall" }, { org: "WeAreLao - Houaphanh's Top Attractions", url: "https://wearelao.com/?p=8695" }, { org: "Wikivoyage - Sam Neua (See)", url: "https://en.wikivoyage.org/wiki/Sam_Neua" }, { org: "OpenStreetMap node 2499313651 (Nam Nouan Waterfall, coordinates)", url: "https://www.openstreetmap.org/node/2499313651" }],
  },
  {
    id: "la-ext-tham-nok-ann-vieng-xai", name: "Tham Nok Ann", city: "Vieng Xai", country: "la",
    recognition: "A signpost on the main road about 5 km before Vieng Xai marks a short track to an entrance booth and a small suspension bridge, leading to a soaring cavern with a river passing through.",
    categories: ["cave", "nature"], budgetTier: "low",
    blurb: "Lonely Planet describes Tham Nok Ann as a soaring, well-lit cavern through which a river passes beneath rock formations. It is a separate natural cave from the guided Pathet Lao war-shelter caves of Vieng Xai, and sits close to the Nam Nua waterfall area on the Sam Neua to Vieng Xai road.",
    whyItFits: "For visitors on the Sam Neua to Vieng Xai road who want a natural cave and river setting that needs no guided tour.",
    priceRange: { low: 5000, typical: 10000, high: 20000, currency: "LAK", note: "ESTIMATED. Lonely Planet mentions an entrance booth but the source consulted states no price. The range is a placeholder based on small site fees elsewhere in northern Laos. Confirm at the booth." },
    hours: "No fixed hours found in any source consulted; visit in daylight",
    tips: ["Look for the signpost on the main road about 5 km before Vieng Xai (Lonely Planet).", "The cave is lit and entered over a small suspension bridge; wear shoes with grip as surfaces near a river cave can be wet.", "Combine with the Nam Nua waterfall and the Vieng Xai caves in one day."],
    scamWarnings: [],
    mapQuery: "Tham Nok Ann, Vieng Xai, Houaphanh, Laos", coords: { lat: 20.4464, lng: 104.1845 },
    verified: "2026-12",
    sources: [{ org: "Lonely Planet - Tham Nok Ann", url: "https://www.lonelyplanet.com/points-of-interest/tham-nok-ann/1383308" }, { org: "OpenStreetMap node 6315218185 (Tanh Nok Ann Cave, coordinates)", url: "https://www.openstreetmap.org/node/6315218185" }],
  },
  {
    id: "la-ext-museum-of-phongsaly-ethnic-groups", name: "Museum of Phongsaly Ethnic Groups", city: "Phongsali", country: "la",
    recognition: "A modest museum building in the centre of Phongsaly town, close to the post office, next to the Agriculture Promotion Bank and Lao Telecom.",
    categories: ["museum", "culture"], budgetTier: "low",
    blurb: "Introduces the ethnic diversity of Phongsaly Province, which holds more than 20 groups, with costumes, textiles, silver ornaments, tools, musical instruments and displays on customs and settlement history. Discover Laos names the Phounoy, Akha, Tai Lue, Hor, Khmu and Yao among the groups shown.",
    whyItFits: "For visitors beginning a stay in Phongsali who want context for the hill villages and tea country before heading out.",
    priceRange: { low: 5000, typical: 10000, high: 20000, currency: "LAK", note: "ESTIMATED. Tourism Laos states that an entry fee is charged but gives no amount, and Discover Laos states none. The range reflects the 5,000 kip listed for the Muang Sing museum on Wikivoyage. Confirm at the door." },
    hours: "Mon-Fri 08:00-11:30 and 13:30-16:30 per Tourism Laos; Discover Laos instead lists Tue-Sun 08:00-12:00 and 13:00-16:00, closed Mondays and public holidays. The two sources conflict, so confirm locally.",
    tips: ["The two sources disagree on opening days, so ask at the Provincial Tourism Office before walking over.", "Discover Laos suggests going in the morning for a quieter visit.", "Often combined with the old town and nearby ethnic villages."],
    scamWarnings: [],
    mapQuery: "Museum of Phongsaly Ethnic Groups, Phongsali, Laos", coords: { lat: 21.6824, lng: 102.1046 },
    verified: "2026-12",
    sources: [{ org: "Tourism Laos (official) - Phongsaly Province", url: "https://www.tourismlaos.org/northern-provinces/phongsali-province/" }, { org: "Discover Laos - Phongsaly Ethnic Museum", url: "https://discoverlaos.today/phongsaly/thing-to-do/phongsaly-ethnic-museum-museum-of-ethnic-groups" }, { org: "OpenStreetMap way 671214091 (Museum of Phongsaly Ethnic Groups, coordinates)", url: "https://www.openstreetmap.org/way/671214091" }],
  },
  {
    id: "la-ext-ban-komaen-tea-trees-phongsali", name: "Ban Komaen Old Tea Trees", city: "Phongsali", country: "la",
    recognition: "A Phunoy tea village in the hills outside Phongsaly, where signed Tea Trail paths run through a plantation of tall old tea trees; a Green Tea Pavilion marks the start.",
    categories: ["nature", "hike", "culture"], budgetTier: "low",
    blurb: "A plantation said to be about 400 years old, with trees reaching roughly six metres tall. WeAreLao describes an hour-long walk through the plantation to the top of the tea mountain, with a view of Phongsaly and the village temple. Helvetas notes that nobody can confirm the claim that some trees exceed 400 years, so treat the age as a local claim.",
    whyItFits: "For active travellers in Phongsali wanting a day excursion into tea country; Tourism Laos describes it as a day trip with Tea Trail signs.",
    priceRange: { low: 0, typical: 50000, high: 300000, currency: "LAK", note: "ESTIMATED. No source consulted states an entry fee. Tourism Laos lists mountain bike rental at 50,000 kip a day from the Tourism Office; WeAreLao lists tuk tuk hire at 250,000 to 300,000 kip a day in the dry season (not confirmed for this trip)." },
    hours: "No fixed hours found in any source consulted; plan a daylight day trip",
    tips: ["Distance from town is given as about 18 km (Tourism Laos, WeAreLao) and 14 km (Lonely Planet); ask locally about the current route.", "Follow the Tea Trail signs; WeAreLao reports the return runs by a flat road past newer plantations.", "Discover Laos recommends October to March for cool weather and clear views."],
    scamWarnings: [],
    mapQuery: "Komaen village tea plantation, Phongsali, Laos", coords: { lat: 21.6454, lng: 102.1387 },
    bookHint: "Mountain bikes from the Phongsaly Tourism Office per Tourism Laos; tuk tuk or motorbike from town.",
    verified: "2026-12",
    sources: [{ org: "Tourism Laos (official) - Phongsaly Province", url: "https://www.tourismlaos.org/northern-provinces/phongsali-province/" }, { org: "WeAreLao - Phongsaly's 400-year-old Tea Trees", url: "https://wearelao.com/?p=4394" }, { org: "Helvetas - Where Tea Grows on Trees", url: "https://www.helvetas.org/en/bhutan/follow-us/multimedia-stories/laos-tea-tree" }, { org: "OpenStreetMap node 4285869089 (Komaen village, coordinates)", url: "https://www.openstreetmap.org/node/4285869089" }],
  },
// ---- Batch 3: Oudomxai, Paksan, Sainyabuli, Muang Khoun (2 new records each) ----,
  {
    id: "la-ext-phou-that-stupa-oudomxai", name: "Phou That Stupa", city: "Oudomxai (Muang Xai)", country: "la",
    recognition: "An 18 m gilded stupa on a hilltop in the south-central part of Muang Xay, with a 15 m golden standing Buddha beside it, reached by stairs that lie opposite the stairs up to the Oudomxay museum.",
    categories: ["culture", "temple", "viewpoint"], budgetTier: "low",
    blurb: "Phou That is the hill that overlooks Muang Xay, and the stupa on top is described by a Lao tourism guide as the town's most sacred religious site. Sources date the original to the 14th century, say it was levelled in the First Indochina War, and record reconstruction between 1994 and 1997; a 15 m golden Buddha was added in 2010. From the hilltop the view takes in the town and the meeting of the Nam Beng and Nam Phak rivers. Religious celebrations are held at the stupa on every full moon.",
    whyItFits: "For anyone passing through Muang Xay on the Route 13 overland run who has an hour to spare: it is the town's one obvious landmark and viewpoint, and it sits within tuk-tuk or cycling distance of the centre.",
    priceRange: { low: 0, typical: 10000, high: 20000, currency: "LAK", note: "ESTIMATED: none of the sources consulted states an entry fee. Lao temple sites are generally free to enter with an optional donation, so the range runs from nothing to a small donation of about 20,000 LAK; the museum next to it may charge separately and no price was found." },
    hours: "No fixed hours found in any source consulted. Wikivoyage advises going early in the morning for the view.",
    tips: ["Reach it by tuk-tuk, motorbike or bicycle from the town centre; the road to the hill leaves Route 13 near the airport road, and a staircase to the stupa lies opposite the museum staircase.", "Full moon days bring religious celebrations to the stupa, so expect more people than on an ordinary day.", "Dress modestly and remove shoes before entering any hall; monks from the nearby temple are described as keen to practise English with visitors.", "Sources disagree on the age of the stupa: the 14th-century origin is a reported tradition and the present structure dates from the 1990s reconstruction."],
    scamWarnings: [],
    mapQuery: "Phu That stupa Muang Xay Oudomxay Laos", coords: { lat: 20.6866938, lng: 101.9842887 },
    bookHint: "No booking; walk or ride up.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Muang Xay", url: "https://en.wikivoyage.org/wiki/Muang_Xay" }, { org: "We Are Lao - Oudomxay's Buddhist Temples and Shrines", url: "https://wearelao.com/standard-page/oudomxays-buddhist-temples-shrines/" }, { org: "OpenStreetMap (Nominatim) - Phu That, way 120044970 (coordinates)", url: "https://nominatim.openstreetmap.org/search?q=place+of+worship&viewbox=101.93,20.74,102.04,20.64&bounded=1&format=json&limit=40" }],
  },
  {
    id: "la-ext-wat-xaisimaharam-oudomxai", name: "Wat Xaisimaharam (Vat Ban Cheng) and the Tree of Life", city: "Oudomxai (Muang Xai)", country: "la",
    recognition: "A riverside monastery on Phouxay Hill beside the Nam Phak in Muang Xay, known for a manmade Tree of Life with metal leaves and animal sculptures hanging from its limbs; it is reached by a small road across the main road from the southern end of the stadium.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "A Lao tourism guide calls this Oudomxay's most notable monastery. A district prince began Vat Ban Cheng on Phouxay Hill in 1850 without finishing it; his son completed it about 50 years later and renamed it Vat Xaisimaharam. The temple was destroyed in 1954 during the First Indochina War and locals rebuilt it in 1997 together with the Tree of Life. Wikivoyage describes the metal tree of life as designed and built in 1990 by a local man aged 55 and gives a legend that goes with it.",
    whyItFits: "A short, free cultural stop in Muang Xay that is different from the hilltop stupa: it is an active monastery with one distinctive object to look at, close to the stadium and the main road.",
    priceRange: { low: 0, typical: 0, high: 20000, currency: "LAK", note: "ESTIMATED: no source consulted states an entry fee. Entry to Lao temple compounds is conventionally free with an optional donation, so the high figure is a small donation, not a ticket." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["From the southern end of the stadium, cross the main road and take the first right to reach the temple, as one guide describes the route.", "It is an active monastery: dress modestly and remove shoes before entering any building.", "It can be combined with Phou That Stupa, which is a short ride away on the other side of the stadium area.", "Sources give differing names for the site (Vat Ban Cheng, Vat Xaisimaharam, and Wat Santiphab in Wikivoyage's listing of the metal tree); confirm the name locally when asking for directions."],
    scamWarnings: [],
    mapQuery: "Wat Banjeng Muang Xay Oudomxay Laos", coords: { lat: 20.6919080, lng: 101.9898380 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "We Are Lao - Oudomxay's Buddhist Temples and Shrines", url: "https://wearelao.com/standard-page/oudomxays-buddhist-temples-shrines/" }, { org: "Wikivoyage - Muang Xay", url: "https://de.wikivoyage.org/wiki/Muang_Xay" }, { org: "OpenStreetMap (Nominatim) - Wat Banjeng, node 3428109193 (coordinates)", url: "https://nominatim.openstreetmap.org/search?q=place+of+worship&viewbox=101.93,20.74,102.04,20.64&bounded=1&format=json&limit=40" }],
  },
  {
    id: "la-ext-fifth-friendship-bridge-paksan", name: "Fifth Thai-Lao Friendship Bridge (Pakxan - Bueng Kan)", city: "Paksan", country: "la",
    recognition: "A 1.3 km two-lane box-girder highway bridge over the Mekong at Pakxan, opened in December 2025, with the Lao approach road of 2.8 km and the permanent border checkpoint serving the crossing to Bueng Kan in Thailand.",
    categories: ["transport", "practical"], budgetTier: "low",
    blurb: "The fifth Thai-Lao Friendship Bridge joins Mueang Bueng Kan district in Thailand with Pakxan district in Bolikhamxay. Wikipedia lists construction starting in December 2021 and the public opening on 27 December 2025 (its infobox gives 25 December, which is the date of the inauguration ceremony reported elsewhere). A Thai government page states the crossing operates daily from 06:00 to 22:00. The Thai government page describes it as a new permanent border crossing and expects it to cut travel time for freight moving from Thailand through Laos to central Vietnam.",
    whyItFits: "Relevant for overland travellers who want to enter or leave Laos at Paksan: it is a new permanent crossing between Pakxan and Bueng Kan, so it changes how the town fits into Thai-Lao routes.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "A Thai government page states there is no crossing fee during the initial phase. Visa fees, vehicle charges and any later toll are not covered by the sources consulted and should be checked with the border authorities." },
    hours: "Daily 06:00-22:00, per a Thai government page. The sources do not state whether pedestrians or only motor vehicles may cross; Wikipedia lists motor vehicles as the permitted traffic.",
    tips: ["Wikipedia does not state visa requirements, hours or pedestrian access, and the Thai government page does not state who may cross: check with Lao and Thai immigration before relying on this crossing.", "The Lao-side village name is given differently by different reports (Ban Kluai Udom in one, Kouy Oudom in another), so use the bridge name when asking for directions.", "Sources also differ on bridge length (about 1,300 m in Wikipedia, 1,350 m in a Lao report)."],
    scamWarnings: [],
    mapQuery: "Fifth Thai-Lao Friendship Bridge Pakxan Bueng Kan", coords: { lat: 18.40611, lng: 103.56833 },
    bookHint: "No booking. Confirm border procedures with immigration before travelling.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Fifth Thai-Lao Friendship Bridge", url: "https://en.wikipedia.org/wiki/Fifth_Thai%E2%80%93Lao_Friendship_Bridge" }, { org: "Royal Thai Government - Fifth Thai-Lao Friendship Bridge opens", url: "https://thailand.go.th/issue-focus-detail/fifth-thailao-friendship-bridge-opens-boosting-regional-trade-logistics-and-cross-border-tourism" }],
  },
  {
    id: "la-ext-pakxan-bus-terminal", name: "Pakxan Bus Terminal and market boarding point", city: "Paksan", country: "la",
    recognition: "The local bus terminal beside Pakxan market on Route 13 (OpenStreetMap: Pakxan Bus Terminal); the most popular place to flag down long-distance buses is in front of the market, on the opposite side of the bridge from the Paksan Hotel.",
    categories: ["transport", "practical"], budgetTier: "low",
    blurb: "Paksan is a stop on Route 13 where Wikivoyage reports regular buses toward Vientiane and the south, and buses toward the Cau Treo crossing into Vietnam also pass through. Buses to local destinations leave from the terminal next to the market, while through buses are commonly flagged down in front of the market. Wikivoyage lists noodle soup at and opposite the market, with more variety on the east side of the bridge.",
    whyItFits: "For a traveller breaking the Vientiane to Pakse run or heading toward Vietnam: it is where onward buses can be caught, and the market next to it offers a cheap meal while waiting.",
    priceRange: { low: 20000, typical: 100000, high: 220000, currency: "LAK", note: "ESTIMATED: Wikivoyage quotes about US$10 for the long Route 13 buses to Vientiane or Pakse and gives no fare for local routes. The range converts that figure at roughly 22,000 LAK per US dollar for the top end, with short local hops lower; check the fare before boarding." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["To catch a through bus, stand in front of the market and flag it down, as Wikivoyage describes; for local destinations use the terminal next to the market.", "Wikivoyage's Paksan article is marked as an outline with transport details last updated in 2021, so confirm departure times locally.", "Noodle soup is sold at and opposite the market."],
    scamWarnings: [],
    mapQuery: "Pakxan Bus Terminal Paksan Bolikhamxay Laos", coords: { lat: 18.3950762, lng: 103.6496702 },
    bookHint: "No advance booking found in any source consulted; buy the ticket on board or at the terminal.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Paksan", url: "https://en.wikivoyage.org/wiki/Paksan" }, { org: "OpenStreetMap (Nominatim) - Pakxan Bus Terminal, way 1312729723 (coordinates)", url: "https://nominatim.openstreetmap.org/search?q=bus+station&viewbox=103.62,18.43,103.70,18.37&bounded=1&format=json&limit=20" }],
  },
  {
    id: "la-ext-wat-sibounheuang-sainyabuli", name: "Wat Sibounheuang", city: "Sainyabuli (Xayaboury)", country: "la",
    recognition: "A hilltop temple above the Nam Houng River in the centre of Sainyabuli, holding the province's largest reclining Buddha (about 7 m), wall murals, and a stupa set on a singkhone base guarded by four spirit-ghost figures.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Two tourism guides date Wat Sibounheuang to 1456 and call it the oldest temple in Sayabouly province, with remains of the original temple still visible in the grounds. Its prayer halls carry murals of Buddhist teachings, folklore and Lao life. Each mid-March the district's three-day Boun Phavet (Ghost Festival) procession starts from here, per both guides; Lonely Planet's summary places the festival before the February full moon, so the date is reported inconsistently.",
    whyItFits: "The one old temple in Sainyabuli town that gives a sense of the place beyond the elephant sites: a free hilltop stop, close to the centre, with a distinctive spirit-guarded stupa.",
    priceRange: { low: 0, typical: 0, high: 20000, currency: "LAK", note: "ESTIMATED: no source consulted states an entry fee. Lao temples conventionally admit visitors free with an optional donation, so the high figure is a small donation." },
    hours: "Daily 06:00-18:00, per the Discover Laos page; We Are Lao states no hours. Early morning is suggested for seeing monks, late afternoon for cooler weather.",
    tips: ["Dress modestly with shoulders and knees covered, and remove shoes before entering buildings.", "The Boun Phavet procession is reported for mid-March by two guides but before the February full moon by a third: confirm the date locally before planning around it.", "Do not confuse it with another temple of a similar name in Yai village that hosts a separate masked ghost festival, reported by Lao tourism media in 2025."],
    scamWarnings: [],
    mapQuery: "Wat Sibounheuang Sainyabuli Sayaboury Laos", coords: { lat: 19.2488890, lng: 101.7176169 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Discover Laos - Vat Sibounheuang Temple", url: "https://discoverlaos.today/sayaboury/thing-to-do/vat-sibounheuang-temple" }, { org: "We Are Lao - Sayabouly's Buddhist Temples and Shrines", url: "https://wearelao.com/standard-page/sayaboulys-buddhist-temples-shrines/" }, { org: "OpenStreetMap (Nominatim) - Wat Sibounheuang, node 7248007423 (coordinates)", url: "https://nominatim.openstreetmap.org/search?q=place+of+worship&viewbox=101.70,19.30,101.80,19.20&bounded=1&format=json&limit=40" }],
  },
  {
    id: "la-ext-that-chom-phet-muang-khoun", name: "That Chom Phet", city: "Muang Khoun", country: "la",
    recognition: "The heavily overgrown ruin of a stupa on a hill at the western entrance of Muang Khoun, with traditional Tai Phuan timber longhouses standing nearby.",
    categories: ["culture", "history", "ruins"], budgetTier: "low",
    blurb: "German Wikivoyage lists That Chom Phet (Lao: That Chompet) as a stupa ruin on a hill at the western entrance of Muang Khoun, heavily overgrown, with several longhouses of the Tai Phuan minority built from solid timber beams nearby, which it calls unusual for Laos. Muang Khoun was the capital of the Tai Phuan principality of Muang Phuan and was almost entirely destroyed by bombing during the war with the United States.",
    whyItFits: "For visitors already at Wat Phia Wat and That Foun who want a quieter, less visited stupa ruin and a look at the surviving Tai Phuan houses on the edge of town.",
    priceRange: { low: 0, typical: 0, high: 15000, currency: "LAK", note: "ESTIMATED: no source consulted states an entry fee for this ruin. It is an open hilltop site, so likely free; the high figure allows for a small donation or a village guide." },
    hours: "No fixed hours found in any source consulted; it is an open ruin on a hill.",
    tips: ["It stands at the western entrance of town, a few hundred metres from Wat Si Phom, so the two combine on one walk.", "Unexploded ordnance remains a hazard across Xieng Khouang province: Wikivoyage tells visitors to observe signage and ground markings and not to leave marked paths.", "Wikivoyage's entry for this site is short and gives no fee or hours; ask in town before climbing."],
    scamWarnings: [],
    mapQuery: "That Chom Phet stupa Muang Khoun Xieng Khouang Laos", coords: { lat: 19.335284, lng: 103.365261 },
    bookHint: "No booking; walk up from the road.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (German) - Muang Khoun", url: "https://de.wikivoyage.org/wiki/Muang_Khoun" }, { org: "Wikidata - That Chom Phet (Q137920427, coordinates)", url: "https://www.wikidata.org/wiki/Special:EntityData/Q137920427.json" }, { org: "Rough Guides - Muang Khoun (Old Xieng Khuang)", url: "https://www.roughguides.com/laos/northeast/muang-khoun-old-xieng-khuang/" }],
  },
  {
    id: "la-ext-wat-si-phom-muang-khoun", name: "Wat Si Phom", city: "Muang Khoun", country: "la",
    recognition: "A working temple in Ban Si Phom, Khoun district, with the ruin of an old stupa on its grounds, a few hundred metres south-west of That Chom Phet.",
    categories: ["culture", "temple", "ruins"], budgetTier: "low",
    blurb: "German Wikivoyage describes Wat Si Phom (Lao: Wat Siphom) as a wat with the ruin of an old stupa, listed under the village of Ban Si Phom in Khoun district. The Rough Guides entry on Muang Khoun mentions a more recent temple, Wat Siphoum, near the market, which it treats separately from the ruins; the two names may refer to the same compound, which the sources do not settle. The town was the capital of Muang Phuan and was nearly destroyed by bombing in the war.",
    whyItFits: "A low-key stop for visitors tracing what survived in Muang Khoun after Wat Phia Wat and That Foun, close enough to walk from That Chom Phet.",
    priceRange: { low: 0, typical: 0, high: 15000, currency: "LAK", note: "ESTIMATED: no source consulted states an entry fee. Lao temple compounds are conventionally free with an optional donation, so the high figure is a small donation." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["It is an active temple: dress modestly and remove shoes before entering buildings.", "Wikivoyage's entry is short and gives no history, fee or hours, so ask locally.", "Stay on marked paths: Wikivoyage warns that unexploded ordnance remains a hazard across Xieng Khouang province."],
    scamWarnings: [],
    mapQuery: "Wat Si Phom Muang Khoun Xieng Khouang Laos", coords: { lat: 19.332611, lng: 103.364237 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (German) - Muang Khoun", url: "https://de.wikivoyage.org/wiki/Muang_Khoun" }, { org: "Wikidata - Wat Si Phom (Q137920791, coordinates)", url: "https://www.wikidata.org/wiki/Special:EntityData/Q137920791.json" }, { org: "Rough Guides - Muang Khoun (Old Xieng Khuang)", url: "https://www.roughguides.com/laos/northeast/muang-khoun-old-xieng-khuang/" }],
  },
  {
    id: "la-ext-wat-sene-souk-haram", name: "Wat Sene Souk Haram", city: "Luang Prabang", country: "la",
    recognition: "An 18th-century temple on the main road of the Luang Prabang peninsula, next to the Ock Pop Tok centre.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Wat Sene (Vat Sene Soukharam) dates to 1718 and was restored in 1957; it keeps two long boats used in the annual Boat Racing Festival. The sim has red and yellow roof tiles of Thai influence and gold stencils on a red background showing famous chedi from around the world.",
    whyItFits: "For anyone walking the peninsula who wants a quieter working temple with a free entrance.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Entrance free per Tourism Luang Prabang." },
    hours: "Daily 09:00 to 21:00 (Tourism Luang Prabang).",
    tips: ["Sources disagree on the founder and the year (1714 or 1718); do not rely on a single date.", "Dress with covered shoulders and knees."],
    scamWarnings: [],
    mapQuery: "Wat Sene Souk Haram Luang Prabang Laos", coords: { lat: 19.89556, lng: 102.14167 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Tourism Luang Prabang - Other Temples", url: "https://tourismluangprabang.org/things-to-do/buddhism/other-temples/" }, { org: "Luang Prabang Culture - Vat Sene Soukharam", url: "https://luangprabangculture.com/vat-sene.html" }, { org: "Wikipedia - Wat Sen", url: "https://en.wikipedia.org/wiki/Wat_Sen" }],
  },
  {
    id: "la-ext-wat-aham-luang-prabang", name: "Wat Aham", city: "Luang Prabang", country: "la",
    recognition: "A small temple beside Wat Visoun, with two large banyan trees that locals link to the city's guardian spirits.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "The present sim was built in 1818 under King Manthatourath, though some sources suggest 1822 or 1823. Two large bodhi trees shelter a shrine to the royal spirit protector, and the temple hosts the Dance of the Masks at Lao New Year. Stucco tigers guard the front steps and the interior has red and gold painted pillars.",
    whyItFits: "For visitors who want the spirit-worship side of Luang Prabang next to the better-known Wat Visoun.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Entrance free per Tourism Luang Prabang." },
    hours: "Daily 09:00 to 21:00 (Tourism Luang Prabang).",
    tips: ["It sits next to Wat Visoun and its That Makmo stupa, so the two visit together.", "The district is lively at night but the temple itself stays quiet."],
    scamWarnings: [],
    mapQuery: "Wat Aham Luang Prabang Laos", coords: { lat: 19.8934, lng: 102.14 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Tourism Luang Prabang - Other Temples", url: "https://tourismluangprabang.org/things-to-do/buddhism/other-temples/" }, { org: "Luang Prabang Laos - Wat Aham", url: "https://luangprabang-laos.com/Wat-Aham" }],
  },
  {
    id: "la-ext-wat-manorom-luang-prabang", name: "Wat Manorom", city: "Luang Prabang", country: "la",
    recognition: "A temple southwest of the centre that houses a large bronze Buddha dated to the 1370s.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "The nave holds a great bronze Buddha about 6 m high, believed to be the oldest colossal Lao Buddha image. It was partly destroyed in the 1887 sacking of the town and remade in 1972 with cement arms. The founding date is unsettled (1372, 1375 or around 1492).",
    whyItFits: "For history readers who want the oldest Buddha image in the city.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Entrance free per Tourism Luang Prabang." },
    hours: "Daily 08:00 to 17:00 (Tourism Luang Prabang).",
    tips: ["It lies on Manomai Road next to the Ban Lao hotel, away from the main tourist street.", "Treat the founding date as uncertain; sources differ."],
    scamWarnings: [],
    mapQuery: "Wat Manorom Luang Prabang Laos", coords: { lat: 19.88278, lng: 102.13278 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Tourism Luang Prabang - Other Temples", url: "https://tourismluangprabang.org/things-to-do/buddhism/other-temples/" }, { org: "Wikipedia - Wat Manorom", url: "https://en.wikipedia.org/wiki/Wat_Manorom" }],
  },
  {
    id: "la-ext-wat-that-luang-luang-prabang", name: "Wat That Luang", city: "Luang Prabang", country: "la",
    recognition: "The royal-stupa monastery on the route to Kuang Si, holding the ashes of King Sisavang Vong.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "The current sim was begun in 1818 under King Manthaturat. A golden funerary stupa in front of the sim holds the ashes of King Sisavang Vong (1904-59) and smaller stupas hold other royals. Young monks beat a drum at 16:00 on full and dark moon days.",
    whyItFits: "For visitors interested in the Lao royal past away from the old-town crowds.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Entrance free per Tourism Luang Prabang." },
    hours: "Daily 08:00 to 17:00 (Tourism Luang Prabang).",
    tips: ["Not to be confused with Pha That Luang in Vientiane.", "Time a visit for 16:00 on a full or dark moon day to hear the drum ritual."],
    scamWarnings: [],
    mapQuery: "Wat That Luang Luang Prabang Laos", coords: { lat: 19.88293, lng: 102.12964 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Tourism Luang Prabang - Other Temples", url: "https://tourismluangprabang.org/things-to-do/buddhism/other-temples/" }, { org: "Frommer's - Wat That Luang", url: "https://www.frommers.com/destinations/luang-prabang/attractions/wat-that-luang" }],
  },
  {
    id: "la-ext-tat-sae-waterfalls-luang-prabang", name: "Tat Sae Waterfalls", city: "Luang Prabang", country: "la",
    recognition: "Tiered limestone falls on a Nam Khan tributary about 18 km southeast of Luang Prabang.",
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "Tat Sae (Tad Sae) lies about 18 km from town and 2 km from Bak En village. Wikivoyage describes tiered falls, smaller than Kuang Si, where visitors can bathe, reached by a river boat.",
    whyItFits: "For travellers who want a quieter swim stop than Kuang Si.",
    priceRange: { low: 0, typical: 15000, high: 15000, currency: "LAK", note: "15,000 kip is the figure Wikivoyage gives; the boat is separate. Not confirmed as current." },
    hours: "Not confirmed.",
    tips: ["The falls can run very low in the dry season.", "Confirm the boat price before boarding."],
    scamWarnings: [],
    mapQuery: "Tat Sae Waterfalls Luang Prabang Laos", coords: { lat: 19.8437, lng: 102.2204 },
    bookHint: "No booking; arrange the boat at the pier.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Tat Sae Waterfalls", url: "https://en.wikipedia.org/wiki/Tat_Sae_Waterfalls" }, { org: "Wikivoyage - Luang Prabang", url: "https://en.wikivoyage.org/wiki/Luang_Prabang" }],
  },
  {
    id: "la-ext-ban-xang-hai-whisky-village", name: "Ban Xang Hai (Whisky Village)", city: "Luang Prabang", country: "la",
    recognition: "A Mekong-bank village south of Pak Ou known for lao-lao rice whisky and weaving.",
    categories: ["culture", "village", "craft"], budgetTier: "low",
    blurb: "The village made stoneware jars for generations and now distils lao-lao from fermented sticky rice. Weavers work silk and cotton in the open and stalls sell scarves. Boatmen hired in Luang Prabang usually combine it with the Pak Ou Caves.",
    whyItFits: "For visitors on a Pak Ou boat day who want a craft and food stop.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No entrance price in sources. Journeyera mentions silk scarves at 1 to 5 USD and a noodle soup at 1.50 USD." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Tasting samples can be strong.", "Buying one item early reduces repeated sales pitches (Journeyera)."],
    scamWarnings: [],
    mapQuery: "Ban Xang Hai Pak Ou Luang Prabang Laos", coords: { lat: 20.0041, lng: 102.2322 },
    bookHint: "No booking; usually part of a Pak Ou boat trip.", verified: "2026-12",
    sources: [{ org: "Rough Guides - Pak Ou Caves and Whisky Village", url: "https://www.roughguides.com/destinations/asia/laos/luang-prabang/around-luang-prabang/pak-ou-buddha-caves-whisky-village/" }, { org: "Journeyera - Laos Whisky Village", url: "https://www.journeyera.com/laos-whisky-village/" }],
  },
  {
    id: "la-ext-tak-bat-alms-giving-luang-prabang", name: "Tak Bat alms giving", city: "Luang Prabang", country: "la",
    recognition: "The daily dawn procession of monks collecting rice offerings along Sisavangvong Road.",
    categories: ["culture", "ritual"], budgetTier: "low",
    blurb: "Every morning at sunrise monks walk in procession through the old town and residents offer alms. Wikivoyage lists it daily 05:00 to 06:00 and cautions against low-quality offerings and intrusive photography.",
    whyItFits: "For early risers who will observe quietly and respectfully.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Watching is free; any food you buy to offer is optional and not priced in sources." },
    hours: "Daily 05:00 to 06:00 (Wikivoyage).",
    tips: ["Keep a distance and do not use flash or block the monks.", "Do not buy low-quality food to offer."],
    scamWarnings: [],
    mapQuery: "Sisavangvong Road Luang Prabang Laos", coords: { lat: 19.8918, lng: 102.137 },
    bookHint: "No booking; arrive before 05:00.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Luang Prabang", url: "https://en.wikivoyage.org/wiki/Luang_Prabang" }, { org: "Wikipedia - Luang Prabang", url: "https://en.wikipedia.org/wiki/Luang_Prabang" }],
  },
  {
    id: "la-ext-uxo-lao-visitor-centre-luang-prabang", name: "UXO Lao Visitor Centre", city: "Luang Prabang", country: "la",
    recognition: "A free information centre on unexploded ordnance, about a 12-minute walk from the centre.",
    categories: ["museum", "culture"], budgetTier: "low",
    blurb: "It displays unexploded ordnance, survivor accounts and a viewing room with a documentary on clearance and the Secret War. Entry is free and donations are encouraged.",
    whyItFits: "For visitors who want context on the war legacy that still affects rural Laos.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free entry, donations encouraged (Wikivoyage, Tourism Luang Prabang)." },
    hours: "Mon-Fri 08:00-12:00 and 13:00-16:00 per Wikivoyage; Tourism Luang Prabang says open daily 08:00-16:00. Sources conflict, confirm locally.",
    tips: ["Located in Wat Naviengkham village behind the Souphanouvong Monument.", "Hours conflict between sources, so go on a weekday."],
    scamWarnings: [],
    mapQuery: "UXO Lao Visitor Centre Luang Prabang Laos", coords: { lat: 19.8895, lng: 102.1335 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Luang Prabang", url: "https://en.wikivoyage.org/wiki/Luang_Prabang" }, { org: "Tourism Luang Prabang - UXO Visitors Centre", url: "https://www.tourismluangprabang.org/?p=3216" }],
  },
  {
    id: "la-ext-big-brother-mouse-luang-prabang", name: "Big Brother Mouse", city: "Luang Prabang", country: "la",
    recognition: "A literacy project whose Luang Prabang shop sells Lao-English books and hosts English conversation sessions.",
    categories: ["culture", "community"], budgetTier: "low",
    blurb: "Big Brother Mouse is a not-for-profit publisher founded by Sasha Alyson, with first books issued in 2006. Wikivoyage lists conversation sessions daily 09:00-11:00 and 17:00-19:00 and locally written children's books from 50 cents.",
    whyItFits: "For visitors who want to meet local students and buy books that fund literacy work.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Sessions are free in sources read; books from about 50 cents per Wikivoyage." },
    hours: "09:00-11:00 and 17:00-19:00 daily (Wikivoyage); not confirmed.",
    tips: ["Speak slowly and simply.", "Located off Phayameungchan Road beside 3 Nagas per Wikivoyage."],
    scamWarnings: [],
    mapQuery: "Big Brother Mouse Luang Prabang Laos", coords: { lat: 19.8951, lng: 102.1407 },
    bookHint: "No booking; drop in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Luang Prabang", url: "https://en.wikivoyage.org/wiki/Luang_Prabang" }, { org: "Wikipedia - Big Brother Mouse", url: "https://en.wikipedia.org/wiki/Big_Brother_Mouse" }],
  },
  {
    id: "la-ext-nang-none-sleeping-lady-viewpoint-nong-khiaw", name: "Nang None (Sleeping Lady) Viewpoint", city: "Nong Khiaw", country: "la",
    recognition: "A short, steep climb to a viewpoint north of Nong Khiaw over the Nam Ou.",
    categories: ["viewpoint", "hike", "nature"], budgetTier: "low",
    blurb: "Indie Traveller describes an almost vertical climb on steep, slippery dirt, 280 m long with about 170 m of elevation gain, and rates it 3/5. It is the only viewpoint north of town and can be extended to a harder summit.",
    whyItFits: "For hikers who want a viewpoint without the long Pha Daeng climb.",
    priceRange: { low: 0, typical: 30000, high: 30000, currency: "LAK", note: "30,000 kip per Wikivoyage and Indie Traveller." },
    hours: "Not confirmed.",
    tips: ["Names vary: Sleeping Lady, Nang None, Phar Nangnon.", "The trail is slippery after rain."],
    scamWarnings: [],
    mapQuery: "Nang None Viewpoint Nong Khiaw Laos", coords: { lat: 20.5767, lng: 102.6092 },
    bookHint: "Pay at the trailhead ticket hut.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Nong Khiaw", url: "https://en.wikivoyage.org/wiki/Nong_Khiaw" }, { org: "Indie Traveller - Nong Khiaw guide", url: "https://www.indietraveller.co/nong-khiaw-travel-guide/" }],
  },
  {
    id: "la-ext-som-nang-viewpoint-nong-khiaw", name: "Som Nang Viewpoint", city: "Nong Khiaw", country: "la",
    recognition: "An easier viewpoint climb across the river from Nong Khiaw with a platform at the top.",
    categories: ["viewpoint", "hike", "nature"], budgetTier: "low",
    blurb: "The trail has cut steps and bamboo handrails and takes 20 to 30 minutes (500 m, about 180 m of gain, 2/5 per Indie Traveller). A bamboo walking stick can be borrowed at the ticket office; the platform can get crowded near sunset.",
    whyItFits: "For casual hikers and families wanting a sunset view.",
    priceRange: { low: 0, typical: 40000, high: 40000, currency: "LAK", note: "40,000 kip per Wikivoyage and Indie Traveller." },
    hours: "Not confirmed.",
    tips: ["Go before sunset to avoid the crowd.", "Wear shoes with grip."],
    scamWarnings: [],
    mapQuery: "Som Nang Viewpoint Nong Khiaw Laos", coords: { lat: 20.5705, lng: 102.6202 },
    bookHint: "Pay at the ticket office.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Nong Khiaw", url: "https://en.wikivoyage.org/wiki/Nong_Khiaw" }, { org: "Indie Traveller - Nong Khiaw guide", url: "https://www.indietraveller.co/nong-khiaw-travel-guide/" }],
  },
  {
    id: "la-ext-sabai-sabai-herbal-sauna-nong-khiaw", name: "Sabai Sabai herbal steam and massage", city: "Nong Khiaw", country: "la",
    recognition: "A family-run herbal steam bath and massage just north of the Sunset Guesthouse turning.",
    categories: ["wellness", "culture"], budgetTier: "low",
    blurb: "Run by the family of Hom at Tiger Trail. Steam treatments use cinnamon, lemongrass, eucalyptus and basil, a common post-hike stop.",
    whyItFits: "For tired trekkers after the viewpoint climbs.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Price not confirmed in the sources read." },
    hours: "Not confirmed.",
    tips: ["Ask the price before you begin.", "Good after a Pha Daeng climb."],
    scamWarnings: [],
    mapQuery: "Sabai Sabai herbal sauna Nong Khiaw Laos", coords: { lat: 20.5675, lng: 102.6165 },
    bookHint: "Walk in or ask your guesthouse.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Nong Khiaw", url: "https://en.wikivoyage.org/wiki/Nong_Khiaw" }, { org: "Rough Guides - Nong Khiaw", url: "https://roughguides.com/laos/far-north/nong-khiaw" }],
  },
  {
    id: "la-ext-sop-chem-weaving-village-muang-ngoi", name: "Sop Chem weaving village", city: "Muang Ngoi", country: "la",
    recognition: "A riverside Nam Ou village reached by boat from Muang Ngoi or Nong Khiaw, known for cotton and silk weaving.",
    categories: ["culture", "village", "craft"], budgetTier: "low",
    blurb: "Sopchem has one dirt street with no cars or motorbikes. Women weave scarves, bags and sarongs displayed in front of houses. There are two simple guesthouses near the beach and a village lookout.",
    whyItFits: "For travellers wanting a remote, quiet village stay.",
    priceRange: { low: 0, typical: 150000, high: 300000, currency: "LAK", note: "Private boat from Muang Ngoi 150k kip (Wikivoyage, Nov 2022); Sopchem to Muang Ngoi 300k (Mochileando). Prices differ by source." },
    hours: "Not confirmed.",
    tips: ["No ATMs and no card payment.", "Confirm public boat times at the Nong Khiaw pier the day before."],
    scamWarnings: [],
    mapQuery: "Sopchem village Muang Ngoi Laos", coords: { lat: 20.7778, lng: 102.651 },
    bookHint: "Boat from the pier; no booking.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Muang Ngoi Neua", url: "https://en.wikivoyage.org/wiki/Muang_Ngoi_Neua" }, { org: "Mochileando por el Mundo - Sopchem", url: "https://www.mochileandoporelmundo.com/sopchem-laos/" }],
  },
  {
    id: "la-ext-kaysone-phomvihane-museum", name: "Kaysone Phomvihane Museum", city: "Vientiane", country: "la",
    recognition: "A memorial museum to the first leader of the Lao People's Revolutionary Party, on Dongdok Road in Vientiane.",
    categories: ["culture", "museum"], budgetTier: "low",
    blurb: "Opened on 13 December 1995 as a memorial to the party's first leader. The exhibits run loosely in chronological order, and Wikivoyage notes that some prior knowledge of Lao history helps.",
    whyItFits: "For history-minded visitors who want the modern political story of Laos to sit beside the royal-era temples.",
    priceRange: { low: 0, typical: 5000, high: 5000, currency: "LAK", note: "5,000 kip admission as stated by Wikivoyage (Vientiane); not re-checked on site." },
    hours: "Tuesday to Sunday, 08:00-12:00 and 13:00-16:00 (Wikivoyage, Vientiane).",
    tips: ["Closed on Mondays and over the midday break.", "Dongdok Road km 6 is outside the centre: take a taxi or tuk-tuk."],
    scamWarnings: [],
    mapQuery: "Kaysone Phomvihane Museum Vientiane Laos", coords: { lat: 18.0065, lng: 102.645 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }, { org: "Wikipedia - Kaysone Phomvihane Museum", url: "https://en.wikipedia.org/wiki/Kaysone_Phomvihane_Museum" }],
  },
  {
    id: "la-ext-lao-textile-museum-vientiane", name: "Lao Textile Museum", city: "Vientiane", country: "la",
    recognition: "A private museum of antique textiles and a working silk-weaving garden in Ban Nongtha Tai, on the edge of Vientiane.",
    categories: ["culture", "museum", "craft"], budgetTier: "low",
    blurb: "Founded in 2003 by the Sisane family, owners of the Kanchana boutique, and described as the first privately owned museum in Laos. Traditional houses in a garden hold antique looms, textiles from several ethnic groups, a natural-dye house, and live demonstrations of silk reeling, indigo and loom weaving.",
    whyItFits: "For anyone curious about how Lao silk and ikat are made, and who prefers a hands-on visit to a glass case.",
    priceRange: { low: 0, typical: 30000, high: 30000, currency: "LAK", note: "30,000 kip admission as stated by Wikivoyage and Mainly Museums; Wikivoyage says it includes tea and fruit. Not re-checked on site." },
    hours: "Daily 09:00-16:00 (Wikivoyage; Mainly Museums lists this as the summer schedule and gives none for other seasons).",
    tips: ["The Textile Atlas notes visits are usually booked at the Kanchana boutique in central Vientiane, which arranges a tuk-tuk pick-up.", "Wikivoyage puts a taxi or Loca from downtown at about 50,000 kip; the museum is about 20 minutes out."],
    scamWarnings: [],
    mapQuery: "Lao Textile Museum Ban Nongtha Tai Vientiane Laos", coords: { lat: 18.000791, lng: 102.616875 },
    bookHint: "Booking through the Kanchana boutique is advised by The Textile Atlas; confirm before the trip.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }, { org: "The Textile Atlas - Lao Textile Museum", url: "https://www.thetextileatlas.com/craft-stories/lao-textile-museum-laos" }, { org: "Mainly Museums - Lao Textile Museum", url: "https://mainlymuseums.com/post/1113/lao-textile-museum/" }],
  },
  {
    id: "la-ext-wat-inpeng", name: "Wat Inpeng", city: "Vientiane", country: "la",
    recognition: "A quiet working temple near the Mekong in central Vientiane, with a naga-guarded gate, drum tower and an old palm-leaf library.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "A 16th-century temple destroyed by Siamese forces in 1827 and rebuilt several times. It has a decorated sim, a three-storey drum tower, a small stone library for Tripitaka manuscripts and a statue of the earth goddess Phra Mae Thorani. Renown Travel calls it a lesser-visited, active temple with resident monks.",
    whyItFits: "For visitors who want an uncrowded temple stop on the walk between Setthathirath Road and the riverfront.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free entry per Renown Travel; DiscoverLaos states no fee." },
    hours: "Daily 08:00-18:00 (Renown Travel); DiscoverLaos lists 06:00-18:00. Not confirmed on site.",
    tips: ["Dress with shoulders and knees covered and remove shoes before entering buildings.", "It is a working monastery: keep quiet during ceremonies."],
    scamWarnings: [],
    mapQuery: "Wat Inpeng Vientiane Laos", coords: { lat: 17.9665, lng: 102.6025 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Renown Travel - Wat Inpeng", url: "https://www.renown-travel.com/laos/temples/wat-inpeng.html" }, { org: "DiscoverLaos - Vat Inpeng", url: "https://discoverlaos.today/vientiane/thing-to-do/vat-inpeng" }, { org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }],
  },
  {
    id: "la-ext-wat-mixay-vientiane", name: "Wat Mixay", city: "Vientiane", country: "la",
    recognition: "An active temple on Setthathilath Road in central Vientiane, reported to date from the reign of King Sai Setthathirat.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "A travel guide dates it to the reign of King Sai Setthathirat (1550-1571), renovated in the early 1900s in a style close to Thai temples. The hall has red and gold columns, a large Buddha and a ceiling mural of the Buddha's life, and a school operates in the compound. Wikivoyage groups it with Wat Ong Teu, Inpeng and Haisok on the same street.",
    whyItFits: "For temple walkers already on Setthathilath Road who want one more stop beside Wat Ong Teu and Wat Inpeng.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Free entry per Asiaphotos; no price found in Wikivoyage." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["The founding date rests on a travel-guide source and is not confirmed by a scholarly one.", "Combine with Wat Ong Teu and Wat Inpeng on one short walk."],
    scamWarnings: [],
    mapQuery: "Wat Mixay Setthathilath Road Vientiane Laos", coords: { lat: 17.96538, lng: 102.60515 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Asiaphotos - Wat Mixai", url: "https://asiaphotos.org/LAOS/PROVINCES/VIENTIANE%20PREFECTURE/PHOTOS/Wat%20Mixai/indexb.html" }, { org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }],
  },
  {
    id: "la-ext-wat-xieng-nyeun", name: "Wat Xieng Nyeun", city: "Vientiane", country: "la",
    recognition: "A riverside temple on Fa Ngum Road opposite Chao Anouvong Park, with a nine-headed naga statue and golden spires.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "A downtown temple opposite the Chao Anouvong statue that sees far fewer tourists than the big-name wats. It has a nine-headed naga statue, golden spires, tombs, and drum, gong and bell towers.",
    whyItFits: "For a short, uncrowded temple stop on the riverfront stroll.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "ESTIMATED: no fee is stated in any source consulted; temple grounds in this area are generally free to enter." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Crowne Plaza's guide suggests morning or evening light for photographs.", "It sits near Wat Chanthabuli, Wat Ong Teu, Wat Inpeng and Wat Mixay."],
    scamWarnings: [],
    mapQuery: "Wat Xieng Nyeun Fa Ngum Road Vientiane Laos", coords: { lat: 17.9631, lng: 102.6064 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Crowne Plaza Vientiane - Wat Xieng Nyeun", url: "https://vientiane.crowneplaza.com/wat-xieng-nyeun" }, { org: "Penang Travel Tips - Vat Xieng Nyeun", url: "https://penang-traveltips.com/laos/vientiane/vat-xieng-nyeun.htm" }, { org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }],
  },
  {
    id: "la-ext-nam-ngum-reservoir", name: "Nam Ngum Reservoir", city: "Vientiane", country: "la",
    recognition: "Laos's largest reservoir, about 60 to 90 km north of Vientiane, with wooded islands and floating seafood restaurants.",
    categories: ["nature", "riverside"], budgetTier: "mid",
    blurb: "Created when the Nam Ngum River was dammed in 1971, the reservoir holds scores of wooded islands, quiet beaches and floating eateries serving seafood. Lao day-trippers hire wooden boats for picnic cruises, especially at weekends.",
    whyItFits: "For travellers with a free day who want water, islands and a lakeside lunch away from the capital.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: Rough Guides gives about 5 USD for a shared tuk-tuk from Thalat and 25 USD for a taxi charter return from Na Nam; boat rates are not stated." },
    hours: "Not confirmed.",
    tips: ["Rough Guides says private boats can be arranged by asking around in Na Nam.", "Sources disagree on the distance (Wikipedia 60 km to the dam, Rough Guides 90 km), so allow a long road day."],
    scamWarnings: [],
    mapQuery: "Nam Ngum Reservoir Vientiane Province Laos", coords: { lat: 18.53083, lng: 102.5475 },
    bookHint: "Private boats are arranged locally; no booking found in sources.", verified: "2026-12",
    sources: [{ org: "Rough Guides - Ang Nam Ngum Reservoir", url: "https://www.roughguides.com/destinations/asia/laos/vientiane-northwest/ang-nam-ngum-reservoir/" }, { org: "Wikipedia - Nam Ngum Dam", url: "https://en.wikipedia.org/wiki/Nam_Ngum_Dam" }, { org: "Wikivoyage - Vientiane", url: "https://en.wikivoyage.org/wiki/Vientiane" }],
  },
  {
    id: "la-ext-phou-khao-khouay-tad-xay", name: "Tad Xay and Pha Xay (Phou Khao Khouay)", city: "Vientiane", country: "la",
    recognition: "Two waterfalls less than a kilometre apart on the Houay Xay stream in Phou Khao Khouay National Protected Area, reached from Ban Hatkhai.",
    categories: ["nature", "waterfall", "hike"], budgetTier: "low",
    blurb: "Tad Xay cascades over seven steps before a drop of roughly 50 m into a forested gorge, with a swimmable pool at its foot. A signed path of about 400 m leads from the parking area, and the Nation reports a 45,000 kip per person fee in 2019 and a rough road needing good ground clearance.",
    whyItFits: "For trekkers and waterfall chasers prepared for a long drive and a guided or self-guided forest walk.",
    priceRange: { low: 0, typical: 45000, high: 45000, currency: "LAK", note: "45,000 kip per person as reported by The Nation in August 2019; may have changed." },
    hours: "Not confirmed; no hours stated in any source consulted.",
    tips: ["The stream runs low from October to May and becomes a torrent once the rains begin.", "Ecotourism Laos says trained guides at Ban Hatkhai run a roughly 45 minute boat trip plus 1.5 hour trek to Tad Xay."],
    scamWarnings: [],
    mapQuery: "Tad Xay waterfall Ban Hatkhai Phou Khao Khouay Laos", coords: { lat: 18.407103, lng: 103.034 },
    bookHint: "Guides are arranged at Ban Hatkhai or through a Vientiane operator.", verified: "2026-12",
    sources: [{ org: "Ecotourism Laos - Tad Xay and Pha Xay", url: "https://www.ecotourismlaos.com/phoukhaokouay/tad_xay" }, { org: "The Nation Thailand - Laos' Tad Xai waterfall", url: "https://www.nationthailand.com/travel/30374335" }],
  },
  {
    id: "la-ext-pha-ngeun-viewpoint", name: "Pha Ngeun (Pha Ngern) Viewpoint", city: "Vang Vieng", country: "la",
    recognition: "A steep hill hike west of the Nam Song with three viewpoints over the Vang Vieng karst and town.",
    categories: ["nature", "viewpoint", "hike"], budgetTier: "low",
    blurb: "Reached by crossing the river and following the road toward Blue Lagoon 1, then a gravel road to a ticket booth. The path has steps, ropes and ladders, and only the top viewpoint gives a clear view of the whole town. Accounts of the climb time range from 30 to 45 minutes up to about two hours for the summit.",
    whyItFits: "For fit walkers who want a quieter alternative to Nam Xay.",
    priceRange: { low: 0, typical: 10000, high: 20000, currency: "LAK", note: "10,000 kip per person per Wikivoyage and Roasn; Gecko Routes says 20,000. A bridge toll applies when crossing from town." },
    hours: "No official hours; Gecko Routes says the hike can start as early as 06:00.",
    tips: ["Wear sturdy shoes, not flip-flops, and bring a head torch if climbing near dusk.", "A second viewpoint has a nearly identical name, so check the trailhead before setting out."],
    scamWarnings: [],
    mapQuery: "Pha Ngeun Viewpoint Vang Vieng Laos", coords: { lat: 18.916158, lng: 102.416812 },
    bookHint: "No booking; pay at the booth.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Vang Vieng", url: "https://en.wikivoyage.org/wiki/Vang_Vieng" }, { org: "Roasn - Pha Ngern Cliff Viewpoint", url: "https://roasn.com/pha-ngern-cliff-viewpoint-eng" }, { org: "Gecko Routes - Vang Vieng", url: "https://geckoroutes.com/laos/vang-vieng/" }],
  },
  {
    id: "la-ext-vang-vieng-organic-farm", name: "Vang Vieng Organic Farm", city: "Vang Vieng", country: "la",
    recognition: "A working organic farm about 3 to 4 km north of town, where river tubing in Vang Vieng began.",
    categories: ["culture", "farm", "stay"], budgetTier: "low",
    blurb: "Owned by Thanongsi Sorangkoun, who bought a few rubber tubes in 1999 so farm volunteers could relax on the river. The farm offers dormitory and private rooms, a mud-brick house for overnight stays, and community activities such as English teaching.",
    whyItFits: "For longer-stay travellers who want to volunteer or sleep somewhere quiet outside the main strip.",
    priceRange: { low: 30000, typical: 30000, high: 30000, currency: "LAK", note: "Dormitory beds at 30,000 kip per Wikivoyage; higher-priced rooms exist but no figure is stated." },
    hours: "Not confirmed.",
    tips: ["Wikivoyage says it is quiet until about 11:00 and after about 18:00, when tubers return.", "Volunteering and English teaching details are on the Wikivoyage page."],
    scamWarnings: [],
    mapQuery: "Vang Vieng Organic Farm Phou Dindeng Laos", coords: { lat: 18.96129, lng: 102.44481 },
    bookHint: "Contact the farm directly; booking details not confirmed.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Vang Vieng", url: "https://en.wikivoyage.org/wiki/Vang_Vieng" }, { org: "Wikipedia - Vang Vieng", url: "https://en.wikipedia.org/wiki/Vang_Vieng" }],
  },
  {
    id: "la-ext-champasak-historical-heritage-museum", name: "Champasak Historical Heritage Museum", city: "Pakse", country: "la",
    recognition: "A provincial museum on Route 13 in Pakse that documents the history and cultures of Champasak province.",
    localName: "ຫໍພິພິທະພັນແຂວງຈຳປາສັກ · Champasak Provincial Museum",
    categories: ["museum", "culture"], budgetTier: "low",
    blurb: "Wikipedia lists musical instruments, Tham-script stelae from the 15th to 18th centuries, an 11th or 12th century water jar, regional pottery, a model of Wat Phou, and ethnic clothing, textiles and jewellery on the upper level. Wikivoyage places it on Route 13 near the new market and gives weekday hours and a fee of 10,000 kip.",
    whyItFits: "A rainy-afternoon stop for travellers who want context on Wat Phou and the Bolaven Plateau peoples before heading out.",
    priceRange: { low: 0, typical: 10000, high: 20000, currency: "LAK", note: "Wikivoyage (Pakse) states 10,000 kip; a search-result snippet for another guide mentioned 20,000 kip. Fee not confirmed; check at the door." },
    hours: "Wikivoyage: Monday to Friday, 08:30-11:30 and 13:30-16:00",
    tips: ["Closed at weekends and over the lunch gap according to Wikivoyage.", "Wikipedia and Wikivoyage both place it close to the Route 13 market area, so it pairs with a market walk."],
    scamWarnings: [],
    mapQuery: "Champasak Provincial Museum Pakse Laos", coords: { lat: 15.11833, lng: 105.81207 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Champasak Provincial Museum", url: "https://en.wikipedia.org/wiki/Champasak_Provincial_Museum" }, { org: "Wikivoyage - Pakse", url: "https://en.wikivoyage.org/wiki/Pakse" }],
  },
  {
    id: "la-ext-wat-luang-pakse", name: "Wat Luang (Pakse)", city: "Pakse", country: "la",
    recognition: "The largest temple in Pakse, with a monastic school, near the Xe Don river and the city centre.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Wikivoyage calls it the largest and most beautiful temple in Pakse, houses a monks' school, and names it the best local place to see the alms-giving ritual. Discover Laos Today dates it to 1935 and describes an ordination hall with murals, carvings and gilded decoration.",
    whyItFits: "For visitors who want an active working temple and early-morning monk life in Pakse.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "ESTIMATED: neither source states an admission fee; temples in Laos are usually free, with donations welcome." },
    hours: "Discover Laos Today: daily 06:00-18:00",
    tips: ["Discover Laos Today suggests early morning for monks and daily rituals, late afternoon for cooler light.", "Dress modestly and remove shoes before entering buildings."],
    scamWarnings: [],
    mapQuery: "Wat Luang Pakse Champasak Laos", coords: { lat: 15.1218, lng: 105.7978 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Pakse", url: "https://en.wikivoyage.org/wiki/Pakse" }, { org: "Discover Laos Today - Wat Luang Temple", url: "https://discoverlaos.today/pakse/thing-to-do/wat-luang-temple" }],
  },
  {
    id: "la-ext-wat-phabat-pakse", name: "Wat Phabat (Pakse)", city: "Pakse", country: "la",
    recognition: "A large temple compound in central Pakse known for its many miniature-temple tombs.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Wikivoyage describes it as the oldest and largest temple in Pakse and links its name to a Buddha footprint. A travel write-up describes extensive grounds with hundreds of tombs built as small Lao temples, treats the footprint claim with skepticism, and says tourists rarely visit.",
    whyItFits: "For travellers who want a quiet, little-visited temple compound in the middle of town.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "ESTIMATED: neither source states a fee; donations are customary at Lao temples." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["The footprint is reported but unverified by the second source; treat it as local tradition.", "Dress modestly and keep to the paths between the tombs."],
    scamWarnings: [],
    mapQuery: "Wat Phabat Pakse Champasak Laos", coords: { lat: 15.1212, lng: 105.8084 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Pakse", url: "https://en.wikivoyage.org/wiki/Pakse" }, { org: "Travel2Unlimited - Pakse Wat Phabad", url: "https://travel2unlimited.com/?p=163007" }],
  },
  {
    id: "la-ext-phou-xieng-thong-npa", name: "Phou Xieng Thong National Protected Area", city: "Pakse", country: "la",
    recognition: "A 1,200 km2 protected area on the Mekong about 50 km north of Pakse, with cliffs, forest and village-guided treks.",
    categories: ["nature", "park", "hike"], budgetTier: "mid",
    blurb: "Wikipedia calls it the only national park on the Mekong, rising from about 100 m at the river to 716 m at Phou Nangam, with green peafowl among its species. Ecotourism Laos lists trekking as an activity, and the Lao tourism board describes guided tours through an orchid conservation area to a viewpoint over Ubon Province in Thailand.",
    whyItFits: "For trekkers who want a quiet river-and-forest outing away from the usual Bolaven loop.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted gives an entrance or guide fee. Arrange guides and boats through the Pakse tourist information office." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Wikivoyage recommends booking multi-day treks through the Tourist Information office in Pakse.", "Ecotourism Laos notes a rough 4WD track reaches the Mekong at the village of Khanthungxai; ask locally about current conditions."],
    scamWarnings: [],
    mapQuery: "Phou Xieng Thong National Protected Area Champasak Laos", coords: { lat: 15.60778, lng: 105.71083 },
    bookHint: "Book a village guide through the Pakse tourist information office or a local operator.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Phou Xieng Thong National Protected Area", url: "https://en.wikipedia.org/wiki/Phou_Xieng_Thong_National_Protected_Area" }, { org: "Ecotourism Laos - Phou Xieng Thong", url: "https://www.ecotourismlaos.com/phouxiengthong" }, { org: "Tourism Laos - Champasak Province", url: "https://www.tourismlaos.org/southern-provinces/champasak-province/" }],
  },
  {
    id: "la-ext-ban-phapho-elephants", name: "Ban Phapho elephant village", city: "Pakse", country: "la",
    recognition: "A village in the hills south-east of Pakse where working elephants are trained for forest work.",
    categories: ["culture", "nature"], budgetTier: "mid",
    blurb: "Wikivoyage places Ban Phapho on the road toward Attapeu and reports a training school with many elephants. Rough Guides says it offers a chance to observe elephants being trained for work in the forest. OpenStreetMap lists it beside Route 18A near Ban Kiet Ngong.",
    whyItFits: "For travellers combining Kiet Ngong and Xe Pian who want to see how village elephants are worked.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted states a fee." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Wikivoyage gives about 90 elephants; the Kiet Ngong sources suggest elephant numbers there are declining, so ask locally.", "Contact the village or the Pakse tourist office first; Rough Guides and Ecotourism Laos advise arranging visits in advance."],
    scamWarnings: [],
    mapQuery: "Ban Phapho Elephants Kiet Ngong Champasak Laos", coords: { lat: 14.7444, lng: 106.0800 },
    bookHint: "Arrange through the village or the Pakse tourist information office.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Pakse", url: "https://en.wikivoyage.org/wiki/Pakse" }, { org: "Rough Guides - The far south", url: "https://www.roughguides.com/destinations/asia/laos/far-south/pakse" }],
  },
  {
    id: "la-ext-tad-itu-waterfall", name: "Tad Itu (Tad E-Tu) Waterfall", city: "Paksong", country: "la",
    recognition: "A waterfall on the Pakse to Paksong road, about 35 km from Pakse, with bungalows beside it.",
    categories: ["waterfall", "nature"], budgetTier: "low",
    blurb: "Discover Laos Today describes a powerful fall in tropical vegetation, with steep stairs to the pool at its base and a resort with bungalows and a restaurant. Wikivoyage (August 2025) lists a 5,000 kip entry but calls the surroundings run-down, with unmarked paths.",
    whyItFits: "A cheap first waterfall stop on the Bolaven loop for those who do not mind a rough site.",
    priceRange: { low: 5000, typical: 5000, high: 5000, currency: "LAK", note: "Wikivoyage (Bolaven Plateau) states 5,000 kip entry; confirm on site." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Steep stairs lead to the base; take care when wet.", "Wikivoyage warns of derelict bungalows and unmarked paths."],
    scamWarnings: [],
    mapQuery: "Tad E-Tu waterfall Paksong Champasak Laos", coords: { lat: 15.2001, lng: 106.1025 },
    bookHint: "No booking; pay at the gate.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Bolaven Plateau", url: "https://en.wikivoyage.org/wiki/Bolaven_Plateau" }, { org: "Discover Laos Today - Bolaven Plateau", url: "https://discoverlaos.today/post/bolaven-plateau-coffee-waterfalls-and-ethnic-villages" }, { org: "Where in the World is Nina - Bolaven Plateau", url: "https://whereintheworldisnina.com/things-to-do-bolaven-plateau/" }],
  },
  {
    id: "la-ext-jhai-coffee-house-paksong", name: "Jhai Coffee House", city: "Paksong", country: "la",
    recognition: "A specialty coffee house in Paksong whose profits fund water and school projects.",
    categories: ["food", "restaurant", "cafe"], budgetTier: "low",
    blurb: "Tourism Laos lists roasts bought from local farmers at 25 percent above Fair Trade prices, with profits funding education and clean water. Discover Laos Today describes appointment-only farm and roasting tours for groups of two or more. Wikivoyage places it on the main road past the hospital.",
    whyItFits: "For coffee drinkers who want to buy beans and support a community project.",
    priceRange: { low: 15000, typical: 15000, high: 15000, currency: "LAK", note: "Wikivoyage (Paksong) lists a coffee at 15,000 kip; the page has entries dated 2017 to 2023, so confirm." },
    hours: "Tourism Laos: Monday to Saturday, 08:00-17:00",
    tips: ["Tours are by appointment for at least two people, per Discover Laos Today.", "Tourism Laos names honey-processed Arabica among the best sellers."],
    scamWarnings: [],
    mapQuery: "Jhai Coffee House Paksong Champasak Laos", coords: { lat: 15.18, lng: 106.24 },
    bookHint: "Walk in for coffee; book farm tours in advance.", verified: "2026-12",
    sources: [{ org: "Tourism Laos - Coffee Tourism Springs Back to Life", url: "https://www.tourismlaos.org/champasak-coffee-tourism-springs-back-to-life-in-southern-laos/" }, { org: "Discover Laos Today - Bolaven Plateau", url: "https://discoverlaos.today/post/bolaven-plateau-coffee-waterfalls-and-ethnic-villages" }, { org: "Wikivoyage - Paksong", url: "https://en.wikivoyage.org/wiki/Paksong" }],
  },
  {
    id: "la-ext-bolaven-coffee-producers-cooperative", name: "Bolaven Plateau Coffee Producers Cooperative (Lak 40)", city: "Paksong", country: "la",
    recognition: "A grower cooperative centre at Km 40 on Route 16 East that runs a one-day coffee-farm tour.",
    categories: ["culture", "food"], budgetTier: "mid",
    blurb: "Tourism Laos describes bean picking, processing and packing demonstrations, lunch with a local family in a stilt house, and a tasting. Discover Laos Today adds a swim at Tad Yuang and tasting in the cooperative laboratory. Tours run on Tuesdays and Thursdays in the November to March season.",
    whyItFits: "For visitors who want to see the harvest and buy directly from growers.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: neither source states a tour price. Ask the cooperative." },
    hours: "Tours Tuesday and Thursday, November to March (per both sources)",
    tips: ["The centre sits beside Lak 40 at the entrance off Route 16 East, per Tourism Laos.", "Book ahead; tours are seasonal."],
    scamWarnings: [],
    mapQuery: "Lak 40 Paksong Bolaven coffee cooperative Laos", coords: { lat: 15.1919, lng: 106.146 },
    bookHint: "Book the tour in advance with the cooperative.", verified: "2026-12",
    sources: [{ org: "Tourism Laos - Coffee Tourism Springs Back to Life", url: "https://www.tourismlaos.org/champasak-coffee-tourism-springs-back-to-life-in-southern-laos/" }, { org: "Discover Laos Today - Bolaven Plateau", url: "https://discoverlaos.today/post/bolaven-plateau-coffee-waterfalls-and-ethnic-villages" }],
  },
  {
    id: "la-ext-hong-nang-sida", name: "Hong Nang Sida", city: "Champasak", country: "la",
    recognition: "A ruined Khmer-period sanctuary about 1 to 2 km south of Wat Phou, inside the World Heritage landscape.",
    categories: ["culture", "heritage"], budgetTier: "low",
    blurb: "The upper structure has collapsed into a mound of stone blocks. The Korea JoongAng Daily says a Korean-supported restoration began in 2013, with a first phase from 2013 to 2019. Discover Laos Today describes causeway remains and a brick library structure.",
    whyItFits: "For history readers who want a quieter Khmer site than Wat Phou.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: neither source states a fee. Wat Phou entry is separate." },
    hours: "Discover Laos Today: daily 08:00-17:00 (generic heritage-area hours, confirm)",
    tips: ["Sources disagree on the date (late 11th to early 12th century in one; 10th century in another); treat it as approximate.", "Check whether restoration works limit access."],
    scamWarnings: [],
    mapQuery: "Hong Nang Sida Champasak Laos", coords: { lat: 14.8381, lng: 105.8147 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Discover Laos Today - Hong Nang Sida", url: "https://discoverlaos.today/pakse/thing-to-do/hong-nang-sida" }, { org: "Korea JoongAng Daily - Korea's contribution to Laos", url: "https://www.koreajoongangdaily.com/opinion/koreas-contribution-to-laos/10670117" }],
  },
  {
    id: "la-ext-wat-muang-kang", name: "Wat Muang Kang", city: "Champasak", country: "la",
    recognition: "A riverside temple about 5 km south of Champasak town, described as the oldest active temple there.",
    localName: "Vat Phuthavanaram · Wat Muang Kang",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Asia Photos describes a Thai-style ordination hall and a Tripitaka library mixing Lao, Chinese, Vietnamese and French-colonial elements, plus a village that weaves bamboo baskets. Wanderlog dates it to the 19th century, lists daily hours of 6AM to 8PM, and also gives the name Vat Phuthavanaram.",
    whyItFits: "A short bicycle or scooter ride from Champasak for temple architecture on the river.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Asia Photos states entry is free." },
    hours: "Wanderlog: daily 06:00-20:00",
    tips: ["Asia Photos describes a narrow riverfront path as a return route for bicycles and motorbikes.", "Construction date sources differ; none is authoritative."],
    scamWarnings: [],
    mapQuery: "Wat Muang Kang Champasak Laos", coords: { lat: 14.83565, lng: 105.87507 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Asia Photos - Wat Muang Kang", url: "https://www.asiaphotos.org/LAOS/PROVINCES/CHAMPASAK/PHOTOS/CHAMPASAK/Wat%20Muang%20Kang/indexb.html" }, { org: "Wanderlog - Wat Muang Kang", url: "https://wanderlog.com/place/details/293956/wat-muang-kang" }],
  },
  {
    id: "la-ext-muang-khong-market", name: "Muang Khong morning market", city: "Si Phan Don", country: "la",
    recognition: "A small morning market in Muang Khong, the main town of Don Khong island.",
    categories: ["food", "market"], budgetTier: "low",
    blurb: "Wikivoyage says vendors sell Mekong fish, palm sugar, woven leaf hats and other produce. Holidify says fishermen bring the morning catch and that visitors often eat noodle or rice dishes there. Both agree it runs only in the early morning but give different hours.",
    whyItFits: "For early risers who want to see everyday Mekong island trade.",
    priceRange: { low: 0, typical: 10000, high: 30000, currency: "LAK", note: "ESTIMATED: no source states prices; entry is free as an open market and a snack costs a few thousand kip." },
    hours: "Sources differ: Wikivoyage 04:30-06:30, Holidify 05:30-08:00",
    tips: ["Go before 06:30 to be safe given the two hour ranges.", "Muang Khong is on the island's east coast beside the mainland bridge."],
    scamWarnings: [],
    mapQuery: "Muang Khong market Don Khong Champasak Laos", coords: { lat: 14.119, lng: 105.855 },
    bookHint: "No booking; open market.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Don Khong", url: "https://en.wikivoyage.org/wiki/Don_Khong" }, { org: "Holidify - Muang Khong Market", url: "https://www.holidify.com/places/si-phan-don/muang-khong-market-sightseeing-1257657.html" }],
  },
  {
    id: "la-ext-don-det-cycling-tubing", name: "Cycling and tubing on Don Det", city: "Don Det", country: "la",
    recognition: "Hiring a bicycle for the island paths and a tube for a float down the Mekong on Don Det.",
    categories: ["nature", "hike"], budgetTier: "low",
    blurb: "Wikivoyage lists a 7.2 km walking path round Don Det, bicycle rental, and tube rental from about 10,000 kip with a boat to carry tubers out. The Common Wanderer says most tubing starts at the main beach and also lists 10,000 kip for tubes. Both sources give conflicting bike prices, so confirm locally.",
    whyItFits: "For relaxed active days on the island without a guided tour.",
    priceRange: { low: 10000, typical: 10000, high: 100000, currency: "LAK", note: "Wikivoyage: bike 10,000 kip, tube 10,000 kip, boat 15,000 kip. The Common Wanderer quotes bike 100,000 kip in one section and 10,000 in another, so the bike figure is not settled." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Wikivoyage warns the Mekong current can be very strong; do not tube or swim without confidence.", "Stop before the old bridge, where the current picks up (per Wikivoyage's swimming warning)."],
    scamWarnings: [],
    mapQuery: "Don Det main beach Si Phan Don Laos", coords: { lat: 13.9742, lng: 105.9223 },
    bookHint: "Rent from guesthouses; no booking.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Don Det", url: "https://en.wikivoyage.org/wiki/Don_Det" }, { org: "The Common Wanderer - Don Det guide", url: "https://thecommonwanderer.com/blog/don-det-4000-islands-laos-guide" }],
  },
  {
    id: "la-ext-kiet-ngong-elephant-rides", name: "Kiet Ngong village elephant rides", city: "Kiet Ngong", country: "la",
    recognition: "Village elephant rides toward Phou Asa, booked a day ahead through villagers or the Pakse tourist office.",
    categories: ["culture", "nature"], budgetTier: "mid",
    blurb: "Ecotourism Laos says rides run up Phou Asa and back and must be booked in advance with a village guide. Discover Laos Today adds that Kingfisher Ecolodge offers mahout courses and elephant safaris, and that only five elephants remain in the village.",
    whyItFits: "For visitors who want a village-run elephant outing in Xe Pian.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted lists a price. Ask the village or the Pakse tourist office." },
    hours: "Book the day before; no fixed hours found in any source consulted.",
    tips: ["Ecotourism Laos requires a village guide for all treks.", "Seasons differ by source; ask whether rides run in the wet months."],
    scamWarnings: [],
    mapQuery: "Ban Kiet Ngong elephants Xe Pian Champasak Laos", coords: { lat: 14.7724, lng: 106.0381 },
    bookHint: "Book at least a day ahead via the village, the Pakse tourist office or Kingfisher Ecolodge.", verified: "2026-12",
    sources: [{ org: "Ecotourism Laos - Kiet Ngong", url: "https://www.ecotourismlaos.com/activities/wildlife/kietngong" }, { org: "Discover Laos Today - Xe Pian NPA, wetlands and elephants", url: "https://discoverlaos.today/post/xe-pian-national-protected-area-wetlands-and-elephants" }, { org: "Viet Long Travel - Ban Khiet Ngong", url: "https://vietlongtravel.com/news/laos-travel-guide/ban-khiet-ngong" }],
  },
  {
    id: "la-ext-tad-lo-guided-treks", name: "Guided treks from Tad Lo", city: "Tad Lo", country: "la",
    recognition: "Community-guided half-day to three-day treks from Tad Lo village, including the Tad Soung circuit.",
    categories: ["nature", "hike"], budgetTier: "mid",
    blurb: "The Visit Tad Lo site lists official half-day to three-day routes with stated difficulty. Discover Laos Today describes the Tad Soung Waterfall Circuit as a one-day community trek led by the Tad Lo Guides Association through forest and village areas. Wikivoyage also lists guided treks.",
    whyItFits: "For walkers who want a guided day through forest, village and waterfalls.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted gives trek prices. Ask the guides association." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Wikivoyage notes there is no ATM in Tad Lo; bring cash.", "Visit Tad Lo lists a difficulty level for each route."],
    scamWarnings: [],
    mapQuery: "Tad Lo village Salavan Laos", coords: { lat: 15.4333, lng: 106.2333 },
    bookHint: "Book through the Tad Lo Guides Association or village guesthouses.", verified: "2026-12",
    sources: [{ org: "Visit Tad Lo", url: "https://visit-tadlo.com/en" }, { org: "Discover Laos Today - Bolaven Plateau", url: "https://discoverlaos.today/post/bolaven-plateau-coffee-waterfalls-and-ethnic-villages" }, { org: "Wikivoyage - Bolaven Plateau", url: "https://en.wikivoyage.org/wiki/Bolaven_Plateau" }],
  },
  {
    id: "la-ext-tad-lo-weaving-cooking-workshops", name: "Weaving and cooking workshops, Tad Lo", city: "Tad Lo", country: "la",
    recognition: "Village-run weaving workshops and Lao cooking classes around Tad Lo.",
    categories: ["culture", "food"], budgetTier: "low",
    blurb: "Wikivoyage lists Katu weaving workshops and Lao cooking classes among Tad Lo activities. The Visit Tad Lo site also lists cooking classes and weaving workshops around the village, and coffee producer visits.",
    whyItFits: "For visitors who want a hands-on cultural half-day after the waterfalls.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: neither source lists prices." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Visit Tad Lo does not name Katu weaving specifically; Wikivoyage does.", "Ask guesthouses to arrange sessions."],
    scamWarnings: [],
    mapQuery: "Tad Lo village Salavan Laos", coords: { lat: 15.4333, lng: 106.2333 },
    bookHint: "Arrange through village guesthouses.", verified: "2026-12",
    sources: [{ org: "Wikivoyage - Bolaven Plateau", url: "https://en.wikivoyage.org/wiki/Bolaven_Plateau" }, { org: "Visit Tad Lo", url: "https://visit-tadlo.com/en" }],
  },
  {
    id: "la-ext-wat-sainyaphum-savannakhet", name: "Wat Sainyaphum (Wat Xayaphoum)", city: "Savannakhet", country: "la",
    recognition: "An active riverside monastery in the old centre of Savannakhet, described as the city's oldest temple, founded in 1542 near the Mekong.",
    categories: ["culture", "temple"], budgetTier: "low",
    blurb: "Sources date the founding to 1542 and say the buildings were rebuilt in 1906 in the original style. It is a working monastery that also serves as a school for novice monks, and the ordination hall keeps red and gilded wooden shutters carved with floral motifs.",
    whyItFits: "For travellers who want one quiet, living temple in Savannakhet, easy to reach on foot from the riverfront.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No admission fee is stated in any source consulted; treat as free and not confirmed. Donations are customary." },
    hours: "Listed as daily 08:00 to 18:00 on one tourism listing (Discover Laos); not confirmed by a second source.",
    tips: ["Dress modestly: cover shoulders and knees, and remove shoes before entering the hall.", "Early morning or late afternoon is cooler and quieter; novices may be at lessons."],
    scamWarnings: [],
    mapQuery: "Wat Sainyaphum Savannakhet Laos", coords: { lat: 16.5601, lng: 104.7453 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (English) - Savannakhet", url: "https://en.wikivoyage.org/wiki/Savannakhet" }, { org: "Discover Laos - Wat Saynhaphum", url: "https://discoverlaos.today/savannakhet-province/thing-to-do/wat-saynhaphum-temple-wat-sainyaphum" }, { org: "We Are Lao - Savannakhet's Top Attractions", url: "https://wearelao.com/?p=8769" }],
  },
  {
    id: "la-ext-co-cathedral-st-therese-savannakhet", name: "Co-Cathedral of St. Therese", city: "Savannakhet", country: "la",
    recognition: "A French-colonial Roman Catholic church on Talat Yen plaza in central Savannakhet, one of two seats of the Apostolic Vicariate of Savannakhet.",
    categories: ["culture", "architecture"], budgetTier: "low",
    blurb: "Sources describe a well-kept church from the French colonial period, built in the 1920s, and raised to co-cathedral status in 1958. It is still used for worship and stands among the old colonial shophouses around the plaza.",
    whyItFits: "For architecture and history walkers who want to see the colonial core of Savannakhet.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No fee is stated in any source consulted; entry is not confirmed. Donations are normal for a church." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["It is an active church: stay quiet during services and ask before taking photos inside.", "Combine it with a walk around Talat Yen plaza and the nearby colonial shophouses."],
    scamWarnings: [],
    mapQuery: "St. Therese Co-Cathedral Talat Yen Savannakhet Laos", coords: { lat: 16.557, lng: 104.7486 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Co-Cathedral of St. Therese, Savannakhet", url: "https://en.wikipedia.org/wiki/Co-Cathedral_of_St._Therese,_Savannakhet" }, { org: "Waymarking - Co-Cathedral of St. Therese", url: "https://www.waymarking.com/waymarks/WMXMZ7_Co_Cathedral_of_St_ThereseSavanakhet_Laos" }, { org: "Tourism Laos - Savannakhet Province", url: "https://www.tourismlaos.org/central-provinces/savannakhet-province/" }],
  },
  {
    id: "la-ext-savannakhet-colonial-downtown-talat-yen", name: "Savannakhet colonial downtown (Talat Yen)", city: "Savannakhet", country: "la",
    recognition: "The grid of French-colonial shophouses, villas and civic buildings around Talat Yen plaza in central Savannakhet.",
    categories: ["culture", "architecture", "walk"], budgetTier: "low",
    blurb: "Savannakhet keeps many French colonial shophouses and official buildings, most of them weathered but still characterful. The area around Talat Yen plaza includes the Art Deco Lao Chaleun Theatre, the 1926 former Thai consulate now a guesthouse, and the provincial museum in a renovated colonial administration building.",
    whyItFits: "For a free self-guided walk through the best-kept colonial streets in southern Laos.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Street-level viewing is free. A small downtown history exhibition above Lin's Cafe was listed as free, but its web link was dead, so not confirmed." },
    hours: "Street viewing at any time. The exhibition at Lin's Cafe was listed 08:30 to 20:00; not confirmed.",
    tips: ["Start at Talat Yen plaza and the co-cathedral, then follow the side streets on foot.", "Go in the cooler morning or late afternoon; many buildings are private or in poor repair, so view from the street."],
    scamWarnings: [],
    mapQuery: "Talat Yen Savannakhet Laos", coords: { lat: 16.55705, lng: 104.74838 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "We Are Lao - Savannakhet's Top Attractions", url: "https://wearelao.com/?p=8769" }, { org: "Tourism Laos - Savannakhet Province", url: "https://www.tourismlaos.org/central-provinces/savannakhet-province/" }, { org: "Wikivoyage (English) - Savannakhet", url: "https://en.wikivoyage.org/wiki/Savannakhet" }],
  },
  {
    id: "la-ext-heuan-hin-stone-house-savannakhet", name: "Heuan Hin (Stone House)", city: "Savannakhet", country: "la",
    recognition: "Ruins of an unfinished Khmer-era rest house south of Savannakhet, near the Mekong in Xayphouthong district.",
    categories: ["culture", "ruins", "history"], budgetTier: "low",
    blurb: "Tradition holds that Heuan Hin was one of 121 rest houses built under Jayavarman VII (1181 to 1218) along Khmer Empire roads. Sources say its architecture resembles Vat Phou in Champasak and Phimai in Thailand, and that authorities raised it to national heritage status in January 2026. An annual festival falls on a full moon in the spring.",
    whyItFits: "For history and Khmer-heritage enthusiasts willing to make a half-day trip by motorbike or hired vehicle.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "One source lists entry as free; not confirmed by the others. Transport cost not confirmed." },
    hours: "Listed as daily 08:00 to 16:00 (Tourism Laos and a photo-guide listing).",
    tips: ["The site is about 65 km south of Savannakhet by the sources' directions; confirm the route locally, as directions in the sources differ.", "Pair it with That Phon stupa in the same district if you have a vehicle."],
    scamWarnings: [],
    mapQuery: "Heuan Hin Stone House Xayphouthong Savannakhet Laos", coords: { lat: 16.21427, lng: 105.03129 },
    bookHint: "No booking; self-drive or hire a vehicle.", verified: "2026-12",
    sources: [{ org: "Tourism Laos - That Phon Stupa, Heuan Hin recognized as national heritage sites", url: "https://www.tourismlaos.org/2026/02/04/that-phon-stupa-heuan-hin-recognized-as-national-heritage-sites-in-savannakhet/" }, { org: "Tourism Laos - Savannakhet Province", url: "https://www.tourismlaos.org/central-provinces/savannakhet-province/" }, { org: "We Are Lao - Savannakhet's Top Attractions", url: "https://wearelao.com/?p=8769" }, { org: "Asiaphotos - Huen Hin", url: "https://www.asiaphotos.org/LAOS/PROVINCES/SAVANNAKHET/PHOTOS/Huen%20Hin/indexb.html" }],
  },
  {
    id: "la-ext-hin-nam-no-national-park-thakhek", name: "Hin Nam No National Park", city: "Thakhek", country: "la",
    recognition: "A karst national park in Boualapha district, Khammouane, home of the giant Xe Bang Fai river cave and a UNESCO World Heritage extension.",
    categories: ["nature", "park", "cave"], budgetTier: "high",
    blurb: "The park covers about 941 sq km of limestone escarpments, caves and forest, borders Vietnam's Phong Nha-Ke Bang and was added to the World Heritage site in 2025. Its record includes 1,520 plant species and seven primate species, and the Xe Bang Fai river runs about 7 km through a tunnel beneath its karst.",
    whyItFits: "For serious nature and caving travellers prepared for remote, guided access.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted gives park fees or tour prices. Visits are normally arranged through guides or operators; ask in Thakhek." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Access is limited and remote; arrange a guide or operator in Thakhek and confirm current access first.", "The river cave is dry-season only in other sources; check conditions before travelling."],
    scamWarnings: [],
    mapQuery: "Hin Namno National Park Boualapha Khammouane Laos", coords: { lat: 17.394, lng: 105.886906 },
    bookHint: "Arrange through a licensed guide or Thakhek operator.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Hin Namno National Park", url: "https://en.wikipedia.org/wiki/Hin_Namno_National_Park" }, { org: "Tourism Laos - Khammouane Province", url: "https://www.tourismlaos.org/central-provinces/khammouane-province/" }],
  },
  {
    id: "la-ext-phou-hin-poun-nbca-thakhek", name: "Phou Hin Poun National Protected Area", city: "Thakhek", country: "la",
    recognition: "A cave-riddled limestone karst reserve north of Thakhek, reachable by road or river and visited on organised kayak, hike and village-stay tours.",
    categories: ["nature", "park", "cave"], budgetTier: "mid",
    blurb: "Designated in 1993 and formerly called the Khammouane Limestone NBCA, the area covers about 1,801 sq km of tower karst, dry evergreen forest and scrub. It holds 113 mammal species and the Laotian rock rat, and Rough Guides calls it the most accessible of the province's three protected areas.",
    whyItFits: "For nature and cave travellers who want tours from Thakhek rather than a remote expedition.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no entry fee found. A Rough Guides listing gives a shared boat to Tham Lot Kong Lo at about 10 USD and a boat to Sala Hin Boun at 15 USD (dated figures)." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["A tour from Thakhek is described as easy and affordable to arrange.", "Bring a torch and rubber sandals for cave and river sections."],
    scamWarnings: [],
    mapQuery: "Phou Hin Poun National Protected Area Khammouane Laos", coords: { lat: 17.79361, lng: 104.78389 },
    bookHint: "Book a tour in Thakhek or Vientiane.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Phou Hin Poun NBCA", url: "https://en.wikipedia.org/wiki/Phou_Hin_Poun_National_Biodiversity_Conservation_Area" }, { org: "Rough Guides - Thakhek and around", url: "https://roughguides.com/laos/south-central-laos/thakhek-around/" }, { org: "We Are Lao - Khammouane's Top Attractions", url: "https://wearelao.com/?p=8855" }],
  },
  {
    id: "la-ext-khoun-kong-leng-lake-thakhek", name: "Khoun Kong Leng Lake (Blue Lagoon)", city: "Thakhek", country: "la",
    recognition: "A limestone-fed emerald lake about 30 km north-east of Thakhek, with trails round the shore and swimming near a wooden footbridge.",
    categories: ["nature", "swimming"], budgetTier: "low",
    blurb: "The lake is about 21 m deep at its centre and fed by an underground river, and the limestone gives its water a bright green colour. Local belief says it can ring a gong at night under a full moon, hence the name meaning evening gong.",
    whyItFits: "For a cool swim and a short walk on a day out from Thakhek.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source consulted states an entrance fee." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["The sources place swimming near the wooden footbridge.", "Distance is given as about 30 km from Thakhek; confirm the road with a local before setting out."],
    scamWarnings: [],
    mapQuery: "Khoun Kong Leng Lake Khammouane Laos", coords: { lat: 17.64139, lng: 104.8125 },
    bookHint: "No booking; self-drive or hire a vehicle.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Khoun Kong Leng Lake", url: "https://en.wikipedia.org/wiki/Khoun_Kong_Leng_Lake" }, { org: "We Are Lao - Khammouane's Top Attractions", url: "https://wearelao.com/?p=8855" }, { org: "Tourism Laos - Khammouane Province", url: "https://www.tourismlaos.org/central-provinces/khammouane-province/" }],
  },
  {
    id: "la-ext-tham-xiengliab-thakhek", name: "Tham Xiengliab (Xieng Liab Cave)", city: "Thakhek", country: "la",
    recognition: "A small cave with a river through it on the Route 12 side of Thakhek, lit by daylight through holes along a 200 m passage.",
    categories: ["nature", "cave"], budgetTier: "low",
    blurb: "Wikivoyage places it beside Tha Falang, about 15 km east along Route 12, and says it is not signposted in English. Another guide says sunlight enters through holes along a 200 m route, reached by boat in the green season or on foot when water is low.",
    whyItFits: "For cave fans who want a short, quiet cave near Thakhek away from the busier ones.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no fee stated in the sources consulted. Wikivoyage suggests small gifts for children if entering." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["Bring a torch.", "Water level decides whether you go by boat or on foot; ask locally."],
    scamWarnings: [],
    mapQuery: "Tham Xiengliab Tha Falang Khammouane Laos", coords: { lat: 17.46853, lng: 104.9131 },
    bookHint: "No booking; ask locally for access.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (English) - Thakhek", url: "https://en.wikivoyage.org/wiki/Thakhek" }, { org: "We Are Lao - Khammouane's Top Attractions", url: "https://wearelao.com/?p=8855" }],
  },
  {
    id: "la-ext-luang-namtha-museum", name: "Luang Namtha Museum", city: "Luang Namtha", country: "la",
    recognition: "The provincial museum of Luang Namtha, a mainly anthropological collection on Route 3 just before the Samakhixay stupa.",
    categories: ["culture", "museum"], budgetTier: "low",
    blurb: "The museum shows ethnic clothing, Khamu bronze drums, textiles, ceramics, tools, hand-made weapons and Buddhist items, with sections on archaeology and the revolution. Sources describe it as modest in size and place it about 2.5 km north of the tourist centre.",
    whyItFits: "For anyone planning a Nam Ha trek who wants context on the minority peoples of the province.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no source opened states the fee. Discover Laos hints a small fee may apply." },
    hours: "Listed as daily 08:30 to 16:30 on one tourism listing (Discover Laos); not confirmed by another source.",
    tips: ["Allow 30 to 60 minutes.", "Photography may be restricted in some sections."],
    scamWarnings: [],
    mapQuery: "Luang Namtha Museum Laos", coords: { lat: 21.005786, lng: 101.408186 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikipedia - Luang Namtha Museum", url: "https://en.wikipedia.org/wiki/Luang_Namtha_Museum" }, { org: "Discover Laos - Luang Namtha Museum", url: "https://discoverlaos.today/luang-namtha-1/thing-to-do/luang-namtha-musuem" }, { org: "We Are Lao - Luang Namtha's Heritage Sites", url: "https://wearelao.com/luang-namthas-heritage-sites-2/" }],
  },
  {
    id: "la-ext-luang-namtha-stupa", name: "Luang Namtha Stupa (That Luang Namtha)", city: "Luang Namtha", country: "la",
    recognition: "A golden-tipped hilltop stupa beside Samakhixay temple, east of the Namtha river, with views over the town.",
    categories: ["culture", "temple", "viewpoint"], budgetTier: "low",
    blurb: "Sources say two kings built it as a symbol of friendship, the original was lost to forest, and a new stupa was completed in 2004. It offers a clear view of Namtha town and the surrounding valley.",
    whyItFits: "For a short, free sunset or morning stop with a view of the town.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No admission fee stated in the sources opened; treat as free, not confirmed." },
    hours: "Listed as daily 06:00 to 18:00 on one tourism listing (Discover Laos); not confirmed elsewhere.",
    tips: ["Dress modestly.", "Sources disagree on which hill sites are meant by the town's two stupas; confirm on a map before setting out."],
    scamWarnings: [],
    mapQuery: "Luang Namtha Stupa Laos", coords: { lat: 21.00787, lng: 101.40361 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Discover Laos - Luang Namtha Stupa", url: "https://discoverlaos.today/luang-namtha-1/thing-to-do/luang-namtha-stupa" }, { org: "Phnom Penh Post - Stupas of northern Laos", url: "https://phnompenhpost.com/travel/stupas-must-see-historical-scenic-beauty-northern-laos" }, { org: "We Are Lao - Luang Namtha's Buddhist Temples and Shrines", url: "https://wearelao.com/?p=8483" }],
  },
  {
    id: "la-ext-that-phoum-pouk-luang-namtha", name: "That Phoum Pouk Stupa", city: "Luang Namtha", country: "la",
    recognition: "A hilltop stupa above the Namtha valley near the old town, rebuilt in 2003 beside the ruins of the original.",
    categories: ["culture", "temple", "viewpoint"], budgetTier: "low",
    blurb: "One guide says the original was built in 1628 as a symbol of friendship between the Lane Xang and Lanna kingdoms and was destroyed by an American bomber in 1966, with a new monument built beside the remains in 2003. It sits on a grassy hill near Nam Ngaen village about 15 minutes uphill from the airport.",
    whyItFits: "For history-minded visitors combining the old town with a hilltop view.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "No fee stated in the sources opened; not confirmed." },
    hours: "No fixed hours found in any source consulted.",
    tips: ["The 1628 founding and 1966 bombing come from one guide only; the 2003 rebuild is stated by two.", "Combine with the old Tai Yuan temples near the airport."],
    scamWarnings: [],
    mapQuery: "That Phum Phuk stupa Luang Namtha Laos", coords: { lat: 20.97163, lng: 101.38062 },
    bookHint: "No booking; walk or hire a tuk-tuk.", verified: "2026-12",
    sources: [{ org: "We Are Lao - Luang Namtha's Buddhist Temples and Shrines", url: "https://wearelao.com/?p=8483" }, { org: "The Crazy Tourist - Things to do in Luang Namtha", url: "https://www.thecrazytourist.com/15-best-things-to-do-in-luang-namtha-laos/" }, { org: "Phnom Penh Post - Stupas of northern Laos", url: "https://phnompenhpost.com/travel/stupas-must-see-historical-scenic-beauty-northern-laos" }],
  },
  {
    id: "la-ext-muang-sing-museum", name: "Muang Sing Museum", city: "Muang Sing", country: "la",
    recognition: "A two-storey wooden district museum in the centre of Muang Sing, in a former noble residence.",
    categories: ["culture", "museum"], budgetTier: "low",
    blurb: "The building was a local lord's residence in the early 20th century and shows Buddha images, bronze drums, farm tools and hand-made weapons of local peoples, plus 18th and 19th century religious pieces. Wikivoyage lists 5,000 kip entry and 5,000 kip more for a film on the Akha.",
    whyItFits: "For visitors to Muang Sing who want background on the Akha, Tai Lue and other groups before a village trip.",
    priceRange: { low: 5000, typical: 5000, high: 10000, currency: "LAK", note: "Wikivoyage lists 5,000 kip entry plus 5,000 kip for the Akha film; the page is dated, so confirm on site." },
    hours: "Wikivoyage lists Monday to Friday 09:00 to 11:30 and 13:30 to 15:30; not confirmed by a second source.",
    tips: ["Visit on a weekday; the listed hours exclude weekends.", "Wat Luang (Xieng Chai) is beside it."],
    scamWarnings: [],
    mapQuery: "Muang Sing Museum Luang Namtha Laos", coords: { lat: 21.19005, lng: 101.15129 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (English) - Muang Sing", url: "https://en.wikivoyage.org/wiki/Muang_Sing" }, { org: "We Are Lao - Luang Namtha's Heritage Sites", url: "https://wearelao.com/luang-namthas-heritage-sites-2/" }],
  },
  {
    id: "la-ext-xieng-khouang-provincial-museum-phonsavan", name: "Xieng Khouang Provincial Museum", city: "Phonsavan", country: "la",
    recognition: "The provincial museum of Xieng Khouang in Phonsavan, opened in mid-2018, ten minutes' walk from the town centre beside the Phoumy Vongvichit memorial.",
    categories: ["culture", "museum", "history"], budgetTier: "low",
    blurb: "Tourism Laos says the museum opened in mid-2018 and describes it as one of the more interesting provincial museums, covering the history of the area. Wikivoyage lists it as open Tuesday to Sunday, 09:00 to 16:00.",
    whyItFits: "For visitors who want local history alongside the Plain of Jars and the UXO centres.",
    priceRange: { low: 0, typical: 0, high: 0, currency: "LAK", note: "Not confirmed: no entrance fee stated in the sources consulted." },
    hours: "Wikivoyage lists Tuesday to Sunday, 09:00 to 16:00; not confirmed by a second source.",
    tips: ["Closed Mondays per the listed hours.", "Combine with the MAG UXO Visitor Information Centre in town."],
    scamWarnings: [],
    mapQuery: "Xieng Khouang Provincial Museum Phonsavan Laos", coords: { lat: 19.44476, lng: 103.21046 },
    bookHint: "No booking; walk in.", verified: "2026-12",
    sources: [{ org: "Wikivoyage (English) - Phonsavan", url: "https://en.wikivoyage.org/wiki/Phonsavan" }, { org: "Tourism Laos - Xieng Khouang Province", url: "https://www.tourismlaos.org/northern-provinces/xiangkhouang-province/" }],
  },
];
