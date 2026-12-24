---
title: "10 things every vibe coder should know"
description: "Git, GitHub, SSH, Terminal, APIs, JSON, DevTools and more: the basic technical map that helps you understand what the AI is doing, fix problems and work with coding agents without becoming a developer."
kind: "Guide"
---

## 10 things every vibe coder should know

> **TL;DR:** Vibe coding doesn't mean you don't need to understand anything. It means you don't need to memorize everything. If you basically understand what Terminal, Git, GitHub, SSH, `.env`, package managers, HTTP, JSON, DevTools and logs are, you can already work much better with coding agents. Not to write the code instead of the AI, but to understand what it's doing, know where something broke, and give it good enough information to fix it.

## Before we start

Today you can get pretty far with AI without knowing how to develop the traditional way, and that's great. But as the project becomes more real, the agent starts using words and tools it takes for granted: `git status`, SSH key, environment variable, API endpoint, Network tab, package manager, server logs.

And that's where a gap opens. Not a gap of "I don't know how to write JavaScript", a gap of **I don't understand the map the AI is working on**. The goal of this post is to close exactly that gap.

Not to turn you into developers and not to send you to a bootcamp. Just to give you the 10% of technical knowledge that will give you 90% more control when you work with AI on a real product.

---

## 1. Terminal

Let's start with the thing that usually looks scariest to people who don't come from development: the black screen. The Terminal. In practice, Terminal is just another way to talk to the computer.

Instead of clicking a folder with the mouse, you can write:

```bash
cd projects
```

Instead of opening a folder to see what's inside:

```bash
ls
```

Want to create a folder?

```bash
mkdir my-project
```

That's it, no magic. The reason it matters for vibe coding is that coding agents live there: Claude Code, Codex, Pi and similar tools run commands, install packages, create files, start servers and do Git through the Terminal.

You don't need to learn 200 commands. To start, it's enough to know:

```bash
pwd
ls
cd
mkdir
cp
mv
rm
```

And above all to understand one thing: **where am I right now on the computer?** Half of the first Terminal mistakes are simply running a command in the wrong place.

---

<!--logos:git-->

## 2. Git

If I had to pick just one thing from this list, I'd pick Git, especially when working with AI.

Why? Because AI can change a lot of code very fast. And that's amazing when it's right, and a bit less amazing when it decides to "tidy up" something that worked two minutes ago and breaks 17 files along the way.

Git gives you checkpoints. Got a version that works? Save it. Now you can tell the agent "change the whole authentication system", it broke? You can go back. That's the mental model you need, and you don't need to understand how Git works under the hood.

To start, it's worth knowing:

```bash
git status
git diff
git add .
git commit -m "working version"
git log
git restore
```

And the most important habit: **before a big change, commit.** It gives you the freedom to let the AI experiment without every experiment becoming a bet on the whole project.

If Git still feels like something developers talk about among themselves, GitHub's own short video is a good start.

