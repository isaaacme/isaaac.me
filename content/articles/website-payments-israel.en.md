---
title: "Accepting payments on an Israeli business website: what to know before choosing a provider"
description: "Website payments for an Israeli business in 2026: why Stripe still isn't available to Israeli businesses, how to choose a local payment provider, what a secure payment page is, and what Israel's invoice model and allocation numbers mean for your site."
date: "2026-12-21"
kind: "Websites"
---

## First: Stripe still isn't available to Israeli businesses

It's the first question almost every business owner asks, so let's start there.

[Stripe](https://stripe.com/global), one of the most widely used payment platforms in the world, doesn't open accounts for businesses registered in Israel. Israel isn't on its list of supported countries, as of December 2026. In October 2026 [Globes reported](https://en.globes.co.il/en/article-payments-giant-stripe-to-launch-israel-operations-1001560134) that the company is hiring a manager for Israeli operations, so this may change. But as of today, an Israeli sole trader or company can't open an account.

Two things worth knowing:

- **Guides explaining "how to open Stripe from Israel"** usually describe setting up a US company. That's a legitimate route for some businesses, but it comes with reporting obligations in two countries and doesn't suit most small businesses. If you're considering it, that's a conversation with an accountant, not a developer.
- **Opening an account with inaccurate details** breaches the terms of service. The risk is a frozen account with money stuck in it, right when the business starts working.

The good news: most businesses in Israel don't need Stripe at all.

---

<!--logos:payments-->

## The real options

### An Israeli payment provider

For a business selling mainly to customers in Israel, this is usually the answer. There are several well-known providers, including Cardcom, Tranzila, Grow (formerly Meshulam) and PayPlus. All of them let customers pay by credit card on the site, and most also support Bit, Apple Pay and Google Pay, plus instalments, which Israeli customers expect.

The differences are in the details: fee structure, when the money reaches your account, how they connect to your site's platform, and whether they issue invoices.

### Merchant of Record, for selling abroad

If you sell a digital product or software to customers abroad, there's another type of provider: a Merchant of Record. In this model the provider is the one selling to the customer, handles VAT and sales tax in the customer's country, and pays you the proceeds. A well-known example is Paddle, and there are a few others. According to their own sites, some of them accept sellers from Israel, but check directly with them before relying on it, because terms change.

The fee in this model is higher than ordinary payment processing, because the provider also takes on the tax handling. For a small business selling to dozens of countries, it's often worth it.

### PayPal

Still an option, mainly when some customers abroad prefer it. It's usually offered alongside the main payment provider, not instead of it.

---

<!--spot:proposal-->

## How to choose a payment provider

Most payment providers in Israel don't publish a full price list, and the price is set in a personal quote based on your volume. So the comparison isn't between numbers on websites, but between written quotes. These are the questions to ask every provider:

| What to ask | Why it matters |
| --- | --- |
| What's the fee per transaction, and the monthly subscription? | A low fee with a high subscription can cost more than a higher fee with no subscription, at low volume |
| When does the money reach the account? | Monthly settlement is usually cheaper, but affects cash flow |
| What's the fee for foreign cards, Diners and instalment payments? | These are usually more expensive, and don't always appear on the first line |
| What does a refund or chargeback cost? | Even a good business gets the occasional chargeback |
| Is there a ready-made connection for your site's platform? | WordPress, Shopify, Wix or a custom-built site. An existing connection saves a lot of work |
| Which payment methods are included? | Bit, Apple Pay and Google Pay. Make sure they're in your plan, not just in the marketing |
| Is there a test environment? | You have to test the whole flow before a real customer pays |
| Does the provider issue invoices, or connect to your invoicing software? | Saves manual work after every transaction |
| What are the terms for ending the agreement? | Exit fees and commitment period |

---

## A secure payment page: why card details shouldn't pass through you

Almost every payment provider offers its own secure payment page: the customer is sent to it, or it's embedded in the site in a frame. Either way, the card details are typed in directly at the payment provider and never pass through your site's server.

That's not just convenience. It takes most of the responsibility for securing card data off you. The card industry's security standard, PCI DSS, is very strict with anyone who stores or processes card details themselves. When the card is typed in at the provider, the provider is the one meeting most of those requirements.

> **If someone offers you a payment form where card details are sent to your site's server, ask why.**

The decision that stays with you is between redirecting to the provider's page and a frame inside the site. A frame inside the site looks more branded and seamless. A redirect to an external page is simpler to set up. Both are secure.

---

## Israel's invoice model and allocation numbers: what they mean for your site

If your site sells to businesses, there's another layer to know about. Under the [Israel Invoices model](https://www.gov.il/he/pages/faq_israel_invoice), since 1 June 2026 a tax invoice for more than ₪5,000 before VAT, issued to a customer registered as a VAT-licensed dealer, needs an allocation number from the Tax Authority for the customer to deduct the input VAT.

In practice, if you issue invoices through up-to-date invoicing software connected to the service, the allocation number is obtained automatically. What it means for the site:

- If the site sells to businesses at amounts like these, invoices need to go through a system connected to the model. Not a manually created document.
- Connect the payment provider to your invoicing software, so every payment generates an invoice without manual work.
- If the customer needs to supply a VAT dealer number, the checkout needs a field for it.

For the exact details and what applies to your business, your accountant is the right person. But it's worth bringing them in at the site planning stage, not after launch. That's exactly the kind of decision that belongs in [the website specification](/en/posts/what-is-a-website-specification).

---

## Checklist before you switch payments on

- You ran a full test transaction in the test environment: payment, confirmation, invoice, email to the customer.
- You ran a small real transaction and refunded it, to see the refund works too.
- The order is saved even if the customer closes the browser right after paying.
- The customer gets a clear confirmation: what they paid, what happens next, and how to get in touch.
- A cancellation and returns policy is published on the site, and matches what the law requires.
- The payment flow works on mobile, including Bit and Apple Pay if they're in your plan.
- Someone gets notified when a payment fails.

---

## Frequently asked questions

### Can I accept payments on my site without a limited company?

Yes. Both exempt and licensed dealers can open payment processing with Israeli providers. Terms and plans vary by business type, so ask the provider directly.

### Which is better, a ready-made plugin or a custom-built connection?

If the site is built on a common platform, like WordPress with WooCommerce or Shopify, the payment provider's official, maintained plugin is usually the right choice. On a custom-built site, the connection is built against the provider's API, and most providers document it. Either way, check that the plugin or API is kept up to date.

### What's a chargeback, and how do I avoid one?

A chargeback is when a cardholder goes to their card company and claims they didn't make the transaction or didn't get what they paid for. You can't prevent them entirely, but you can reduce them: a clear description of what's sold, a recognisable business name on the card statement, an immediate order confirmation, and records of delivery or service.

### Do I need full payment processing to sell services, or is a payment link enough?

For a service business that collects a few payments a month, a payment link sent to the customer can be entirely enough, and most payment providers offer one. Full processing on the site is worth it when the customer needs to pay on their own, without a conversation: ordering a product, buying a ticket, booking a paid appointment.

---

## The bottom line

For most businesses in Israel, the question isn't "how do we get Stripe", but which local provider suits your volume, platform and type of customer. Compare written quotes, use the provider's secure payment page, and connect payments to invoicing from the start.

**Building a site with payments, or adding them to an existing site?** [Tell me what you sell and which platform the site is on](/en/services/websites), and I'll tell you how to connect payments so nobody has to touch them again in six months.
