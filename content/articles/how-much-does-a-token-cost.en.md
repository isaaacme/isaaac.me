---
title: "How much does a token cost?"
description: "A token is not a word, not an idea, and not a universal unit of price. On Hebrew vs English, information density, semantic compression and AI workflows that aren't tied to one model."
seoDescription: "A token isn't a word or a universal unit of price. On Hebrew vs English, information density, semantic compression and AI workflows not tied to one model."
kind: "Post"
---

## How much does a token cost?

The wrong question we keep asking about AI, and why it's better to start thinking about meaning instead of tokens

In one of Kanye West's conversations with Joe Rogan, Kanye asks a question that sounds almost absurd: how much does the planet Earth cost? We know how to price a house, a plot of land, a company, a barrel of oil or a ton of gold. But how much does the Earth cost? The moment you try to answer seriously, you start to understand that the problem is in the question itself. What exactly are we pricing? The land? The minerals? The water? Future economic activity? And who exactly is being paid? I think we're doing something very similar today when we talk about AI and ask: how much does a token cost?

Or in the versions I hear much more often: which model uses fewer tokens? Which agent "burns" more tokens? Is a certain tool cheaper because it shortens the prompt? Is a model that returns a shorter answer necessarily more economical? These sound like precise questions, but they mix three different things: meaning, representation, and price. A token is part of the representation and processing mechanism of a specific system. It is not a unit of meaning, and it is not a universal unit of price.

<!-- VIDEO -->

## How much does one tomato cost?

<!-- IMAGE:TOMATO -->

Let's take a deliberately simple example. I want to convey one fact to an AI: you have one tomato. I can convey almost exactly the same information like this: in your possession there is a single tomato. Or: there exists in your possession one and only one tomato. For the human reading these sentences, almost nothing important changed. There's a tomato, the quantity is one, and it's yours. For an AI system, though, the representation can change. The number of tokens can change. The way a tokenizer splits the text can change. Same meaning. Different representation. And that's an important distinction, because much of the talk about "saving tokens" mistakenly treats the token as if it were a fixed unit of information. It isn't.

## A token is not a word, and not an idea

