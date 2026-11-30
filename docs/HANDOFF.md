# Handoff: 2026-11-30 (L3 language map)

Every open item lives in `docs/PROGRAM.md` section 4. The previous handoff is in git history (`git log -p -- docs/HANDOFF.md`).

## Shipped
- **L3**: branch `feat/l3-language-map`, stacked on `feat/l2d-topup` ([PR 171](https://github.com/SamuelLClemens/Mekonging/pull/171)); both touch the version line. Version `mk-v0.680.0`; manifest rebuilt.
  - Card "Local languages on the map" at the end of Talk (`js/screens/language-map.js`, mounted in `js/screens/phrasebook.js` after the language guide). Closed by default, loads on open, inline SVG, works offline.
  - `js/data/language-map.js`: 8 languages of 1M+ speakers, each with figure, year, family and a cited page (Isan, Northern Thai, Southern Thai, Northern Khmer, Pattani Malay in Thailand; Tay, Muong, Nung in Vietnam), plus the "left out, and why" list.
  - `js/data/language-map-geo.js`: 181 province outlines (63 KB), built by `tools/language-map/build.py` from Natural Earth 10m admin-1 (public domain; download it into a new directory, never commit it).
  - Colour is `--viz-1..8` by language; a province shared by two languages is one colour with the other's stripes; each language is also a named legend button (44 px+), so colour is never the only cue.
  - `docs/PROGRAM.md`: L3 row marked built.

## Verified
- 375 px headless Chrome (`/Users/zim/Library/Caches/mk-l3/lmshot.py`, outside the repo): light, dark, and dark skin psychnight; tapping a language dims the rest; 181 province paths; legend buttons 44 to 50 px; page width 375.
- `jsc -m` parses the new and edited JS. Guards: see PR description for the run.
- Not verified: console errors on the route, contrast numbers of `--viz` against the skin surfaces (the tokens were generated validated for S1), an iPhone, a screen reader.

## Not done / known issues
- Sources are Wikipedia pages (Ethnologue and census sites could not be read). Vietnam figures for Tay, Muong, Nung are census or Ethnologue values as shown there, some ethnic counts, not speaker counts (labelled on the card).
- Province lists come from each page's own text. Isan is drawn as the 20 north-eastern provinces (the page names "the Northeast"); Pattani Malay as Pattani, Yala, Narathiwat (not read on a page; check before relying on it).
- Hmong (Vietnam, 1,393,547) has a figure but no cited provinces, so it is listed but not drawn.
- No local language has a phrasebook yet, so the card shows a cited detail panel, not a link (L4).

## Open decisions (need the owner)
1. Pattani Malay provinces: keep as drawn, or remove until a page lists them? Recommended: keep, flagged.
2. First-aid line `Alone with no phone:` (`js/data/firstaid.js:229`): waiting for a trusted wording.

## Owner checks still open (unchanged)
- F6 phone check (`docs/PROGRAM.md` 4.2). F8 steps 4 and 5. Keep-alive: confirm no second Supabase pause email by 2026-12-22.

## Next session prompt
> Model: Opus. Effort: high.
> Open in a fresh worktree from `feat/l3-language-map` (or from `origin/feat/scaffold-bangkok-slice` once PRs for L2d and L3 merge).
> Read CLAUDE.md and docs/HANDOFF.md. Run /slice for L4 (phrasebooks for the L3 languages that lack one, cited, marked unreviewed) per docs/PROGRAM.md.
> Done when: each phrasebook opens from Talk and the map at 375 px and every entry is cited.
