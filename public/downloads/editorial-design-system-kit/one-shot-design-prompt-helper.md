# One-Shot Design Prompt Helper

Use this file to turn a loose website request into a build brief that can survive one generation pass. It records the failure modes found in the first editorial-commerce prototype and turns them into reusable constraints.

## 1. Normalize the request into JSON first

Do this before writing a site-generation prompt, choosing assets, or producing code. Preserve user-provided facts verbatim; put assumptions in `openQuestions` or `assumptions` so they do not silently become product claims.

```json
{
  "briefVersion": "1.0",
  "project": {
    "name": "string",
    "siteType": "commerce | service | booking | portfolio | editorial | mixed",
    "primaryGoal": "string",
    "primaryConversion": "purchase | book | inquire | subscribe | learn",
    "referenceUrls": ["https://..."],
    "referenceObservations": ["visual fact observed from a supplied reference"],
    "inferenceBoundary": "Static references prove appearance, not interactions or business claims."
  },
  "audience": {
    "primary": "string",
    "context": "string",
    "trustNeeds": ["credentials", "reviews", "material details"]
  },
  "brand": {
    "name": "string",
    "wordmarkLanguage": "Latin | Hebrew | mixed",
    "tone": ["string"],
    "designTraits": ["editorial", "warm", "precise"],
    "avoid": ["generic card grids", "unverified claims"]
  },
  "publication": {
    "primaryLanguage": "he",
    "rule": "Write the first complete post in Hebrew. Treat additional languages as separate translations requested after the Hebrew source draft is complete."
  },
  "localization": {
    "locale": "he-IL",
    "language": "he",
    "direction": "rtl",
    "customerFacingCopyLanguage": "Hebrew",
    "mixedContent": ["Latin wordmark", "prices", "product codes"]
  },
  "type": {
    "primaryFamily": "Google Sans",
    "approvedDelivery": "explicit stylesheet URL or self-hosted licensed font files",
    "fallbacks": ["Noto Sans Hebrew", "Arial", "sans-serif"],
    "verification": "document.fonts.check must confirm Google Sans is loaded"
  },
  "layout": {
    "hero": {
      "startsAtViewportTop": true,
      "minimumHeight": "100svh",
      "genericSectionPadding": "0",
      "header": "absolute overlay at top: 0; inset-inline: 0",
      "contentInsetTop": "equal to header height"
    },
    "desktopTarget": "1440px",
    "mobileTarget": "390px",
    "maxContentWidth": "string or token",
    "gutter": "responsive token"
  },
  "designSystem": {
    "tokenLayers": ["primitive", "semantic", "component", "profile override"],
    "requiredTokens": ["colors", "spacing", "type", "radii", "borders", "motion", "focus"],
    "profiles": ["jewelry", "skincare", "veterinary"],
    "profileRule": "Change data and token overrides, never component layout code."
  },
  "contentAndActions": {
    "sections": ["hero", "offerings", "method or trust", "proof", "final conversion"],
    "actionsByMode": {
      "commerce": ["addToCart", "viewProduct"],
      "booking": ["book", "viewService", "inquire"],
      "editorial": ["read", "subscribe"]
    },
    "claims": "Use only approved, sourced claims and real customer proof."
  },
  "assets": {
    "status": "final | placeholder",
    "licenseRequirement": "Use licensed, coherent brand assets only.",
    "imageRules": ["descriptive alt text", "intentional focal points", "reserved aspect ratios"]
  },
  "metaImage": {
    "required": true,
    "titleLanguage": "Hebrew",
    "titlePlacement": "centered horizontally and vertically over the composition",
    "displayTypography": "custom display treatment matched to the page visual system",
    "rule": "The title is the primary visual layer, never a small corner label or omitted from decorative art."
  },
  "qualityGates": {
    "visual": ["desktop", "mobile", "no horizontal overflow", "hero top is 0"],
    "type": ["font actually loaded", "Hebrew glyph coverage", "mixed-direction strings readable"],
    "interaction": ["actions match business mode", "keyboard focus", "reduced motion"],
    "review": ["Impeccable pass", "manual inspection of intentional full-bleed sections"]
  },
  "openQuestions": ["facts that require an answer before a production claim or integration"],
  "assumptions": ["reversible implementation choices"]
}
```

## 2. Hard constraints for the generator

### Typography and language

