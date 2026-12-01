---
target: project page template
total_score: 18
max_score: 28
na_heuristics: 7,9,10
p0_count: 0
p1_count: 1
target_identity: "file:/Users/isaaacme/Projects/orange-horse-studio/site/project-page.tsx"
target_fingerprint: "sha256:c6b6254908dc9f5ddd7dd6d60c62fabe2736ff78b3fca89dbaa6aa6eb0c72a94"
target_path: /Users/isaaacme/Projects/orange-horse-studio/site/project-page.tsx
timestamp: 2026-11-30T14-35-52Z
slug: site-project-page-tsx
---
# Project detail template — Impeccable critique

The visual identity is recognizable, but the first screen says whose studio this is before it shows what the studio made. Preserve the display typography, paper image spread, and next-project navigation.

| Heuristic | Score | Evidence |
|---|---:|---|
| Status | 3 | Project index, no total |
| Real-world match | 3 | Real artifacts, little context about contribution |
| Control | 2 | Back link partly under fixed header |
| Consistency | 2 | Hero bypasses shared page gutters |
| Error prevention | 4 | Missing slug returns 404; absent external link omitted |
| Recognition | 2 | Numbered images don't identify the work shown |
| Efficiency | n/a | Portfolio, no repeated task |
| Aesthetic clarity | 2 | First artwork starts below viewport on both measured screens |
| Recovery | n/a | No input flow in template |
| Documentation | n/a | Not a tool |

P1: Header overlaps the back link; entire first viewport contains no project artwork. Introduce a header-safe hero with first artwork visible, not another full-height title block. Mirror the back arrow for RTL.

P2: Mobile description has no inline gutter. Align text to gallery; keep artwork full bleed where useful. Gallery uses numbered alt text and fallback 1200 x 800 boxes. Record real dimensions and identify the actual artifact. Explain the contribution in the body instead of repeating the subtitle; use only known project facts.

P3: Both localized routes repeat the brand in the document title. Let the layout add the suffix once.

First-time visitors cannot assess the work from the first viewport; keyboard/touch visitors get a partly obscured return link; nonvisual visitors get a sequence of numbered images. Keep visitor decisions simple: browse back, inspect work, or visit a live site. The next-project link already makes a clear ending. Would an image-first or split composition best introduce the project?
