// Arrival forms per country (MK-T17c). Sources and verdicts: docs/SOURCES-ARRIVAL-2026-12-27.md.
// estimated: fewer than 3 publishers whose pages were opened agree. A new file on purpose (lazy data rule).
export const ARRIVAL_FORMS = {
  th: {
    name: 'Thailand Digital Arrival Card (TDAC)',
    url: 'https://tdac.immigration.go.th',
    checked: '2026-12-27',
    facts: [
      { text: 'Official site: tdac.immigration.go.th', estimated: false },
      { text: 'All non-Thai nationals file it, by air, land and sea, since 1 May 2025.', estimated: false },
      { text: 'File within 3 days before you arrive.', estimated: false },
      { text: 'Not needed for transit without passing immigration, or with a Border Pass.', estimated: true },
      { text: 'It is free.', estimated: true },
      { text: 'File a new form for each entry.', estimated: true },
    ],
    sources: [
      { org: 'Thai Immigration Bureau: TDAC manual', url: 'https://tdac.immigration.go.th/manual/en/index.html' },
      { org: 'Royal Thai Embassy, Colombo: TDAC', url: 'https://colombo.thaiembassy.org/en/publicservice/thailand-digital-arrival-card-tdac' },
      { org: 'Tilleke & Gibbins: Thailand launches mandatory digital arrival card', url: 'https://www.tilleke.com/insights/thailand-launches-mandatory-digital-arrival-card-for-foreign-nationals/3/' },
    ],
  },
  vi: {
    name: 'Vietnam online pre-arrival declaration',
    url: 'https://prearrival.immigration.gov.vn',
    checked: '2026-12-27',
    facts: [
      { text: 'Official site: prearrival.immigration.gov.vn', estimated: true },
      { text: 'Officially optional according to UK government advice, but a US Embassy notice calls it mandatory and airlines or officers may ask for it, so fill it in.', estimated: true },
      { text: 'For foreign visitors flying into Ho Chi Minh City, Hanoi, Da Nang, Cam Ranh or Phu Quoc, with or without a visa.', estimated: true },
      { text: 'File within 3 days before you arrive.', estimated: true },
      { text: 'It is free.', estimated: true },
    ],
    sources: [
      { org: 'GOV.UK: Vietnam entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/vietnam/entry-requirements' },
      { org: 'Vietnam Tourism: the pre-arrival declaration', url: 'https://www.vietnamtourism.com/en/vietnam-digital-arrival-card-what-the-pre-arrival' },
      { org: 'US Embassy in Vietnam: notice (seen as search text only)', url: 'https://vn.usembassy.gov/notice-implementation-of-pre-arrival-declaration-for-international-visitors-arriving-at-airports-in-vietnam/' },
    ],
  },
  kh: {
    name: 'Cambodia e-Arrival',
    url: 'https://arrival.gov.kh',
    checked: '2026-12-27',
    facts: [
      { text: 'Official site: arrival.gov.kh', estimated: true },
      { text: 'For air arrivals at Phnom Penh, Siem Reap and Sihanoukville.', estimated: true },
      { text: 'All travellers file it, including visa holders and Cambodians.', estimated: true },
      { text: 'File within 7 days before you arrive.', estimated: true },
      { text: 'It is free.', estimated: true },
      { text: 'If you did not file ahead, there are tablets at immigration.', estimated: true },
      { text: 'Land and sea crossings use paper forms.', estimated: true },
    ],
    sources: [
      { org: 'GOV.UK: Cambodia entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/cambodia/entry-requirements' },
      { org: 'Tourism Cambodia: e-Arrival card', url: 'https://tourismcambodia.com/tripplanner/essential-information/cambodia-e-arrival-card.htm' },
    ],
  },
  la: {
    name: 'Lao Digital Immigration Form (LDIF)',
    url: 'https://immigration.gov.la',
    checked: '2026-12-27',
    facts: [
      { text: 'Official site: immigration.gov.la', estimated: false },
      { text: 'Used at Wattay, Luang Prabang and Pakse airports and Friendship Bridge I, since 1 September 2025.', estimated: false },
      { text: 'All foreign nationals file it.', estimated: false },
      { text: 'File within 3 days before you arrive, and again before you leave.', estimated: false },
      { text: 'It is free.', estimated: true },
      { text: 'Not needed for Lao citizens, permanent residents or Thai Border Pass holders.', estimated: true },
      { text: 'Children need their own form.', estimated: true },
      { text: 'More checkpoints were announced for 2026 but are not confirmed.', estimated: true },
    ],
    sources: [
      { org: 'GOV.UK: Laos entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/laos/entry-requirements' },
      { org: 'Embassy of India, Vientiane: LDIF', url: 'https://www.indianembassylaos.gov.in/page/lao-digital-immigration-form-ldif-to-streamline-border-procedure/' },
      { org: 'AirAsia: Laos digital immigration form', url: 'https://www.airasia.com/blog/laos/laos-digital-immigration-form-ldif/' },
      { org: 'Easia Travel: Laos digital immigration registration', url: 'https://www.easia-travel.com/travel-news/laos/laos-introduces-digital-immigration-registration-system-from-september-2025/' },
    ],
  },
};
