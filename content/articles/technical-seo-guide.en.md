---
title: "Technical SEO: the complete guide for site owners"
description: "A comprehensive technical SEO guide: crawling and indexing, canonical, redirects and migrations, Core Web Vitals, structured data and multilingual sites, with real examples from a site migration I ran myself."
seoDescription: "A comprehensive technical SEO guide: crawling, indexing, canonicals, redirects and migrations, Core Web Vitals, structured data and multilingual sites."
kind: "Technical SEO"
---

Google doesn't see your site the way you see it. It sees URLs, redirects, markup files and speed, and this guide explains how to talk to it in the language it understands.

When I moved this site from WordPress to Next.js, technical SEO became my code: every redirect, every canonical and every sitemap line went through me. This is what I learned along the way: based on real Search Console data, not theory.

## I'm not reading about this. I live inside it.

In my site's last migration I tried to stick to one rule: don't lose even a single visit the old site had earned. Old blog URLs, project pages in old formats, services with Hebrew names, all were mapped with 301s to the relevant new address.

The result, per Search Console: thousands of impressions and dozens of clicks accumulated on old URLs were transferred instead of reset to zero. Google keeps showing the old URLs in results, and everyone who clicks lands on the right page on the new site. That's exactly what technical SEO is supposed to do: make the machine understand change without losing history.

## What technical SEO actually does

Under every ranking there's a sequence of three tasks Google needs to succeed at. Most technical problems I meet are simply a fault in one of the three, and the fastest way to debug ranking is to ask which job failed.

- **01 Discover and crawl** Google needs to reach your pages through links, sitemap and redirects: without hitting walls, loops or server errors on the way.

- **02 Understand and consolidate** After Google has seen a page, it needs to understand what it's about and choose one main version among all the URLs and languages showing it.

- **03 Rank and display** A page that loads slowly, shifts content or doesn't work on mobile starts the race at a deficit, even if its content is excellent.

<!--logos:seo-->

## The signals that decide whether a page exists in Google at all

Before content, before links, before everything, Google asks basic questions about every page: may I crawl it? May I index it? Which URL is the main one? Every row in this table is a signal you send, knowingly or not.

| The signal | What it tells Google | What happens when it's wrong |
| --- | --- | --- |
| robots.txt | Which parts of the site may be crawled | A single Disallow line can take an entire site off Google. This is a file for internal staff, not an entrance door. |
| meta robots / X-Robots-Tag | Whether the specific page may enter the index | A noindex forgotten after development is one of the most common causes of "my site doesn't appear in Google". |
| rel="canonical" | What the page's main URL is | A canonical pointing to another page consolidates versions: but if it's wrong, it removes the good page from the index. |
| sitemap.xml | The list of URLs that genuinely matter to you | A sitemap with old URLs, errors or noindex pages sends Google a confused message about the site. |
| HTTPS | That traffic is secured and domain ownership | http and https are two different versions of every page; without an orderly redirect you get massive duplication. |
| URL structure | Uniformity: trailing slash, www, parameters | Every URL variation is another page as far as Google is concerned. Pick one version and align everything to it. |

<!--spot:signpost-->

## How to move a site without deleting its history

A migration is the riskiest moment in a site's life. Every URL that was indexed is an asset, and the way to move an asset is a permanent redirect to the most relevant replacement, not mass-dragging everything to the homepage. Here's the vocabulary you need to run it right.

| The status | When to use it | What Google does with it |
| --- | --- | --- |
| 301: permanent redirect | The page moved forever to a new address | Passes most ranking power to the new URL. This is the redirect for migrations and structural changes. |
| 302 / 307: temporary | A temporary change, the old URL will return | Google keeps the old URL in the index. If you meant permanent, that's a quiet mistake. |
| 404: not found | There's no replacement for this page | Legal and correct when the content genuinely disappeared. A problem only when it's a page that used to bring traffic. |
| 410: intentionally deleted | The page was removed and won't return | A stronger signal than 404; Google drops it faster. Useful for content you decided to remove. |

- **Map before you delete.** Leave Search Console and analytics with the list of URLs that actually get traffic, and only then build the redirect table.

- **Redirect to the relevant replacement.** An old service page leads to the new service page, an old article to the parallel article or category. A mass redirect to the homepage is worth almost as much as a 404.

- **Keep the chain short.** One redirect, not two. A←B←C chains degrade over time and waste Google's crawl time on your site.

- **Stay on watch.** After the move, watch the Pages report: old URLs should drop out of the index slowly while new ones rise in their place, not vanish together.

<!--spot:results-->

## Core Web Vitals, the metrics Google actually checks

Site performance isn't just a feeling, Google measures three concrete metrics and marks them "good" or "problematic". The news: for each of them I know exactly which decision on my site moved the needle.

- **LCP: loading How fast the page's biggest element loads** Up to 2.5 seconds Heavy images, blocking fonts, a slow server, render-blocking CSS.

- **INP: responsiveness How fast the page reacts to a tap** Up to 200 milliseconds Heavy JavaScript, unnecessary listeners, long tasks on the main thread.

- **CLS: stability How much content shifts while loading** Under 0.1 Images without dimensions, banners that arrive late, fonts that change line height.

