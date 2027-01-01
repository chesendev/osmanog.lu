# Project Handoff

- Dîlber · The illustration combines the moon face, black lock and mole on the neck. The owner approved the illustrated Kurmancî reading and Turkish translation for publication. Neither has been checked against a print edition. Compare the text from Asoya Helbesta Kurdî in #51, especially the elisions, «cindiya Misrî» and «reyhana qirac». The source credits Seîd Dêreşî’s Dîwana Feqiyê Teyran.

- Kız Çocuğu · Five lines carry emphasis in each edition. The paper-burning line is the third line of stanza four in English and Kurmancî, the fourth in Turkish. Both prose excerpts use the blue quotation marks. Each edition emphasizes Kışanak’s sentence about the children’s youth and keeps (1956) with the poem title in the credit.

- 2027-01-01 · Kız Çocuğu has Kurmancî and English translations of the poem, Uzun passage, Kışanak speech and dedications. Memorial.astro shares the names and ages. The Roboskî list follows bianet (18 and under). For Mehmet Uytun use 18 months per AYM 2013/9461 §8, for Diren Basan 10 per T24’s contemporary report. Reports differ on ages.

2026-12-22 · Claude Code · `osmanog.lu` is live, published from `main` by `.github/workflows/publish.yml`.

- **Done:** The Kurdish-first site (ADR-003) was merged in #2 and published. HTTPS works for the domain and `www`. The text of all three languages is approved. The Pages source is GitHub Actions.
- **Checked live in Edge:** all pages load over HTTPS, internal links work, no external requests, no horizontal overflow at 390, 768 and 1440 px.
- **Home page drawing:** both ends of the axis are named, the first month and "îro / bugün / today" (merged in #3).
- **References:** the owner wants references left unexplained. An entry with a drawing gets its page even without text (`hasPage`).
- **Home page order:** drawing, text, then one list of everything that can be read, in story order. Drawings are only on the entry pages. No open and finished lists. A small link leads to the thanks page (`/spas/`, names in `src/lib/thanks.ts`).
- **Linked entries:** Hawar, Bîra Qederê and Mehmed Uzun point to each other. Sources disagree on how Celadet Alî Bedirxan died (well or traffic accident); the owner chose the well.
- **Bilbil:** the owner supplied the Cegerxwîn poem and approved spelling corrections; the text has not been compared with a printed edition.
- **Saladin (`/tr/selahaddin/`):** Turkish only; the owner approved text and drawing on 2026-12-22. Helmet and dome, shoulders and walls, and the î as the sword. The last two sentences are set large with the `last` field.
- **Added 2026-12-22, approved by the owner:** Mehdi, Dut ağacı, Leyla Qasim, Delalê and Li Qamişlo in Turkish, each with a drawing; additions to Mehmed Uzun and Gavur Mahallesi (with the signed page); the footer note in Turkish says `ana dilimde`. The owner added the verses on the two song pages himself and calls Delalê an anonymous folk song.
- **Three languages:** the Kurmancî and English versions of the 2026-12-22 pages were written by Claude at the owner's request. The verses on the two song pages are only in the Turkish version. The home page list follows a story, set in `src/lib/order.ts`.
- **Drawings for the last six texts (2026-12-22, approved by the owner):** Qeyda demekê, Gulî baxê iremî, Gulfiroş, Bilbil, Els Segadors and Destpêka serdemê. No text was changed. Computer Science has neither text nor drawing.
- **Quotes and links (2026-12-22, approved by the owner):** a blockquote with one paragraph is set large with a blue opening mark; whole poems keep the plain setting. A translation right below a quote takes `<p class="said">`. Links to other entries carry the arc. The entry Mehdi has the same title in all three languages.
- **Turkish texts (2026-12-22, approved by the owner):** rewritten as connected prose. Meanings of names and words stand in `notes`, not in the sentences. A sentence on the Mehdi page that the owner never said was removed in all three languages: never write a personal claim he has not made. The Kurmancî Mehdi page still says Zana was to be added to his name; the owner says it was to replace it.
- **Poems (2026-12-22, approved by the owner):** Bilbil, Gulfiroş and Gulî baxê iremî have a Turkish translation. `poem: true` sets the page with `Poem.astro`: a switch (a checkbox, no script) opens the Turkish beside the Kurmancî, or under each stanza on a phone. Both files need the same number of stanzas. The poems have no glossary. The translations were drafted by Claude and not compared with a printed edition; there is no English one yet.
- **Moving marks (2026-12-23, approved by the owner):** pointing at Kurdî on the home page raises its hat; pointing at the address at the foot of a page turns the dot into the mark of the ğ. CSS only.
- **Ey bayê biharê (2026-12-25, approved by the owner):** a ghazal by Saadi, copied from the owner's screenshots of ganjoor.net (no. 559 there). The Persian is in `fa.md`; the three translations and the drawing were made by Claude. Couplets 3 and 7 carry the wordplay over (tatlı and tuz buz, kişandim and kuştim), so they are freer than the rest; in Kurmancî couplet 3 the owner chose the plain meaning, tevlihev, over şoreş. Persian is set in a subset of Noto Naskh Arabic, which only this page loads.
- **Delalê (2026-12-25, approved by the owner):** the Kurdish verse follows the lyrics the owner supplied, including the spoken `di dil da`; do not correct it to `de`. The words for love (evîn, sevda, love) are in bold.
- **Not checked:** Safari, Firefox, a screen reader, a real phone.
- **How to work:** branch from `main`, run `npm run check` and `npm run build`, open a PR. Anything merged into `main` goes live.
- **Next:** see `ROADMAP.md`. Remove `previews/` when the owner agrees.
- **Watch out:** no push, PR, merge, deployment or DNS change without explicit approval. Keep `CNAME` and `public/CNAME`. Scheduled builds pause after 60 days without repository activity.
