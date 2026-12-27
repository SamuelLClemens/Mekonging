// Where each number in emergency-numbers.js was read, and the day it was read (never a build date).
// Its own file for the same reason as emergency-numbers.js: a new export must not be added to a module
// an open tab already holds. A number is verified when 3 or more distinct organisations list it; anything
// else carries "unverified" with the reason, and the SOS screen says so. Never call a number to test it.
// Both blocks are strict JSON: scripts/check-emergency-sources.py reads them.
export const SOURCES = {
  "uk-th": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/thailand/getting-help"},
  "ca-th": {"org": "Government of Canada travel advice", "url": "https://travel.gc.ca/destinations/thailand"},
  "uk-vi": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/vietnam/getting-help"},
  "ca-vi": {"org": "Government of Canada travel advice", "url": "https://travel.gc.ca/destinations/vietnam"},
  "uk-kh": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/cambodia/getting-help"},
  "ca-kh": {"org": "Government of Canada travel advice", "url": "https://travel.gc.ca/destinations/cambodia"},
  "uk-la": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/laos/getting-help"},
  "ca-la": {"org": "Government of Canada travel advice", "url": "https://travel.gc.ca/destinations/laos"},
  "gov-th": {"org": "Government of Thailand", "url": "https://thailand.go.th/issue-focus-detail/009-017"},
  "jp-th": {"org": "Ministry of Foreign Affairs of Japan", "url": "https://www.anzen.mofa.go.jp/m/mbemergencycontactnum_007.html"}, "rama-th": {"org": "Ramathibodi Poison Center, Mahidol University", "url": "https://www.rama.mahidol.ac.th/poisoncenter/en/contactus"}, "who-th": {"org": "World Health Organization", "url": "https://www.who.int/news-room/feature-stories/detail/why-the-world-needs-more-poisons-centres"}, "naewna-th": {"org": "Naewna", "url": "https://www.naewna.com/lady/485005"}, "md-th": {"org": "Marine Department of Thailand", "url": "https://laws.md.go.th/mrc/detail.php?page=page&id=Search_and_Rescue_Emergency_Response"}, "mot-th": {"org": "Ministry of Transport of Thailand", "url": "https://www.mot.go.th/en/services"}, "nation-th": {"org": "The Nation Thailand", "url": "https://www.nationthailand.com/news/general/40046819"}, "pattayamail-th": {"org": "Pattaya Mail", "url": "https://www.pattayamail.com/latestnews/news/pattaya-marine-officials-deploy-across-seven-locations-to-protect-loy-krathong-revelers-573014"},
  "jp-kh": {"org": "Ministry of Foreign Affairs of Japan", "url": "https://www.anzen.mofa.go.jp/m/mbemergencycontactnum_004.html"},
  "cz-th": {"org": "Ministry of Foreign Affairs of the Czech Republic", "url": "https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/thajsko/cestovani/health_care.html"},
  "cz-vi": {"org": "Ministry of Foreign Affairs of the Czech Republic", "url": "https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/vietnam/cestovani/health_care.html"},
  "cz-kh": {"org": "Ministry of Foreign Affairs of the Czech Republic", "url": "https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/kambodza/cestovani/health_care.html"},
  "nz-vi": {"org": "New Zealand Ministry of Foreign Affairs and Trade", "url": "https://www.mfat.govt.nz/en/countries-and-regions/asia/viet-nam/new-zealand-embassy/essential-numbers"},
  "vnn-vi": {"org": "VietNamNet (news)", "url": "https://vietnamnet.vn/en/new-emergency-hotline-launched-to-receive-disaster-related-information-2443433.html"},
  "dt-vi": {"org": "DTiNews, from the Vietnam Government Portal (news)", "url": "https://dtinews.dantri.com.vn/print/20160205170755073.htm"},
  "akp-kh": {"org": "Agence Kampuchea Presse, Cambodia state news agency (news)", "url": "https://cn.akp.gov.kh/post/detail/225"},
  "ppp-kh": {"org": "Phnom Penh Post, via Asia News Network (news)", "url": "https://asianews.network/cambodia-tourism-ministry-reissues-24-hour-emergency-hotline-guidance-for-tourists/"},
  "hr-kh": {"org": "Ministry of Foreign and European Affairs of Croatia", "url": "https://mvep.gov.hr/informacije-za-gradjane-244593/konzularne-informacije-22730/preporuke-za-putovanja-22854/upozorenja/245044?country=61"},
  "sg-kh": {"org": "Singapore Ministry of Foreign Affairs", "url": "https://www.mfa.gov.sg/Countries-Regions/C/Cambodia/Travel-Page"},
  "sg-la": {"org": "Singapore Ministry of Foreign Affairs", "url": "https://www.mfa.gov.sg/Countries-Regions/L/Lao-Peoples-Democratic-Republic/Travel-Page"},
  "lt-la": {"org": "Laotian Times (news)", "url": "https://laotiantimes.com/?p=19200"},
  "ukh-la": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/laos/health"},
  "jclao-la": {"org": "J&C Expat Services (Laos)", "url": "https://jclao.com/vientiane-rescue-call-1623-opens-additional-centre-in-hadxaifong/"},
  "uk-cn": {"org": "UK Government travel advice", "url": "https://www.gov.uk/foreign-travel-advice/china/getting-help"},
  "ca-cn": {"org": "Government of Canada travel advice", "url": "https://travel.gc.ca/destinations/china"},
  "jp-cn": {"org": "Ministry of Foreign Affairs of Japan", "url": "https://www.anzen.mofa.go.jp/m/mbemergencycontactnum_009.html"},
  "cz-cn": {"org": "Ministry of Foreign Affairs of the Czech Republic", "url": "https://mzv.gov.cz/jnp/cz/encyklopedie_statu/asie/cina/cestovani/health_care.html"}
};

