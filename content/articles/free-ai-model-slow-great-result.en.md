---
title: "I gave GLM 5.2 one good prompt. This is what it built."
description: "I found a detailed website-building prompt online, gave it to free GLM 5.2 as a one-shot experiment, and let it work for as long as it needed. This is what I got and what I learned along the way."
kind: "AI & Design"
---

I found a well-constructed website-building prompt online. I gave it to free GLM 5.2, hit send, and decided not to interfere, no matter how long it took.

The result, the original prompt, and the prompt I would write today.

You can open all three first, see where I ended up, and then read how a single prompt to a free, slow model became the foundation of this site.

### The live site

The final result, after I continued from the one shot and turned the catalog into a travel agency.

### The original prompt

The text I found online and sent to GLM 5.2 at the start of the experiment.

### The updated prompt

Same direction, but with all the decisions and lessons I added along the way.

- **1** Prompt in the experiment

- **0** Model cost

- **6** Free videos

- **18** Free images

I wanted to test a result, not speed.

It all started with a prompt I found online. It was unusually detailed: not “build me a pretty website,” but a description of the composition, the scroll, the destinations, the typography, and the motion.

I wanted to give it a fair test. I chose GLM 5.2 on the free tier, gave it the prompt as-is, and did not fix it midway. I knew in advance it might be slow. To me, that was part of the deal: a good free model may take longer than a good paid one.

My question was not “how fast will it finish?” but “what can it produce from one good prompt?”

It had already done a big part of the thinking.

I did not write this prompt from scratch. I found it online and chose it precisely because it gave the model a clear framework without solving every small detail for it.

A cinematic travel site with full-screen vertical scrolling, video backgrounds, a large headline, and a numbered destination list. Five chapters: Japan, Portugal, Italy, Spain, and France: with gentle motion, a dark overlay, and editorial typography.

The prompt I found, abridged

### I could see the result

The prompt described what I was supposed to see and feel, not just which libraries the model should use.

### I did not have to fill gaps

The destinations, the screen structure, the typographic direction, and the motion were already in it.

### It still had freedom

GLM 5.2 got enough framework to move forward, but still had to solve the details itself.

I asked it to find video, not generate it.

The original prompt aimed at generating clips with Comfy. I wanted to test the model, not my ability to fund six generative videos.

The site needed photorealistic landscapes of real places: Himeji Castle, Lisbon, Positano, Granada, and a French village on a hillside. Excellent footage of these places already exists, so I saw no reason to add cost and uncertainty just to say the video was AI-generated.

I gave it one clear instruction:

Do not use Comfy. Find free video yourself from a source that permits use.

For me the value moved from generating every pixel to selecting, matching, and editing the right material.

I let the agent fetch the images itself.

I did not prepare an asset folder and did not sit down to pick every image. I gave it a goal, permitted sources, and permission to work with the project files.

A small but important precision:

When I say “the model fetched the images,” I mean the model inside an agent environment that gave it access to search and files. A language model alone does not download assets; the combination of model, tools, and permissions does.

My chat window is already an agent.

It is easy to forget that when I look at an interface that looks like a chat. But the moment the window is connected to tools and project files, for me it is already an autonomous work unit.

I did not run five agents to create the base in this experiment. But if I wanted to advance several parts in parallel, I would not have to start from dedicated orchestration software: I would open five conversations, give each a bounded task, and there, five agents working in parallel.

For me the entire difference is in the division of work:

I do not tell five windows “build the site.” I give each one clear ownership of a part that can be done without stepping on the others.

### Media

Locate videos and images, check license, orientation, and weight, and prepare an asset list.

### Content

Turn a destination catalog into a travel-agency story with an offer, services, and a clear voice.

### Hebrew & RTL

Translate, choose fonts, and verify the interface truly flips rather than just swapping words.

### Form

Build the quote-request flow, the steps, the validation, and the summary screen.

### Testing

Go over mobile, accessibility, media weights, content errors, and the live site's behavior.

The one rule I never skip:

When I let several agents touch the same project, I define boundaries: different files, different tasks, or one agent that merges the changes. Parallelism saves me time only when the agents are not erasing each other's work.

The first result was good enough to continue with.

Here it is important to me to separate two things. GLM 5.2 created the base as a single one-shot run. Only afterward did I take that same base, add routes, services, a quote-request form, and a bilingual interface, and turn the destination catalog into a real travel agency.

### I got a visual direction

A cinematic travel site, full-height screens, editorial typography, and motion that serves the story.

### I got real media

Six Pexels videos and 18 Unsplash images saved inside the project, not temporary links.

