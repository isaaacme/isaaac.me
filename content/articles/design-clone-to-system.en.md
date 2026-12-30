---
title: "From design to system: how I break down a reference to work with AI without starting over every time"
seoTitle: "From design reference to system: working with AI"
description: "I took one visual reference and broke it into a system: facts, assumptions, tokens, components and quality gates, so it could be built from again and again without losing direction."
seoDescription: "I broke one visual reference into a system of facts, assumptions, tokens, components and quality gates, so it can be rebuilt without losing direction."
kind: "Post"
date: "2026-09-22"
---

## From design to system: how I break down a reference to work with AI without starting over every time

I see quite a few people who get a beautiful design, try to hand it to AI, and then get stuck. They ask the model to "build something like this", get a page that looks close, start asking for small changes, and then everything starts drifting. Suddenly the font changes, the spacing falls apart, one button looks different from another, the site's direction isn't clear, and the small request becomes another full page run.

The problem usually isn't only the model, it's that the design never got a structure you can work with. If I hand the AI a screenshot or a visual reference alone, I'm effectively asking it to fill in many decisions I never wrote down: what's the hierarchy? Which parts are repeating components? What changes between business types? What's a rule and what's just an incidental detail in the image? What does mobile look like? What happens in RTL? Which button leads to the cart and which leads to booking an appointment?

The more these things stay inside one long prompt instead of an organized structure, the easier it is to lose consistency. Context window matters here too. If every decision lives only in the conversation history, the model has to remember it, reinterpret it and apply it to every change. That works up to a point, then the drift begins.

This experiment was meant to test a different path. I took one design reference and stopped treating it as a page to copy; instead I tried to understand which system hides inside it. The goal wasn't to build another "clone", but to take the logic of the design and turn it into something reusable: for a jewelry site, a skincare brand, a veterinary clinic, or any other business that needs a precise, editorial, trust-based site.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:36px 0 12px;">
<figure style="margin:0;">
<a target="_blank" rel="noreferrer" href="https://cdn.dribbble.com/userupload/49057413/file/a530681fc3d94d1f398af5a03b95ea96.jpg?resize=2400x14033">
<img src="/downloads/editorial-design-system-kit/reference-dribbble-top.jpg" alt="The original reference, a skincare brand homepage from Dribbble" style="width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:12px;">
</a>
<figcaption style="font-size:0.82rem;color:var(--text-muted);margin-top:8px;">The original reference from Dribbble, click to open in a new tab</figcaption>
</figure>
<figure style="margin:0;">
<a target="_blank" rel="noreferrer" href="/downloads/editorial-design-system-kit/editorial-commerce-system-prototype.html">
<img src="/downloads/editorial-design-system-kit/prototype-one-shot-top.jpg" alt="The prototype generated in a single run from the system, a Hebrew RTL jewelry site" style="width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:12px;">
</a>
<figcaption style="font-size:0.82rem;color:var(--text-muted);margin-top:8px;">The prototype generated from the system, click to open in a new tab</figcaption>
</figure>
</div>

These aren't shots of a finished product. The prototype was generated in a single run. I kept the design output intact and later added a visible demo label and removed the mock sign-up field so nobody mistakes it for a live store. But that's exactly what makes the comparison interesting: you can see how close the result is to the source, and how little change is needed to close the gap.

## First of all: separate what you see from what you guess

A static reference isn't a spec. You can see in it a large hero image, transparent navigation, big typography, cards, color areas, a product grid, testimonials and a footer, those are visual facts. But you can't know for sure whether the nav is sticky, whether the testimonial dots are a carousel, whether a product button adds to cart, whether there's inventory, whether a form sends email, or whether the review count is real.

That separation was my first step:

- What you actually see in the reference.
- What I'm inferring for implementation.
- What must come from the business itself.
- What must not be invented.

It sounds simple, but it changes the whole quality of the work. Instead of copying text, images and claims from another brand, you can take the structure and leave the content, assets and proof to the brand that actually uses the site.

## Why JSON enters the picture

JSON isn't magic, it's just a way to write decisions in a structured form. Instead of one prompt containing a long paragraph about colors, fonts, spacing, buttons, areas, mobile, RTL, actions, content types and claims, you can define those things as clear objects. For example:

```json
{
  "לוקליזציה": {
    "שפה": "עברית",
    "כיוון": "מימין לשמאל"
  },
  "טיפוגרפיה": {
    "משפחה_ראשית": "Google Sans",
    "אספקת_פונט": "מקור פונט רשת מפורש"
  },
  "פריסה": {
    "הירו": {
      "מתחיל_בראש_החלון": true,
      "גובה_מינימלי": "גובה חלון מלא"
    }
  },
  "כלל_פרופילים": "משנים נתונים וטוקנים, לא קוד פריסה",
  "שערי_איכות": [
    "הפונט נטען באמת",
    "אין גלישה אופקית",
    "הפעולות מתאימות למודל העסקי"
  ]
}
```

That file doesn't replace design judgment, it preserves it. It gives the AI, a developer, or future-me a clear starting point: instead of asking again what each part of the page means, you can read the file and know what must be kept.

