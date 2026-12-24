---
title: "Vibe coding for designers: 5 tools that bring back the visual editor"
description: "Five tools that connect vibe coding, coding agents, real code and visual editing: Stacki, Instatic, TeleportHQ, Webstudio and Nordcraft."
kind: "Deep-dive guide"
---

Vibe coding doesn't cancel the visual editor. It actually gives it a new role: the place where humans decide what's right for the eye, while the coding agent does the broad work.

## I built an entire website in one sentence. Now I need to move a headline 12 pixels.

<!--spot:talk-->

## Conversation is a great way to request a website. It's a roundabout way to request precision.

Vibe coding changed a real thing: you no longer need to start every page, component or interaction from zero. You can give a coding agent context, a goal and a direction, and get a working skeleton within minutes. For a task like "build a pricing area with three plans, a clear path to a form, and an accessible mobile state", it's an excellent way to work.

But after the structure arrives, a completely different kind of work begins. The headline is too heavy. The image sits low. The spacing between two sentences feels forced. The page works, but doesn't breathe. Here the request becomes a chain of instructions: "make it a bit smaller"; "not like that"; "only the headline"; "put back what you changed before". The problem isn't that the agent can't write CSS. The problem is that text isn't always the right interface for a spatial decision.

For years, a visual editor solved that moment in an almost physical action: you see an element, select it, move it, change typography, check a screen width. The developer and the designer may have argued about the tool, but both knew the advantage: immediate feedback in front of the eye.

The interesting category right now isn't "another AI-based site generator". It's also not a return to a closed website builder. These are tools trying to allow a sensible division of labor: the agent builds a lot, the human decides visually, and the site stays a project you can understand, maintain and publish. It's also the natural continuation of what I wrote about [what a coding agent needs to know about a real work environment](/en/posts/10-things-every-vibe-coder-should-know) and about [shared context for coding agents](/en/posts/claude-code-multiplier): the capability isn't only to generate files, but to work confidently on an existing system.

If you are still choosing what base to start from, the [open-source starting-points guide for vibe coding](/en/posts/vibe-coding-open-source-resource-guide) organizes the options by product type.

A text prompt is good for defining intent. A visual canvas is good for deciding between options. Code is good when you need to fine-tune the system. Good work switches between them without drama.

## What to remember before choosing a tool

- **The promise isn't “AI that builds a website”.** That's already a common capability. The important promise is visual editing that stays connected to the project and doesn't erase the work that came before it.

- **Stacki** is the most direct case for an existing Astro project: the editor works on the local files themselves.

- **Instatic** is interesting as a visual editor and CMS you can self-host, publish plain HTML from, and connect to agents through the Model Context Protocol (MCP).

- **TeleportHQ** is especially strong as a bridge between plain HTML, CSS and JavaScript and visual work and export; it is not bidirectional import of an existing React or Next.js codebase.

- **Webstudio and Nordcraft** offer a broader visual development environment. Both suit people building interfaces and systems, not just a landing page.

- **There's no overall winner here.** You need to check where the code lives, what comes out of the tool, who deploys to production, and how a team resolves a collision between a visual change and an agent change.

## Not “which tool is best”, but which interface fits the next action

There's a big difference between an editor that interprets an existing code folder, a platform that produces an export, and an editor that builds the project in its own internal model. So I examined the tools by the real workflow: what goes in, who's allowed to change, what's preserved, how an agent integrates, and what's left in your hands on the day you stop using them.

### 01 — Stacki

A visual editor for an Astro project you already have