### I turned the demo into a product

After the experiment I added routes, info cards, and a multi-step quote form for a real agency.

### I took it to Hebrew

I added a bilingual interface, fonts for each language, and true RTL, not just translated text.

I deliberately did not measure this experiment in minutes.

I expected a good free model to be slower than a good paid one, so I did not let speed decide the test. I let it work and checked the thing that actually interested me: whether at the end of the wait I got a base worth continuing from. For me the answer was yes.

The tools, the cost, and their meaning in the project

| Component | The choice | What it means in practice |
| --- | --- | --- |
| The model I tested | GLM 5.2 on the free tier | I chose to test what it can produce, not how fast it finishes |
| Experiment structure | One prompt in one shot | I gave it a well-built prompt I found online and did not fix it mid-run |
| Time limit | Deliberately not set | I knew a good free model might be slower than a good paid one |
| Video and images | Pexels and Unsplash | I let the agent locate and download free media that fits the site on its own |
| After the experiment | Iterations and production | Only after I saw the base was good did I continue turning it into a full bilingual site |

I would put in from the start everything I learned along the way.

The original prompt was an excellent visual base. The updated prompt does not erase it: it keeps the cinematic idea, but adds the media, product, Hebrew, and testing decisions that were only born later.

### A cinematic travel catalog

A sharp, focused prompt that defines the visual experience, the five destinations, and the motion, and leaves most of the product layer out of the picture.

### A work-ready agency site

A prompt that asks the same agent to also fetch free media, build a bilingual product, add a quote-request flow, and check its own work.

What changed between the original prompt and the updated prompt

| Topic | In the original prompt | In the updated prompt |
| --- | --- | --- |
| The goal | A visual catalog of five destinations | An agency site with routes, services, and calls to action |
| The media | AI-generated video | Locating, checking, downloading, and optimizing free media from Pexels and Unsplash |
| The languages | English and the Inter font | English and Hebrew, appropriate fonts, and true RTL |
| The product layer | Scrolling, hover, and entrance animations | Also useful information, cards, and a multi-step quote form |
| Quality control | Not defined | Mobile tests, accessibility, licenses, captions, media weights, and two languages |

A good prompt gave a free model a good base to surprise me.

I look for a result, not just a vibe.

“Full-height screens with video, a numbered list, and locked scroll” gives the model much more than “luxurious and impressive.”

I define sources and permissions.

If I want the agent to search, download, and save free media, I tell it explicitly and give it the tools to do so.

I give slowness room.

If the model is free and good, I am willing to wait. A stable prompt helps me get value from that time without entering more and more rounds.

I can duplicate windows, not necessarily tools.

Five conversations with five bounded tasks are already a simple way to run five agents in parallel.

I still check what goes in.

License, aspect ratio, file weight, and caption truth matter to me no less than beauty.

This experiment did not prove to me that a free model is always enough. It proved to me that a well-built prompt can give even a free model an excellent starting point, if I am willing to give it time.

If you want to turn this kind of idea into a context document before opening a conversation, try the [Field Guide V2 context tool](/en/posts/field-guide-v2). And if the question is why “free” can still cost time and attention, I wrote about that in [How much does a token cost?](/en/posts/how-much-does-a-token-cost).

Four more short answers

### Was it really a one-prompt experiment?

Yes, the initial base was created as a single one-shot run with the prompt I found online. After I saw there was a result worth continuing with, I asked for expansions and turned the catalog into a full travel agency. I separate the initial experiment from the production work that came after it.

### Why did I choose GLM 5.2 specifically?

I wanted to test a free model considered strong without judging it by speed. My starting point was simple: if I am not paying for the run, I am willing to give it more time and check whether the result quality justifies the wait.

### Did the model really find the images itself?

I let GLM 5.2 work inside an agent environment with access to search and the project files. After I permitted it to use free media, it searched, checked, downloaded, and saved the files. The model alone does not download assets; the agent connecting it to tools does.

To see how to build this kind of agent environment without committing to one model, read the [Pi Coding Agent guide](/en/posts/pi-coding-agent-ai-agent-harness-local-models).

### Why did I give up generating the videos with Comfy?

I wanted six photorealistic clips of real places. When good Pexels videos already exist, generative creation would have added cost and uncertainty without improving the experiment. I was interested in seeing how the agent chooses and integrates real material.

The project and the sources

Want to start learning how to do this?

You can start with a free intro call and check what is right for you to learn or build. If you already have a question, a process, or a project on the table, you can book a focused hour and work on it together.

If this is the way of working you want to learn properly, see the [AI training and implementation service](/en/services/ai-training).