## Turning every part of the page into a component with a role

The most important thing I did was stop thinking about the page as a sequence of pretty sections. Every area got a role:

- The hero presents a promise and a primary conversion.
- The opening area explains the offer and builds trust.
- The editorial content areas give the brand character.
- The categories area helps understand the range.
- The products or services area leads to action.
- The quality area explains the approach or the standard.
- The social proof area makes room for testimonials, process or trust.
- The footer finishes the story and offers one last action.

Once these parts are defined as components with clear input, you can change the site without breaking its whole language. You can swap an image without changing the structure, change the accent color without replacing the whole palette, and turn "add to cart" into "book an appointment" without leaving a shopping-bag icon inside a clinic's site.

## Tokens are how you keep consistency

On the first page everything can look fine even without a system; the problem starts on the second, third and fourth pages. If every card has a different radius, every button a slightly different color, every heading a different size and every area a different spacing, the site quickly becomes a collection of local decisions.

So I turned the things that repeat into tokens:

- Base colors.
- Semantic colors like background, text, border and accent.
- Spacing.
- Radii.
- Type sizes.
- Font weights.
- Motion speeds.
- Focus states.
- Component settings like button height, card padding or header height.

The important rule was simple: components don't get arbitrary values, they use tokens. That way you can take the same structure and turn it into a warm jewelry brand, a light skincare brand or a calm veterinary clinic, without rewriting the whole page.

## The same design doesn't mean the same behavior

This was one of the important points in the experiment: the composition can fit several business types, but the primary conversion can't.

On a jewelry site, a sensible action might be viewing a product or adding to cart. On a skincare site, you might lead to buying a routine or a product by need. On a veterinary site, a button should lead to booking an appointment, a service page, an inquiry or emergency instructions, it shouldn't look like a shopping cart just because the structure came from a commerce reference.

So the action itself became part of the model:

- Product.
- Service.
- Meeting.
- Inquiry.
- Call.
- Signup.

The design stays consistent, and the business meaning stays correct.

## What didn't work on the first run

The first run was useful precisely because of what didn't work. I wrote Google Sans inside the CSS, but the browser didn't hold the local font, and in practice the page fell back to a different font. That sharpened an important rule for me: a font name isn't font delivery: if the font matters, it needs to be loaded from a real source and verified as loaded.

There was also a global padding rule for all page areas, which mistakenly applied to the hero and pushed it down; the result was a first screen that didn't actually start at the top of the window. The new rule is that the hero starts at 0, takes at least full window height, gets no general content-area padding, and its navigation sits as a layer above the image.

RTL also required more than translating headings. I had to check buttons, status messages, forms, image descriptions, pricing, Latin-script brands, locations, borders and spacing. Hebrew isn't a layer you add at the end, it changes the way things are implemented. Every such mistake became a rule in the helper file.

## Where Impeccable enters the process

I used Impeccable as a frontend craft review pass. It helped me see places where the design started feeling generic or imprecise: letter-spacing too tight, inconsistent radii, decorative labels that add no meaning, unicode marks instead of icons, and details that didn't hold up well on mobile.

But the real value wasn't "fixing the page", it was turning every fix into a reusable rule. You generate, inspect the real page, find a flaw, write down the constraint. Next time you don't start from zero.

This is the same muscle as the broader [AI design field guide](/en/posts/ai-design-field-guide): references become decisions, decisions become constraints, and only then does generation start.

## You don't need an agent to use the method

I used an agent to speed up parts of the work, but the thing that stayed after the experiment doesn't depend on the agent: it's Markdown files, JSON, HTML, assets and a helper file. You can do this process yourself:

1. Analyze a reference and separate facts from assumptions.
2. Turn the request into a JSON brief.
3. Define tokens and components.
4. Separate what stays fixed from what changes per business.
5. Build from the files.
6. Check desktop, mobile, language, font, focus and actions.
7. Return every discovered mistake to the helper file.

An agent can be fast, but the text files are what makes the work repeatable. That was the whole idea of the experiment: not just to build a page that looks good, but to build a way to take one design decision, explain it precisely, and replicate the method across an entire site without losing direction along the way.

If the next question is how a human can keep making visual decisions after the agent builds the structure, compare the tools in the [visual website builders guide](/en/posts/vibe-coding-visual-website-builders).

## Attached files

The full design system kit:
[`/downloads/editorial-design-system-kit.zip`](/downloads/editorial-design-system-kit.zip)

The prompt helper file:
[`/downloads/editorial-design-system-kit/one-shot-design-prompt-helper.md`](/downloads/editorial-design-system-kit/one-shot-design-prompt-helper.md)

The design system in JSON:
[`/downloads/editorial-design-system-kit/adaptable-editorial-commerce-design-system.json`](/downloads/editorial-design-system-kit/adaptable-editorial-commerce-design-system.json)

The prototype in Hebrew and RTL:
[`/downloads/editorial-design-system-kit/editorial-commerce-system-prototype.html`](/downloads/editorial-design-system-kit/editorial-commerce-system-prototype.html)
