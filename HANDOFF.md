# Project Handoff

2026-12-22 · Claude Code · local branch `feat/kurdish-first-site`, from `feat/design-directions`. Not pushed, merged or deployed.

- **Goal:** Launch `osmanog.lu` in the direction accepted in ADR-003.
- **Done:** Three home pages (Kurmancî, Turkish, English), entry pages, RSS feeds, sitemap, share image, 404, font subsets, and a launch check that blocks a release build until its conditions are met. The old visual rules in `AGENTS.md` are replaced.
- **Checked in Edge:** no horizontal overflow at 12 widths from 320 to 1920 px, axis within 2 px, no findings in an automated accessibility scan, visible keyboard focus, no scripts.
- **Not checked:** Safari, Firefox, a screen reader, a real phone.
- **Left for the owner:** approve the text of each language (`src/site.json`); make sure the published address receives mail; write entries.
- **Next:** decide how to build and publish on GitHub Pages. `main` is live and is published as it stands, so do not merge before a build step exists. Remove `previews/` when the owner agrees.
- **Watch out:** no push, PR, deployment or DNS change without explicit approval. Keep `CNAME` and `public/CNAME`.
