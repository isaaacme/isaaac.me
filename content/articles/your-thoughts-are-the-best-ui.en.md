---
title: "Your thoughts are the best user interface for AI"
description: "Why voice made working with AI more effective, how text becomes an edited version of thought, and why the best interface isn't a prompt box or voice alone: it's the thought itself, given shape."
seoDescription: "Why voice made working with AI more effective, how text becomes edited thought, and why the best interface is neither a prompt box nor voice but shaped thought."
kind: "Post"
---

## Your thoughts are the best user interface for AI

I barely write prompts the way I used to. Not because I discovered a secret formula for better writing, but because for a large part of my work with artificial intelligence (AI) I simply switched to talking. Tools like [Wispr Flow](https://wisprflow.ai/) and [Handy](https://handy.computer/) became, for me, one of the most efficient ways to work with models, and at first the reason seemed obvious: talking is just much faster than typing.

But after extended use I found that speed is almost a side issue. The really interesting thing is that voice doesn't just let you transmit more words in less time, it changes the kind of information we transmit. When we write, we almost always edit ourselves as we go. We choose what matters, organize the thought, delete repetitions, shorten hesitations and adjust phrasing until the idea looks reasonable on screen. When we speak, especially to a system we know can handle disorder, we're much closer to thinking out loud.

And that made me start thinking that maybe one of the biggest problems with AI user interfaces (UI) is that we still treat them mostly as a place where you phrase a request, instead of a place where you transmit a thought process.

![Colorful sound waves on a black background](/resources/your-thoughts-are-the-best-ui/01-voice-desk.jpg)

## Text is already an edited version of what we thought

When we write a prompt, the process begins long before the model receives anything. There's an idea in our head, and then a translation process begins: how to explain it, in what order, what to include, what to omit, what seems self-evident, and what might confuse. Along the way we're already performing a first edit of the thought, and in the end the AI gets a relatively tidy version of what we wanted to say.

That's not necessarily a problem when we want to phrase a clear question or get a focused answer. But the more complex the task, the more that editing can delete exactly the details the model could have used to understand us better. Our thought process is full of corrections, reservations, exceptions, connections between things and partial decisions. We tell ourselves "actually no", "wait, before that I need to check something else", "if that happens then we need a different route", or "I'm still not sure how this part should work". In good writing, much of this disappears. For an AI, it can be some of the most useful context there is.

If you want to turn this kind of stream of thought into a structured work document before opening a new conversation, try the [Field Guide V2 context tool](/en/posts/field-guide-v2).

Suppose I want to build a lead-handling process. If I write it tidily, I might phrase something like: "take the new leads, check which of them fit the business, fill in missing information and send me the best ones". That's a clear request, but it's also relatively poor in information.

If I speak instead of write, I'd probably say something closer to: "I want to take all the leads that came in, but before doing anything with them we need to check they're even relevant for us. Maybe by company size and industry. Actually, location matters too. Then, if an email or company info is missing, we need to fill it in. And then I'd want to rank them by fit, maybe from one to a hundred, and I'm still not entirely sure how that ranking should work. If someone's above eighty, I probably want to see them right away. The rest can stay on the side for now."

As text, that's a less clean version. As an expression of my intent, it's much richer. Suddenly we have possible ranking parameters, uncertainty worth preserving, a decision threshold, an order of operations, and also information about what I don't want to decide yet. All the "mess" that would have been cut in editing becomes useful information here.

![A sketchbook with drawings and pens](/resources/your-thoughts-are-the-best-ui/02-notebook-sketch.webp)

<!--spot:talk-->

## Voice is probably the best input interface we have right now

This is why I think voice tools are far more interesting than they appear at first glance. They're not just productivity tools, and they're not just a shortcut for people who don't want to type. They give us a way to transmit to the system something closer to thought as it's formed, before we've gone through the natural compression of writing.

This difference matters especially with AI, because a model doesn't need to receive perfect text from us. It can identify intent, entities, conditions, connections, priorities, corrections and uncertainty inside messy speech. It's able to take a relatively raw stream of thought and turn it into something useful.

So in my view, voice is today one of the most natural interfaces we have for working with AI. Not because it's "newer" than a keyboard, but because it shrinks the distance between what we think and what we hand to the system.

But here a new problem appears.

## Voice is good at capturing thought, but bad at giving it shape

Suppose I talked for ten minutes about a system I want to build. For the model that can be excellent: it got lots of context, lots of details and lots of hints about my intent. For me, on the other hand, what's left is a transcript of thousands of words.

Now I want to change something. Where exactly did I talk about the ranking? What information feeds into it? What happens before it? What happens if there's no email? Which actions can happen in parallel, and which depend on each other? Where is there a decision and where is there just a technical step?

You can of course ask the AI to summarize everything, but then we're back to text again. You can turn it into a list, but a list still forces us to represent a spatial process linearly. This is exactly the point where I understood that the real problem isn't only how we put thoughts into the system, but also how we see them afterwards.

Our thoughts don't really arrive in paragraphs. Complex processes don't feel like a document. They branch, merge, run in parallel, stop at certain conditions and produce different routes. In other words, they're much closer to a flowchart than to text.

![Stylized electric cables up close](/resources/your-thoughts-are-the-best-ui/03-chalkboard-diagram.webp)

## What if instead of summarizing a thought, we gave it structure?

If we go back to the leads example, underneath my monologue there's a fairly clear structure: there are new leads, there's a fit-checking stage, there's maybe a need to fill in information, there's ranking, there's a condition of a score above 80, and there's an action that happens only if the condition is met.

The moment that structure becomes visual, something interesting happens. I'm no longer working against a transcript or against a model's answer. I'm working against a representation of what I meant. I can move a stage, delete a condition, connect another data source, change the order, or point at one spot and say: "this part is wrong. Let's rethink it."

The system and I are now looking at the same object. Instead of translating thought each time into a language the computer understands, we're working together on a shared representation of the intent itself.

And that's the starting point from which I began developing the idea of Greenhouse.

## Greenhouse started from a completely different question

The idea of Greenhouse didn't start for me as a desire to build another automation tool. There are already excellent tools for building processes, like [n8n](https://n8n.io/), [Make](https://www.make.com/) and [Zapier](https://zapier.com/). They can connect services, run complex actions and do amazing things.

But when you work with them, the point of view is almost always technical. Which trigger starts the process, which API you need to call, which field goes into which field, which data structure comes back, which module should handle the result and where you need to write code.

All of that makes sense if the goal is to build automation at the implementation level. But I started getting interested in a different question: why should the user start from the implementation at all?

If I say "take new leads, check who fits, fill in missing information and send me the best ones", I've already described pretty well what I want to happen. For me, choosing an enrichment service, calling an API, converting JSON or picking a particular model are the computer's problems, not necessarily problems I need to solve before I've even managed to describe the process.

And that's the difference I'm trying to preserve with Greenhouse: visual automation tools usually show the **implementation** of the process. Greenhouse tries to start from the **intent**.

## I want to tell the computer what to do, not program how to do it

If I put three stages on a screen: "customers", "find email", "send email", I don't necessarily want to choose at that moment which service to use to find the email, which API to use, which model fits the task, and how the fields pass between the tools.

My intent is already clear. I want to find an email and send it. If the system has a suitable tool, let it use it. If it needs to read documentation, let it do that. If it needs to write code, let it write. If there are several courses of action and choosing between them matters to me, let it show them.

The user doesn't have to be the programmer of the whole process. In many cases they should be the one who phrases and designs the intent. That, in my view, is one of the big opportunities of AI: separating the human's mental model from the computer's implementation details.

## Most processes break down into nouns and verbs

The more I thought about this interface, the more I found that much of the complexity we're used to seeing in automation systems disappears if you start from the language in which people already think.

There are things, and there are actions we do with them. Customers, leads, documents, emails, companies, products and data are things. Filtering, finding, comparing, summarizing, researching, ranking, connecting and sending are actions. Above that there are a few basic structures: if, else, in parallel, wait, repeat, join.

It sounds almost too simple, but a large part of the processes we build in businesses return again and again to the same structure: gather information, process it, filter, combine with additional information, make a decision and then do something with the result. The implementation can be very complex. The human description of the intent doesn't have to be equally complex.

## Voice and diagram aren't competing with each other

This is the part where, for me, the whole idea connects. I don't think flowcharts should replace voice interfaces, and I also don't think voice should replace text. Each of them has a different role.

I want to open a workspace and start talking freely. "I need to take my customers and check who hasn't bought in three months. But take out anyone who currently has an open support ticket. Then I want to check which products they bought in the past and try to understand what might suit them now."

While I'm speaking, the system can start identifying the structure underneath the words: customers, purchases, support tickets, filtering, comparison, recommendation. It can identify which things are entities, which are actions, which are conditions, and what connections exist between them.

When I finish speaking, I don't want to get back another paragraph. I want to get a map of what I said. From there you can already start working: move, connect, delete, add a condition, change order, or point at two parts and say they should happen in parallel. You can also select one area and tell the system: "something's missing here. Help me think about what."

Voice captures the thought. The diagram gives it structure. The AI connects them.

![People reviewing architectural sketches on a table](/resources/your-thoughts-are-the-best-ui/04-sticky-notes-planning.webp)

## Once you see the process, agents become much less mysterious too

Much of the conversation around AI agents presents them almost as independent entities: a research agent, a sales agent, a content agent, a support agent. But the moment you remove the names and the packaging, in most cases it's a system that has information, instructions, tools, a goal and a process that defines how to use them.

If so, maybe the best way to understand an agent isn't to give it a name and an icon, but to see its process. What goes into it, what it checks, which tools it can use, where it makes a decision, what happens in each route, and what it produces at the end.

Once the process is visible, the agent stops being a black box and becomes something you can examine, change and understand.

And for those who want to see how an agent actually connects to a model, files and tools, the [Pi Coding Agent guide](/en/posts/pi-coding-agent-ai-agent-harness-local-models) breaks those layers down.

## The same interface can also become a better way to debug AI

This is no less important than the building process itself. Today, when an AI system does something we didn't want, we usually go back to the chat and ask "why did you do that?" and then we get a retrospective explanation that doesn't always really help us understand where the problem was created.

If the process is displayed as a structure, you can ask a much more precise question. You can point at the spot where a particular decision was made and check what information was available at that moment, which instruction fired, which tool was used and why one route was chosen over another. Then you can fix just that part and re-run from there.

In other words, the same interface that describes intent can also become an interface for understanding, inspection and debugging.

## Maybe the problem is that we're still building new interfaces inside old ideas

AI changed very fast, but our user interfaces changed much less. We got models that can read, write, understand voice, analyze images, use tools, write code and execute processes, but most of the interaction with them still happens inside a text box and a chat window.

That doesn't mean chat is a bad interface. It will probably stay with us for a long time, and rightly so. But it also doesn't have to be the only interface, and maybe not even the central one, as tasks get more complex.

Text is excellent when you need to phrase. Voice is excellent when you need to think freely. A visual space is excellent when you need to understand structure. And AI can be the layer that connects all three.

I speak, the system listens, it identifies the things and actions I'm describing, turns them into a structure I can see, and I change the structure until it represents what I meant. Only then should the computer solve the question of how to execute it.

That's the direction I'm trying to explore with Greenhouse. Not another interface for building automations, and not another wrapper around an AI agent, but an attempt to answer a more basic question: if computers can already understand us, why do we still need to learn to speak their language?

Maybe the best user interface for AI isn't a prompt box, and maybe it's also not voice or a diagram on their own. Maybe all of these are just different ways of reaching the thing that really matters to transmit to the computer: the thought itself.

Voice is currently one of the best ways to get it out of your head, and Greenhouse is my attempt to give it a shape you can see, edit, understand and eventually also run.

If there is a business process you can describe in words but cannot yet simplify in a system, you can examine it through [business process automation and custom tools](/en/services/automation).
