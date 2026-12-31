---
title: "Pi Coding Agent: how to build your own AI agent without committing to one model"
seoTitle: "Pi Coding Agent: build your own AI agent harness"
description: "A practical guide to Pi Coding Agent: what an AI agent harness is, how it differs from ChatGPT, Claude and Codex, and how to start with a free model and progress to local models and OpenRouter."
seoDescription: "A practical guide to Pi Coding Agent: what an AI agent harness is, how it differs from ChatGPT, Claude and Codex, and how to move from free to local models."
kind: "Build your own AI environment"
date: "2026-08-31"
---

**Pi Coding Agent** is a simple way to understand how an AI agent really works: not as one closed product, but as a connection between a model, tools, files, context and instructions.

In this guide series we'll start with Pi and a free AI model, check which local models can run on the computer, move to cloud options and OpenRouter, and finally try to build a system that knows how to choose the right model for each task on its own.

## In short: what we'll build in the series

- A free model for simple tasks

- A local model running on our hardware

- A free or cheap cloud model

- Commercial models via OpenRouter

- A routing layer that decides which model fits each part of a task

**Part one starts from the basics: what an agent harness is, why Pi is interesting, and how to run a first task without paying for a model.**

## What is an AI agent harness and why does it matter?

When we say today "I work with ChatGPT", "I work with Claude" or "I work with Codex", we're usually not working with just a model. We're working with a whole system that wraps the model.

That wrapper is what's called, in this context, a **harness**.

## Two complementary resources before we continue

- [The AI design field guide](/en/posts/ai-design-field-guide): a framework for thinking, execution and implementation

- [Shared context for every coding agent](/en/posts/claude-code-multiplier), an AGENTS.md that stays with the project

## So what is a harness?

An AI model on its own is an engine that takes context and produces output. It doesn't necessarily know where your files are, which tools are available, which folder to work in or how to connect to an external service.

Someone has to build that environment around it. That's the harness, the model's working environment.

- The model itself

- The instructions it receives

- The context available to it

- The tools it can use

- The files it can access

- The way actions are performed and shown to the user

**The model thinks. The harness gives it a way to work.**

In more technical terms, an AI agent harness is a software layer connecting an LLM to tools, files, context, APIs and an execution environment. It's what turns a model that generates text into an agent that can do work.

## Examples of AI agent harnesses you already know

ChatGPT is a complete product around OpenAI's models. It manages the conversation, memory, files, search, tools and permissions. The Desktop version has different working environments like Chat, Work and Codex that wrap models in tools and permissions suited to the task.