export const RECORDS = {
  "th": {"199": {"checked": "2026-12-27", "sources": ["uk-th", "ca-th", "jp-th"]}, "1367": {"checked": "2026-12-27", "sources": ["rama-th", "who-th", "naewna-th"]}, "1199": {"checked": "2026-12-27", "sources": ["md-th", "mot-th", "nation-th", "pattayamail-th"]}, "1155": {"checked": "2026-12-23", "sources": ["uk-th", "ca-th", "gov-th", "jp-th", "cz-th"]}, "191": {"checked": "2026-12-23", "sources": ["uk-th", "ca-th", "gov-th", "jp-th", "cz-th"]}, "1669": {"checked": "2026-12-23", "sources": ["uk-th", "ca-th", "gov-th"]}},
  "vi": {"113": {"checked": "2026-12-23", "sources": ["uk-vi", "ca-vi", "nz-vi", "cz-vi"]}, "114": {"checked": "2026-12-23", "sources": ["uk-vi", "ca-vi", "nz-vi", "cz-vi"]}, "115": {"checked": "2026-12-23", "sources": ["uk-vi", "ca-vi", "nz-vi", "cz-vi"]}, "112": {"checked": "2026-12-23", "sources": ["uk-vi", "vnn-vi", "dt-vi"]}},
  "kh": {"117": {"checked": "2026-12-23", "sources": ["uk-kh", "ca-kh", "jp-kh", "cz-kh", "sg-kh"]}, "118": {"checked": "2026-12-23", "sources": ["uk-kh", "ca-kh", "jp-kh", "cz-kh", "sg-kh"]}, "119": {"checked": "2026-12-23", "sources": ["uk-kh", "ca-kh", "jp-kh", "cz-kh", "sg-kh"]}, "+855 16 654 736": {"checked": "2026-12-25", "sources": ["akp-kh", "ppp-kh", "hr-kh"]}},
  "la": {"1623": {"checked": "2026-12-27", "sources": ["sg-la", "ukh-la", "jclao-la"]}, "1191": {"checked": "2026-12-23", "sources": ["uk-la", "ca-la", "sg-la", "lt-la"]}, "1195": {"checked": "2026-12-23", "sources": ["uk-la", "ca-la", "sg-la", "lt-la"]}, "1190": {"checked": "2026-12-23", "sources": ["uk-la", "ca-la", "sg-la", "lt-la"]}, "021 251 128": {"checked": "2026-12-23", "sources": ["uk-la", "ca-la", "sg-la", "lt-la"]}},
  "cn": {"120": {"checked": "2026-12-27", "sources": ["uk-cn", "ca-cn", "jp-cn", "cz-cn"]}}
};