### What worked for me

- **Light media.** WebP and AVIF images, dead-file cleanup, and lazy-loading media below the fold, without hurting what's visible.

- **Critical CSS in HTML.** The page starts looking right before the big stylesheets finish loading.

### And what doesn't help

- **Straining for a score.** A green Lighthouse is a byproduct, not a goal. If the metrics are green but the content is weak, the ranking won't move.

- **Trusting only the lab.** What decides is the report of real visitors in Search Console: on their devices and networks, not yours.

### The point to remember

- **Speed is the floor, not the sail.** A slow site is hurt from the start; a fast site gets a license to compete. It doesn't replace good content and links.

- **Measure again and again.** Every change to a template, font or hero image can move a metric, check after every structural change.

## JSON‑LD: telling Google what things are, not just what's written

Structured data is a machine-information layer at the top of the page. It doesn't rank you higher: it helps Google understand what the page is, who stands behind it and how to display it. These are the types I actually implement.

- **Organization + Person Who stands behind the site** Connects the brand, the person and the site, the basis for the Knowledge Graph and branded queries.

- **LocalBusiness A real local business** Name, area, services and contact details in the language Google understands, especially relevant for local searches.

- **TechArticle / Article Article markup** Headline, author, dates and image in structured form, helps Google parse articles and display them correctly.

- **FAQPage Questions and answers** Marks real question-and-answer areas on the page. Not magic, but it controls how Google understands the content.

- **BreadcrumbList Navigation trail** Explains the site's hierarchical structure to Google and can appear in the result instead of the raw URL.

- **Service Services you sell** Separates service pages from informational content, and ties them to the service provider as an entity.

## hreflang, when your site speaks more than one language

A site that speaks several languages is duplicate evidence in Google's eyes: without correct markup it treats the versions as duplicates or shows the visitor the wrong language. Four rules that prevent the mess.

### A URL per language

Every language version gets its own URL: /en/, /es/, /fr/, /ru/, not a parameter or a client-side toggle alone.

### Mutual alternates

Every page declares all of its versions, including itself. A broken one-way chain doesn't work.

### Canonical per language

The English version points its canonical to itself, not to the Hebrew page. A canonical to another language cancels the version.

### x-default

A default version for visitors whose language isn't covered, usually the primary language or a language-selection page.

## The only order that works: first be seen, then earn the click

Most site owners I meet check the wrong thing first. In Search Console the order is fixed, and each step tells a different story.

- **01 Impressions** How many times the page was shown in search. The first sign Google is even trying you.

- **02 Position** Where the page ranks on average. Moving from page 3 to page 1 changes everything, and takes time.

- **03 CTR + Clicks** How many choose you when you're shown. This is where the title, the description and the reputation come in.

- **04 What happens after the click** This is where Search Console ends. GA events: form_start, generate_lead, tell whether the traffic became a lead.

## Technical SEO is the floor, not the ceiling

I say this as someone who also makes a living from technical SEO: once the foundation is sound, it stops being the problem. A page ranking 26 on a competitive query won't reach page one thanks to one more meta tag: it needs stronger content, links and local authority. The technical foundation simply decides the site is allowed to compete.

If you want to know where your foundation stands: I run an orderly technical SEO check: indexing, redirects, performance and structured data, with a fix list ordered by importance.

## What people ask me about technical SEO

The six questions that repeat in nearly every introductory call, and the short answer to each.

### What's the difference between technical SEO, content and links?

Technical SEO makes sure Google can find, crawl and understand the site; content answers the question someone searched; links and reputation signal that you're worth trusting. Technical SEO is the precondition: without it the other two don't exist, but alone it won't rank you first.

### How long does it take to see change after a technical fix?

A critical fix like a noindex or a broken redirect can reflect within days to weeks, depending on your site's crawl rate. Performance and structural improvements are measured in months. In Search Console you first see impressions and position, the clicks come later.

### Is WordPress worse for technical SEO?

Not necessarily, a maintained WordPress can be technically excellent. Its problem is layers: plugins that add JavaScript, heavy themes and duplicate page versions. A modern stack like Next.js gives full control, but also all the responsibility.

### How do you know if a site has a technical problem?

The first tool is Google Search Console: the Pages report shows what's indexed and what was rejected and why, URL Inspection shows how Google sees a single page, and the Core Web Vitals report exposes performance issues. The classic red flag: a page that exists and is valid but gets no impressions at all.

### What's the difference between a 301 and a 302 redirect?

301 is permanent, it tells Google to transfer the ranking to the new address. 302 is temporary, Google keeps the old URL in the index. Structural changes and migrations require 301; 302 only suits a change that's genuinely coming back.

### A new site, where do you start?

Start with measurement: connect Search Console and GA, submit a sitemap, make sure the important pages are indexed. Then the foundations: one URL per page, HTTPS, titles and descriptions, reasonable speed. Content nobody searches for won't compensate for a bad technical base, and vice versa.

## Continue from here

- [The technical SEO checklist](/en/posts/technical-seo-checklist)

- [The technical SEO service](/en/contact)

- [Google's official SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

- [Web.dev: the full Core Web Vitals explanation](https://web.dev/articles/vitals)

- [Google's structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
