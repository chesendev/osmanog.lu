# osmanog.lu · working agreement

Read only relevant files. Start with the working directory, Git root, branch, status and recent commits. Read HANDOFF.md first, then the current work and relevant decisions in AGENTS.md, CLAUDE.md, GEMINI.md, HANDOFF.md, DECISIONS.md, ROADMAP.md, README.md. Check applicable parent instructions, available skills and authorized PRs. Reconcile notes with the code. State gaps in access.

## Brand strategy and scope
- **Identity:** `osmanog.lu` is Mehdi Osmanoğlu's permanent personal and professional home (independent site; supersedes the older 301 redirect note in the `chesen.dev` brand guide). `chesen.dev` remains the developer brand, linked via `"I build things under the name chesen."`.
- **Visual DNA:** Follow the Chesen Design System (`#78260C` Deep Terracotta, `#FFE0C9` Warm Peach, `#FFF3E8` Soft Cream, `#191919` Charcoal; `color-mix(in srgb, ...)` neutrals; Host Grotesk, Martian Mono, Switzer Italic via Fontshare API; Swiss asymmetric grid; subtle topographic contour motifs). Evolve toward a calmer, timeless, minimal editorial voice — never a 1:1 copy of `chesen.dev` and never a generic AI landing page.
- **Glass discipline:** Use glass effects only on justified interactive controls, never on editorial content blocks.
- **Verified facts only:** Never invent unverified personal details, dates, essays, quotes, projects, or credentials. Keep Turkish characters intact (`Mehdi Osmanoğlu`, `İzmir`, `Dokuz Eylül`).
- **Font licensing:** Load `Switzer Italic` only via Fontshare API (`display=swap`); never commit Switzer font binaries to this public repository.

## Engineering, privacy, and delivery rules
- Check keyboard navigation, responsive layout, accessibility, contrast (WCAG 2.1 AA), reduced motion, fallback fonts, and the existing build.
- Use project and user skills only when they match the task. Never install a skill or transmit project content automatically. Preserve unrelated edits, brand ownership and local safety rules.
- Keep secrets, transcripts, local paths, private research, and private vault notes out of public files, commits, and PRs. Use neutral professional identifiers for geographic/topographic artwork.
- Work on feature branches; never push, deploy, open PRs, or change DNS records without explicit owner approval.
- After each meaningful change refresh the short summary in HANDOFF.md. Before stopping inspect the diff, run relevant tests, build and lint where available, report failures and checks skipped, and update decisions and roadmap only when needed. Keep one current handoff. Use Git for history. Get separate approval before publishing.
