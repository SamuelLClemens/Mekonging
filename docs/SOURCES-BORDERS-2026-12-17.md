# Border crossings: sources read on 2026-12-17 (MK-T17b)

Rule: a fact ships with three independent sources that agree, or it carries "Estimated" or the name of its one source.
Each record in `js/data/borders.js` links the pages used for it; every linked page was opened on 2026-12-17.

## Laos: visa on arrival, e-visa and hours per post

Read from the green tick or red cross next to each label, not from the label itself (an earlier reading took the labels
as availability and was wrong). Address: `https://immigration.gov.la/en/checkpoints/detail/` followed by the last column.

| Post | Visa on arrival | Lao e-visa | Hours of the Lao post | Page |
|---|---|---|---|---|
| Friendship Bridge I, II and IV | yes | yes | 06:00 to 22:00 | friendship-bridge-1, friendship-bridge-2, friendship-bridge-4 |
| Friendship Bridge III | yes | no | 06:00 to 22:00 | friendship-bridge-3 |
| Friendship Bridge V | no | no | 06:00 to 22:00 | the-fifth-lao-thai-friendship-bridge |
| Vang Tao (Chong Mek) | yes | no | 06:00 to 20:00 | vangtao-international-border-checkpoint |
| Nam Ngeun (Huay Kon) | no | no | 08:00 to 20:00 | namngeun-international-checkpoint |
| Dansavan (Lao Bao) | yes | no | 07:00 to 22:00 | dansavan-international-border-gate |
| Nam Phao (Cau Treo) | no | no | 07:00 to 19:00 | namphao-international-checkpoint |
| Na Phao (Cha Lo) | no | no | 07:00 to 20:00 | naphao-international-border-checkpoint |
| Pang Hok (Tay Trang) | no | no | 07:00 to 19:00 | panghok |
| Nam Kan (Nam Can) | no | no | 07:00 to 19:00 | namkan-international-checkpoint |
| Phou Keua (Bo Y) | no | no | 07:00 to 19:00 | phoukeua-international-border-check-point |
| Pa Hang (Long Sap) | no | no | 07:00 to 19:00 | pahang-international-border-checkpoint |
| Nong Nok Khiene (Trapeang Kriel) | yes | no | 06:00 to 18:00 | nongnokkheane-international-border-checkpoint |
| Boten, road | yes | yes | 07:30 to 20:30 | boten |
| Boten, railway station | no | yes | 06:30 to 22:00 | lao-china-railway |
| Khamsavath railway station | yes | yes | not printed | khamsavath-station |

