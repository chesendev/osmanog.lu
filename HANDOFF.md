# Project Handoff

2026-12-22 · Claude Code · `osmanog.lu` is live, published from `main` by `.github/workflows/publish.yml`.

- **Done:** The Kurdish-first site (ADR-003) was merged in #2 and published. HTTPS works for the domain and `www`. The text of all three languages is approved. The Pages source is GitHub Actions.
- **Checked live in Edge:** all pages load over HTTPS, internal links work, no external requests, no horizontal overflow at 390, 768 and 1440 px.
- **Home page drawing:** both ends of the axis are named, the first month and "îro / bugün / today" (merged in #3).
- **References:** the owner wants references left unexplained. An entry with a drawing gets its page even without text (`hasPage`).
- **Home page order:** drawing, text, then one list of everything that can be read. Drawings are only on the entry pages. No open and finished lists. A small link leads to the thanks page (`/spas/`, names in `src/lib/thanks.ts`).
- **Linked entries:** Hawar, Bîra Qederê and Mehmed Uzun point to each other. Sources disagree on how Celadet Alî Bedirxan died (well or traffic accident); the owner chose the well.
- **Bilbil:** the owner supplied the Cegerxwîn poem and approved spelling corrections; the text has not been compared with a printed edition.
- **Saladin (`/tr/selahaddin/`):** Turkish only; the owner approved text and drawing on 2026-12-22. Helmet and dome, shoulders and walls, and the î as the sword. The last two sentences are set large with the `last` field.
- **Waiting for approval (`feat/new-pages`, not published):** Mehdi, Dut ağacı, Leyla Qasim, Delalîm and Li Qamişlo in Turkish, each with a drawing; additions to Mehmed Uzun and Gavur Mahallesi (with the signed page); the footer note in Turkish says `ana dilimde`. No song lyrics are quoted. The owner calls Delalîm an anonymous folk song; one newspaper column credits the melody to Şivan Perwer.
- **Not checked:** Safari, Firefox, a screen reader, a real phone.
- **How to work:** branch from `main`, run `npm run check` and `npm run build`, open a PR. Anything merged into `main` goes live.
- **Next:** see `ROADMAP.md`. Remove `previews/` when the owner agrees.
- **Watch out:** no push, PR, merge, deployment or DNS change without explicit approval. Keep `CNAME` and `public/CNAME`. Scheduled builds pause after 60 days without repository activity.
