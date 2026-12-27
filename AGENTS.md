# Repository workflow

Bilingual (Hebrew default, RTL / English under `/en`) portfolio for isaaac.me, built on vinext (Next.js App Router API on Vite) and served by Node.

## Source of truth & deploy

- Production repo: `isaaacme/isaaac.me` (git remote `origin`), branch `main`.
- Local `main` tracks `origin/main`. Merge reviewed experiment branches into `main`, then deploy with `git push origin main`.
- The push triggers a Dokploy webhook build (Dockerfile build type, container port `3000`, health check `GET /api/health`).
- Dokploy app `orange-horse-studio` (applicationId `5VMdGfWC2g0_-1Dg_M-Kd`) serves `isaaac.me` and `rebuild.isaaac.me`. The previous site ("main site", `-sJ7gsBDG4Gss54OJ_stu`) is kept deployed without a domain as a rollback target.
- `www.isaaac.me` is 301-redirected to the apex by a Cloudflare Redirect Rule (zone-level, not in this repo).
- Production env vars live in Dokploy, never in Git: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, optional `CONTACT_FROM_EMAIL`.

## Browser verification before shipping

- ALWAYS open the local production build in a browser and visually inspect the full page before committing or pushing UI work. `npm run build` then `PORT=3100 node dist/standalone/server.js` and open the affected routes — desktop and mobile widths, scrolled through the whole page, not just the first viewport.
- Never ship a page whose styles were only verified by class-name inspection or scaled-down screenshots. If a screenshot looks broken, assume it is broken until a real browser render says otherwise.
- Before starting the local server, check nothing else holds the port (`lsof -nP -iTCP:3100 -sTCP:LISTEN`). A stale server from an earlier build makes `EADDRINUSE` easy to miss, and checks then silently test old output.

## Commands

- `npm run dev` — vinext dev server (loads `.env`).
- `npm run build` — emits `dist/standalone/` (`output: 'standalone'`) and installs the custom standalone entry from `scripts/standalone-server.mjs` as `dist/standalone/server.js`.
- `npm start` — `node dist/standalone/server.js`. Standalone does not load `.env`; env comes from the host.
- `npm run lint` — oxlint. Run lint + build before pushing.

## Cloudflare zone gotchas

- Rocket Loader must stay OFF — it rewrites scripts and breaks React hydration / the vinext client router.
- AI Labyrinth (Bot settings → `crawler_protection`) must stay OFF — it injects hidden link-maze markup into HTML responses, which caused React hydration error #418 on nearly every production page load. Check with `cf bot-management get -z isaaac.me`.
- `robots.txt` gets a Cloudflare "Managed Content" (AI crawl control) block injected at the edge; `app/robots.ts` only owns our rules.
- `beacon.min.js` ERR_BLOCKED_BY_CLIENT in the console is an adblocker vs Cloudflare Web Analytics — cosmetic.

## HSTS rollout

- Enabled at the Cloudflare zone edge on 2026-12-26 (`security_header`, not in `next.config.ts`): `Strict-Transport-Security: max-age=86400`. `includeSubDomains` and `preload` are OFF. Cloudflare's separate `nosniff` option was enabled on 2026-12-27; the edge setting also covers the `www` redirect, which never reaches Node. Keep the origin `nosniff` header too so responses are protected independently of edge behavior.
- Before enabling, certificate verification and HTTPS responses passed for every Cloudflare-proxied hostname: `isaaac.me`, `www`, `rebuild`, `canary`, `cms`, `cv`, `greenhouse`, `play`, `travel`, and `trivia`. HTTP → HTTPS and `www` → apex redirects were also checked. DNS-only `panel.isaaac.me` passed TLS verification but is not covered by Cloudflare edge headers.
- DNS-only `date.isaaac.me` (TidyCal) failed its TLS handshake on 2026-12-26. It receives no Cloudflare header and is not affected by the current per-host policy, but this blocks `includeSubDomains`: that directive on the apex would force HTTPS on every subdomain, including DNS-only and future records.
- Rollout stages: keep one day (`86400`) for at least 7 days; after a clean observation period raise to one week (`604800`), then one month (`2592000`), then one year (`31536000`), checking all hostnames and redirects before each change. Enable `includeSubDomains` only after fixing `date` and re-auditing every subdomain. Consider `preload` and actual preload-list submission only after the one-year + subdomain policy has been stable and the long-term commitment is accepted.
- Verify with `cf zones settings get security_header -z isaaac.me` and `curl -sS -D - -o /dev/null https://isaaac.me/` (repeat for `www` and `rebuild`). Expected initial values: exactly `strict-transport-security: max-age=86400` and `x-content-type-options: nosniff` on HTTPS responses.
- Emergency HSTS rollback: `cf zones settings edit security_header -z isaaac.me --body '{"value":{"strict_transport_security":{"enabled":false,"max_age":0,"include_subdomains":false,"preload":false,"nosniff":true}}}'`. This stops new HSTS enforcement while preserving edge `nosniff`; browsers retain an already-received HSTS policy until its `max-age` expires.

