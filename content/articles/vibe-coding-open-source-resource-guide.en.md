---
title: "10 vibe coding questions: where do you actually start?"
description: "A list of open-source starting points for 10 common scenarios: users and auth, payments and subscriptions, CRM, AI chat, file uploads, scheduling, marketplace, CMS, mobile and production deployment."
seoDescription: "Open-source starting points for 10 common scenarios, from auth, payments and CRM to AI chat, file uploads, scheduling, marketplaces, CMS and deployment."
kind: "Guide"
---

## 10 Vibe Coding questions: where do you actually start?

In the previous post I wrote about the most common vibe coding mistake: asking AI to build an entire system from scratch. In most cases a good starting point already exists. It won't save you all the work, but it can save the generic, risky and boring parts, so you can focus on what's unique to your idea.

The links here are not a "download everything" list. In each section, pick the one track that fits your product, read the README, check the license and recent activity, and only then let AI help you understand and adapt it.

If the concepts inside the README still feel unfamiliar — `git`, APIs, environment variables or logs — start with [the basic technical map for vibe coders](/en/posts/10-things-every-vibe-coder-should-know).

<!--logos:oss-->

## 1. You need an app with users and login

If you're building a product with customers, a team or a personal area, don't start with a login form. You need to account for registration, passwords, email verification, permissions and separation between different users' data. For a full SaaS project, [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) already includes users, teams, basic permissions and a dashboard. If you already have a product and only need a users and database layer, [Supabase Next.js User Management](https://github.com/supabase/supabase/tree/master/examples/user-management/nextjs-user-management) is a narrower, cleaner base.

## 2. You need to charge money or manage a subscription

A subscription is not just a payment screen. You need to know what happens when a charge fails, when the subscription renews, when it's cancelled and when product access changes. [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) gives you a more complete path for a SaaS product, including a pricing page and customer portal. To understand and build recurring payments in a focused way, [Stripe Subscription Use Cases](https://github.com/stripe-samples/subscription-use-cases) is an official example collection. If you work in Israel or another market, use them as the architectural base and swap the payment provider for whatever is available and fits the business.

## 3. You need to manage data, leads, customers or tasks

When a product stores leads, orders, tasks or customer information, you also need clear rules: who sees what, who can change what, and how you prevent a mess in the data. [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) fits a small dashboard with users and teams. When a CRM is truly the heart of the product, you can learn from the structure of [Twenty](https://github.com/twentyhq/twenty), a full open-source CRM. I wouldn't recommend cloning a huge system just to build a lead form, but I would learn from it what such a product already requires.

## 4. You need an AI chat or an agent that does real work

A demo chat is quick to spin up. A product where AI saves conversations, uses documents, performs actions or restricts access to information demands a much more organized base. [Vercel Chatbot](https://github.com/vercel/chatbot) fits anyone who wants a full chat product they can read, modify and connect to different models. [Open WebUI](https://github.com/open-webui/open-webui) suits an internal tool or a self-contained workspace with models and permissions better, and less as a lightweight base for a marketing site. In both cases, the important work is defining what the AI is allowed to do and what always requires human approval.

To understand how such an agent connects in practice to files, tools and replaceable models, read the [Pi Coding Agent guide](/en/posts/pi-coding-agent-ai-agent-harness-local-models).

## 5. You need file, image or document uploads

Files look like a small feature until you need permissions, size limits, previews, deletion and security. [Backblaze Vibe Coding Starter Kit](https://github.com/backblaze-b2-samples/vibe-coding-starter-kit) is a useful base for a product with uploads and object storage, including a file-management experience example. If the file is only a small part of a broader app, [Appwrite](https://github.com/appwrite/appwrite) provides ready-made layers for users, database and storage. The choice depends on whether files are the core of the product or just another capability inside it.

## 6. You need bookings, appointments or a schedule

A scheduling system gets complex the moment you add availability, cancellations, reminders, time zones and service types. [Cal.com](https://github.com/calcom/cal.diy) fits when meeting management is a central part of the product and you want deeper control over the logic. If you only need to embed a booking experience inside an existing product, [Cal.com Developer Starter Kit](https://github.com/calcom/developer-starter-kit) is a smaller starting point. For a business that just needs an appointment page, sometimes the right answer is not developing a new system at all.

## 7. You need a marketplace or a system with two user types

A marketplace is not a product page with a buy button. There are suppliers and customers, statuses, orders, sometimes commissions, payments and an admin panel for each side. [Medusa Restaurant Marketplace](https://github.com/medusajs/examples/tree/main/restaurant-marketplace) demonstrates exactly that scenario, even if your product isn't food delivery. [Spree](https://github.com/spree/spree) fits anyone whose core is commerce: catalog, orders, admin and API. Both are starting points for serious projects, not a template you can run without understanding what it does.

## 8. You need a site or blog the client can update themselves

Not every site needs a custom management system. But if a client needs to publish articles, swap images, update services and see a draft before publishing, it's worth starting from a structure that already solves that. [Payload Website Template](https://github.com/payloadcms/payload/tree/main/templates/website) gives you a site, an admin system, media, drafts, SEO and preview in the same project. For a product built on structured content more than marketing pages, [Directus](https://github.com/directus/directus) provides an open backend for managing data and content with an admin interface.

If the question is how to keep visually editing a site AI already built, I wrote about that in the [visual tools guide for vibe coding](/en/posts/vibe-coding-visual-website-builders).

## 9. You need an app that works well on phones

Before building an iPhone and Android app, check whether a good mobile website already solves the need. If it does, you save two app stores, updates and a lot of complexity. If you truly need a camera, notifications, field work or an app feel, [Expo Examples](https://github.com/expo/examples) offers ready projects that connect common capabilities. [Appwrite React Native Starter](https://github.com/appwrite/starter-for-react-native) is useful when you want an app with a backend, users and data from the start.

## 10. You need to turn a demo into something other people can use

A project that runs on your computer is not a product yet. You need a server environment, environment variables, an address, a database, logs, backups and a way to update without taking everything down. [Coolify](https://github.com/coollabsio/coolify) is an open deployment platform you can self-host, suited to anyone who wants control over a VPS and several projects. [Dokploy](https://github.com/Dokploy/dokploy) is a similar, relatively simple path for deploying and managing apps on a server. You don't have to set up complex infrastructure on day one, but you do have to know who is responsible for secrets, backups and updates.

<!--spot:notebook-->

## Before you copy code

The right project is not the one with the most stars, and it's not the first search result either. Check when it was last updated, whether it has installation docs, what license applies, which external services it requires, whether you can run it locally, and whether the product architecture is really close to what you're building.

If it turns out the need is not a new product but a business process that should be simplified, it is also worth reading about [business process automation and custom tools](/en/services/automation).

In the next post I'll break down the selection process itself: where to search, how to read a repo without being a developer, which questions to ask the AI before cloning, and how to let it adapt an existing project without turning it into a pile of fixes nobody can maintain.
