# osmanog.lu · working agreement

**`docs/RULES.md` is the measure for every text, drawing and layout. Read it first, in full.** `docs/DRAWINGS.md` says which drawings already follow it.

Read only relevant files. Start with the working directory, Git root, branch, status and recent commits. Read HANDOFF.md first, then the current work and relevant decisions in AGENTS.md, CLAUDE.md, GEMINI.md, HANDOFF.md, DECISIONS.md, ROADMAP.md, README.md. Check applicable parent instructions, available skills and authorized PRs. Reconcile notes with the code. State gaps in access.

## Brand strategy and scope
- **Identity:** `osmanog.lu` is Mehdi Osmanoğlu's permanent personal and professional home (independent site; supersedes the older 301 redirect note in the `chesen.dev` brand guide). `chesen.dev` remains the developer brand.
- **Visual direction and languages:** see `docs/RULES.md`. Do not use the Chesen Design System's palette, typefaces or layouts here.
- **Kurmancî:** Do not publish Kurmancî text the owner has not read.
- **Symbols:** Median, Ecbatana and Zagros drawings from the owner's archive are allowed on this site, also as symbols. Ask before adding any other political or historical symbol.
- **Other people's texts:** Name the author. Use `rights: pending` for a text the owner has not cleared; the launch check then blocks it.
- **Verified facts only:** Never invent unverified personal details, dates, essays, quotes, projects, or credentials. Keep Turkish characters intact (`Mehdi Osmanoğlu`, `İzmir`, `Dokuz Eylül`).
- **Font licensing:** Font files in `public/fonts` are subsets of SIL OFL 1.1 families; keep the licence texts beside them.

## Engineering, privacy, and delivery rules
- Check keyboard navigation, responsive layout, accessibility, contrast (WCAG 2.1 AA), reduced motion, fallback fonts, and the existing build.
- Use project and user skills only when they match the task. Never install a skill or transmit project content automatically. Preserve unrelated edits, brand ownership and local safety rules.
- Keep secrets, transcripts, local paths, private research, and private vault notes out of public files, commits, and PRs.
- Several conversations work on this repository at once. Work in your own `git worktree` made from `origin/main`, stage files by name, and leave other checkouts alone.
- Work on feature branches; never push, deploy, open PRs, or change DNS records without explicit owner approval.
- The site ships no client-side JavaScript. `npm run build` stops until `scripts/launch-check.mjs` passes; do not bypass it. The home page drawing is computed from entry dates, so never enter an invented date.
- After each meaningful change refresh the short summary in HANDOFF.md. Before stopping inspect the diff, run `npm run check`, `npm run build` and `npm run look`, look at the pictures in `look/`, report failures and checks skipped, and update decisions and roadmap only when needed. Keep one current handoff. Use Git for history. Get separate approval before publishing.
