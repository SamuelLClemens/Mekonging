# Source link check, 2026-12-28 (MK-SRC-LINKS)

Method: lychee over the 136 URL entries (133 unique) in `js/data/emergency-sources.js`, `js/data/visa.js`,
`js/data/borders.js`, `js/data/closed-crossings.js`, `js/screens/country-info.js` and `docs/SOURCES-*.md`.
Every failure was then opened in a real browser. A page that loads is not proof that it still states the fact.

## Result

- 123 passed, 13 failed the script check, none answered 404 or 410.
- No link was changed.

## The 13 script failures

| URL | Script result | Browser result |
| --- | --- | --- |
| https://www.evisa.gov.kh/ | 302 | Not verified: bot challenge page in the browser |
| https://th.usembassy.gov/thai-visas-for-americans/ | 403 | Loads with the expected title |
| https://vn.usembassy.gov/vietnamese-visas-and-entry-exit/ | 403 | Loads with the expected title |
| https://www.smartraveller.gov.au/destinations/asia/laos | no response | Loads with the expected title |
| https://www.mfat.govt.nz/en/countries-and-regions/asia/viet-nam/new-zealand-embassy/essential-numbers | 500 | Loads with the expected title |
| https://th.usembassy.gov/common-scams-to-avoid/ | 403 | Loads with the expected title |
| https://bangkok.diplo.de/blob/1373598/933e5319faaca83119c883c8112a5d6f/aerzte-liste-data.pdf | 400 | Not verified: bot challenge page in the browser (HTTP 400) |
| https://www.smartraveller.gov.au/destinations/asia/cambodia | no response | Loads with the expected title |
| https://en.thairath.co.th/news/politic/2945236 | no response | Loads with the expected title |
| https://la.usembassy.gov/services/ | 403 | Loads with the expected title |
| https://vn.usembassy.gov/notice-implementation-of-pre-arrival-declaration-for-international-visitors-arriving-at-airports-in-vietnam/ | 403 | Loads with the expected title |
| https://www.trade.gov/country-commercial-guides/laos-business-travel | no response | Loads with the expected title |
| https://gotokh.com/cambodia-visa-guide-2026-e-visa-visa-on-arrival-and-entry-requirements/ | no response | Loads with the expected title |

## Redirects seen with curl (9)

Each leads to the same content at a new address, not to a home page. Update a URL only with its data file.

- https://laotiantimes.com/?p=19200 to https://laotiantimes.com/2019/07/02/blue-emergency-polls-in-vientiane-to-provide-real-time-emergency-response-service/
- https://says.com/my/lifestyle/thailand-to-replace-main-malaysia-border-crossing-with-new-checkpoint-from-11-july to https://says.com/my/lifestyle/travel-lifestyle/thailand-to-replace-main-malaysia-border-crossing-with-new-checkpoint-from-11-july
- https://tdac.immigration.go.th to https://tdac.immigration.go.th/arrival-card/
- https://tdac.immigration.go.th/ to https://tdac.immigration.go.th/arrival-card/
- https://www.indianembassylaos.gov.in/page/lao-digital-immigration-form-ldif-to-streamline-border-procedure/ to https://www.indianembassylaos.gov.in//page.php?id=lao-digital-immigration-form-ldif-to-streamline-border-procedure
- https://www.mfa.gov.sg/Countries-Regions/C/Cambodia/Travel-Page to https://www.mfa.gov.sg/travelling-overseas/travel-advisories-notices-and-visa-information/cambodia/
- https://www.mfa.gov.sg/Countries-Regions/L/Lao-Peoples-Democratic-Republic/Travel-Page to https://www.mfa.gov.sg/travelling-overseas/travel-advisories-notices-and-visa-information/lao-peoples-democratic-republic/
- https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules/ to https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/
- https://www.tilleke.com/insights/thailand-launches-mandatory-digital-arrival-card-for-foreign-nationals/3/ to https://www.tilleke.com/insights/thailand-launches-mandatory-digital-arrival-card-for-foreign-nationals/

## Not covered

- The links in `js/emergency-world.js`, `js/data/emergency-world.*.js` and `js/data/firstaid.js`.
- The place, route and other data sources elsewhere in the app.
- Whether each page still supports the figure that cites it.