## Security headers & CSP rollout

- `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` ship from both `next.config.ts` `headers()` on `/:path*` and the custom standalone entry (`scripts/standalone-server.mjs`). The config covers routed document/public-file/API responses in every vinext runtime; the standalone entry prepends them before vinext's Node handler so production also covers redirects and immutable `/_next/static` build assets, which vinext emits before config headers. The report-only CSP ships only from `next.config.ts` because it is meaningful for HTML responses.
- `Content-Security-Policy-Report-Only` is a validation step, not enforcement. It has no reporting endpoint (no external service), so violations surface only in browser devtools consoles — check the console while browsing production after deploy, especially article pages (Spotify/YouTube embeds), consent-accepting GA4 sessions (`googletagmanager.com` / `google-analytics.com`), and Cloudflare edge injections (`static.cloudflareinsights.com` beacon plus the inline challenge-platform bootstrap).
- `script-src` contains `'unsafe-inline'` because vinext SSR emits inline RSC/bootstrap scripts and Cloudflare injects inline challenge-platform scripts at the edge; vinext has no nonce support. Real enforcement requires either upstream nonce/hash support in vinext or accepting `'unsafe-inline'` permanently. Never enforce the current policy with `script-src` stripped of `'unsafe-inline'` — hydration breaks site-wide. Server-side TidyCal API calls are not CSP-relevant; the dormant unused `site/tidycal-embed.tsx` client embed is intentionally not in the policy unless it is re-enabled.
- `font-src` includes `data:` because the site-move tool stylesheet embeds fonts as data URIs; removing it makes the report-only policy noisy even though the main site fonts are self-hosted.
- Enforcement rollout: (1) observe report-only in production consoles across he/en article, service, and contact pages; (2) fix any missing sources in the policy in `next.config.ts`; (3) optionally add a `report-uri`/`report-to` endpoint if a reporting service is ever adopted; (4) only then consider renaming the header to `Content-Security-Policy`, keeping `'unsafe-inline'` unless vinext gains nonce support.
- `frame-ancestors 'none'` + `object-src 'none'` + `base-uri 'none'` are safe to keep in all stages: nothing embeds this site in iframes and no plugins/forms-posting-offsite exist.

## Routing & SEO

- Legacy URL map (308s, incl. `#work` fragments and renamed post slugs; the `/resources/*` → `/posts/*` catch-all skips paths with a file extension so article images under `public/resources/` still serve) and 410 rewrites (`/greenhouse`, `/adventure(s)` → `/gone`) live in `next.config.ts`. Don't remove them; they carry the old site's search equity.
- vinext matches redirect sources against the raw percent-encoded request path, so non-ASCII sources must be written percent-encoded in `next.config.ts` — Hebrew literals compile but never fire.
- vinext can't serve `.html` from `public/`; the Search Console token `google9c88bbf1b336b3c3.html` is a `beforeFiles` rewrite to `app/gsc-verification/route.ts`.
- `app/sitemap.ts` emits apex URLs with hreflang alternates; canonicals/OG/JSON-LD come from the seo helper.

## Analytics

- GA4 `G-D63XWMXRE0` via `lib/analytics.ts` + `site/analytics-tracker.tsx`; only fires on `*.isaaac.me` hostnames (never on localhost).
- Consent cookie `isaaac_analytics_consent` (same name as the old site, so returning visitors keep their state); notice in `site/cookie-notice.tsx`, hidden on `/contact`.

## Accessibility (WCAG 2.2 AA)

Last audited with axe-core (wcag2a/2aa/21a/21aa + best-practice) via Playwright: 0 violations on all real routes, desktop 1440px, mobile 390px, and reduced-motion passes.