[A brief introduction to Git for beginners, GitHub](https://www.youtube.com/watch?v=r8jQ9hVA2qs)

---

## 3. GitHub

And here comes a very common confusion: **Git and GitHub are not the same thing.** Git is the tool that manages your code's history, and GitHub is a service where a repository can live online.

You can think of it very roughly like this: Git is the save system, GitHub is the place where you keep and share those saves. But GitHub is already much more than backup, and there you'll run into:

- repositories
- branches
- Issues
- Pull Requests
- GitHub Actions
- releases
- collaboration

And in vibe coding it becomes even more important, because agents know how to work directly against a repository: you can tell an agent to check an Issue, open a branch, review a Pull Request, look at a diff and work on a bug. GitHub becomes a kind of operating system for the project.

To start, you mainly need to understand four operations: **clone, pull, commit, push.**

The video from the previous section also explains the difference between Git and GitHub, so there's no need to watch another hour of content before continuing.

---

<!--spot:notebook-->

## 4. SSH

At some point an agent will say something like:

```bash
ssh user@server
```

And it looks very hacker-movie, but in practice the meaning is simple: **connecting to another computer through the Terminal.** That other computer can be a VPS, a cloud server, a Raspberry Pi, an office machine or a server you run at home.

SSH gives you a shell on the remote computer. From the moment you're connected, you can work on it almost as if a Terminal were open directly on it.

Here's one more small idea worth knowing: **SSH keys.** Instead of a regular password, many systems use a key pair:

- private key
- public key

The public key can sit on the server, and the private key stays with you. That's also what you see when GitHub asks you to set up an SSH key.

You don't need to understand all the cryptography behind it right now, you need to understand what it means when the agent says "Add your public SSH key to the server." Once that sits in your head, a server stops being a black box somewhere on the internet.

---

## 5. Environment Variables and `.env`

This is one of the first things every vibe coder needs to understand, because this is where expensive mistakes can already happen. Say your app uses the OpenAI API and you have an API key. Theoretically you could write it inside the code:

```javascript
const apiKey = "sk-whatever";
```

Very bad idea. Instead, we usually use environment variables. In local development you'll often see a file called `.env`, containing:

```text
OPENAI_API_KEY=...
DATABASE_URL=...
STRIPE_SECRET_KEY=...
```

The application reads these values while it runs. The code knows it needs `OPENAI_API_KEY`, but the key itself doesn't have to live inside the code.

Three rules worth putting in your head right now:

- **Don't upload `.env` to GitHub.**
- **Don't put secrets directly inside source code.**
- **`.env.example` can show which variables the project needs without containing the secrets themselves.**

That's it. No course needed.

[.ENV Files Explained in 7 Minutes](https://www.youtube.com/watch?v=TbwFOvLTAp4)

---

<!--logos:pkg-->

## 6. Package Managers

If you've done vibe coding for even a few days, you've probably already seen something like `npm install`, `pnpm install` or `pip install`. What actually happened there?

Your application is almost never built only from code that you or the AI wrote. It uses lots of code other people wrote: a library for rendering dates, a library for connecting to a database, a framework, UI components, an external service's SDK. All of these are dependencies, and a package manager is the tool that manages them.

In the JavaScript world you'll see a lot of `npm`, `pnpm` and `yarn`, in Python you'll meet `pip`, and on a Mac probably `Homebrew` too.

You don't need to learn all of them, you need to identify which one your project uses. If you see a `package.json` file, you're probably inside a JavaScript/Node project, and inside that file you'll find, among other things, the list of dependencies.

And this is what happens when the agent says "I need to install a package for this": it's not ordering a capability out of thin air, it's bringing external code into the project that the project now depends on.

[What is NPM, and why do we need it?](https://www.youtube.com/watch?v=P3aKRdUyr0s)

---

<!--logos:http-->

## 7. HTTP, APIs and curl

This is already a world vibe coders meet all the time. "I connected an API": great, but what does that actually mean? At the most basic level, one computer sends a request to another computer, and the second computer returns a response. For example, `GET /products`: "bring me products", or `POST /login`, "I'm sending you login details".

Inside this world you'll meet a few concepts again and again:

- **GET**, requests information.
- **POST**, sends information.
- **Headers**, extra information about the request.
- **Body**, the content we're sending.
- **Status Code**, what happened.

A few numbers worth recognizing:

- `200`, everything's fine.
- `401`, not authorized.
- `404`, not found.
- `500`, something broke on the server side.

And then there's `curl`, a tool that lets you send HTTP requests straight from the Terminal. For example:

```bash
curl https://example.com/api/products
```

Why is that useful? Say you built a UI that isn't showing products. The problem might be in the UI, and it might be in the API. Instead of guessing, you can go straight to the API: if `curl` returns the products correctly, you've already narrowed the problem down significantly. That's debugging, not magic, you simply separate parts of the system and test them one by one.

[HTTP Crash Course, Traversy Media](https://www.youtube.com/watch?v=iYM2zFP3Zn0)

---

## 8. JSON

JSON isn't exactly a tool, but it's everywhere, so as far as I'm concerned it belongs on the list. An API returns:

```json
{
  "name": "Isaac",
  "active": true
}
```

That's JSON. Configuration files look like this, agents use it, MCP uses it, APIs use it, and `package.json` uses it too. The moment you start messing with AI systems, JSON pops up everywhere.

The good news: there's not much to learn here. Get to know:

- **Object**: `{"name": "Isaac", "active": true}`
- **Array**: `["Git", "SSH", "Docker"]`
- **String**, `"hello"`
- **Number**, `42`
- **Boolean**, `true`

If you can look at JSON and roughly understand its structure, that's enough for most of what you need as a vibe coder.

[Learn JSON, Crash Course for Beginners](https://www.youtube.com/watch?v=GpOO5iKzOmY)

---

<!--logos:devtools-->

## 9. Browser DevTools

This is probably the most powerful tool on the list that's already installed on your computer. You're inside Chrome, right-click, `Inspect`, and suddenly a whole world opens. You can do a lot with DevTools, but as a vibe coder I'd start with just three tabs.

### Elements

Here you see the page's HTML and CSS. Something looks weird? You can see which element is there and which styles are affecting it.

<!--spot:launch-->

### Console

This is where JavaScript tells you when it broke. Instead of "the button doesn't work", suddenly you have:

```text
TypeError: Cannot read properties of undefined
```

That's much more useful information to give the agent.

### Network

This might be the most important one. Here you see all the requests the application sends. Login not working? Look at the request, it came back with:

```text
401
```

Excellent. Now we already know much more than "it doesn't work". API not returning data? Network. Image not loading? Network. Request taking 18 seconds? Network.

When AI works together with you, DevTools becomes its eyes inside the browser. You don't need to know how to solve the problem, you need to know how to **bring the agent better information about the problem**.

[Debugging JavaScript, Chrome DevTools 101](https://www.youtube.com/watch?v=H0XScE08hy8)

---

## 10. Logs

This leads straight into the last thing, logs. When something breaks, the system usually tries to tell you why, but the problem is we've gotten used to ignoring the red text. There are logs at almost every layer:

`Browser logs` · `Server logs` · `Build logs` · `Deployment logs` · `Database logs` · `Docker logs` · `Vercel logs` · `GitHub Actions logs`

Your goal is not to become logging experts. The goal is much simpler: **learn where the system you're working with keeps its logs.**

And then, when something doesn't work, don't tell the agent:

> It doesn't work.

Instead bring it:

```text
TypeError: Cannot read properties of undefined
401 Unauthorized
Connection refused
```

There's a huge difference between asking AI to guess what the problem is and giving it evidence. And that's maybe one of the most important changes you can make in how you work with coding agents.

---

## Bonus: Docker

Docker, for me, is already one step beyond the first ten things. You don't have to start with it, but it's worth knowing it exists and why.

Say you built an application that works on your machine, and now you upload it to a server. Suddenly: a different Python version, a missing package, a different database, a different configuration, and the application breaks. Docker tries to solve a large part of that problem using containers: instead of saying "the application needs roughly these things", we define a specific environment it runs in.

To start, it's enough to know four concepts:

- **Image**, the template a container is created from.
- **Container**, a running instance.
- **Port**, how you reach a service running inside a container.
- **Volume**, how you keep or share data outside the container.

Once you start working with databases, self-hosted tools, local AI models or several services together, Docker will start showing up more and more.

[Docker Tutorial for Beginners, mCoding](https://www.youtube.com/watch?v=b0HMimUb4f0)

---

## So wait, do I actually need to learn to be a developer?

No, and that's exactly the point.

I think one of the mistakes we make with vibe coding is trying to squeeze it into one of two boxes: either **"now everyone is a developer."** or **"you don't need to know anything. The AI does everything."** Neither version is really accurate.

You don't need to learn the profession the way a developer had to learn it ten years ago. There are many things you once had to memorize that today there's almost no reason to remember: I don't need to remember the syntax of a command I use once a month, I can ask the agent. I don't have to remember exactly how to configure a GitHub Action, I can ask the agent to write it. I don't need to remember a library's API, the agent can read the documentation.

But there's a difference between **not remembering how to do something** and **not understanding what the thing even is**, and that's where this whole list comes in. You need to understand what a repository is, what a commit is, what a server is, what a request is, what an environment variable is, what a dependency is and what a log is.

Not to do the work instead of the AI, so you can **manage the work the AI is doing**.

---

## The real change is in what's worth learning

And that, to me, is one of the most interesting things happening right now: AI doesn't eliminate the need for technical knowledge, it changes which technical knowledge gives you the most leverage. Less "remember how to write this", more "understand what this is and why people use it". Less syntax, more mental models. Less memorization, more ability to look at a system and understand which parts it has and where something probably broke.

And that's exactly the point where vibe coding starts turning from a game into something much more serious. Because the moment you know these ten things, you're no longer just sitting in front of a chatbot saying "build me an app". You have Git protecting you, GitHub holding the project, Terminal letting you work directly with the system, SSH giving you access to a server, `.env` separating secrets from code, a package manager handling dependencies, HTTP explaining how the parts talk, JSON explaining what the information looks like, DevTools letting you see what happens in the browser, and logs telling you what went wrong.

The AI still does most of the technical work, but now you understand the playground it's playing on. **And that, in my eyes, is the difference between using vibe coding and actually knowing how to work with vibe coding.**

Once the basic map is clear, there are two complementary ways forward: the [open-source starting-points guide for vibe coding](/en/posts/vibe-coding-open-source-resource-guide) helps you choose a base for a real project. The [Pi Coding Agent guide](/en/posts/pi-coding-agent-ai-agent-harness-local-models) shows how an agent connects to files, tools and models.

If you want to practice these things on a real task from your business, you can also read about [practical AI training and implementation](/en/services/ai-training).

---

## Two hours that will save you a lot of confusion

No bootcamp needed. Take one evening: watch a few of the videos here, open a Terminal, make a small repository, commit, push it to GitHub, open DevTools, send a request with `curl`, look at some JSON, and let the AI walk with you through every step.

You barely need to remember anything. The goal is that next time the agent says:

> "Let's inspect the network request, check the environment variables and roll back the last commit."

you won't think **what on earth did it just say?** but **okay. I know what it's talking about.**

---

## Frequently asked questions

## Do you need to know how to code to do vibe coding?

Not at the traditional level. You can build a great deal with AI even without knowing how to write code from scratch. But as the project gets more complex, it does help to understand basic concepts like Git, Terminal, APIs, environment variables and logs.

The goal isn't to memorize syntax: it's to understand what the AI is doing, what it's asking you to do, and where to look when something breaks.

## What's the first tool to learn as a vibe coder?

Git. AI can change many files quickly, so it's important to have a way to save a working version and return to it if something breaks. After that, it's worth getting to know Terminal and GitHub.

## What's the difference between Git and GitHub?

Git is a tool for managing versions of code. GitHub is a service that hosts repositories online and adds capabilities like collaboration, Pull Requests, Issues and GitHub Actions. You can use Git without GitHub, but many projects use both together.

## Does a vibe coder need to know Terminal?

Yes, but not in depth. It's enough to start with a few basic commands like `cd`, `ls`, `pwd`, `mkdir` and to understand how to run a command the agent gives you. Coding agents use the Terminal all the time, so even basic knowledge there gives you much more control over what happens in the project.

## Why shouldn't you upload a `.env` file to GitHub?

Because a `.env` file often contains secrets like API keys, database credentials and tokens. If the file goes up to a public repository, other people can use those keys. The convention is to add `.env` to `.gitignore` and use `.env.example` to show which environment variables the project requires without exposing the real values.

## What is an API and why do vibe coders need to understand HTTP?

An API lets one system talk to another system, and HTTP is one of the main protocols that communication happens over. If you understand concepts like GET, POST, headers and status codes like `200`, `401`, `404` and `500`, it's much easier to understand why a given integration works or fails.

## Why get to know Browser DevTools if the AI can fix the code?

Because the AI needs information. If you tell it "the button doesn't work", it has to guess. If you open DevTools and see that a certain request returns `401 Unauthorized`, you've already given it much more useful evidence. DevTools helps you see what's actually happening in the browser and give the agent more precise information.

## Do you need to learn Docker for vibe coding?

Not at the start. Docker becomes more useful once you begin working with servers, databases, self-hosted services, local AI models or several services running together. To start, it's enough to know what a container, image, port and volume are.

## Does AI eliminate the need to learn development?

No, it changes what's worth learning. It's less important to memorize syntax and commands, and more important to understand mental models: what a repository is, how a server works, what a request is, where a secret lives and how to find an error.

The AI can do a lot of the work, but you still need to understand the system well enough to steer it.

## How much time should you invest to understand all these basics?

Not months. You can get a basic mental model of most of these topics in a few hours, and then learn each tool in depth only when you actually need it in a project. The best way is not to learn everything in advance, but to use the AI to learn each concept as it shows up in real work.
