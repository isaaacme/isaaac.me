---
title: "One AGENTS.md that turns a repo into a shared workroom for coding agents"
seoTitle: "One AGENTS.md: a shared workroom for coding agents"
description: "A single AGENTS.md file that turns a regular repo into a shared workroom for coding agents: with setup, decision logs and commit habits that stay with the project."
seoDescription: "One AGENTS.md file that turns a regular repo into a shared workroom for coding agents, with setup, decision logs and commit habits that stay with it."
---

A single AGENTS.md file that turns a regular repo into a shared workroom for coding agents.

## Shared context. For every coding agent.

A free multiplier that puts one AGENTS.md into the repo, loads the context for every agent working on it, and keeps the reasons behind the work with the project, not just the code.

One source of truth · works with leading coding agents · free

## The conversation is private. The context doesn't have to be.

Context dies in chat. Every decision, every explanation and every “why did we do it that way” stays in the conversation of whoever was there, and disappears when someone else opens a session.

Instead of sharing a conversation, share a repo. Coding agents read AGENTS.md at the start of work. After one `git pull`, the other side and their agent already know what was agreed, how to work and what happened recently.

## Working only inside ChatGPT? You can share a Project directly.

Project sharing is currently available on all ChatGPT plans, including <bdi dir="ltr">Free, Plus, Pro, and Go</bdi>. Project members can see the shared chats, files and instructions, so you don't need this file just to share context inside ChatGPT.

## When do you need the multiplier?

- When the work lives in the repo and not only in chat.

- When you work with Claude Code or other coding agents.

- When decisions and documentation need to stay with the project, independent of a single AI product.

<!--logos:agents-->

<!--spot:talk-->

## What actually happens. When the file enters the repo.

The tool doesn't transfer chats or create hidden memory. It keeps the working instructions, decisions and explanations in files that anyone who pulls the repo can read, including their coding agent.

### AGENTS.md — The shared source of truth

<!--spot:signpost-->

Sits at the repo root and holds the project structure, working rules, boundaries, file locations and documentation habits. Codex, Cursor, Copilot, Gemini CLI, Aider, Windsurf and other agents read it from inside the work environment.

When the context lives in a file rather than inside one product, you can also [swap models and agent environments without losing the way of working](/en/posts/pi-coding-agent-ai-agent-harness-local-models).

### CLAUDE.md — Claude Code's entry point

A small file that points to AGENTS.md. That's how Claude Code reaches the same content without keeping a second copy that could go stale or contradict the source.

### docs/LOG.md — The explanation that comes with the commit

Before every meaningful commit the agent prepares a short entry: what changed, why it changed and what's still open. Anyone who wasn't in the conversation gets the context along with the code.

### docs/DECISIONS.md — Decisions you don't need to reopen

Important choices are kept with their context and the rejected alternatives. Even two months later you can understand why the project is built this way, instead of guessing from code history.

### docs/.setup-complete — A wizard that runs only once

While the marker is missing, the agent asks six questions and sets up the documentation and the remote home. Once setup completes it writes the marker, and in the next sessions it goes straight back to work.

- The files update

- The agent reads the context

- Work continues from the same point

## Start in three steps. Stop telling everything again.

If the coding agent is already installed, there's no extra plugin and no new account to open. GitHub isn't a prerequisite either: if there's no repo yet, the wizard will offer to create one.

If you don't have a document that summarizes the context yet, you can start with [a short tool that generates a context document and working order for an AI conversation](/en/posts/field-guide-v2), then keep the result inside the repo.

A small pointer file that brings Claude Code to the same AGENTS.md, without two copies that could drift out of sync.

## Six questions. One project with a home.

The setup wizard runs only once. It asks what you're building, for whom, on which stack and where the files live. Most answers are picked with a click, and each question derives from the previous one, no generic lists unrelated to the project.

What are you building?

- An app

- A content site

- An internal tool

Stack suggestions will fit an app, not everything that exists in the world.

## It doesn't just ask. It also executes.

The wizard stops when the project is documented and it's clear where it lives: in a remote repo, or locally until you choose to open one.

- A README that explains what's being built and for whom

- A tidy docs folder from day one

- A .gitignore that matches the chosen stack

- A remote GitHub repo, if you want

- A Drive folder for the project, if you asked

## Setup ends. The habits stay.

The file keeps working long after installation, exactly in the moments where context usually gets lost.

### LOG.md

Every stopping point gets an explanation of what changed and why, for whoever wasn't in the conversation.

### DECISIONS.md

Decisions are kept with their context, so they don't get reopened two months later.

### COMMITS

The agent proposes a commit at a natural point, but never performs it without explicit approval.

## Honest about what it cannot do.

It has no access to send Drive invitations, so it says so. Missing a local tool? It gives the install command instead of failing halfway.

- It's not a task-management tool.

- It doesn't sync conversations between accounts.

- What doesn't enter the repo doesn't exist for the other side.

## Built for two or three. Useful for one person too.

- Partners starting something together.

- A freelancer and a client working on the same repo.

- A small team working with different coding agents.

- You, two months from now, when you come back and remember nothing.

## Choose where to take the file from. And start with shared context.

Google Drive for those who want the files ready-made. GitHub for those who want to see the source and the versions. Put `AGENTS.md` at the project root; if you use Claude Code, add the `CLAUDE.md` pointer next to it.

If you are bringing coding agents into a team and want to build shared habits around real tasks, you can do that through [practical AI training and implementation](/en/services/ai-training).
