---
title: "I tried building a website with AI on my own computer. In the end I moved to the cloud"
description: "I tried building a website with Pi and AI running on my own machine. In the end a free cloud model helped me finish: but the explanations, fixes and time I put in told a different story."
kind: "Building your own AI setup"
date: "2026-08-31"
---

I wanted to build a landing page with AI, without paying per request and without depending entirely on an external service.

I have a MacBook Pro with an M1 Pro and 16GB of memory. I figured that if I could run the AI itself on it, maybe I could just give it a task and let it work. I did get it running, getting it to finish the work was another story.

## In short: what happened in the experiment?

After error messages, strange replies and many attempts, I moved to a free model through OpenRouter, a service that lets you use AI running on remote computers. There I managed to create a real page.

But even that didn't make the process smooth. When I tried to improve the design, I discovered the free models still talk a lot more than I'd like.

In the end I finished a demo page, and a version of it is already on the internet. The way there was longer than the success story you could tell from the result alone.

**That's the story of this chapter: not just what you can run for free, but how much work it takes to get something useful out of it.**

Wait, what is Pi and what was I trying to replace?

In [the first chapter](/en/posts/pi-coding-agent-ai-agent-harness-local-models) we started working with Pi: the software where I chat with the assistant and let it create files and change them.

You can swap the AI connected to Pi without switching to different software. The engine that receives the requests and produces the replies is called a "model" here.

In this chapter I wanted the model to run on my own computer, instead of using a model over the internet.

For that I used Ollama, software that runs models on your machine, and downloaded a model called Qwen that specializes in writing code. Later I also tried a smaller version.

The task stayed simple to explain: build a landing page with a headline, an explanation of the service, images, a signup area and a design that also fits a phone.

I didn't just want text I could copy. I wanted the assistant to actually create the website files.

The download succeeded. Pi still couldn't find the model

The file came down to the computer and the download ended with a success message. But when I tried to select it inside Pi, I got a message that the model wasn't found.

To me that was confusing: if I already downloaded it, why can't I use it?

It turned out the download and connecting it to Pi are two separate steps. The model was on the computer, but Pi didn't yet know how to connect to it.

After fixing the settings it appeared in the list, and I could start chatting with it.

That solved the connection. Not the work.

<!--logos:pi-ollama-->

<!--spot:results-->

### I said "hi" and got text that looked like instructions for software

One of the first tests was almost silly in its simplicity. I typed "hi".

Instead of a normal reply, I got a line of text with brackets and names of actions. It looked like an internal instruction meant for the software, not for me.

You don't need to understand that line to understand the problem: no action was performed. More text appeared in the chat.

Then I asked it to create a text file that says Hello World.

Instead of creating the file right away, the model started dwelling on the meaning of the words and the way to interpret the request. I tried turning off an option called Thinking, hoping for less analysis and more doing.

It wasn't enough.

> **The difference between an assistant that explains what should be done and an assistant that actually does it suddenly became very concrete.**

### Even when there was progress, replies got cut in the middle

Another problem kept coming back: the assistant wrote a long reply, and then stopped before finishing.

I thought maybe it simply wasn't getting enough room for the conversation, so I increased that setting.

Here's a distinction worth knowing, without getting into complicated terms:

- How much of the conversation the assistant can see at any moment.
- How much it can write in a single reply.

You can increase the first and still hit the limit of the second. And on my computer, the AI also shares memory with the operating system, the browser and everything else.

Increasing the room helped, but didn't fix the process.

I even started thinking about a way to save every piece the assistant wrote, summarize what's left to do, and continue from there once the conversation fills up.

The idea still interests me. But it didn't solve the immediate problem: even small actions required too much intervention.

### At some point, I was managing the assistant instead of building the site

There wasn't one failure after which everything stopped.

There was a sequence of small disruptions: a long explanation instead of an action, choosing the wrong place to save a file, a reply that gets cut off, and then another attempt to explain what I wanted.

Even when the model managed to do something, I had to invest a lot of time getting there.

That was my breaking point.

The question was no longer whether you can run AI on a Mac. I proved you can.

The question was whether it saves me work.

In this experiment, with the computer and the models I tried, the answer was no.

I swapped the model, and a page you can open was created

I stayed inside Pi, but switched to a free model through OpenRouter.

I didn't have to give up the work environment or start using a different editor. I changed the AI connected to it.

This time a landing page called Komoreli, Artful Stillness was created: an imaginary service of calm practices, inspiration cards and shared gatherings. It had texts, content areas, example prices, a form and a design.

It wasn't perfect. But you could open it in a browser, look at it and ask for changes.

That was a big difference from the local attempt: finally there was something to work on.

There's also a trade-off in this path. The requests and the material I attach are sent over the internet, instead of staying only on my computer. And the free route has usage and availability limits.

In addition, the option I used, `openrouter/free`, doesn't guarantee I'll get exactly the same model every time.

In other words, I found a path that managed to produce a page in my experiment. Not a solution guaranteed to work the same way on every task.

### I added images through the chat. Then the round of fixes began

After the page was created, I asked to add images from Unsplash.

I simply wrote in the chat what I wanted. I didn't prepare a special system or long instructions for it.

But I don't want to sugarcoat what happened next: the design fixes were hard.

The free models I tried were very talkative. Even when I asked for a small change, I got a lot of explanations, and it was hard to keep the conversation focused on what needed changing.

These were CSS changes, the code that determines how the page looks, but the problem for me wasn't only the code. It was also the communication with the assistant.

My requests were very concrete: that the page not look washed out, that the text be white and readable over the image, and that the button be centered.

