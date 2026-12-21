# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: small-site owners deciding whether their current website can move safely and what must keep working. They may work with a developer or AI coding assistant, but the page is written for the owner first.

Secondary: developers and AI assistants who receive the generated migration checklist and build brief.

## Product Purpose

goSite Move is a free, email-gated migration planner for authorized public websites. It turns a visitor's answers about platform, dependencies, DNS context, and missing needs into a personalized migration checklist and an AI build prompt that stops at a local preview.

Success means the owner understands what can move, what needs verification, and has a concrete artifact they can use before touching hosting or DNS.

## Positioning

Unlike a promised automatic clone, goSite Move makes the hidden dependencies visible first: forms, email, bookings, accounts, payments, content editing, DNS, and launch approvals. Its different claim is a safe planning step, not instant website copying or production deployment.

## Operating Context

Visitors land from isaaac.me in Hebrew by default or English under `/en`. They unlock the tool with an email, answer short planner questions in the browser, then download a UTF-8 plan or copy the AI prompt. The planner output is localized and keeps technical URLs, paths, and commands readable.

## Capabilities and Constraints

- The tool does not scan, clone, import private content, verify backend behavior, collect credentials, change DNS, publish sites, or deploy automatically.
- Planner answers stay in the browser; the email is used for one-time tool delivery and owner notification, not a marketing subscription.
- Email-gating is a lead flow, not verified ownership or secure access control.
- Public site addresses only; private, local, credentialed, and malformed inputs are rejected.
- Hebrew is RTL and English is LTR; both routes share the same product behavior.
- Accessibility target inherited from the site: WCAG 2.2 AA.

## Brand Commitments

The page must feel native to isaaac/ai: bilingual Hebrew-first site, warm paper/ink/red palette, Anton/Heblock display type, Heebo body type, hand-drawn spot illustrations, sketch motion, pill buttons, and restrained editorial spacing.

## Evidence on Hand

- Planner and prompt engine: `public/site-move-planner.mjs`
- Hebrew output layer: `public/site-move-he.mjs`
- Shared UI copy: `site/site-move-copy.ts`
- Main component: `site/site-move.tsx`
- Email lead route: `app/api/site-move-lead/route.ts`
- Route metadata: `app/(he)/tools/site-move/page.tsx`, `app/en/tools/site-move/page.tsx`
- Automated coverage: `scripts/test-site-move.mjs`

## Product Principles

- Plan before publish: the first useful artifact is a migration plan and AI build brief, not a live site.
- Make invisible dependencies visible before promising a rebuild.
- Keep the owner in control through explicit approvals and local-first verification.
- Be honest about limits: no automatic clone, no private import, no backend verification, no DNS writes.
- Make the tool feel like part of isaaac/ai rather than a separate embedded product.

## Accessibility & Inclusion

Hebrew content must render RTL; English content LTR. Every form control needs an accessible name, errors need association, focus must remain visible, decorative illustrations must be hidden from assistive technology, and motion must respect reduced-motion preferences.
