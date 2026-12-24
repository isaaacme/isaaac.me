---
title: "What is a website specification, and why skipping it makes the site cost more along the way"
description: "What a website specification is, what belongs in it, and what one looks like for a small business site. Including ownership after launch, specs for building with AI, and a prep list for business owners."
date: "2026-12-21"
kind: "Website specification"
---

## What is a website specification?

A website specification is a document that defines what the site needs to do, for whom, and how you'll know it worked. Before a single screen is designed and before a single line of code is written.

It answers questions like: which pages the site has, what goes on each one, what the visitor is supposed to do, which systems need to connect, who owns what after launch, and exactly what is and isn't included in the work.

In one sentence:

> **A spec is where you make the decisions while they're still cheap.**

Every decision on a site gets made eventually. The only question is when. In a document, a change costs a sentence. In design, an hour. In code, days. And after launch, sometimes Google traffic that took years to build.

---

## A spec is not a design, and not a brief

Three things tend to get mixed up.

A **brief** is what the client brings: "We need a new site, something clean and modern, with a contact form." That's a starting point, not a plan.

**Design** is how the site will look: colour, typography, composition.

The **spec** sits in between. It turns the brief into decisions and gives design and development something defined to work on.

Skip the middle, and the designer guesses what belongs on each page. Then the client sees the design and realises for the first time what they actually wanted. That is the most expensive moment to find out.

---

<!--spot:proposal-->

## What belongs in a website specification

A good spec doesn't have to be long. It has to answer the right questions. These are the parts I expect to find in one:

<!--spot:notebook-->

### Goal and audience

Who the site is for, and the one thing the visitor should do. Leave details? Book a meeting? Buy? Understand what the business does and come back later?

If there are three equal goals, there's no goal. Pick what's primary and what's secondary.

### Site structure (sitemap)

The list of pages and how they relate. What's in the main menu, what's in the footer, what's only reachable from inside another page.

It sounds technical, but it's really a business question: how do you divide up what you sell?

### Content for each page

Not the final copy, but what each page needs and in what order. A headline that explains the offer, proof (projects, testimonials), detail, FAQs, a call to action.

And who writes the content and when it arrives. Late content is one of the most common reasons I've seen sites get delayed.

### What the visitor does (flows)

What happens from the moment someone arrives until they get in touch. Where they land, what they see, what they fill in, and what happens after they press "send". Where does the enquiry go? Who gets notified? Does the customer get a confirmation?

### Functional requirements and integrations

Forms, booking, payments, a customer area. And which systems need to talk to the site: CRM, email marketing, calendar, invoicing, Google Analytics.

Every one of those connections is work. If it isn't in the spec, it isn't in the quote, and someone will find out too late.

### Languages, accessibility and privacy

Hebrew only, or English too? A bilingual site isn't "translation at the end". It affects structure, design (right-to-left and left-to-right on the same site) and SEO.

Accessibility is a requirement, not an extra. In Israel, most businesses that serve the public are legally required to make their site accessible, and it's better to plan for it from the start than to bolt it on at the end. The same goes for the privacy policy, cookie notice and legal pages: who writes them, and what they need to cover.

### Migrating from an existing site, and SEO

If there's an existing site, the spec needs a list of its current URLs and where each one redirects on the new site.

This is the easiest section to forget and the most expensive one to miss. A page that ranks in Google today and disappears in a rebuild without a redirect takes its ranking with it. The [technical SEO checklist](/en/posts/technical-seo-checklist) has the full set of checks.

### Measurement

How will you know the site is working? How many enquiries, from where, and what counts as success. If it isn't defined up front, there's nothing to compare against after launch.

### Ownership and running the site after launch

Most specs miss this section, and it's the one that decides whether the site is really yours:

- **Ownership:** whose name is the domain registered in? Who holds the hosting account, Google Analytics, Search Console and the content management system? The right answer is almost always: you, with access for the vendor. Not the other way round.
- **Updates:** who updates the site after launch, and how easy is it? Changing a line of text or adding a project should be something you do yourself, not a support ticket.
- **Maintenance:** backups, security updates, domain and certificate renewals. Who's responsible, and what happens if something breaks on a Friday evening.

A vendor holding all the keys doesn't necessarily mean bad intent. But if the relationship ends, you'll want the site to stay with you.

### Scope and acceptance criteria

How many rounds of revisions, who uploads the content, whether there's support after launch, what counts as a change of scope.

Just as important: how you know the work is finished. Not "when the client is happy", but a checkable list: all pages live, forms arrive where they should, redirects from the old site work, the site works on mobile, measurement is running.

> **Most disputes in website projects aren't about quality. They're about "I thought that was included".**

---

## What a spec for a small business site looks like

To keep this from staying theoretical, here is a spec outline for a physiotherapy clinic's site. For a small site this is roughly what's needed, and it usually fits on a page or two.

| Section | What it says |
| --- | --- |
| Goal | Booking a first appointment. Secondary: a phone call |
| Audience | Ages 35–65 with back and knee pain, mostly arriving from Google on mobile |
| Pages | Home, treatments (one page per type), about, FAQ, contact |
| Call to action | "Book an appointment" on every page, plus a fixed call button on mobile |
| Integrations | Booking through the existing calendar system, enquiries to WhatsApp and email |
| Languages and accessibility | Hebrew only. Accessibility at the legally required level, privacy policy and cookie notice |
| Existing site | 12 existing pages, redirect list attached |
| Ownership | Domain, hosting and Analytics in the clinic's name, with access for the vendor |
| Updates | The clinic updates text and opening hours itself. Structural changes go through the vendor |
| Content | Copy from the clinic within two weeks of kickoff, photography from the vendor |
| Measurement | Appointments booked from the site and calls from mobile, every month |
| Ready to launch | All forms tested, redirects working, checked on mobile and with a screen reader |
| Not included | Ongoing blog writing, campaign management |