- Color tokens: `--accent: #f03017` is for fills, borders, and large display type only. Small text uses `--accent-deep: #c22a10` on light surfaces (≥5:1) and `--accent-bright: #ff7a5c` on the dark `--bg` (≥6.5:1). White text sits on `--accent-deep` or darker, never on `--accent`.
- The locale switch's `aria-label` must contain its visible text (WCAG 2.5.3).
- Article `<pre>` blocks get `tabindex="0"` in `content/articles.ts` so they're keyboard-scrollable.
- Catch-all routes `app/(he)/[...catchall]/page.tsx` and `app/en/[...catchall]/page.tsx` call `notFound()` so fully unmatched URLs render the branded 404 inside the correct locale layout. Real routes, redirects, and the `/gone` 410 resolve first; the root `app/not-found.tsx` is only a fallback.
- axe can flag `.kinetic-intro__word` mid-animation; that's a false positive — it's large display type that passes 3:1 at rest.

## Theme previews

- Palette definitions live in `app/themes.css`; shared semantic tokens and component styles live in `app/globals.css`. Both locale layouts load them.
- `site/style-mode.tsx` still defines the appearance presets, but the picker UI was removed: the preset is pinned to `studio` and visitors always see the default look. The provider still applies `data-preset`/`data-style`/`data-theme`/`data-font` and the preset favicon. `site/theme-picker.tsx` is unused and kept only as reference.
- Classic and Maximalist homepage variants share content and SEO; `site/maximalist-home.tsx` and `app/maximalist.css` own the experimental presentation. Detail pages retain their existing layouts while inheriting the chosen palette and typography.
- Use theme tokens for site UI, including project navigation and modal buttons. Keep project images, third-party logo colors, and semantic success/error indicators independent of palette changes.

## Design notes

- Classic header is a 960px centered glass pill: layered translucent gradients + `backdrop-filter: url(#liquid-glass) …` (SVG displacement defined in `site/chrome.tsx`), with a plain blur declaration before it as the fallback for browsers without SVG backdrop filters. Keep the pill's base opacity high enough for text contrast.

## Search/Analytics audit access

Service account `site-audit@isaaacme.iam.gserviceaccount.com` has read access to Search Console (isaaac.me) and GA4 (`properties/400189554`). Key lives at `~/.config/gsc/key.json` (never in the repo); config at `~/.config/gsc/config.json`; python env at `~/.config/gsc/venv`.

Cloudflare: the `cf` CLI (`~/.local/bin/cf`) is logged in via OAuth and can read zone analytics for `isaaac.me` (zone `272be0e9b5e2f34b976079145d108560`). To see exactly what a crawler requested and got (path, edge/origin status, security action), query the GraphQL API's `httpRequestsAdaptiveGroups` / `firewallEventsAdaptive` with that token. Wrangler (`npx wrangler`) has a separate OAuth login for Workers tasks. Bot Fight Mode blocks `Python-urllib`; use `curl` or a browser UA for production checks.

## Article FAQ & media mirrors

- Per-article FAQ entries live in sidecar files `content/articles/{slug}.{locale}.faq.json` — `{ "title"?, "jsonLd"?, "items": [{ "q", "a" }] }`. `content/articles.ts` validates them and `site/article-faq.tsx` renders the WAI-APG accordion after the body (SSR'd Q&A, FAQPage JSON-LD unless `"jsonLd": false`). Empty or missing `items` renders nothing; stubs exist for every article — fill `items` to activate.
- Podcast/video mirrors are mapped in `content/article-podcasts.json` (slug → episode `spotifyId`, `seconds`, `beforeHeading` mid-article anchor, `youtubeId` when a video exists). Hebrew-only by design. Covers: `public/podcast/S01E{NN}.webp` (112px).
- In-article visual breaks use HTML-comment markers in the `.md` body — `<!--spot:name-->` for hand-drawn spots, `<!--logos:a,b,c-->` for icon badge grids (manifest in `site/article-logos.ts`), rendered by `site/article-html.tsx`.

## OG share cards

- Cards live in `public/og/` and are generated, never hand-edited: `npm run og` regenerates the whole set (needs Chrome installed; renders exact 1200×630 PNGs into `public/og`).
- Pipeline: `scripts/generate-og.mjs` holds the template, the hand-drawn spot illustrations (faithful ports of `site/spots.tsx` + `site/sketch.tsx`), and all card copy. It writes HTML to `/tmp/og-render/` plus `lib/og-posts.generated.ts`; `scripts/render-og.py` rasterizes with headless Chrome.
- Naming: posts `posts-{slug}-{locale}.png`, pages `{page}-{locale}.png`, projects `projects-{slug}.png` (language-neutral).
- When adding an article or project: add its card copy/spot to the configs in `generate-og.mjs` and run `npm run og` before deploying. `postOgImage()` falls back to the generic per-locale posts card for anything missing, so a forgotten regeneration degrades rather than breaks.
- Titles in the configs are deliberately short renditions for small-preview legibility, not full article titles; last line is the red accent line.
