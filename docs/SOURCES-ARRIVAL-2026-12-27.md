# Sources: arrival forms (MK-T17c) and two phone numbers, read 2026-12-27

The app's arrival-form facts are in `js/data/arrival-forms.js`. A fact is settled only with 3 agreeing publishers whose pages were opened.
Key: [O] page opened; [S] search result text only; (date) = publication/update date where seen.
Only [O] pages count. OK = 3 agreeing publishers opened; ESTIMATED = fewer than 3.

## Numbers
### 1378, Bumrungrad: ESTIMATED (BKK Families derives from the hospital; German Embassy page not opened)
1. Bumrungrad [O] "Emergencies - Appointments - Ambulance", 24h, 1378 Thailand only; also +66 2066 8888. https://www.bumrungrad.com/en/centers/emergency-center-bangkok-thailand
2. BKK Families [O] (checked 2026-11-09): "1378 or +66 2011 5222". It says it checked the hospital website, so it derives from publisher 1. https://www.bkkfamilies.com/healthcare/emergency-numbers
3. German Embassy Bangkok doctor list [S] (date not seen; fetch returned 400): 1378, press 9 for ambulance. https://bangkok.diplo.de/blob/1373598/933e5319faaca83119c883c8112a5d6f/aerzte-liste-data.pdf
Also: Bumrungrad's +66 2011 5222 / 02 011 5222 is a second published line [S]. Short codes may not dial from a roaming SIM (BKK Families), so show a +66 number beside it.

### 1623, Vientiane Rescue: stays on records sg-la, ukh-la and jclao-la
- GOV.UK [O]: "1623 or (0)20 5666 8825". https://www.gov.uk/foreign-travel-advice/laos/health
- US Embassy Laos [S] (undated; fetch returned 403): lists 1623 for Vientiane Rescue. The search attributed it to the services page. Page not opened, so it is not counted and replaces nothing. https://la.usembassy.gov/services/
- Singapore MFA: existing record sg-la (not reopened in this run). J&C (2015): existing jclao-la.
- Warning [S], unattributed: a notice dated 2026-03-19 said fuel shortage limited dispatch to life-threatening cases. No later update found.

