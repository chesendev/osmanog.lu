# Project Decisions

Record consequential decisions only. Keep superseded records. Allowed statuses: `Proposed`, `Accepted`, `Rejected`, `Superseded`, `Deprecated`.

## ADR-001 — Independent personal identity site (supersedes 301 redirect)
- **Date:** 2026-12-21
- **Status:** Accepted
- **Scope:** Brand architecture and domain role (`osmanog.lu` vs `chesen.dev`)
- **Context:** Earlier Chesen Design System v1.0.2 notes proposed redirecting `osmanog.lu` to `chesen.dev` via HTTP 301. The owner decided to separate permanent personal/professional identity (`osmanog.lu`) from the developer brand (`chesen.dev`).
- **Decision:** Build `osmanog.lu` as an independent, single-page personal website for Mehdi Osmanoğlu, linking to `chesen.dev` with the phrase `"I build things under the name chesen."`. Keep `CNAME` set to `osmanog.lu` and do not make DNS, push, or deploy changes without explicit approval.
- **Amended by ADR-003:** the visual DNA, the single page and the linking phrase no longer apply.
- **Consequences:** `osmanog.lu` retains Chesen Design System visual DNA while establishing a calmer, more timeless editorial identity distinct from `chesen.dev`.
- **Related files:** `CNAME`, `AGENTS.md`, `previews/`.

## ADR-002 — Three HTML design directions before production implementation
- **Date:** 2026-12-21
- **Status:** Superseded by ADR-003
- **Scope:** Visual design exploration (`previews/`)
- **Context:** Before choosing a framework and building the production site, the owner requested three genuinely distinct editorial visual directions rooted in Chesen Design System v1.0.2 (`#78260C`, `#FFE0C9`, `#FFF3E8`, `#191919`; Host Grotesk 400/500/600, Martian Mono 400/500, Switzer Italic via Fontshare API; Swiss asymmetric grids; subtle topographic contours; restrained glass; verified personal facts only).
- **Decision:** Produce three standalone HTML previews (`previews/01-monograph.html`, `previews/02-contour.html`, `previews/03-nocturne-ledger.html`) plus a comparison switcher (`previews/index.html`) on branch `feat/design-directions`:
  1. **01 · Monograph:** Daylight-first Swiss archival folio with fixed left index rail, zero glass, vertical contour bookplate, and terracotta contact footer band with mountain panorama.
  2. **02 · Contour:** Daylight-first 7+5 asymmetric topographic horizon hero, single floating translucent glass nav pill, mid-page terracotta `chesen.dev` bridge strip, and open Swiss poster sections.
  3. **03 · Nocturne Ledger:** Charcoal-first architectural broadsheet with hairline grid dividers, single tactile glass primary contact pill, and closing terracotta builder seal band with mountain panorama.
- **Consequences:** Production stack and implementation start only after the owner selects a direction (or hybrid adjustments).
- **Related files:** `previews/index.html`, `previews/01-monograph.html`, `previews/02-contour.html`, `previews/03-nocturne-ledger.html`.

## ADR-003 — Kurdish-first "Soft G" direction, built with Astro
- **Date:** 2026-12-22
- **Status:** Accepted
- **Scope:** Visual design, languages, information architecture, stack
- **Context:** The three previews of ADR-002 looked too close to `chesen.dev`. The owner chose a new direction and asked for Kurdish to lead.
- **Decision:** The name written as Osmanoğlu and the address written as osmanog.lu share one axis, the ğ. The home page picture is an arc for every entry, computed from its dates. Kurmancî is the default language; Turkish and English are full editions. Entries are Markdown files, one per language. Astro 7, static output, plain CSS, no client-side JavaScript.
- **Consequences:** The Chesen Design System no longer applies here. GitHub Pages must be set to GitHub Actions before this branch replaces `main`. The drawing moves forward only when the site is built, so a scheduled build is worth considering.
- **Related files:** `src/`, `scripts/launch-check.mjs`, `AGENTS.md`.

## ADR-004 — The first rules are the measure
- **Date:** 2026-12-22
- **Status:** Accepted
- **Scope:** Drawing, layout, wording and the way conversations work on this repository
- **Context:** The site grew quickly in several conversations. Colours, typefaces and the axis held, but the drawing rules had never been written down here, and some drawings became portraits and scenes. The owner prefers the rules the site began with.
- **Decision:** `docs/RULES.md` holds those rules together with the owner's later decisions, and wins over other documents. `docs/DRAWINGS.md` compares every drawing with them. `npm run look` checks every page in a browser.
- **Consequences:** Drawings that do not fit are redrawn one at a time, each shown to the owner first. The present ones stay until then.
