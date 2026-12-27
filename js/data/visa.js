// Tourist ENTRY / VISA guidance per country. Rules DEPEND ON NATIONALITY and change
// often — every screen makes that explicit and links to the official portal. Produced by
// a research + adversarial-verify workflow (WebSearch): official e-visa URLs were checked
// as genuine government domains, and new arrival forms (Vietnam Digital Arrival
// Card, Laos LDIF) and pending reforms were caught. Guidance only; confirm officially.
export const VISA = {
  "th": {
    "exemption": { "days": 30, "countries": 60 },
    "summary": "Entry rules depend on nationality. Since 15 September 2026 the visa exemption is 30 days for 60 countries and territories (Royal Gazette, 31 August 2026), down from 60. All arrivals must file the TDAC online; confirm on official site.",
    "options": [
      {
        "type": "visa-free",
        "who": "60 countries and territories on the Royal Gazette list (check yours); Mauritius and Seychelles get 15 days; some bilateral agreements give 14, 30 or 90 days; nationality-dependent",
        "duration": "30 days (15 days for Mauritius and Seychelles) since 15 September 2026; one extension of up to 30 days at immigration, at their discretion",
        "fee": "Free (extension 1,900 THB)",
        "howApply": "No visa needed; complete the Thailand Digital Arrival Card (TDAC) online at tdac.immigration.go.th within 72h of arrival; carry proof of funds and onward travel"
      },
      {
        "type": "visa-on-arrival",
        "who": "Since 15 September 2026 only Azerbaijan, Belarus and Serbia are listed for VoA. Other nationalities use the exemption, the e-visa or a visa obtained in advance",
        "duration": "15 days, non-extendable",
        "fee": "2,000 THB, cash only",
        "howApply": "Apply at designated airports/land borders on arrival; TDAC required; proof of funds 10,000 THB/person (20,000/family)"
      },
      {
        "type": "e-visa",
        "who": "Nationalities not eligible for exemption or VoA who want a tourist visa",
        "duration": "60-day single-entry tourist visa (TR), extendable +30 days",
        "fee": "Approx. USD 30-40 / ~1,000-2,000 THB (varies by mission)",
        "howApply": "Apply online in advance at the official portal thaievisa.go.th; no in-person embassy visit for most"
      },
      {
        "type": "visa-required",
        "who": "Nationalities outside the exemption and VoA lists",
        "duration": "Per visa granted",
        "fee": "Varies by visa type",
        "howApply": "Obtain visa before travel via thaievisa.go.th or a Royal Thai Embassy/Consulate"
      }
    ],
    "officialEvisa": {
      "name": "Thailand E-Visa Official Website (Ministry of Foreign Affairs)",
      "url": "https://www.thaievisa.go.th/"
    },
    "landBorderNotes": "Visa-on-arrival and visa exemption are issued at major land crossings from Laos, Myanmar, Cambodia and Malaysia for eligible nationalities; carry the 2,000 THB VoA fee and 10,000 THB (20,000/family) proof-of-funds cash. Land visa-exempt entries are generally capped at two a year (not for Malaysia, Brunei, Indonesia, Singapore). TDAC required at all crossings. Thailand-Cambodia land crossings are closed at present (see Border crossings).",
    "overstay": "500 THB per day, capped at 20,000 THB. Overstays beyond 90 days trigger re-entry bans of 1 to 10 years; voluntary surrender is treated more leniently.",
    "scams": [
      "Fake police or officials demanding to inspect passports then extorting a fine for an alleged visa/overstay violation",
      "Third-party or fake visa/e-visa websites that overcharge or harvest data; only use thaievisa.go.th and tdac.immigration.go.th",
      "'Grand Palace/temple is closed today' tuk-tuk drivers diverting tourists to gem or tailor shops for commission"
    ],
    "asOf": "2026-12-04",
    "sources": [
      {
        "org": "Royal Thai Government - Thailand E-Visa (MFA)",
        "url": "https://www.thaievisa.go.th/"
      },
      {
        "org": "Thai Immigration Bureau - Thailand Digital Arrival Card (TDAC)",
        "url": "https://tdac.immigration.go.th/"
      },
      {
        "org": "U.S. Embassy & Consulate in Thailand - Thai Visas for Americans",
        "url": "https://th.usembassy.gov/thai-visas-for-americans/"
      },
      {
        "org": "U.S. Embassy Thailand - Common Scams to Avoid",
        "url": "https://th.usembassy.gov/common-scams-to-avoid/"
      },
      {
        "org": "Tourism Authority of Thailand - New 30-Day and 15-Day Visa Exemption Rules",
        "url": "https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules/"
      },
      {
        "org": "TTG Asia - Thailand Cuts Visa-Free Stay to 30 Days for 60 Countries",
        "url": "https://www.ttgasia.com/2026/09/08/thailand-cuts-visa-free-stay-to-30-days-for-60-countries/"
      },
      {
        "org": "Siam Legal - Thailand Approves End of 60-Day Visa-Free Stay",
        "url": "https://siam-legal.com/travel-to-thailand/thailand-approves-end-of-60-day-visa-free-stay/"
      },
      {
        "org": "Insubuy - Thailand Visa Update 2026: New 30-Day Rules",
        "url": "https://www.insubuy.com/thailand-visa-update-2026-30-day-visa-free-stay/"
      }
    ],
    "confidence": "medium"
  },
  "vi": {
    "exemption": { "days": 45, "countries": 24 },
    "summary": "Vietnam entry rules depend on nationality; confirm officially. Many use the 90-day e-visa (open to all nationalities); 24 countries (mostly European, plus Japan and South Korea) get 45 days visa-free, most ASEAN 30. The online arrival card for major airports is officially optional, but airlines or officers may ask for it, so fill it in.",
    "options": [
      {
        "type": "visa-free",
        "who": "24 countries: Germany, France, Italy, Spain, UK, Russia, Denmark, Sweden, Norway, Finland, Japan, South Korea (to 14 March 2028); Belgium, Bulgaria, Croatia, Czechia, Hungary, Luxembourg, Netherlands, Poland, Romania, Slovakia, Slovenia, Switzerland (to 14 August 2028)",
        "duration": "45 days",
        "fee": "Free",
        "howApply": "No application; enter via an international checkpoint (air, land or sea). Passport valid 6+ months. At major airports you may be asked for the Digital Arrival Card: officially optional, but fill it in."
      },
      {
        "type": "visa-free",
        "who": "Belarus, ordinary passports (own agreement, since 30 January 2025)",
        "duration": "30 days a visit, at most 90 days in a calendar year",
        "fee": "Free",
        "howApply": "No application; a stay longer than 30 days needs a visa obtained in advance."
      },
      {
        "type": "visa-free",
        "who": "30 days: Thailand, Malaysia, Singapore, Laos, Cambodia, Myanmar; 21 days: Philippines; 14 days: Brunei, Indonesia. Chile and Panama get 90 days",
        "duration": "14 to 30 days by nationality (90 for Chile and Panama)",
        "fee": "Free",
        "howApply": "No application; enter via an international checkpoint."
      },
      {
        "type": "e-visa",
        "who": "All nationalities/territories (policy extended to every country in 2025); the standard route for travellers without a visa exemption",
        "duration": "Up to 90 days, single or multiple entry",
        "fee": "USD 25 single entry / USD 50 multiple entry",
        "howApply": "Apply online at the official portal evisa.gov.vn; approval typically 3-5 working days; print the e-visa to show on arrival."
      },
      {
        "type": "visa-on-arrival",
        "who": "Travellers arriving by AIR who first obtain a pre-approval letter through a licensed agent (being superseded by the e-visa)",
        "duration": "Commonly 30-90 days depending on the approval letter",
        "fee": "Stamping fee ~USD 25 (single) paid in cash at the airport counter, plus the agent's service fee",
        "howApply": "Obtain pre-approval letter before departure, then collect the visa stamp at a designated international airport. Not available at land borders."
      },
      {
        "type": "visa-required",
        "who": "Travellers whose purpose or length of stay is not covered by exemption/e-visa (e.g. work, some long stays), or those from categories needing an embassy visa",
        "duration": "Per visa type",
        "fee": "Varies by type and mission",
        "howApply": "Apply at a Vietnamese embassy/consulate or via a sponsoring entity."
      }
    ],
    "officialEvisa": {
      "name": "Vietnam National Electronic Visa System (Immigration Department, Ministry of Public Security)",
      "url": "https://evisa.gov.vn/"
    },
    "landBorderNotes": "The e-visa is accepted at 27+ approved land gates (e.g. Moc Bai/Cambodia, Lao Bao/Laos); confirm your exact gate is listed. Visa-on-arrival pre-approval letters are air-airports only, not land. Carry small USD cash for incidental fees. The Digital Arrival Card for major airports is officially optional but may be asked for; it is not confirmed for land gates.",
    "overstay": "Under Decree 282 (from 15 Dec 2025): 1-15 days ~VND 500,000-2,000,000 (~USD 19-76) plus warning; longer overstays escalate to ~VND 40,000,000, with deportation and entry bans possible.",
    "scams": [
      "Third-party 'official-looking' reseller websites that mimic the government portal and charge inflated fees or hidden service charges — apply only at evisa.gov.vn.",
      "'Expedited/urgent processing' upsells promising same-day approval for large extra fees that are unnecessary for standard tourists.",
      "Agents or fixers at land borders demanding extra cash 'stamping' or 'facilitation' payments beyond the official fee."
    ],
    "asOf": "2026-12-17",
    "sources": [
      {
        "org": "Vietnam National Electronic Visa System (Immigration Department)",
        "url": "https://evisa.gov.vn/"
      },
      {
        "org": "Vietnam Immigration - Digital Arrival Card (pre-arrival portal)",
        "url": "https://prearrival.immigration.gov.vn/"
      },
      {
        "org": "U.S. Embassy & Consulate in Vietnam - Vietnamese Visas and Entry/Exit",
        "url": "https://vn.usembassy.gov/vietnamese-visas-and-entry-exit/"
      },
      {
        "org": "Vietnam Tourism (official) - visa exemption for European countries",
        "url": "https://vietnam.travel/things-to-do/viet-nam-waives-visas-citizens-12-countries"
      },
      {
        "org": "Viet Nam Government News - visas waived for citizens of 24 countries",
        "url": "https://en.baochinhphu.vn/viet-nam-waives-visas-for-citizens-of-24-countries-from-mid-august-111250815144715035.htm"
      },
      {
        "org": "Embassy of Belarus in Vietnam - visa-free agreement in force from 30 January 2025",
        "url": "https://vietnam.mfa.gov.by/en/embassy/news/f5f4061212b78e80.html"
      },
      {
        "org": "VietnamNet - Vietnam-Belarus visa-free travel agreement",
        "url": "https://vietnamnet.vn/en/vietnam-belarus-visa-free-travel-agreement-takes-effect-january-30-2025-2365452.html"
      },
      {
        "org": "Viet Nam News - Belarus visa waiver for ordinary passports",
        "url": "https://vietnamnews.vn/politics-laws/1691089/belarus-first-country-to-waive-visa-requirements-for-vietnamese-citizens.html"
      },
      {
        "org": "Vietnam News - new overstay penalties (Decree 282)",
        "url": "https://vietnamnews.vn/society/1731763/viet-nam-tightens-penalties-for-foreign-overstays-under-new-decree.html"
      }
    ],
    "confidence": "medium"
  },
  "kh": {
    "summary": "Cambodia entry rules depend on nationality; confirm officially. ASEAN citizens enter visa-free for 14 to 60 days. Most others buy a 30-day e-visa or visa on arrival, about USD 30. Some nationalities need a visa in advance. Everyone who arrives by air also files the free e-Arrival card.",
    "options": [
      {
        "type": "visa-free",
        "who": "Ordinary passports of Brunei, Indonesia, Laos, Malaysia, Maldives, Myanmar, Philippines, Seychelles, Singapore, Thailand and Vietnam",
        "duration": "30 days for Indonesia, Laos, Malaysia, Maldives, Philippines, Singapore and Vietnam; 15 for Seychelles; 14 for Brunei and Myanmar; 60 for Thailand (press reports give Thai citizens a shorter stay: confirm). From the Cambodian foreign ministry's list of 20 October 2026.",
        "fee": "Free",
        "howApply": "No visa needed; passport valid 6 months. The visa-free trial for Chinese citizens ended on 15 October 2026; check for a renewal. File the e-Arrival card if you fly in."
      },
      {
        "type": "e-visa",
        "who": "Most other nationalities (tourist T-class)",
        "duration": "30 days, single entry. Estimated: enter within about 3 months of issue; one extension of 30 days costs USD 30 to 45 at an agent.",
        "fee": "USD 30 (estimated)",
        "howApply": "Apply at the official portal, evisa.gov.kh, at least 4 days before you travel. Upload a photo and pay by card. If you fly in, file the e-Arrival card too."
      },
      {
        "type": "visa-on-arrival",
        "who": "Most other nationalities, at the international airports (Techo Phnom Penh, Siem Reap Angkor, Sihanoukville) and major land crossings",
        "duration": "30 days, single entry; one extension of 30 days",
        "fee": "USD 30 (estimated)",
        "howApply": "Fill in the form at the counter and pay in exact USD cash. Carry a passport photo: UK advice says you need one, Canadian advice says you do not."
      },
      {
        "type": "visa-required",
        "who": "Estimated, because published lists differ: Afghanistan, Algeria, Bangladesh, Iran, Iraq, Nigeria, Pakistan, Saudi Arabia, Sri Lanka and Sudan",
        "duration": "Per visa granted",
        "fee": "Set by embassy",
        "howApply": "Ask a Cambodian embassy before you book. It confirms whether your nationality can use the e-visa."
      }
    ],
    "officialEvisa": {
      "name": "eVisa Kingdom of Cambodia - Ministry of Foreign Affairs and International Cooperation",
      "url": "https://www.evisa.gov.kh/"
    },
    "landBorderNotes": "Visa on arrival is available at major land crossings; bring exact USD cash and a passport photo. Estimated: the e-visa works at four land posts, Poipet and Cham Yeam (Thailand), Bavet (Vietnam) and Trapeang Kreal (Laos); check the list at evisa.gov.kh before you go. The Thailand-Cambodia crossings are closed at present (see Border crossings); fly in instead.",
    "overstay": "You pay a fine for every day, on departure. Estimated: USD 10 per day; no official source confirms the amount. UK advice says the fine has no upper limit, that you may be detained and deported, and that after 30 days you must leave the country as well as pay.",
    "scams": [
      "Poipet visa overcharge: officials/touts demand payment in Thai baht (~1,200-1,500 THB) or add a fake '100 baht stamp fee' versus the official $30.",
      "Fake pre-border 'visa offices': buses drop travellers at unofficial offices near Aranyaprathet charging $5-20 extra to arrange the visa - apply only at the official counter or evisa.gov.kh.",
      "Bogus e-visa websites: third-party lookalike sites impersonating the government portal charge inflated fees; use only evisa.gov.kh."
    ],
    "asOf": "2026-12-17",
    "sources": [
      {
        "org": "Cambodian Ministry of Foreign Affairs - Visa exemption list, 20 October 2026",
        "url": "https://www.mfaic.gov.kh/en/2025-03-26-visa-exemption-list-of-visa-exemption-between-cambodia-and-other-countries-15-22-56"
      },
      {
        "org": "Cambodia e-Arrival (official arrival card)",
        "url": "https://arrival.gov.kh/"
      },
      {
        "org": "General Department of Immigration, Cambodia",
        "url": "https://www.immigration.gov.kh/"
      },
      {
        "org": "UK Foreign, Commonwealth & Development Office - Cambodia entry requirements",
        "url": "https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements"
      },
      {
        "org": "Government of Canada - Travel Advice for Cambodia",
        "url": "https://travel.gc.ca/destinations/cambodia"
      },
      {
        "org": "Australian Government - Smartraveller: Cambodia",
        "url": "https://www.smartraveller.gov.au/destinations/asia/cambodia"
      }
    ],
    "confidence": "medium"
  },
  "la": {
    "summary": "Laos entry rules depend on nationality; confirm officially. Most ASEAN citizens, Japan, South Korea, Russia and Mongolia enter visa-free for 30 days. Most others buy a 30-day e-visa (USD 50) or a visa on arrival. At the three main airports and Friendship Bridge I, an arrival form is also needed, on paper or online.",
    "options": [
      {
        "type": "visa-free",
        "who": "Brunei, Cambodia, Indonesia, Japan, Malaysia, Mongolia, Philippines, Russia, Singapore, South Korea, Thailand and Vietnam; Luxembourg and Switzerland; Myanmar. Belarus and Timor-Leste are reported visa-free, but the official fee page does not list them: confirm.",
        "duration": "30 days; 15 for Luxembourg and Switzerland; 14 for Myanmar (official e-visa fee page)",
        "fee": "Free",
        "howApply": "No visa needed; passport valid 6 months. The immigration department does not extend a visa-free stay, except in an emergency."
      },
      {
        "type": "e-visa",
        "who": "Most other nationalities. The official site lists who can apply.",
        "duration": "30 days, single entry; enter within 60 days of approval",
        "fee": "USD 50 + bank charge",
        "howApply": "Apply at laoevisa.gov.la, 5 to 60 days before you arrive; about 3 working days. Comoros citizens pay USD 35. The fee is not refunded. Print the approval letter. It is valid at 9 entry points only: see Land borders."
      },
      {
        "type": "visa-on-arrival",
        "who": "Most nationalities that are not visa-free",
        "duration": "30 days; can be extended twice, 60 more days in total",
        "fee": "USD 30 to 45 (estimated)",
        "howApply": "At Vientiane, Luang Prabang and Pakse airports and some international land crossings. The fee depends on nationality; only travel agents publish it. Bring USD cash, a 4x6 cm photo and the address where you will stay."
      },
      {
        "type": "visa-required",
        "who": "Nationalities the official e-visa site does not list, for example Afghanistan, Bangladesh, Iran, Iraq, Nigeria, Pakistan, Sudan, Syria and Yemen",
        "duration": "As granted by the issuing mission",
        "fee": "Set by the embassy/consulate",
        "howApply": "Ask a Lao embassy or consulate before you book"
      }
    ],
    "officialEvisa": {
      "name": "Lao Official Online Visa (Lao eVisa) - Department of Immigration, Lao PDR",
      "url": "https://laoevisa.gov.la/"
    },
    "landBorderNotes": "The e-visa works at 9 entry points only: Vientiane, Luang Prabang and Pakse airports; Friendship Bridges I, II and IV; the Boten road crossing; Boten and Khamsavath railway stations. Anywhere else the e-visa does not work and its fee is lost: some crossings sell a visa on arrival, others give no visa at all, so check yours under Borders. The online form (LDIF) covers the three airports and Friendship Bridge I since 1 September 2025: file it within 3 days before you arrive and again before you leave. Australian and Canadian advice says a paper form is still accepted.",
    "overstay": "You pay a fine for every day, and you risk arrest. Estimated: USD 10 per day; no official source confirms the amount. UK advice warns of a fine worth USD 2,000, deportation and a ban if a visa is not extended within 90 days. Make sure your passport is stamped when you enter.",
    "scams": [
      "Fake e-visa websites mimicking the official portal that overcharge (reports up to ~USD 135 vs the official ~USD 50); apply only via laoevisa.gov.la",
      "Missing entry-stamp scam - a visa fee is collected at some borders but no entry stamp is given, causing fines on departure; always verify your entry stamp",
      "Unofficial 'stamping/service fees' at land crossings (e.g. Chiang Rai/Thai-Lao borders), including weekend or 'overtime' surcharges"
    ],
    "asOf": "2026-12-17",
    "sources": [
      {
        "org": "Lao eVisa - Fees and visa-free stays by nationality",
        "url": "https://laoevisa.gov.la/fee-calculator"
      },
      {
        "org": "Lao eVisa - Questions and answers, entry points",
        "url": "https://laoevisa.gov.la/faq"
      },
      {
        "org": "Lao eVisa - Who can apply",
        "url": "https://laoevisa.gov.la/article/who_can_apply"
      },
      {
        "org": "Department of Immigration, Lao PDR - Visa extension",
        "url": "https://immigration.gov.la/en/services/1"
      },
      {
        "org": "Department of Immigration, Lao PDR - Online form (LDIF) notice",
        "url": "https://immigration.gov.la/en/news"
      },
      {
        "org": "UK Foreign, Commonwealth & Development Office - Laos entry requirements",
        "url": "https://www.gov.uk/foreign-travel-advice/laos/entry-requirements"
      },
      {
        "org": "Government of Canada - Travel Advice for Laos",
        "url": "https://travel.gc.ca/destinations/laos"
      },
      {
        "org": "Australian Government - Smartraveller: Laos",
        "url": "https://www.smartraveller.gov.au/destinations/asia/laos"
      },
      {
        "org": "U.S. Department of Commerce - Laos business travel",
        "url": "https://www.trade.gov/country-commercial-guides/laos-business-travel"
      }
    ],
    "confidence": "medium"
  }
};

export function getVisa(cc) { return VISA[cc] || null; }