Agreement, per post:
- The nine e-visa ports: the immigration department, https://laoevisa.gov.la/info, https://laosbustickets.com/laos-visa-guide/ (dated 16 December 2026), https://laosinsider.com/laos-travel-guide/laos-tourist-visa/ and https://en.wikipedia.org/wiki/Visa_policy_of_Laos. Confirmed.
- Visa on arrival at Friendship Bridges I to IV, Vang Tao, Dansavan, Nong Nok Khiene and the Boten road: the immigration department and the same three other pages. Confirmed.
- No visa on arrival at Nam Phao, Na Phao, Pang Hok, Nam Kan, Phou Keua and Friendship Bridge V: the immigration department, Laos Bus Tickets by name, and absence from the Wikipedia table. Pa Hang: the immigration department, Laos Bus Tickets ("Dansavanh is the only one with Vietnam", in our words) and absence from Wikipedia. Nam Ngeun: the immigration department and absence from Wikipedia only, so one direct source, and the official one.
- Hours: one source, the department that runs the posts. The app says whose hours they are.
- Status "open": the department lists each post as a working checkpoint with hours; it does not print the word "open". No closure found in the Canadian advice for Laos (https://travel.gc.ca/destinations/laos).

## Thailand and Cambodia: closed

https://www.gov.uk/foreign-travel-advice/cambodia (updated 18 November 2026), https://travel.gc.ca/destinations/cambodia, https://travel.gc.ca/destinations/thailand, and the press: https://www.nationthailand.com/news/politics/40068852. Confirmed. `js/data/closed-crossings.js` holds the same source and date.
The hours and visa lines of these five records describe the crossing before the closure. Hours: Estimated. The e-visa is known only at Poipet and Cham Yeam, so "e-visa or visa on arrival" at Chong Chom, Ban Pakard and Chong Sa-Ngam needs a new check before they reopen.

## Cambodia and Vietnam

- Status "not confirmed" stays: three travel guides treat the five crossings as working, no official page says so.
- Hours: no official page found, Estimated.
- Vietnam e-visa at the gate: Le Thanh and Long Sap were added by Resolution 389/NQ-CP of 2 December 2025: https://www.vietnam.travel/things-to-do/government-adds-41-new-border-gates-e-visa-entries-and-exits, VnExpress International and the Thanh Tra newspaper. Confirmed. The ten older gates (Tay Trang, Nam Can, Cau Treo, Cha Lo, Lao Bao, Bo Y, Moc Bai, Tinh Bien, Vinh Xuong, Ha Tien) are in the list of Resolution 127/NQ-CP of 14 August 2023, read 2026-12-17: LuatVietnam (English text of the resolution) https://english.luatvietnam.vn/xuat-nhap-canh/resolution-127-nq-cp-2023-the-grant-of-e-visas-to-citizens-of-countries-and-territories-263678-d1.html, Bao Quoc te (the press agency of the foreign ministry) https://baoquocte.vn/danh-sach-cua-khau-quoc-te-cho-phep-xuat-nhap-canh-bang-thi-thuc-dien-tu-238380.html, Tap chi Cong Thuong https://tapchicongthuong.vn/tu-15-8-2023--cap-thi-thuc-dien-tu-cho-cong-dan-tat-ca-cac-nuoc--vung-lanh-tho-109092.htm, and the 2026 list of all 83 ports at https://www.myvietnamvisa.com/vietnam-e-visa-ports-of-entry-full-list-of-83-approved-ports-latest-update.html. All four name all ten. They repeat one government list, so they confirm what it says, not how each gate works on the day. Confirmed.
- Cambodian e-visa from Vietnam only at Bavet: Indochina Tourism, Vietnam Transport Guide, CambodiaByBus (three travel guides). The app makes no claim for the other four.
- O Yadav: one guide reports refusals of the visa on arrival (April 2026). One source, so not shipped.

## China (Boten and Mohan)

Visa-free for 30 days, 49 countries, until 31 December 2028: https://en.nia.gov.cn/n147418/n147463/c243290/content.html, the Chinese Embassy in Iceland (4 December 2026) and the UK entry requirements page. Confirmed. That it works at Mohan is Estimated: the notice names no ports.

## Malaysia (Sadao)

New checkpoint opened in July 2026, 05:00 to 23:00 Thai time: the Thai Ministry of Foreign Affairs, Thairath, SAYS, The Nation, Bernama. Confirmed. The app said "Open 24 hours" before.

## Myanmar (Mae Sai)

Sources differ on whether foreigners can cross, so the status stays "not confirmed". Hours: Estimated.

## New records

- Friendship Bridge V, Bueng Kan to Paksan, opened in December 2025: the immigration department, https://thailand.go.th/issue-focus-detail/fifth-thailao-friendship-bridge-opens-boosting-regional-trade-logistics-and-cross-border-tourism, Laos Bus Tickets, The Nation. Confirmed. Tolls since 1 December 2026 have two sources (The Nation, Tourism Laos): not shipped.
- Pa Hang and Long Sap, international since November 2024: the immigration department, https://en.baochinhphu.vn/viet-nam-laos-inaugurate-new-intl-border-gate-pair-11124112016374477.htm, the Vietnam News Agency. Confirmed. No source for a public bus.

## Map positions

All 28 points were set again from OpenStreetMap. Large errors before: Huay Kon 172 km, Tay Trang 29 km, Nong Nok Khiene 24 km. They feed "Open in Maps" and the nearest-crossing line on a place.

## Corrected in the route guides

- A Lao visa on arrival and e-visa at Nam Phao (`routes.la.js`, `routes.vi.js`): neither exists there.
- The Lao e-visa at Dansavan (`routes.vi.js`) and Nong Nok Khiene (`routes.kh.js`, twice): it does not work there.
- A Chinese visa for everyone at Boten (`routes.la.js`, twice): 49 countries are visa-free.
- The e-visa on the train to Vientiane (`routes.th.js`): the official list accepts it at Khamsavath; older reports of refusal are kept as a warning.

## Ideas left over

- Khanh Binh and Chrey Thom (Vietnam and Cambodia), reported open in October 2026: seen in a search result only.
- The sixth bridge (Ubon Ratchathani and Salavan) is still being built.
- The status sentences on the border screen have no translation in any language.
