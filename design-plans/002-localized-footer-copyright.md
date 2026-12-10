# Footer copyright renders the localized person name in each locale

Written against: 85ca036

## Evidence chain

- Surface: the shared `SiteFooter` rendered at the bottom of every page in both locales (`/`, `/en`, and all nested routes)
- Problem: In the Hebrew locale the footer bottom bar renders `© 2026 Isaac Feldman` in hardcoded Latin characters directly above the Hebrew line `כל הזכויות שמורות.` — a mixed-language copyright block. Every other Hebrew mention of the person is Hebrew: the hero lead (`אני יצחק פלדמן`), portrait alt text, and metadata.
- Design evidence: the copy system already carries the localized name — `content/copy-he.ts` line 8 `"personName": "יצחק פלדמן"`, `content/copy-en.ts` line 8 `"personName": "Isaac Feldman"` — and additionally carries a full localized copyright string (`chrome.copyright`: `© 2026 יצחק פלדמן. כל הזכויות שמורות.` / `© 2026 Isaac Feldman. All rights reserved.`) that no file in `app/`, `site/`, or `lib/` references. The existence of these unused localized strings is evidence the hardcoding is drift, not intent.
- Owner: `site/chrome.tsx`, `SiteFooter` — line ~113: `<p>© {year} Isaac Feldman</p>`
- Scope and affected surfaces: every page in both locales, since `SiteFooter` is rendered by the Hebrew, English, and Spanish layouts.
- Uncertainty: a Latin name in the footer could conceivably be a deliberate brand-signature choice. The unused localized copy strings weigh against that reading, but the executor should surface this for the user's confirmation if uncertain — see Stop conditions.

## Design decision

Render the localized person name from the copy system in place of the hardcoded Latin `Isaac Feldman`. The line keeps its current structure — `© {year} <name>` — so there is no duplication with the adjacent localized rights line (`copy.extra.footer.rights`, already rendered on the next line). Do not switch to `chrome.copyright`, because that string already includes the rights text and would duplicate it.

## Reuse

- `copy.site.personName` — existing localized token, already consumed by `site/home.tsx` (lines 48–65) for schema/person data, proving it is part of the live `Copy` type passed to components.
- Exemplar: `site/home.tsx` usage of `copy.site.personName`.

## Changes

1. `site/chrome.tsx` — `SiteFooter`, the `.studio-footer__bottom` block (~line 113)
   - Change: `<p>© {year} Isaac Feldman</p>` → `<p>© {year} {copy.site.personName}</p>`
   - Preserve: the `{year}` variable, the `copy.extra.footer.rights` line, the back-to-top link, all styling, and the `studio-footer__bottom` layout.
   - Verify: Hebrew pages render `© 2026 יצחק פלדמן` in Hebrew characters; English pages render `© 2026 Isaac Feldman` unchanged (the English `personName` is the same Latin string, so the English locale is visually identical to today).

## Scope

- Inherit: every route in both locales, automatically.
- Verify: the `/es` Spanish article island — it renders `SiteFooter` with English copy, so it continues to show the Latin name, unchanged.
- Exclude: the logo/wordmark `isaaac/ai` (brand mark, Latin in all locales by design), the `chrome.copyright` copy strings (leave them in place; adopting them is a separate decision because of the rights-line duplication), social link labels.

## Validation

- Product: open `/` and `/en` in a browser, scroll to the footer — Hebrew shows the Hebrew name, English unchanged.
- Interface: desktop 1440px and mobile 390px; confirm the RTL footer bottom bar lays out correctly with the Hebrew string (no directionality artifacts — the `©` and year are part of the same RTL paragraph).
- System: `grep -rn 'Isaac Feldman' site app` → no remaining hardcoded instances in rendered chrome (schema/metadata uses of the Latin name in English-context files are out of scope).
- Repository: `npm run lint && npx tsc --noEmit && npm run build` → all pass; then production-build browser verification per `AGENTS.md`.

## Stop conditions

- Stop if the user states the Latin footer name is a deliberate brand signature — in that case record the exception and remove the dead `chrome.copyright` copy instead of changing the render.

## Design documentation

- After acceptance and validation: if the localized render ships, consider noting in `AGENTS.md` that person-name presentation is locale-driven via `copy.site.personName`; otherwise none.