Claude is the model. Claude Desktop is the environment connecting it to the computer and tools. Through [MCP](https://modelcontextprotocol.io/) and [Desktop Extensions](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop) you can give it access to additional data sources and services.

Codex is built for agentic work with files, repositories, terminal, code review and long multi-step tasks.

The model is the brain. The harness is everything that lets that brain work.

<!--logos:pi-harness-->

## ChatGPT, Claude, Codex and Pi: what's the difference?

The main difference isn't that Pi is "more agent" than them. All of them can serve as agentic environments. The interesting difference here is **the degree of separation between the harness and the model**.

With ChatGPT, Claude and Codex you get a complete product with models, tools and an interface from the same ecosystem. In Pi the model is a replaceable component: OpenAI, Anthropic, Google, OpenRouter, Ollama or a local model through a compatible endpoint.

That way you can test **the same agent harness, with different models, on the same task.**

### Pi vs Claude Code: the general differences

A question that comes up a lot. Both tools work from the terminal, read and write files, and run commands. The differences are in the approach:

| | Pi | Claude Code |
| --- | --- | --- |
| Model | Any model: commercial, free or local | Built around Anthropic's models |
| Approach | Minimal harness, extended as needed | A full product with many built-in capabilities |
| Cost | Depends on the model you choose, and can start at zero | An Anthropic subscription or pay-per-use API |
| Good for | Control, comparing models, or working locally | A strong tool that works out of the box |

There's no winner here. Claude Code is a mature, comfortable working tool. Pi is a way to build the working environment yourself and pick a model per task. Many people, me included, use both.

<!--spot:launch-->

## So why do we need another harness at all?

ChatGPT, Claude and Codex provide strong, convenient harnesses, but they come as part of a big ecosystem. The vendor builds the interface, decides how tools are wired and defines the workflow.

[Pi](https://pi.dev/) takes a small, direct approach: a minimal harness, access to files and terminal, and you choose the model separately.

Once the harness and the model are separated, the question changes from **"which AI is best?"** to **"which model do I need for this task?"**

## What we'll do in the series

The goal is to start with the simplest, cheapest system possible, and expand it only when we hit a limit.

### Pi and a free model

Install Pi, start with small tasks and gradually raise the complexity level.

### A local model

Check what can run on existing hardware via Ollama or an OpenAI-compatible server.

We'll use [Ollama](https://ollama.com/) or local OpenAI-compatible servers that [Pi can connect as custom models](https://pi.dev/docs/latest/models).

### Free cloud models

Check how far you can get with cloud services before you start paying.

### OpenRouter

Open access to various commercial models through a single API, by price, speed and capability.

[OpenRouter](https://openrouter.ai/docs/quickstart) aggregates access to hundreds of models through one API.

The price question is more complicated than it looks, as I wrote in [How much does a token cost?](/en/posts/how-much-does-a-token-cost).

### Automatic routing

Build a layer that chooses on its own which model fits each part of a task.

Instead of an agent with one brain, the goal is to build an agent that knows how to pick the right brain for the task.

## How to get started with Pi Coding Agent and a free AI model

<!--spot:results-->

## What is Pi Coding Agent?

[Pi](https://pi.dev/) is an agent harness, not an AI model. It connects a model, a computer and tools. The model provides the ability to think and understand; Pi gives it the ability to act: read and write files, change code and run terminal commands.

The basic tools are documented in the [Pi Quickstart](https://pi.dev/docs/latest/quickstart), including working from a folder and receiving instructions through files like `AGENTS.md`.

## Install Pi and connect a free model

The official install is short:

```
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

Then enter the folder you want to work in and run:

```
pi
```

To start without paying for a model, you can install [pi-free](https://pi.dev/packages/pi-free), an extension that adds free or freemium providers and models:

```
pi install npm:pi-free
```

**Important:** pi-free is a third-party extension, not part of Pi's core. Like any extension that gets permissions on your computer, check the source before installing. [The source code is on GitHub](https://github.com/apmantza/pi-free).

## Why start with a free AI model?

The goal right now isn't to test how good Claude or GPT are. Strong models can already perform many tasks. The more interesting question is: **how much can you do before you need them at all?**

Many tasks don't require a frontier model:

- Read a file

- Summarize text

- Rewrite an email

- Organize information

- Change a few files per a clear instruction

- Run a command and check the result

## First task: reading and writing files

We'll create a file with a messy email draft, then ask:

Read the file, rewrite the email concisely and professionally, and save the new version in a separate file without changing the original.

It's not a particularly impressive task, and that's exactly the point. First we check the whole system works: the model reads a file, understands an instruction, performs an action and produces a result. No workflow, no automation system and no expensive model.

## A more real test: build a landing page with Pi

To learn where the limit is, we'll give the same agent and the same free model a more complex task: build a complete landing page for a business.

- Understand the business

- Build a page structure

- Write copy

- Decide on hierarchy

- Create CTA and FAQ

- Think about responsive layout

- Write the code

- Stay consistent through the process

Here we already have planning, context, design decisions, writing and code, many decisions that depend on each other.

## How do you know the free model is no longer enough?

You don't know in advance. It might fail fast, produce a generic result, write working code with weak design, forget requirements, or completely surprise you.

The goal isn't to make it fail, but to find its limit. If it's good enough for certain tasks, there's no reason to use an expensive model for them.

And when we find a task where it's no longer enough, we won't jump straight to a strong cloud model. First we'll check: **how much AI can we run on the computer right now?**

we'll check the hardware, find the strongest local model that runs usefully, and give it exactly the same task.

## TL;DR: Pi Coding Agent in short

- **Pi is not an AI model.** It's an agent harness connecting a model to tools, files, terminal and instructions.

- **We're not looking for a "winning model".** We're building an agent environment where models can be swapped per task.

- **Start free.** Install Pi, connect a free model and test simple tasks.

- **Then find the limit.** Give the same model a complex task and see where quality drops.

- **Next chapter moves to local LLM.** [Compare a local model on the same task](/en/posts/pi-ollama-local-llm-m1-pro-real-test).

- Later we'll add cloud models, OpenRouter and automatic model routing.

**Stuck on the install or the agent setup?** You can [book a short technical help call](/en/services/help-calls) and we'll sort the environment out together.

## Links and resources

- [Pi: official site](https://pi.dev/)
- [Pi: Quickstart](https://pi.dev/docs/latest/quickstart)
- [Pi: Custom Models](https://pi.dev/docs/latest/models)
- [Pi: Extensions](https://pi.dev/docs/latest/extensions)
- [pi-free: free model package](https://pi.dev/packages/pi-free)
- [pi-free: source code](https://github.com/apmantza/pi-free)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenRouter: Quickstart](https://openrouter.ai/docs/quickstart)
- [OpenRouter: model list](https://openrouter.ai/models/)
- [AI design field guide](/en/posts/ai-design-field-guide)
- [Shared context for every coding agent](/en/posts/claude-code-multiplier)

- Pi: Quickstart

- Pi: Custom Models

- Pi: Extensions

- pi-free: free model package

- pi-free: source code

- Model Context Protocol

- OpenRouter: Quickstart

- OpenRouter: model list

- AI design field guide

- Shared context for every coding agent