- [Official site](https://stacki.build/)

- [Docs: introduction](https://stacki.build/docs/introduction/)

- [Docs: Git and GitHub](https://stacki.build/docs/git-and-github/)

Stacki is the cleanest example of this article's thesis: you don't open a "Stacki project", you open a regular Astro project on your machine. The tool runs the project's dev server, shows the live page and lets you edit pages, templates, components, styles, assets and content collections. The files it opens are exactly the files the build system reads and that you push to the repository.

In real work you can ask Codex, Claude Code or Cursor to set up a page, a component or a data layer; then switch to Stacki to choose a headline, change spacing, handle a responsive state and keep rhythm with your eye. What's interesting is the boundary the product sets: markup that can't be faithfully represented on the canvas isn't rewritten. Instead it opens in a code editor next to a live preview. That's an important design detail, because it prefers truth over the illusion of full control.

The tech stack here is Astro, the style files already in the project and TypeScript for component prop definitions. CSS variables become visual fields, and Stacki can also read prop types to offer the right fields. It supports picking breakpoints from the media queries that already exist, instead of dressing an imaginary device set onto a different project.

Who is it for? A designer or developer working with Astro, who wants the existing repository and deployment to stay the main story, and who can accept that the editor doesn't yet understand every possible syntax. It's less suitable for someone who needs a full system environment with auth, server flows and complex data. It's still a relatively early desktop tool, but its very structure reduces platform lock-in: no account, no cloud, no proprietary project format. The code is the source of truth, so both an agent and a human work against it.

### 02 — Instatic

A visual CMS, for self-hosting and portable HTML output

- [Official site](https://instatic.com/)

- [Code repository on GitHub](https://github.com/corebunch/instatic)

- [Official docs](https://instatic.com/docs)

Instatic is the tool that changed the most since this article's first draft, so it was important to re-check it. It's an open-source visual editor and CMS meant to run at your place. Its central claim isn't "stay with us" but "you hold the site": design on a canvas, hit publish, and plain HTML files are written to your server. You can read them in View Source, copy them to any host and keep them even if you stop using the tool.

That changes the workflow. Instead of every edit becoming a manual line of code, the editor holds a layer of pages, classes, visual components, media and content. Its smart import can take a folder, a ZIP file or a static export, turn CSS into editable classes and `:root` variables into design tokens. Before writing, it shows a naming collision and lets you decide whether to rename, skip or overwrite, a decision far more important than "import and hope".

The connection to coding agents is explicit here: Instatic exposes a Model Context Protocol (MCP) server with tools limited by capability, including content creation, applying CSS, changing color tokens and taking a page state snapshot. In other words, an agent can work on the same system the visual editor works on, not just paste HTML from outside. On the operations side, the project is documented as a single Bun server with SQLite or Postgres, and the license is MIT. That gives a clear self-hosting path, but also places responsibility for backups, updates and security on the team.

Worth being precise: published HTML is portable, but that doesn't mean any arbitrary code folder is a living codebase you can edit back and forth losslessly. Instatic translates the site into its editor structures. It suits especially a studio or content team that wants visual control, static publishing and a site they own; less so for someone looking to keep a complex React app in existing files and freely edit every line of it.

### 03 — TeleportHQ

A useful bridge between static code, a visual editor and export to frameworks

- [Official site](https://teleporthq.io/professional-website-builder)

- [Docs: HTML import](https://help.teleporthq.io/en/article/how-to-import-html-code-to-teleporthq-67xz31/)

- [Docs: view code and export](https://help.teleporthq.io/en/article/how-to-download-your-project-1nzcbe6/)

TeleportHQ doesn't promise to work on any existing codebase as if it were written for it. It's much more interesting once you understand the precise route: import plain HTML, CSS and JavaScript, edit the result visually, then export the project in the desired format. This can be a useful way to take a static page an agent created, let a designer keep working on it, and finally hand code to the development team.

The limitation here isn't a footnote: the official docs state explicitly not to paste React, Next.js or other frameworks into the import. The import accepts vanilla HTML, CSS and JavaScript. After that you can make fine changes on the canvas, manage components, CSS classes and page settings. Custom code added at project level or as an embed may run only on the published site, not inside the canvas, an important checkpoint before declaring everything works.

In the other direction, TeleportHQ has a code layer based on a User Interface Definition Language (UIDL). It can produce versions for React, Vue, Angular, Next.js, Nuxt or HTML and CSS, in different CSS structures. You can also download a ZIP or push to a GitHub repository. That makes it especially useful for a prototype, marketing pages, upgrading a static site, or an orderly handoff between design and development.

The price of that flexibility is no guarantee of a full round-trip. After you export the project and develop the React code independently, you can't bring it back into the editor the same way. So I don't present TeleportHQ as a home for a long-term project with an external agent editing complex code. It is an excellent tool when you need a controlled transition between static code, visual editing and export, with clear documentation of exactly what goes in and what comes out.

<!--spot:signpost-->

### 04 — Webstudio

An open-source visual development environment with an editor, CLI and MCP

- [Official site](https://webstudio.is/)

- [Official explanation of Webstudio MCP](https://webstudio.is/blog/webstudio-mcp-is-more-than-an-api-wrapper)

- [Code repository on GitHub](https://github.com/webstudio-is/webstudio)

- [The CLI and MCP connection docs](https://www.npmjs.com/package/webstudio)

Webstudio is probably the tool closest to the idea of "a human and an agent working on the same site through different interfaces". It's an open-source visual editor that aims to be a site's front layer: you can connect a CMS, a database or an external API, work with all CSS properties, and publish on its cloud or export and self-host.

What distinguishes Webstudio in 2026 is the Model Context Protocol (MCP). Per their official explanation, the system was designed so the visual editor and MCP read, change and build the same project, and the agent can also open the result in a browser and check it visually. The CLI connection is meant for clients like Codex, Claude Code, Cursor or an IDE. That's a more meaningful promise than an MCP server that only wraps an API.

In practice, that means you can let an agent add a pricing area, connect a content source or organize tokens; then open the same project in the editor to check hierarchy, breakpoints and accessibility. The code here isn't necessarily an arbitrary JSX folder like in a regular React project, but a Webstudio project from which you can build a static site or a JavaScript app. It's important to understand that difference upfront: the source of truth is indeed shared between human and agent, but it lives in Webstudio's project model.

Ownership-wise, the builder's core is under the AGPL-3.0 license and can be self-hosted. There's also an optional proprietary animation component, so "open source" doesn't exempt you from checking every component. Webstudio suits designer-developers and teams who want serious CSS control, connections to content sources and an agent able to act on the editor. It's less suitable for someone wanting to import an existing codebase without adapting to the tool's model.

### 05 — Nordcraft

Visual development for people building websites and interfaces, not just pages

- [Official site](https://nordcraft.com/)

- [Docs: core concepts](https://docs.nordcraft.com/core-concepts)

- [Docs: what is Nordcraft](https://docs.nordcraft.com/about)

- [Docs: themes and CSS variables](https://docs.nordcraft.com/styling/themes)

Nordcraft comes from the world of visual development, so it isn't another page builder with a chat. It describes itself as a website builder with an AI agent, based on modern HTML, CSS and JavaScript. On the canvas you can build components, drag and arrange elements, work with HTML attributes and styles, and continue to custom code when you need a capability that has no interface.

The component model is central: a site can contain pages, components, variables, formulas, events and workflows; alongside that you can create packages of components and functions for sharing between projects. The data connection isn't a late addition: you can define requests to APIs, authentication, response transformation and a flow between server-side rendering (SSR) and client-side rendering (CSR). There's also an animation editor that produces CSS animations without an extra dependency.

Here the coding agent and the visual editor aren't necessarily two ends of an external Git repository. They participate in the same development environment. Nordcraft includes Git-like branches, live preview URLs and a publishing flow to the main branch. That's very convenient for a mixed team and a work environment where you want to see a change before it reaches the live site, but it's important not to confuse this with a full Git flow with history, merges and the whole existing tool ecosystem.

The tool suits especially studios, designers able to think in HTML and CSS, and people developing rich interfaces connected to data. It offers direct hosting and also a self-hosting path, but before committing to a long project you should check the export boundaries, the pricing model, team permissions and the connection to your source code. The real advantage isn't a "no-code" or "with AI" label; it's the ability to decide at every moment whether the next action is design, a component, a formula, an API or a conversation with an agent.

## Where the tool is strong, and where to stop and check

| Tool | Best input | What happens to the project | Agent connection | Best fit |
| --- | --- | --- | --- | --- |
| **Stacki** | A local Astro project | Edits the existing files; what can't be modeled stays in code | Any agent working on the same repository | An Astro team wanting visual editing without a cloud or a new format |
| **Instatic** | A new site, static export or imported folder | The editor holds a model; publishing writes portable HTML to your server | MCP server with capability-limited tools | A studio wanting a visual CMS, self-hosting and static output |
| **TeleportHQ** | Plain HTML, CSS and JavaScript | Converts to an editor model and exports code in several formats | Suits mainly static code an agent created, not ongoing React sync | Prototyping, marketing pages and an orderly design-to-dev handoff |
| **Webstudio** | A Webstudio project and data connections | Export to a static site or JavaScript app; self-hosting option | MCP and a CLI that operate on the same project | Design and development people wanting full CSS, an external CMS and agents |
| **Nordcraft** | A visual development project | Component model, HTML/CSS/JS, hosting or self-hosting | An AI agent integrated into the editor | Studios and product teams building interfaces and data flows |

The table describes the documented workflows at publication time, not a performance test or an absolute ranking. Pricing, product limits and export capability change; for a real project you should re-check them before choosing.

## What this category is still missing

### True bidirectional editing

You can import code, and you can export code. It's much harder to change the same component through an agent, a visual editor and manual file edits over months, without one side stopping understanding the other. The good tools show a clear boundary instead of pretending the problem is solved.

### A source of truth that doesn't split

“The code stays yours” isn't enough. You need to ask where the design system is stored, who holds the content, whether Git sees a change, and how you restore a version. A project that looks open but depends on the tool's private representation can create a new lock-in.

### Teamwork and collisions

An agent can change dozens of files faster than a team. That also means it can break a visual convention or overwrite a decision made on the canvas. You need small branches, previews, change review and clear ownership of the design system.

### Accessibility, performance and production

A pretty canvas isn't an accessibility check. Even a “clean” export is no guarantee of speed, semantics, keyboard or mobile fit. You still need to check HTML, headings, contrast, asset weight, dynamic content and production deployment like in any real web project.

That's why the future isn't a choice between code and a visual editor. It's a small team working on the same product: a human who decides, an agent that expands, and an editor that lets you see and steer. The code stays the source of truth, or at least needs to be transparent enough that you can understand it, export it and build on it even after the next tool arrives.

## Let each interface do what it's good at

- **Formulate.** Give the coding agent real context: audience, content, technology, accessibility, existing components and what must not be broken.

- **Build.** Let it produce the broad structure, connections, variations and initial content, then review the change like you'd review a teammate's change.

- **Decide visually.** Move to the right editor to see the page, work on rhythm, typography, spacing and screen states without turning every pixel into a textual discussion.

- **Verify and publish.** Check mobile, keyboard, real data and deployment. An agent can help with tests, but the result is measured on the site, not in the tool's promise.

If this distinction sounds basic, that's a good sign. It's also the difference between using AI to produce more screens, and building a workflow you can repeat. For a broader look at the role of design when AI enters the process, continue to the [field guide to designing with AI](/en/posts/ai-design-field-guide). For those building agents as part of the process, the [agent harness guide](/en/posts/pi-coding-agent-ai-agent-harness-local-models) explains how connecting a model to tools and files changes the work in practice.

## Before moving to a new tool

### What is vibe coding?

It's a way of working where you phrase intent in natural language, and a coding agent writes or changes the code. It's excellent for broad tasks, but less comfortable for small, precise visual tuning.

### Why do you need a visual editor if AI can already build a website?

A sentence is a great interface for defining direction, structure or a new capability. It's a clumsier interface for a 12-pixel spacing, a typography hierarchy or a compositional decision you can see immediately on the canvas.

### Are all five tools no-code tools?

Not in the same sense. Some export code, some work on an existing folder and some manage their own visual project. The important question is where the project's truth is kept, and how it moves between the human, the agent and the production deploy.

### Which tool especially suits an existing Astro project?

Stacki is explicitly meant for local Astro projects: it runs the project's dev server, edits the files themselves and leaves code it can't model in a code editor with a live preview.

### Can you leave these tools in the future?

It depends on the tool and the project type. Stacki works directly in Astro files; Instatic publishes plain HTML to a server you control; TeleportHQ allows code export; and Webstudio provides export and self-hosting. For Nordcraft, check the hosting and project path before committing, because the work happens in its visual development environment.

If you do not want to own this whole process yourself, you can also build or upgrade a business website through the [website-building service that starts from business needs](/en/services/websites).

## Go deeper, verify, then choose

### Official sources

- [Stacki, docs](https://stacki.build/docs/introduction/)

- [Instatic: site, docs and repository](https://instatic.com/)

- [TeleportHQ, code import](https://help.teleporthq.io/en/article/how-to-import-html-code-to-teleporthq-67xz31/)

- [Webstudio, capabilities and export](https://webstudio.is/features)

- [Nordcraft, core concepts](https://docs.nordcraft.com/core-concepts)
