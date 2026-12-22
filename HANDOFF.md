# Project Handoff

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
- **Not checked:** Safari, Firefox, a screen reader, a real phone.
- **Rules:** `docs/RULES.md` (ADR-004). `npm run look` found no problems on 59 pages at 12 widths.
- **How to work:** your own worktree from `origin/main`; `npm run check`, `npm run build`, `npm run look`; then ask before a PR. Anything merged into `main` goes live.
- **Next:** the drawings marked in `docs/DRAWINGS.md`; see `ROADMAP.md`. Remove `previews/` when the owner agrees.
- **Watch out:** no push, PR, merge, deployment or DNS change without explicit approval. Keep `CNAME` and `public/CNAME`. Scheduled builds pause after 60 days without repository activity.
