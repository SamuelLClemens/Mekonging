// Local languages with at least one million speakers in Thailand, Vietnam, Cambodia and Laos (slice L3).
// Every row cites a page that was read for it (Wikipedia, which cites the underlying census or Ethnologue figure; Ethnologue itself
// was not readable, so its numbers are quoted as shown there). The figure and its year are kept exactly as shown.
// `areas` are ISO 3166-2 province codes from the page's own list of where the language is spoken (Isan: the north-eastern region the
// page names). `phrasebook` is the Talk code when a phrasebook exists; none of these has one yet (slice L4).
// Left out, with the reason, are listed in LANGMAP_LEFT_OUT; Cambodia has no language other than Khmer at that size.
const WP = 'https://en.wikipedia.org/wiki/';
const NE = ['TH-30','TH-31','TH-32','TH-33','TH-34','TH-35','TH-36','TH-37','TH-38','TH-39','TH-40','TH-41','TH-42','TH-43','TH-44','TH-45','TH-46','TH-47','TH-48','TH-49'];
export const LANGMAP_LANGS = [
  { id: 'isan', name: 'Isan', native: 'ภาษาไทยถิ่นอีสาน', family: 'Kra-Dai', country: 'Thailand', areas: NE,
    figure: '13 to 16 million first-language speakers (2005)', src: 'Isan language', url: WP + 'Isan_language', phrasebook: null },
  { id: 'nod', name: 'Northern Thai (Kam Mueang)', native: 'กำเมือง', family: 'Kra-Dai', country: 'Thailand',
    areas: ['TH-50','TH-51','TH-52','TH-53','TH-54','TH-55','TH-56','TH-57','TH-58'],
    figure: '6 million (2015)', src: 'Northern Thai language', url: WP + 'Northern_Thai_language', phrasebook: null },
  { id: 'sou', name: 'Southern Thai (Pak Tai)', native: 'ภาษาไทยถิ่นใต้', family: 'Kra-Dai', country: 'Thailand',
    areas: ['TH-80','TH-90','TH-91','TH-86','TH-83'],
    figure: '4.5 million (2006)', src: 'Southern Thai language', url: WP + 'Southern_Thai_language', phrasebook: null },
  { id: 'kxm', name: 'Northern Khmer', native: 'ខ្មែរលើ', family: 'Austroasiatic', country: 'Thailand',
    areas: ['TH-32','TH-33','TH-31'],
    figure: '1.4 million, very few monolingual (2006)', src: 'Northern Khmer language', url: WP + 'Northern_Khmer_language', phrasebook: null },
  { id: 'pml', name: 'Pattani Malay', native: 'Baso Yawi', family: 'Austronesian', country: 'Thailand',
    areas: ['TH-94','TH-95','TH-96'],
    figure: '1.1 million first-language (Ethnologue, 2014); 1.4 million (2011 report to the UN committee)', src: 'Languages of Thailand', url: WP + 'Languages_of_Thailand', phrasebook: null },
  { id: 'tyz', name: 'Tay', native: 'Tiểng Tày', family: 'Kra-Dai', country: 'Vietnam', areas: ['VN-04','VN-13'],
    figure: '1.63 million (2009)', src: 'Tày language', url: WP + 'Tày_language', phrasebook: null },
  { id: 'mtq', name: 'Muong', native: 'Thiểng Mường', family: 'Austroasiatic', country: 'Vietnam',
    areas: ['VN-14','VN-21','VN-68','VN-05','VN-18','VN-06'],
    figure: '1.5 million (2019 census)', src: 'Mường language', url: WP + 'Muong_language', phrasebook: null },
  { id: 'nut', name: 'Nung', native: 'Nùng', family: 'Kra-Dai', country: 'Vietnam', areas: ['VN-04','VN-09'],
    figure: '1.08 million in the ethnic group (2019 census); 968,800 speakers (2009)', src: 'Nùng language (Tai)', url: WP + 'Nùng_language', phrasebook: null },
];
export const LANGMAP_LEFT_OUT = [
  'Hmong in Vietnam: 1,393,547 (2019 census, ethnic group; Hmong people), but no page read lists its provinces, so it is not drawn.',
  'Tai peoples of Vietnam (Thai ethnic group, 1.82 million, 2019): no per-language speaker count was read.',
  'Teochew: no figure for Thailand, Vietnam, Cambodia or Laos was read.',
  'Under one million: Chinese (Hoa) in Vietnam, Karen, Khmu in Laos, Dao, Cham, Jarai, Ede, Bahnar, Koho, Hre, Sedang, Stieng, Raglai, Hmong in Laos and Thailand.',
  'Cambodia: no language other than Khmer reaches one million.',
  'Vietnamese, Thai, Lao and Khmer are the national languages and are not drawn.',
];