Notice there isn't a word about colours or technology. Those decisions come after.

---

## What happens when you skip it: an example from my own site

When I moved my own site to a new platform, I prepared a proper redirect list from the old URLs to the new ones. What I didn't check was that every redirect actually worked. It turned out that URLs containing Hebrew characters (like the old service pages) weren't redirected at all, because of how the new platform reads URLs like that.

For months, Google kept visiting those URLs and getting an error page. I only found out when I went through the 404 report in Search Console. The fix itself took minutes. The cost was months in which the ranking those pages had built up didn't carry over to the new site.

Had "all redirects from the old site work" been written into the acceptance criteria, it would have been caught on launch day.

And that's the pattern in every project: it isn't the big decision that makes things expensive, it's the small one nobody wrote down. A few more examples:

- **"Oh, we also need a customer login area."** One sentence in the spec. In development, it means users, permissions, passwords and security. Sometimes it's a project of its own.
- **"The form needs to go straight into the CRM."** If you know that up front, you build the form around it. If not, you build it twice.
- **"The previous vendor registered the domain in their own name."** And now every move starts with a negotiation.

---

## How long does a spec take, and who writes it?

It depends on scope, and I don't believe in fixed numbers.

For a small business site, a spec can be a conversation or two and a document like the one above. For a system with users, permissions and integrations, it can be a phase of several weeks, and sometimes a paid project of its own, before anyone decides whether to build at all.

Who writes it? Usually the vendor, but not alone. A spec is written *with* the business owner, because only they know how the business actually works. A vendor who hands you a spec without asking you a lot of questions first probably wrote it for a different business.

I wrote about the questions a good vendor should ask in [how to choose a website vendor in 2026](/en/posts/how-to-choose-a-website-vendor-2026).

---

## Specs in the age of AI: the document became the instructions

A spec used to be a document people read. Now it's also a document AI tools read.

When you build a site or product with AI tools or by vibe coding, the spec is effectively the prompt. The tool builds exactly what's written. And whatever isn't written, it fills in by itself, with a reasonable, generic guess.

Here's what that looks like. A typical prompt:

> "Build me a modern website for a physiotherapy clinic."

The result will look like thousands of other sites: a big mood image, three service boxes, a contact form at the bottom. Not bad. Just not yours.

Now the same prompt, with three lines from the spec:

> "Most visitors arrive from Google on mobile, in pain, wanting to know whether you treat their problem."
>
> "The only action that matters is booking an appointment. A fixed call button on mobile."
>
> "Each type of treatment gets its own page with FAQs, because that's how people search on Google."

Same tool, same model. But now it builds treatment pages instead of boxes, puts booking first, and designs for mobile first. Three lines changed the structure of the whole site.

> **AI doesn't remove the need for a spec. It makes it more important, because building is now cheap and fast, and the decisions are what's left.**

I wrote about the practical side of working this way in [10 things every vibe coder should know](/en/posts/10-things-every-vibe-coder-should-know).

---

## How to prepare for a spec: a list for business owners

You don't need to arrive with a document. But if you arrive with answers to these questions, the spec will be faster and more accurate:

1. **What's the one thing** you want a visitor to do on the site?
2. **Who is your good customer**, and what do they need to hear to get in touch?
3. **Which sites** do you like, and what exactly do you like about them? (Not "it's clean", but "you can see straight away what they sell")
4. **What isn't working** on the current site, if there is one?
5. **Which systems** do you already use: CRM, calendar, email marketing, invoicing?
6. **Who will write the content**, and who will update the site after launch?
7. **Whose name** are the domain, hosting and Analytics in today?
8. **What are the budget and timeline**, and which of them is flexible?

The answers don't need to be perfect. "I don't know" is a legitimate answer, and it's exactly what the spec is there to solve.

---

## Frequently asked questions about website specifications

### Can you build a site without a spec?

For a one-page site, sometimes. Once there's a form that needs to arrive somewhere specific, an existing site to migrate, or more than one person making decisions, it's worth writing at least an outline like the one above.

### What's the difference between a spec and a quote?

A quote says how much. A spec says for what. A quote without a spec is really an estimate of a guess, which is why quotes from different vendors for the same "site" can differ so wildly.

### Is the spec included in the price of the site?

With most vendors, for small sites, yes, as part of the first phase. For larger systems it's sometimes a separate paid phase. Ask up front, and ask to see exactly what you'll receive at the end of it.

### How is a spec for a website different from one for an app or a system?

The principle is the same; the scope is different. An app or system has far more flows, users and permissions, so UX specification takes a much bigger share. If you're building a [custom tool or product](/en/services/custom-development), the spec is almost always the most important phase of the project.

### What's the difference between a website spec and a UX spec?

A website spec is about *what*: which pages, capabilities, integrations and scope. A UX spec is about *how*: how each screen is laid out and how the visitor moves from step to step, usually with simple black-and-white sketches (wireframes). On a small site both can live in the same document. In a product with many screens, UX specification is a phase of its own.

### Can the spec change in the middle of the project?

Yes, and it almost always does. A spec isn't a frozen contract. It's a shared reference point that lets you know what each change costs and decide on it with your eyes open.

---

## The bottom line

A website spec isn't bureaucracy, and it isn't a document written for a drawer. It's where the business and the vendor agree on what's being built, who owns what, and how you'll know it's done, before it costs money.

A site without a spec doesn't get built faster. It just discovers its questions later.

**Want to know what's missing in yours?** [Send me your current site or your brief](/en/contact), and I'll tell you which decisions are missing before you ask for a quote.
