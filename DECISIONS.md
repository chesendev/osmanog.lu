# Project Decisions

Record consequential decisions only. Keep superseded records. Allowed statuses: `Proposed`, `Accepted`, `Rejected`, `Superseded`, `Deprecated`.

## ADR-001 — Independent personal identity site (supersedes 301 redirect)
- **Date:** 2026-12-21
- **Status:** Accepted
- **Scope:** Brand architecture and domain role (`osmanog.lu` vs `chesen.dev`)
- **Context:** Earlier Chesen Design System v1.0.2 notes proposed redirecting `osmanog.lu` to `chesen.dev` via HTTP 301. The owner decided to separate permanent personal/professional identity (`osmanog.lu`) from the developer brand (`chesen.dev`).
- **Decision:** Build `osmanog.lu` as an independent, single-page personal website for Mehdi Osmanoğlu, linking to `chesen.dev` with the phrase `"I build things under the name chesen."`. Keep `CNAME` set to `osmanog.lu` and do not make DNS, push, or deploy changes without explicit approval.
- **Consequences:** `osmanog.lu` retains Chesen Design System visual DNA while establishing a calmer, more timeless editorial identity distinct from `chesen.dev`.
- **Related files:** `CNAME`, `AGENTS.md`, `previews/`.

## ADR-002 — Three HTML design directions before production implementation
- **Date:** 2026-12-21
- **Status:** Proposed (awaiting owner selection)
- **Scope:** Visual design exploration (`previews/`)
- **Context:** Before choosing a framework and building the production site, the owner requested three genuinely distinct editorial visual directions rooted in Chesen Design System v1.0.2 (`#78260C`, `#FFE0C9`, `#FFF3E8`, `#191919`; Host Grotesk 400/500/600, Martian Mono 400/500, Switzer Italic via Fontshare API; Swiss asymmetric grids; subtle topographic contours; restrained glass; verified personal facts only).
- **Decision:** Produce three standalone HTML previews (`previews/01-monograph.html`, `previews/02-contour.html`, `previews/03-nocturne-ledger.html`) plus a comparison switcher (`previews/index.html`) on branch `feat/design-directions`:
  1. **01 · Monograph:** Daylight-first Swiss archival folio with fixed left index rail, zero glass, vertical contour bookplate, and terracotta contact footer band with mountain panorama.
  2. **02 · Contour:** Daylight-first 7+5 asymmetric topographic horizon hero, single floating translucent glass nav pill, mid-page terracotta `chesen.dev` bridge strip, and open Swiss poster sections.
  3. **03 · Nocturne Ledger:** Charcoal-first architectural broadsheet with hairline grid dividers, single tactile glass primary contact pill, and closing terracotta builder seal band with mountain panorama.
- **Consequences:** Production stack and implementation start only after the owner selects a direction (or hybrid adjustments).
- **Related files:** `previews/index.html`, `previews/01-monograph.html`, `previews/02-contour.html`, `previews/03-nocturne-ledger.html`.
