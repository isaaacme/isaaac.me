# Small-text accent links keep `--accent-deep` on hover instead of dropping to raw `--accent`

Written against: 85ca036

## Evidence chain

- Surface: Hebrew/English marketing surface — homepage needs section (`/`), service pages (e.g. `/services/websites`), project pages (e.g. `/projects/trek-market`)
- Problem: Three small-text inline-link styles rest in `--accent-deep` (#c22a10, 5.04:1 contrast on `--paper` #f2efe9) but shift to raw `--accent` (#f03017, 3.56:1 on `--paper`) on `:hover`. Hovering therefore makes small text *less* legible, and raw `--accent` on small light-surface text violates the documented token contract.
- Design evidence: `AGENTS.md` — "`--accent: #f03017` is for fills, borders, and large display type only. Small text uses `--accent-deep: #c22a10` on light surfaces (≥5:1) and `--accent-bright: #ff7a5c` on the dark `--bg` (≥6.5:1)."
- Owner: `app/globals.css`
- Scope and affected surfaces: `.service-page__inline-link:hover` (~line 3207), `.needs__service-link:hover` (~line 3276), `.project-service-link a:hover` (~line 3343). These render in `site/service-page.tsx` inline copy links, `site/needs-section.tsx` card links on the homepage, and `site/project-page.tsx` service cross-links.
- Uncertainty: none — the contract is written down in `AGENTS.md`, and the contrast figures are computed from the hex tokens, not estimated.

## Design decision

Remove the hover color shift to raw `--accent` in all three rules so the links keep `--accent-deep` in every state. No replacement color is needed: each of these links already carries a persistent `border-bottom: 1.5px solid currentColor` underline plus the shared global hover thickening (`a:is(:hover, :focus-visible) { text-decoration-thickness: 2px }`-style affordances in the stylesheet), so interactivity remains visible without violating the token contract. Do not introduce a different hover color — the contract names exactly one small-text-on-light token, `--accent-deep`, and it is already the resting color.

## Reuse

- `--accent-deep` — already the resting color of all three link styles; no new value is introduced.
- Exemplar: the resting (non-hover) rules of `.service-page__inline-link`, `.needs__service-link`, `.project-service-link a` themselves.

## Changes

1. `app/globals.css` — `.service-page__inline-link:hover` (~line 3207)
   - Change: delete the `color: var(--accent);` declaration. If the rule becomes empty, delete the rule.
   - Preserve: everything else about the link — weight 600, 1.5px bottom border, layout.
   - Verify: hovering the inline link inside service-page body copy no longer brightens the text; color stays `--accent-deep`.
2. `app/globals.css` — `.needs__service-link:hover` (~line 3276)
   - Change: same deletion.
   - Preserve: the adjacent `.needs__service-link:focus-visible` rule, including its `outline: 2px solid var(--accent)` — outlines are borders, which the contract explicitly permits.
   - Verify: hovering a needs-card service link on the homepage keeps the resting color.
3. `app/globals.css` — `.project-service-link a:hover` (~line 3343)
   - Change: same deletion.
   - Preserve: everything else.
   - Verify: hovering the service link at the bottom of a project page keeps the resting color.

## Scope

- Inherit: all service pages, the homepage needs section, and all project pages in both locales — automatically, since they share these classes.
- Verify: any other hoverable small accent text to confirm no fourth instance of the same pattern exists (`grep -n 'color: var(--accent)' app/globals.css` — the remaining hits are legitimate: decorative eyebrow brackets, large display type, and border/decoration uses, all permitted by the contract).
- Exclude: `.section-eyebrow::before/::after` bracket glyphs (decorative punctuation, separate decision), large display type such as `.page-hero__title-accent` and `.kinetic-intro__word` (contract explicitly allows `--accent` there), focus-visible outlines (borders, permitted), button fills.

## Validation

- Product: hover every accent inline link on `/`, `/services/websites`, and one project page in both locales — text color must not change on hover; underline remains.
- Interface: check desktop 1440px and mobile 390px; confirm no layout shift results from the deleted rules.
- System: `grep` confirms no remaining `color: var(--accent)` on small light-surface text.
- Repository: `npm run lint && npx tsc --noEmit && npm run build` → all pass; then `PORT=3102 node dist/standalone/server.js` and browser-verify per `AGENTS.md` (production build, desktop + mobile, scrolled).

## Stop conditions

- Stop if the user or design documentation indicates the brightened hover is a deliberate, accepted exception — in that case the correct action is recording the exception in `AGENTS.md`, not the deletion.

## Design documentation

- After acceptance and validation: no documentation change needed — the change enforces the contract already written in `AGENTS.md`. (If the hover turns out to be deliberate, record it as an explicit exception there instead.)
