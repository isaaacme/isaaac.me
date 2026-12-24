---
title: "Business automation: what to automate first, and what to keep manual"
description: "How to choose your first process to automate: a simple scoring table, a full example from website enquiry to follow-up, examples from HR and content, and what's not worth automating at all."
date: "2026-12-21"
kind: "Automation"
---

## Don't start with the tool

Most automation attempts start with the tool: someone hears about Make, Zapier or n8n, signs up, and looks for something to connect.

That's backwards. Start with the work: what you do over and over, how long it takes, and what happens when it goes wrong. Only then choose how to automate, and sometimes you find you don't need a tool at all. Changing the order of the work is enough.

---

## Four questions that score any process

For every task that repeats in the business, ask four questions and give a score from 1 to 3:

| Question | 1 | 2 | 3 |
| --- | --- | --- | --- |
| How often does it happen? | Once a month | Every week | Every day, or several times a day |
| How long does it take each time? | A minute | A few minutes | Fifteen minutes or more |
| How clear are the rules? | Every case is different | There are rules, with exceptions | The same every time |
| What does a mistake or delay cost? | Negligible | A customer waits | A customer leaves, or money is lost |

A process that scores high on all four is the first candidate. A process that scores 1 on "how clear are the rules" almost never suits automation, even if it repeats a lot. It suits a person, maybe helped by a tool.

---

## A full example: a website enquiry

This process scores high in almost every service business, which makes it a good starting point. Here's what it looks like before:

> Someone fills in a form on the site. The email lands in a shared inbox. Someone sees it, maybe a day later. Copies the details into a spreadsheet or the CRM. Calls. If there's no answer, they have to remember to try again. And usually they forget.

And after:

> Someone fills in a form. The details go into the CRM automatically, with the source they came from. The person responsible gets a notification on their phone. The enquirer gets a confirmation email saying what happens next. If there's no status update after two days, a reminder goes to the person responsible.

Notice what wasn't automated: the conversation itself. The relationship with the customer stays with a person. The automation just makes sure no enquiry falls through the cracks.

> **Good automation doesn't replace the person. It makes sure they show up on time.**

---

<!--logos:automation-->

## Examples by department

### HR

HR is full of processes that repeat with clear rules, which makes it a good candidate for automation:

- **Onboarding a new employee:** a task list that opens automatically, forms sent for signature, system access granted by role, a reminder to the manager on day one.
- **Candidates:** CVs arriving from different sources are collected in one place, with a status and reminders to get back to the candidate.
- **Leave requests and approvals:** a form, manager approval, a calendar update. No emails back and forth.

And what not: decisions about candidates, feedback conversations, anything that requires judgement about people. There, automation can organise the information, but not decide.

<!--spot:elevator-->

### Content and blog

Care is needed here. Automating **distribution** is usually a good idea: an article published on the site goes to the mailing list, is scheduled for social, and lands in the content calendar.

Automating **writing** is a different story. Google explicitly defines [scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content), producing content at scale primarily to manipulate rankings with little value to readers, as a violation of its spam policies, regardless of whether a person or AI wrote it. AI can help with writing: research, drafts, editing. But an article published without someone who knows the subject reading and improving it is a risk, not a saving.

### Finance and documents

- An invoice generated automatically after a payment on the site.
- A reminder to the customer when a payment hasn't arrived.
- A monthly report gathered from several sources into one spreadsheet.

---

## What's not worth automating

**A process that's still changing.** If you work a bit differently every month, the automation will need fixing every month. Stabilise first, then automate.

**Something that rarely happens.** Automating a task that happens twice a year will cost more in maintenance than it saves. And the next time it runs, something has probably changed and it will break.

**Decisions that need judgement.** Automation executes rules. When there are no clear rules, it executes guesses.

**A process nobody fully understands.** If it isn't clear why each step exists, automation will just lock the mess into code.

---

## The big danger: automation that breaks silently

When a person misses a task, someone usually notices. An automation that breaks can keep "working" for weeks without anyone knowing: the form gets submitted, but the details never reach the CRM. Or the reverse, a double trigger sends every customer the same email twice.

So every automation needs three things:

- **An owner:** one person responsible for it who knows what it does.
- **Failure alerts:** when it fails, someone gets a message. You don't find out from an angry customer.
- **Short documentation:** what it does, from where to where, and what to check when something looks odd.

---

## How to start

- **Log one week** of every task that repeats, and how long each takes.
- **Score them** using the table above.
- **Pick one process**, the highest-scoring one, and one success metric: time saved, enquiries that didn't fall through, mistakes that disappeared.
- **Build the simplest version**, and run it alongside the manual work for a week or two.
- **Only then** move on to the next process.

To describe the process in a form you can work with, I have [a short tool that turns a problem into a context document](/en/posts/field-guide-v2).

---

## Frequently asked questions

### Which automation tool is best?

It depends on what you already use and who will maintain the automation. Zapier is friendly for beginners, Make is more flexible for complex flows, and n8n lets you run automations on your own server. But choosing the tool is the last decision, not the first.

### How long does it take to build an automation?

A simple process, like a form enquiry going into the CRM with a notification, can be ready in a day or two. A process that passes through many systems, with conditions and exceptions, takes longer. Most of the time goes on understanding the process and testing, not on building.

### Does AI change what can be automated?

Yes. Automation used to work only with structured information: form fields, numbers in a table. Today AI can read a free-form email, summarise it and classify it. That opens up processes that weren't possible before. But the rule hasn't changed: the more expensive the mistake, the more human review you need.

### What do I do when an automation stops working?

First find where the data stops: at the trigger, at one of the steps, or at the connection to a system. Most automation tools keep a history of every run, and that's usually where you see the error. If it's urgent and you're stuck, [one help call](/en/services/help-calls) is usually enough to find it.

---

## The bottom line

Your first automation should be boring: a process that happens every day, with clear rules, where someone loses money when it goes wrong. Not the most impressive thing, but the most repetitive.

And once it has worked for a month without problems, you'll know exactly what to automate next.

**Want to know what to automate first in your business?** [Tell me which task you do over and over, and in which tools](/en/services/automation), and we'll check together whether it's the right candidate.