## Thailand (TDAC)
Sources: M = https://tdac.immigration.go.th/manual/en/index.html [O] (no date);
E = https://colombo.thaiembassy.org/en/publicservice/thailand-digital-arrival-card-tdac [O] (updated 2026-03-23);
T = https://www.tilleke.com/insights/thailand-launches-mandatory-digital-arrival-card-for-foreign-nationals/3/ [O] (2025-04-22)
- Name Thailand Digital Arrival Card, URL https://tdac.immigration.go.th : OK (M, E, T)
- All non-Thai nationals, air, land and sea, since 2025-05-01: OK (M, E, T)
- Within 3 days before arrival: OK (M, E, T)
- Exempt: transit/transfer without passing immigration; Border Pass holders: ESTIMATED (E, T)
- Free: ESTIMATED (no official page opened states a fee; trip.com guide [S] https://www.trip.com/guide/arrival/thailand-arrival-card.html)
- New form for each entry: ESTIMATED [S]

## Vietnam (online pre-arrival declaration)
Sources: G = https://www.gov.uk/foreign-travel-advice/vietnam/entry-requirements [O];
V = https://www.vietnamtourism.com/en/vietnam-digital-arrival-card-what-the-pre-arrival [O] (updated 2026-11-23);
U = https://vn.usembassy.gov/notice-implementation-of-pre-arrival-declaration-for-international-visitors-arriving-at-airports-in-vietnam/ [S] (2026-06-17; fetch 403)
- URL https://prearrival.immigration.gov.vn : ESTIMATED (G, V)
- Airports: Tan Son Nhat (from 2026-04-15), Noi Bai, Da Nang, Cam Ranh, Phu Quoc: ESTIMATED (V; other guides [S]; G names only Tan Son Nhat)
- Who: foreign arrivals by air at those airports, visa or not: ESTIMATED (V; U [S])
- Within 3 days before arrival (V also: or on arrival): ESTIMATED (V, search text)
- Free: ESTIMATED (V)
- Officially NOT mandatory: ESTIMATED (G; V citing Ministry of Public Security and Vietnamese embassy notices up to 2026-09-30; Government of Canada [S], URL not captured). CONFLICT: U [S] calls it mandatory for all airports; airport staff and airlines reportedly require it. Suggested wording: "officially optional; airlines or officers may ask for it; fill it in".
- A separate health declaration from 1 July may apply (G): ESTIMATED, sources conflict.

## Cambodia (Cambodia e-Arrival)
Sources: G = https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements [O];
C = https://tourismcambodia.com/tripplanner/essential-information/cambodia-e-arrival-card.htm [O] (no date);
K = https://gotokh.com/cambodia-visa-guide-2026-e-visa-visa-on-arrival-and-entry-requirements/ [S] (2026)
- URL https://arrival.gov.kh (also an app): ESTIMATED (G, C; The Star 2025-04-10 [S] https://thestar.com.my/aseanplus/aseanplus-news/2025/04/10/cambodian-authorities-warn-against-illegal-immigration-websites)
- Within 7 days before arrival: ESTIMATED (G, C; K is search text)
- Free: ESTIMATED (G, C; K is search text)
- Air arrivals at Phnom Penh, Siem Reap, Sihanoukville: ESTIMATED (G; guides [S]). C names no checkpoints.
- All travellers, including visa holders and Cambodians: ESTIMATED (C)
- Tablets at immigration for those who did not file ahead: ESTIMATED (C)
- Land/sea use paper forms: ESTIMATED (third-party guides [S], no official notice found)
- Exemptions, transit: unknown.

## Laos (Lao Digital Immigration Form, LDIF)
Sources: G = https://www.gov.uk/foreign-travel-advice/laos/entry-requirements [O];
I = https://www.indianembassylaos.gov.in/page/lao-digital-immigration-form-ldif-to-streamline-border-procedure/ [O] (2025);
A = https://www.airasia.com/blog/laos/laos-digital-immigration-form-ldif/ [O] (2026-12-19);
Ea = https://www.easia-travel.com/travel-news/laos/laos-introduces-digital-immigration-registration-system-from-september-2025/ [O] (2025-08-29)
- URL https://immigration.gov.la : OK (I, A, Ea)
- Four points: Wattay, Luang Prabang, Pakse airports, Friendship Bridge I; from 2025-09-01: OK (I, A, Ea)
- All foreign nationals: OK (G, I, A)
- Within 3 days before arrival, and again before departure: OK (G, A, Ea)
- Free: ESTIMATED (A, Ea)
- Exempt: Lao citizens, permanent residents, Thai Border Pass holders: ESTIMATED (Ea only)
- Children need their own form: ESTIMATED (A only)
- Expansion to all checkpoints in 2026: announced (I, Ea) but NOT confirmed; A says the Department notice still lists four.

## App text problems
Fixed in MK-T17c: points 1 and 2, the "rejects earlier submissions" claim in point 3, and a matching 24-to-72-hour claim in `js/data/checklist.js`. The other points were left as they are.
1. guide.kh.js:42 "must complete ... before boarding": not supported. Sources say within 7 days before arrival, and C says tablets are available at immigration. Say "before you land (best before you fly)".
2. js/data/visa.js:90, 97, 139 say the Vietnam card is "mandatory"/"required"/"enforced" at major airports. Official status is voluntary (GOV.UK, MPS and embassy notices via vietnamtourism). This is the main error. Reword to "officially optional, may be asked for". guide.vi.js does not mention the card at all.
3. guide.th.js:39: core correct. Missing the transit and Border Pass exemptions (ESTIMATED). "The system rejects earlier submissions" was not verified. "Free" is ESTIMATED.
4. guide.la.js:37: agrees on four points and 3 days. "Australian and Canadian advice says a paper form is still accepted" not rechecked; GOV.UK says LDIF replaces paper at these points. "Friendship Bridge from Nong Khai" = Bridge I, correct. Could say a 2026 expansion was announced, unconfirmed.
5. info.kh.js:33 agrees; its verifyAt points at evisa.gov.kh, should be arrival.gov.kh if it is meant for this line.
6. Not an arrival-form point, check separately: Thai-Cambodian land crossings were reported closed in December 2025 [S] (https://www.aljazeera.com/news/2025/12/14/thailand-launches-new-offensive-as-cambodia-halts-all-border-crossings); current status not verified.