After some of the fixes the assistant announced the tests had passed. But I looked at the page, and it still didn't look right.

Here another gap emerged: a check that the code is written correctly doesn't prove the text is readable or that the button is where I asked. The assistant reported success, and I still had to explain what wasn't working visually.

Toward the end of the conversation, even the request to center a button dragged on with more and more explanations. The change attempt failed, the assistant suggested rewriting the whole style file, and then the reply got cut again.

I wanted to explain what didn't look good and get a change I could check. In practice, even a request like that became a very long conversation.

So there's a difference between the two outcomes:

> The free model managed to create a page. But the path to fixing and improving it still required a lot of steering from me.

If this is the part that feels most backwards — describing in words a change you can simply see — I collected [five tools that bring visual editing back into vibe coding](/en/posts/vibe-coding-visual-website-builders).

### I also tried shortening the conversations with caveman

To try to shorten the conversations, I installed a Pi extension called caveman.

The goal was simple: less text, requests that are easier to communicate, and more focus on the change I asked for.

The conversation log shows a message that Pi reloaded, and caveman appears as active. But even in the final work summary there's no comparison that lets me know whether it shortened the conversations or improved the fixes.

So I'm not presenting it as a proven solution, and I'm not concluding it failed either. The fact that I finished the page in the end doesn't say it was the extension that helped.

Fewer words can ease the work, but they're not enough: the change itself also has to be right.

What was left in hand at the end?

At the end I asked the assistant to summarize the project. Behind its list of terms and checks, the result was simple: a demo page with content, a hero image, natural tones, buttons and a small-screen menu.

The summary also mentioned how much work hid behind those basic things. I had to deal with a page that looked washed out, darken the background so the text could be read, change the button's look and align elements. Part of the time went to fixing files that broke during the attempts, not to adding new things.

The assistant finished with a list of checks marked as passed. That was its report, not proof that everything's perfect: as I saw along the way, code checks are no substitute for looking at the page and trying to use it.

And still, there was a result you could keep, open, edit and share. That's the end point of this experiment: a demo page that was created, not a promise that AI already knows how to build and polish a site on its own.

### The page is already on the internet

You can open [a published version from the experiment here](https://isaaacme.github.io/pi-komoreli-demo/).

I chose to publish it through GitHub Pages. The site's files and images live in [a public project on GitHub](https://github.com/isaaacme/pi-komoreli-demo), and when I upload a new version there, the site updates.

I created the page with Pi. For the GitHub connection and publishing I used Codex. The personal summaries, the screenshot and the note files stayed outside the public project.

It's still a demo page. The signup form shows a success message, but it doesn't save email addresses or create a real subscription.

Here too the distinction matters: a site you can share is real progress, but it's not necessarily a business ready to operate.

The conclusion: I saved on payment, not on time and steering

Running a model on my computer wasn't a useful success for me. I managed to run it, but not to work with it in a way that justified the time I invested.

The move to a free model through OpenRouter helped me finish a demo page. It didn't eliminate the long explanations, the mistakes and the need to repeat simple requests.

Pi let me swap the assistant without giving up the project. That helped a lot. But swapping the assistant didn't turn me into a bystander: I still had to steer, check and decide when the result was good enough.

I'm not concluding from this that local models can't help, or that every free model is problematic. This is what happened with my tools, my computer and my task.

So there is a success here, but not the kind I planned. A page came out; an effortless way of working didn't.

My metric going forward is much simpler now:

> **Not just "did a website come out?", but "how many times did I have to explain again to get there?"**

The price of the work also includes time, attention and frustration, not just money. The model was free. My time wasn't.

That is also why I ask not only how many tokens were spent, but [how much it costs to get the work done right](/en/posts/how-much-does-a-token-cost).

## Frequently asked questions

### Can you run AI on a Mac with 16GB of memory?

Yes. In my experiment I managed to run Qwen models on the machine. The difficulty was getting them to finish building the page in a way I could rely on, not just answer in a chat.

### Why didn't Pi find the model after I downloaded it?

The download and connecting to Pi were two separate steps. The model was already on the computer, but Pi still had to be configured to use it.

### Why did I get strange messages instead of the assistant doing the request?

In some of the attempts, text that looked like instructions for the software appeared in the chat, instead of an action being performed. For me the result was simple: I got more text, but the work didn't move forward.

### Does giving the conversation more room prevent replies from being cut?

Not necessarily. There's a difference between how much of the conversation the assistant can see and the length of a single reply. I increased the conversation room but still got replies that were cut.

### Did switching to a free model on the internet solve all the problems?

No. Through OpenRouter I managed to finish a demo page, but the conversations were long and cumbersome. Even small design changes required a lot of explanation and fixing.

### Has caveman already improved the work with Pi?

There's no comparison in the log or the final summary that lets me know. The extension appears as active, but the fact that I finished the page in the end doesn't prove it was what improved the work.

### What was completed at the end of the experiment?

A demo page for Komoreli was completed, with content, design, a hero image and a menu, and a version of it was published on the internet. It is not an active business: the signup form is a demo and doesn't save email addresses or create subscribers.

## Links and resources

- [Published version of the demo page](https://isaaacme.github.io/pi-komoreli-demo/)

- [The demo code on GitHub](https://github.com/isaaacme/pi-komoreli-demo)

- [Ollama, the software for running models on your computer](https://ollama.com/)

- [How to connect a local model to Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)

- [How to connect AI services to Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/providers.md)

- [About the free OpenRouter option I used](https://openrouter.ai/docs/guides/routing/routers/free-router)

- [Part 1 in the series: Pi Coding Agent](/en/posts/pi-coding-agent-ai-agent-harness-local-models)
