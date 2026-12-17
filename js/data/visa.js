// Tourist ENTRY / VISA guidance per country. Rules DEPEND ON NATIONALITY and change
// often — every screen makes that explicit and links to the official portal. Produced by
// a research + adversarial-verify workflow (WebSearch): official e-visa URLs were checked
// as genuine government domains, and mandatory new arrival forms (Vietnam Digital Arrival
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
    "summary": "Vietnam entry rules depend on nationality; confirm officially. Many use the 90-day e-visa (open to all nationalities); 24 countries (mostly European, plus Japan and South Korea) get 45 days visa-free, most ASEAN 30. Since 15 April 2026 a free Digital Arrival Card is mandatory at major airports.",
    "options": [
      {
        "type": "visa-free",
        "who": "24 countries: Germany, France, Italy, Spain, UK, Russia, Denmark, Sweden, Norway, Finland, Japan, South Korea (to 14 March 2028); Belgium, Bulgaria, Croatia, Czechia, Hungary, Luxembourg, Netherlands, Poland, Romania, Slovakia, Slovenia, Switzerland (to 14 August 2028)",
        "duration": "45 days",
        "fee": "Free",
        "howApply": "No application; enter via an international checkpoint (air, land or sea). Passport valid 6+ months. Digital Arrival Card required at enforced airports."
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
    "landBorderNotes": "The e-visa is accepted at 27+ approved land gates (e.g. Moc Bai/Cambodia, Lao Bao/Laos) — confirm your exact gate is listed. Visa-on-arrival pre-approval letters are air-airports only, not land. Carry small USD cash for incidental fees. The free Digital Arrival Card is enforced at major airports, not yet all land gates — verify.",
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
    "summary": "Cambodia entry rules depend on nationality; confirm officially. ASEAN citizens generally enter visa-free (14-30 days); most others use the $30 e-visa or visa-on-arrival for 30 days, while a short list must obtain a visa in advance. An e-Arrival card is also required.",
    "options": [
      {
        "type": "visa-free",
        "who": "ASEAN nationals (Brunei, Indonesia, Laos, Malaysia, Philippines, Singapore, Thailand, Vietnam; Myanmar generally excluded)",
        "duration": "14-30 days, varies by nationality",
        "fee": "None",
        "howApply": "No advance visa; passport valid 6+ months. Duration is nationality-specific. Complete the e-Arrival card."
      },
      {
        "type": "e-visa",
        "who": "Most non-ASEAN nationalities (tourist T-class)",
        "duration": "30 days, single entry; valid for entry within ~3 months of issue",
        "fee": "USD $30 (reduced from $36 on 1 Jan 2025), plus card processing; extendable once for 30 days (~$30)",
        "howApply": "Apply online at the official portal evisa.gov.kh; upload photo, pay by card, receive PDF in ~3 business days. Separate e-Arrival card also required."
      },
      {
        "type": "visa-on-arrival",
        "who": "Most non-ASEAN nationalities arriving at international airports (Phnom Penh/Techo, Siem Reap Angkor, Sihanoukville) and many land/sea crossings",
        "duration": "30 days, single entry; extendable once for 30 days",
        "fee": "USD $30 tourist (bring exact USD cash, plus a passport photo)",
        "howApply": "Complete arrival form at the counter, present photo, pay in USD cash."
      },
      {
        "type": "visa-required",
        "who": "A short list of nationalities not eligible for e-visa/VOA (e.g. certain countries in Africa/Middle East/South Asia such as Afghanistan, Bangladesh, Iran, Iraq, Nigeria, Pakistan, Saudi Arabia, Sri Lanka, Sudan)",
        "duration": "Per visa granted",
        "fee": "Set by embassy",
        "howApply": "Apply in advance at a Cambodian embassy/consulate; confirm your nationality's status before travel."
      }
    ],
    "officialEvisa": {
      "name": "eVisa Kingdom of Cambodia - Ministry of Foreign Affairs and International Cooperation",
      "url": "https://www.evisa.gov.kh/"
    },
    "landBorderNotes": "Visa-on-arrival is available at major land crossings; the e-visa is accepted at four land posts - Poipet & Cham Yeam (Thailand), Bavet (Vietnam), Trapeang Kreal (Laos). Bring exact USD cash for VOA plus a passport photo. Thailand-Cambodia land crossings (Poipet, Cham Yeam) are closed at present (see Border crossings); fly in instead.",
    "overstay": "USD $10 per day, payable in cash on exit. Overstays of 30+ days require settling the fine plus a ~$30 exit visa, and risk detention, deportation and re-entry bans.",
    "scams": [
      "Poipet visa overcharge: officials/touts demand payment in Thai baht (~1,200-1,500 THB) or add a fake '100 baht stamp fee' versus the official $30.",
      "Fake pre-border 'visa offices': buses drop travellers at unofficial offices near Aranyaprathet charging $5-20 extra to arrange the visa - apply only at the official counter or evisa.gov.kh.",
      "Bogus e-visa websites: third-party lookalike sites impersonating the government portal charge inflated fees; use only evisa.gov.kh."
    ],
    "asOf": "2026-07-08",
    "sources": [
      {
        "org": "Royal Government of Cambodia - Official eVisa Portal (MFAIC)",
        "url": "https://www.evisa.gov.kh/"
      },
      {
        "org": "Cambodia eVisa - Ports of entry list",
        "url": "https://www.evisa.gov.kh/information/port_entry/3"
      },
      {
        "org": "Cambodia e-Arrival (official arrival card)",
        "url": "https://arrival.gov.kh/"
      },
      {
        "org": "VisasNews - Cambodia lowers electronic visa prices ($36 to $30)",
        "url": "https://visasnews.com/en/cambodia-lowers-electronic-visa-prices/"
      },
      {
        "org": "U.S. Department of State - Cambodia Travel Advisory",
        "url": "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Cambodia.html"
      },
      {
        "org": "Government of Canada - Travel Advice for Cambodia",
        "url": "https://travel.gc.ca/destinations/cambodia"
      }
    ],
    "confidence": "medium"
  },
  "la": {
    "summary": "Laos entry rules depend on nationality; confirm officially. ASEAN citizens plus Japan, South Korea, Russia, Belarus, Mongolia and Timor-Leste enter visa-free (30 days); others use the official e-visa or visa-on-arrival. Since 2026 all arrivals must file the Lao Digital Immigration Form (LDIF).",
    "options": [
      {
        "type": "visa-free",
        "who": "ASEAN nationals (Thailand, Vietnam, Cambodia, Singapore, Malaysia, Indonesia, Philippines, Brunei, Myanmar) plus Japan, South Korea, Russia, Belarus, Mongolia, Timor-Leste; Luxembourg/Switzerland get 15 days",
        "duration": "30 days (15 days for Luxembourg/Switzerland)",
        "fee": "Free",
        "howApply": "No visa needed; passport valid 6 months on arrival. Complete the LDIF online within 72h."
      },
      {
        "type": "e-visa",
        "who": "Most other nationalities not visa-exempt and not on the visa-required list",
        "duration": "30-day stay; e-visa valid ~60 days from issue, single entry",
        "fee": "Approx USD 35-52 total (visa fee plus service/processing; varies by nationality)",
        "howApply": "Apply on the official Lao eVisa portal (laoevisa.gov.la), typically 3 business days"
      },
      {
        "type": "visa-on-arrival",
        "who": "Most non-exempt nationalities; reduced fee for Chinese and Vietnamese citizens",
        "duration": "30 days, extendable twice up to 90 days total",
        "fee": "Approx USD 30-45 depending on nationality (about USD 20 for Chinese/Vietnamese); bring USD cash plus one 4x6cm photo",
        "howApply": "At eligible international airports and designated land/rail checkpoints; need a photo and address of accommodation"
      },
      {
        "type": "visa-required",
        "who": "Nationals of ~30+ listed countries (e.g. Afghanistan, Pakistan, Iran, Iraq, Syria and many others) must obtain a visa in advance",
        "duration": "As granted by the issuing mission",
        "fee": "Set by the embassy/consulate",
        "howApply": "Apply at a Lao embassy or consulate before travel"
      }
    ],
    "officialEvisa": {
      "name": "Lao Official Online Visa (Lao eVisa) - Department of Immigration, Lao PDR",
      "url": "https://laoevisa.gov.la/"
    },
    "landBorderNotes": "E-visa and VOA are accepted only at designated checkpoints, not all borders (Thai-Lao Friendship Bridges I-IV, Boten/China, and rail). Some are VOA-only. Carry crisp USD cash (~USD 40) plus small kip surcharges. All arrivals by air or land must also complete the LDIF online within 72h and show its QR code.",
    "overstay": "Overstay is fined per day (commonly cited around USD 10/day; some sources cite higher LAK amounts). No grace period; large fines or blacklisting possible. Pay at airport/border on exit.",
    "scams": [
      "Fake e-visa websites mimicking the official portal that overcharge (reports up to ~USD 135 vs the official ~USD 50); apply only via laoevisa.gov.la",
      "Missing entry-stamp scam - a visa fee is collected at some borders but no entry stamp is given, causing fines on departure; always verify your entry stamp",
      "Unofficial 'stamping/service fees' at land crossings (e.g. Chiang Rai/Thai-Lao borders), including weekend or 'overtime' surcharges"
    ],
    "asOf": "2026-07-08",
    "sources": [
      {
        "org": "Department of Immigration, Lao PDR - Visas",
        "url": "https://immigration.gov.la/en/visas"
      },
      {
        "org": "Lao Official Online Visa (Lao eVisa)",
        "url": "https://laoevisa.gov.la/"
      },
      {
        "org": "Department of Immigration, Lao PDR - Lao Digital Immigration Form (LDIF)",
        "url": "https://www.immigration.gov.la/"
      },
      {
        "org": "U.S. Embassy in Laos - Lao Visa Extension",
        "url": "https://la.usembassy.gov/lao-visa-extension/"
      },
      {
        "org": "Tilleke & Gibbins - Laos Announces Exemptions from Visa Overstay Fines",
        "url": "https://www.tilleke.com/insights/laos-announces-exemptions-visa-overstay-fines/"
      }
    ],
    "confidence": "medium"
  }
};

export function getVisa(cc) { return VISA[cc] || null; }