- **Do:** Load the requested font from a real, approved source. A CSS `local()` declaration only names a font; it does not deliver one to visitors.
- **Do:** Write posts in Hebrew first unless the user explicitly requests another primary language. Translate the complete post as a separate version after the Hebrew source draft is finished.
- **Do:** Verify the loaded font with the browser Font Loading API and inspect it at the target breakpoints.
- **Do:** Set `lang` and `dir` on the document root when working in a non-default language. For Hebrew, use `lang="he"` and `dir="rtl"`.
- **Do:** Use logical CSS properties (`margin-inline`, `inset-inline`, `padding-inline`, `border-inline-start`) for RTL-capable layouts.
- **Do:** Translate all visible copy: navigation, labels, actions, empty states, form errors, image alternatives, status messages, and confirmation messages.
- **Do not:** Leave an English source-data object as an accidental visible fallback after localization.
- **Do not:** Use a font name in a token and assume the browser has that font.

### Hero and page geometry

- **Do:** Make the first hero start at viewport coordinate `0` and cover at least `100svh`.
- **Do:** Override broad `section` padding rules on the hero. Generic section spacing must not create a strip above the hero or inflate the hero beyond its intended viewport composition.
- **Do:** Position an over-hero header at `top: 0; inset-inline: 0` and give the hero content a top inset equal to the header height.
- **Do:** Measure `hero.getBoundingClientRect().top`, header top, hero height, and page scroll position during review.
- **Do not:** Put an experiment switcher, debug panel, or profile picker where it changes the page's visual hierarchy. Keep prototype controls discreet and outside the brand experience where possible.
- **Do not:** Add an unexplained spacer, banner, margin, or inherited top padding before the hero.

### Adaptable system design

- **Do:** Build one section architecture driven by profile data and semantic token overrides.
- **Do:** Model business actions explicitly. A jewelry product can add to cart; a veterinary service should book, inquire, or open service details.
- **Do:** Keep every metric, review, credential, material statement, health statement, and sustainability claim tied to approved evidence.
- **Do:** Use real section requirements, not category-specific decoration: an offering path, trust or method, proof, and final conversion work across verticals.
- **Do not:** Carry shopping-bag labels, prices, or product language into appointment-led services unless the business actually sells those things.
- **Do not:** hard-code a category's copy or media assumptions into reusable layout components.

### Visual craft

- **Do:** Use a limited semantic color system, responsive spacing tokens, modest corner radii, and deliberate image crops.
- **Do:** Make every page meta image carry a Hebrew title centered horizontally and vertically over the artwork, using a custom display treatment that matches the page's visual language.
- **Do:** Use SVGs or a consistent icon system for functional controls.
- **Do:** Make mobile changes structural: collapse grids, preserve reading order, retain touch targets, and simplify navigation when needed.
- **Do:** Use `aria-current` for a current navigation link. Use tab semantics only when controls actually switch panels.
- **Do not:** Use Unicode characters as substitute interface icons when an SVG can communicate the action.
- **Do not:** use decorative numbering, eyebrow labels, excessive glass effects, giant shadows, or arbitrary gradients unless the brief explicitly calls for them.
- **Do not:** make nonfunctional controls look operational. Connect them, make their prototype behavior explicit, or render them as noninteractive content.
- **Do not:** publish a decorative meta image with no title, or hide the title as a small corner label.

### Accessibility and behavior

- **Do:** Use semantic sections, headings, links, buttons, labels, forms, live regions, and accessible accordion controls.
- **Do:** Keep all content readable without JavaScript and respect `prefers-reduced-motion`.
- **Do:** Reserve image dimensions or aspect ratios and set alt text based on whether media is meaningful or decorative.
- **Do not:** hide interaction failures behind scroll jumps or fake success states.

## 3. Required review sequence

1. Validate the intake JSON and list all unverified assumptions.
2. Resolve primitive, semantic, component, and profile tokens.
3. Confirm the font request returns usable font files before styling the page.
4. Build the hero with the explicit top-of-viewport contract before building lower sections.
5. Check the complete page at desktop and mobile targets.
6. Test RTL direction, mixed Hebrew/Latin strings, controls, focus order, and horizontal overflow.
7. Run the Impeccable detector, then manually assess warnings. Full-bleed sections may be intentional when their inner reading content is safely inset; document that judgment instead of hiding the warning.
8. Verify that the exact reviewed source is the source that is packaged and deployed.

## 4. Copy-ready prompt suffix

Append this after a project-specific prompt:

> First normalize this request into the supplied JSON schema and identify open questions and assumptions. Build from tokens and profile data, never scattered one-off values. Load the requested font from an explicit approved webfont source and verify it is actually loaded in the browser. For Hebrew, set `lang="he"`, `dir="rtl"`, translate every customer-facing string, and use logical CSS properties. Start the hero at viewport y=0 with no inherited section padding; make it at least `100svh` and overlay its header at the top edge. Make interactions match the business model, use only verified claims and licensed assets, and validate desktop, mobile, RTL, font loading, focus order, reduced motion, and horizontal overflow before deployment.