A language model doesn't read text exactly the way we read it. [In OpenAI's tokenization documentation](https://platform.openai.com/tokenizer) you can see in action how text breaks down into tokens. Before processing, text is split into units called tokens. A token can be a whole word, part of a word, a punctuation mark or some other sequence of characters. So there's no equation like: word = token = idea = money. Ten tokens can contain a critical instruction. A hundred tokens can contain mostly politeness, repetition and explanations that add no useful information to the task.

A 2,000-token prompt can be precise enough to solve a task on the first run. A 500-token prompt can be vague enough to make the model ask questions, read unnecessary files, run tools, get it wrong and retry. Which one was cheaper? The token count in the prompt alone can't answer that.

## And here we have another variable: language

<!-- IMAGE:LANGUAGES -->

The same idea in different languages isn't necessarily represented with the same number of tokens. Back to the tomato: יש לך עגבנייה אחת. And in English:

```text
You have one tomato.
```

In terms of meaning, these are almost exactly the same sentence. In terms of a tokenizer, there's no requirement that they occupy the same number of tokens. Different languages can get different representation. OpenAI, for example, notes in its documentation that non-English text tends to get a higher ratio of tokens to characters. The exact ratio isn't fixed and varies by language, text and tokenizer. For a non-English-speaking audience working with AI every day, this isn't a marginal remark. You can write an instruction in two languages that conveys exactly the same human requirement and get a different token count. From there it's easy to reach a conclusion: so let's just work in English. But that's too quick a conclusion too.

Suppose a phrasing in language A requires 200 tokens and in English requires 150. We saved 50 tokens. But if you're able to explain the problem more precisely in your own language, and the English phrasing makes the model misunderstand a constraint or require another run, what exactly did we save? The number went down. The work didn't necessarily get cheaper. So in my view there's no rule saying you should talk to AI in English. Write in the language in which you can convey the idea most precisely.

## On the other hand, you don't need to translate the internet

In the technical world there are many things there's no reason to translate. API names, function names, code, paths, CLI commands, error messages, library names and technical documentation are usually written in English. If we got:

```text
TypeError: Cannot read properties of undefined
```

there's no reason to translate the error to another language, send it to the model and then expect it to map it back to the system that produced it. Same goes for:

```text
Generated PHP must support PHP 7.4.
```

You can conduct the conversation with the AI in your own language and leave that technical requirement in English. There's no contradiction between the two. Your language can describe the problem. English can stay inside the technical parts where it's more natural and precise. The goal isn't to choose the "right AI language". The goal is to convey information cleanly.

## Even tokens themselves don't have a single price

Now comes the second problem. Even if we managed to count all the tokens precisely, we still don't have a universal price. Providers and models can price input, cached input and output differently. Different models can use different amounts of reasoning to perform the same task. An agentic system can run additional tools. Recurring context can enjoy caching. So even if two models get the same task, knowing that one charges less per million tokens isn't enough to know which run will be cheaper. You need to know what happened in the run. How much input went in? How much of it was cached? How much output was produced? Which tools ran?

Was another run needed? And most importantly: was the work done correctly? A model that costs less per run but needs three runs isn't necessarily the cheaper option. And that's why the question that interests me more isn't: how much did the token cost? It's: how much did it cost to get the work done right?

## We need to talk about information density

Here's a concept I find more useful than token optimization: information density. Suppose I have an instruction like: "I want you to make sure that whenever you generate code for this project, you take into account that the project must keep working with PHP version 7.4." You can write:

```text
Generated PHP must support PHP 7.4.
```

We removed a large amount of linguistic wrapping. We didn't remove the requirement. That's the difference that interests me. The goal isn't to delete words until the text becomes secret code. It's also not to write in a weird way to please a particular tokenizer. The goal is to look at context and ask: what information here is required to do the work? And everything around it is a candidate for review.

## Don't optimize for tokens. Optimize for meaning

Instead of asking: how do I make this shorter? Better to ask: what must survive the shortening? Facts need to survive. Numbers need to survive. Constraints need to survive. Names and technical terms need to survive. Code needs to stay precise. Paths, API names, commands and error messages should stay as they are when their precision matters. On the other hand, politeness, repetition, introductions, repeated summaries and explanations of what the model is about to do are often good candidates for removal. This isn't minification. It's semantic compression.

## Caveman is an interesting experiment exactly because of this

One of the tools I use around this idea is [Caveman](https://github.com/JuliusBrussee/caveman). The idea is simple: get AI coding agents to use more compressed language without deleting the technical information that needs to survive. Instead of: "The reason your React component is re-rendering is likely because you're creating a new object reference on each render..." you can get to something like:

```text
New object ref each render. Inline object prop = new ref = re-render. Wrap in useMemo.
```

The reason survived. The technical terms survived. The action survived. The wrapping disappeared. Caveman is meant to work with a variety of coding agents and harnesses and not be tied to a single AI provider. That's an important point for me, because I want these tools to be as agnostic as possible. But here too I wouldn't sell the idea as: "X percent fewer tokens equals X percent less money." That's exactly the equation we're trying to break apart. The savings depend on the workload, the model and the run structure. Shortening output doesn't automatically reduce input or reasoning. Caveman interests me for another reason: it's an experiment in information density. How little representation can you use without hurting meaning?

## Context needs to be designed, not just shortened

<!-- IMAGE:ARCHIVE -->

The moment you move from a regular conversation to agents, the problem gets bigger. We give the agent instructions, a README, project memory, conversation history, documentation and tool results. Another agent might summarize what the first agent did, and on the next turn we send a large part of all that again. At some point we're not giving the system more knowledge. We're giving it another representation of the same knowledge. And here compression alone is no longer enough. You need to think about context architecture. If a decision has already been made, maybe there's no need to keep the whole conversation that led to it. You can keep the decision.

If a requirement appears in five files, maybe you need a single source of truth. If a 40,000-word documentation contains two paragraphs relevant to the current task, retrieval can be more sensible than putting the entire document into context. If an agent finished a phase of a project, you can keep a compact state: what was done, what was decided, what must not be changed and what is still open. That's no longer "how to save on tokens". It's a question of how to manage information for AI.

That is also why I like keeping working agreements and decisions in a shared repository file, as in the [AGENTS.md that turns a repo into a shared workroom for coding agents](/en/posts/claude-code-multiplier).

<!--spot:notebook-->

## A toolbox that doesn't depend on the model

If the goal is to build a workflow that can move between models, providers and harnesses, I use a few simple rules.

The Pi experiment came out of exactly that question: [how to build an agent harness without committing to one model](/en/posts/pi-coding-agent-ai-agent-harness-local-models).

### Write instructions around the work, not the model

Instead of:

```text
Claude should always generate PHP compatible with PHP 7.4.
```

write:

```text
Generated PHP must support PHP 7.4.
```

The requirement belongs to the project, not to the model reading it today.

### Remove duplication

The same constraint appearing in three files isn't necessarily three times stronger. It mostly consumes context and creates a risk that the versions will stop being identical.

<!--spot:results-->

### Keep state instead of transcript

After a long process, you don't always need to haul around the whole conversation that led to the current state. Keep what was decided, what was done, what must not change and what is still open.

### Use retrieval instead of loading everything upfront

A whole knowledge base doesn't need to enter every task. Bring in the relevant parts when they're needed.

### Compress prose, not facts

You can remove: "I would recommend that you consider..." You shouldn't remove a version number, API name, path, business rule or constraint.

### Don't translate things that don't need translation

Code, error messages, API names and technical terms should usually stay in their original form.

### Use compression tools where they fit

Tools like Caveman can help reduce output and context files. The value comes when the shortening preserves the information the work requires.

### Test portability

Take a compressed instruction and check it against several models. If the meaning survives, excellent. If it only works with one model, you may have optimized for a system instead of for information.

## And there's a point where you should stop compressing

If:

```text
Generated PHP must support PHP 7.4.
```

becomes:

```text
PHP7.4 compat req
```

maybe we shaved a bit more text. But what did we gain? The text is less natural for humans. It may be less clear to another model. And whoever comes back to the file in a year will have to decode a system of abbreviations we invented to save a few units of representation. At that stage we're once again serving the meter instead of the work. Good compression should pass two tests: did the meaning I wanted to convey survive? Does the meaning still survive when I switch model or harness? If not, we compressed too much.

## AI-agnostic before model-optimized

This is, in my view, the most important point. We don't know which model will be our default a year from now. Maybe even a month from now. Models change. Providers change. Prices change. Tokenizers change. Context windows change. Harnesses change. That's why I prefer that the way I describe work to AI be as independent as possible from each of them. Instructions should describe work. Project memory should describe a project. Constraints should describe boundaries. Markdown should stay Markdown. Code should stay code. A fact should stay a fact.

And a language should stay the language in which the idea is most precisely explained, Hebrew when that's the most precise way to explain the idea, English when that's the natural home of the technical term. If tomorrow I move the same project context from Codex to Claude Code, from Gemini to a local model, or from an IDE agent to a CLI harness that doesn't exist today, I want as much of the meaning as possible to survive. For me that's a much more interesting benchmark than the token count.

## So how much does a token cost?

The answer is: it depends. It depends on the model, the provider, the tokenizer, the language, the input, the output, caching, reasoning, the tools the agent runs, the number of runs and the context we're hauling. And above all, it depends on what we're trying to achieve. So maybe that's simply not the right question. The more interesting question is: how much representation do we need to convey enough meaning to get the work done right? Fewer words don't necessarily mean fewer tokens. Fewer tokens don't necessarily mean less money. English isn't necessarily more efficient than another language just because a particular tokenizer represents it in fewer tokens.

And less money per run doesn't necessarily mean cheaper work if more runs are needed. But if you can remove noise, duplication and linguistic wrapping without losing facts, constraints or intent, you're not just shrinking context. You're improving the way you convey information to machines. And that way can keep working even when the language, the model or the machine changes.

If you want to build this kind of workflow around real business or team tasks, that is exactly the goal of [practical AI training and implementation](/en/services/ai-training).
