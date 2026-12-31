---
title: "Escaping WordPress: building a website is no longer the problem. Managing one still is."
seoTitle: "Escaping WordPress: managing a website is the real problem"
description: "AI made building a website easy. Managing it the day after is still the real problem. What WordPress actually gave us, what a modern site is made of, and how to choose a headless CMS, a database and infrastructure without giving up independent management."
seoDescription: "AI made building a website easy; managing it after launch is the real problem. What WordPress gave us, and how to pick a headless CMS, database and hosting."
date: "2026-12-24"
kind: "Websites"
---

<aside class="article-tldr" aria-label="In short">

**In short**

- AI made building a website easy. The real challenge is managing it for years.
- Connecting a client straight to the code repository hands them a development environment, not a management system.
- WordPress gives a lot without you noticing: structured content, media, navigation, SEO, forms and permissions.
- You can replace it with separate layers: presentation, a headless CMS and a database. You can also keep WordPress for content management only.
- On an Israeli site, part of choosing a CMS is checking what Hebrew editing feels like.

</aside>

## Part one: what are we actually trying to replace?

One of the interesting things happening in website building today is that many of the conversations we used to have at the start of a project have suddenly become less relevant. For years, when a client came to me with an idea for a site, we had to figure out how to translate that idea into a design, how to build the pages, which tools to use and how to make the whole thing work. Today you can take a significant part of that process, describe it to an AI tool, and within a short time get a site that looks good, works on mobile and even includes animations and interactions that once required quite a bit of work.

As someone who has spent years designing and developing websites, I find this change fascinating. But the more I work with these tools, the more I understand that the question that interests me is no longer how to build a website outside WordPress. The question is how to hand it over to the client in a way that lets them keep using it for years.

A business website is not a project that ends on the day it goes live. That is exactly when it starts being used for real. The business hires people, adds services, changes prices, runs campaigns and publishes content. Each of these actions requires the site to change with it.

### Who owns the site the day after?

There is also a matter of professional responsibility here. One phenomenon I keep running into lately is professionals building a site with AI and, at the end of the job, offering the client to connect their own AI tool to the site's code repository. Ostensibly, it is a great offer: instead of paying a developer for every change, the client can simply ask the AI to make it. But does that client know how to tell the difference between changing a headline on the homepage and changing the way the site pulls data from the database? Do they know what to do if, following an innocent request to change the menu, some of the pages stop working?

Anyone who works in development knows the idea of Git, change history, development environments, testing and version rollback. For us, these are mechanisms that let us work on a system without fearing that every mistake will turn into a disaster. But you cannot assume a business owner knows these things, or even wants to.

> **If their only way to update the site is through a tool that can also change its architecture, we have effectively handed them a development environment instead of a management system.**

The 2025 Replit incident, in which an AI tool deleted a production database, illustrates well why separating environments and permissions matters even when using advanced tools. That does not mean every use of AI is dangerous — it means the ability to perform an action does not guarantee we have a good way to control it.

### Fifty articles, and who reviews them?

I see a similar problem in organic promotion as well. Today it is very easy to ask an AI tool to generate fifty articles around a certain topic, and even to upload them to the site. But who reviews those fifty articles? Who checks whether two of them effectively answer the same question, whether one of them contradicts information on a service page, or whether a page URL changed and created a broken link?

The more content we produce, the more we need the ability to understand what already exists on the site.

Google itself, under its Scaled Content Abuse policy, refers to the mass creation of content whose main purpose is to influence rankings rather than benefit readers. The use of AI itself is not the problem, and a large amount of content is not necessarily problematic either. The question is what value the content has and how we control its quality.

> **In both cases we run into the same gap: our ability to produce has improved dramatically, but our ability to manage has not necessarily advanced at the same pace.**

And that brings me back to WordPress — a system that is very easy to criticize today on technological grounds, but much harder to replace when you look at it from the perspective of the person who is supposed to use the site.

### What do we get from WordPress without thinking about it?

#### Structured content

To understand the issue, it is worth looking for a moment at a content management system, a CMS, not as a technological product but as a work interface. Suppose we are building a website for a law firm. It has service pages, articles, team members and client testimonials. You can of course build each of those pages with AI, but what happens when a new lawyer joins the firm?

Instead of asking the client to open a conversation with a development tool and describe where the lawyer should be added, you can give them a form where they enter a name, a photo, areas of expertise and a bio. The site already knows how to display that information on the team page, on the personal page and anywhere else it is relevant. If the bio changes, you update it once.

That is the meaning of structured content. We separate the information from the way it is displayed. That separation lets you reuse the same information again and again, and it also lets you replace the site's design in the future without retyping all the content. In WordPress you can achieve such a structure with custom content types and fields. Outside WordPress we have to decide in advance where that information will live and how the client will edit it.

#### A media library

The same goes for images. WordPress's media library is the kind of thing nobody gets excited about until they work on a site that does not have one. Suddenly, to replace an image, you need to understand where the file lives, how to upload a new one and which pages use it. A good media management system lets you upload images, documents and videos, find them again, use them in different places and manage captions and alt text. These are small actions, but they add up to a whole working experience.

#### Navigation and menus

And while we are on things that seem self-evident, one of the challenges that bothers me most is the navigation menu. When we build a site with AI, the menu is often created as part of the site's code. As long as the site has five fixed pages, that is not necessarily a problem.

But what happens when we want to add a whole category, move several pages into it, create a submenu or show different navigation in a certain area of the site? In WordPress we are used to opening a management interface and making those changes. On a site built without thinking about navigation management, we go back to the development tool.

In my view, this is a decision that should be made at the architecture stage. The menu should be manageable information, not just a visual component someone wrote in code. It is also important to distinguish between categories, page hierarchy and menus: not every category has to appear in the menu, and not every menu item has to represent a category.

Once a system exists that lets you manage these things, you can use AI to suggest a reorganization, create categories or help change the navigation — without letting it rewrite the site every time. Tools exist that let you build such mechanisms, but they do not necessarily come ready-made as part of the site the AI generated for us.

#### Design within boundaries

Design deserves the same kind of thinking. Not every business owner needs a full page-builder like Elementor, but they do need to be able to change a hero image, a headline, a button or the order in which content sections appear. You can design templates that give them freedom within defined boundaries, so the site keeps its visual language and its mobile adaptation. In my eyes, that is an advantage, not a limitation: a good management system lets people perform the actions they need without forcing them to make design and technology decisions all over again each time.

### When the site starts working for the business

#### Marketing and measurement

So far we have mostly talked about content and presentation, but a business site is also a marketing tool. Suppose the client starts working with a new campaigns person who asks to embed a Meta Pixel or set up a conversion event in Google Tag Manager. In a familiar system, there is a way to add or change those settings, sometimes through a plugin and sometimes through a dedicated interface. On a site the AI built, it is not certain anyone even thought about that possibility.

If every new pixel requires a code change and a redeploy, we have put the client back into dependence on a developer — or worse, let them make a sensitive change themselves without understanding its consequences. And of course a marketing management system also has to respect privacy and user consent for tracking.

<!--logos:marketing-->

#### Organic promotion

In organic promotion this gap becomes especially significant. Titles and meta descriptions, URLs, redirects, sitemaps, index settings and share images are things we need to be able to manage over time. Beyond editing a single page, we need to see the whole picture: which pages exist, where descriptions are missing, which links broke and which content is waiting for review.

A CMS does not have to perform all these checks itself, but it should provide an orderly basis on which to build the work process. When AI takes part in the writing, it is especially important to have drafts, previews, an approval step before publishing and version history. Not everything that gets created should be published immediately.

#### Forms and permissions

Even a contact form, which looks like one of the simplest components on a site, raises similar questions. Where are the inquiries stored? Who gets notified when a new one comes in? Can you change the email address, connect a CRM, block spam or export the data? Not every site needs its own CRM, but the business owner needs to know what happens to the information customers leave with them and be able to control the process.

At the same time, not everyone who works on the site needs to see all that information. A content writer, a marketing person and an admin need different permissions — and so do AI tools connected to them.

#### Maintenance and backups

In the end there is also the less glamorous work: security updates, backups, data recovery and fixing faults. These are not necessarily jobs of the CMS itself, but they are part of the system we hand over to the client. It is important to define who is responsible for them and what happens when something goes wrong. If there is no answer to those questions, the fact that the site looks great on launch day is not enough.

<!--spot:cliff-->

### So why is WordPress still the default?

When you look at all these things together, you can understand why WordPress is still the default for so many people. It does not necessarily do each of them better than every other system, and a large part of its capabilities comes from plugins rather than the core. But over more than twenty years, an ecosystem developed around it that concentrates many of these needs in one place.

For a person who has no interest in becoming a developer, that has enormous value. If we want to break free of WordPress, it is worth understanding that we are not just replacing the technology that displays the site. We have to decide what will replace that working environment — and which parts of it we might actually want to keep.

---

<!--spot:paraglider-->

## Part two: how do you build the alternative?

One of the things I love about the modern approach to building websites is the ability to separate parts we used to take as a single package. You can choose one technology to display the site, a different system to manage the content and a database that fits our needs. You can also host them in different places. It sounds more complex — and in some ways it is — but that separation lets us pick the tools by the role they need to fill, instead of picking one system and trying to fit the entire project into it.

### The presentation layer: React, Next.js, Vite and Astro

Let us start with the part that is relatively easy to solve today with AI: the presentation layer, or the frontend. If you asked an AI tool to build a site without specifying in advance which technology to use, there is a chance you ran into names like React, Next.js, Vite or Astro. These are not exactly four products of the same kind.

<!--logos:frontend-->

- **React** is a library for building user interfaces.
- **Next.js** is a framework based on it that also lets you build server-side capabilities.
- **Vite** is a development and build tool often used in React projects, but it is not a full framework in itself.
- **Astro** is another framework, especially suited to sites where content is at the center and you want to minimize the amount of JavaScript sent to the browser. You can also embed React components in it where interactivity is needed.

If I am building a brochure site or a blog, Astro may be an interesting choice. If I am building a system where users log in and perform complex actions, Next.js may fit. React with Vite can be an excellent base for interfaces and applications of various kinds.

But this choice does not answer the question of how the business owner will add an article or manage their inquiries. None of these technologies provides a full management system by default. You can build a beautiful site with any of them and still be left with exactly the same management problem.

<!--spot:elevator-->

### Separating the site from the content management system

This is where the idea of a headless CMS comes in. Instead of the content management system also being responsible for the site's design and presentation, it focuses on the information and serves it to the site through an API. You can think of it as an agreement between two systems: one knows how to manage the information, and the other knows how to present it. If in the future we decide to replace the design or even the presentation technology, in many cases we can keep using the same management system, as long as we maintain the right connection between them.

There are several systems worth knowing in this context:

<!--logos:cms-->

- **Payload** is a TypeScript-based content management system that integrates with Next.js. It lets you define content types, permissions and custom admin interfaces, which makes it especially interesting when we want to build a working environment tailored to a specific project. On the other hand, someone has to design and set up that system, and that is not necessarily a task suited to a client without a technical background.
- **Directus** offers a different approach: an interface for managing information on top of a database, with the ability to work with data types and the relationships between them. That can be especially useful when the site manages structured business information and not just articles.
- **Strapi** is another option — a headless CMS you can self-host or use through its hosted service, and use to define content types and interfaces that serve the information to the site.

I do not think the choice between them should be based only on what is convenient for the developer. It is important to open the admin interface and think about how the person who will use it every day will feel. How many actions do they need to publish an article? Can they find an image they already uploaded? Can you set permissions without complicating their work? Can you connect the system to the SEO mechanisms and menus we defined?

Some of these capabilities will come built in and some will require customization. The question is how much work it takes to reach a good management experience — and how much work it will take to keep it over time.

#### And what if you do not give up WordPress at all?

And one of the most interesting options is actually not giving up WordPress. You can install it in a separate environment, use it as a content management system and build the site itself with Astro or React and Next.js. In that case the client keeps working in an interface they know — with their media library, users and content types — while the public-facing site receives the information through an API and displays it in a completely different way.

You still have to maintain the WordPress installation, and you have to understand that plugins that change the presentation, manage redirects or embed pixels will not necessarily affect the external site automatically. But it is a completely legitimate option. If WordPress gives us the management experience we need, there is no principled reason to give it up just to say we broke free of it.

### The Israeli problem: Hebrew in the admin interface

There is also a local issue that I think does not get enough attention in these discussions: Hebrew. Quite a few lightweight management systems rely on Markdown files. For a developer that can be a great solution. The content is stored in a simple text format, it is relatively easy to move between systems, and in some cases there is not even a need for a database.

But give a non-developer a Hebrew article that mixes English terms, links, numbers and punctuation marks to edit, and you will see how quickly the editing experience can become cumbersome if the editor does not support RTL well. The problem is not that Markdown cannot store Hebrew — it is that the interface used to edit it is not always comfortable for Hebrew writers.

So when I evaluate a system for an Israeli client, I find it important to distinguish between Hebrew support on the site itself and Hebrew support in the management environment.

- Does the visual editor allow natural right-to-left writing?
- Can you mix English inside a paragraph without things getting tangled?
- Can the system manage versions of content in multiple languages?
- Is the admin interface itself available in Hebrew, if that is what the client needs?

Not every solution I mentioned provides all of these out of the box, and you have to check the specific version and editor before choosing. Sometimes this requirement alone will justify using a more mature system, even if in terms of content volume the site could have settled for plain files.

### Where is all this information stored anyway?

So far we have talked about what the client sees and the interface they work in, but behind all of that there has to be a place where the information is stored. In WordPress we usually do not deal with this question directly. The system works with MySQL or MariaDB, and the hosting provider handles part of the infrastructure. When you separate the management system from the site, we have more options — and not all of them require the same level of complexity.

<!--logos:db-->

- **SQLite** is a database that lets you store the information in a file, without setting up a separate database server. For a small content site, that can be an excellent choice — as long as the hosting environment lets you keep the file persistently and we have a way to back it up and restore it. It is especially important to check this in hosting environments where the local file system is ephemeral or not shared between different instances of the site. There is no need to set up complex infrastructure just because the word "database" sounds like something that requires a separate server.
- **PostgreSQL**, by contrast, is a relational database that runs as a separate service and can suit a wide range of projects. You can install it on a server we manage ourselves — and then responsibility for updates, security and backups is ours — or use a managed service.
- **Neon** provides managed PostgreSQL in the cloud, so there is no need to maintain the database server ourselves.
- **Supabase** is also based on PostgreSQL, but offers additional services around it, such as user management, file storage, an API and permissions. If the site includes a members area or information that different users need to access, those services can save some of the setup work.
- **Firebase** from Google offers another ecosystem of backend services, including user management, storage and databases. Firestore, one of its databases, stores information in a document structure rather than the traditional relational structure of PostgreSQL. That is a difference that can affect how you plan the information and the connection to the content management system.
- **Cloudflare D1** is a managed database based on SQLite that integrates with Cloudflare's infrastructure. It is especially interesting when the other parts of the site also run in that ecosystem.

Not every CMS supports every database, so it is important to check compatibility before deciding on a service just because it is well known or because the AI tool recommended it.

Platforms like Vercel and Netlify also let you work with managed database services or integrations with external providers, Neon among them. The advantage of such a connection is the convenience of setup and maintenance. The possible downside is dependence on the provider, its pricing and the way the service integrates with the rest of the system. Before choosing, it is worth understanding what you can export, how you restore a backup and what it takes to move the site to another provider in the future.

The pricing and terms of these services change, so there is no point declaring one of them the cheapest without checking the project's needs and the current pricing.

#### A database is not a content management system

But I want to emphasize something: the fact that we opened a Supabase account or created a database in Neon does not mean we have a content management system. We have a place to store information, and maybe also a technical interface that lets you view it. That is not necessarily the interface the business owner should work in. A site manager should not have to open a database table to publish an article, just as a driver does not need to understand how the fuel injection system works to drive the car. The management system is what translates the infrastructure into actions the user understands and needs to perform.

### How do you connect all of this into one management experience?

Let us go back for a moment to the law firm website from the beginning of the article. Now we can imagine a site built with Astro, receiving the lawyers' details from a content management system and storing the information in a database that fits that system. But for the client to actually manage the site, you also have to think about the menus, the display templates, the forms and the SEO and marketing settings.

If we want them to be able to create a new category and change the navigation, we have to define in advance an information model for the categories and the menus, and make sure the site reads that information and displays it correctly. If we want them to be able to change a page's URL, we also have to think about redirects from the old address.

If they want to publish an article, we have to decide how drafts work and how the site receives the approved content. On a static site, for example, publishing may trigger a rebuild automatically; on another site the content can update by fetching it from the server.

#### AI inside the management environment, not in the code repository

These decisions are part of building the site, not something to roll downhill to the client after the work is done. You can use AI to help plan and develop them, but it is important to make sure they actually exist and work.

By the same token, you can connect AI to the management environment itself, not necessarily to the code repository. Such a tool can suggest categories, prepare drafts, detect duplicate content, improve meta descriptions or propose a change to the menu order. You can limit it to defined actions, give it appropriate permissions and route its changes through human approval. That way the client gets the benefits of AI without every request turning into a development task.

#### And what if we build our own management system?

You can of course also ask AI to build us a complete management system. For certain projects that may be a suitable solution, especially when the management needs are narrow and well defined. But the more we add permissions, media, versions, forms, integrations, SEO and backups, the more we are effectively starting to develop an additional software product that needs maintenance.

It is worth asking whether we really need to build all of this from scratch, or whether we can use an existing system and develop only the parts we are missing. There is no single answer that fits every site — and that is exactly the advantage of separating the systems.

<!--spot:signpost-->

### The goal is not to get rid of WordPress

In the end, I do not think the goal is to get rid of WordPress at any cost. If WordPress is the most convenient management system for a particular client, you can keep it and build the presentation layer in a different technology. If another system fits the information we manage better, you can choose it. And if we are talking about a very small site, maybe there is no need for complex infrastructure at all.

> **What matters is not to confuse our freedom as developers to choose a technology with the client's freedom to run their business. Those are two different kinds of independence, and a good site should provide both.**

The real success of the AI revolution in the website world will not be measured only by how many people can build a site. It will also be measured by how many people can keep managing it independently the day after.

**Build with AI. Manage without depending on it.**

**If you are considering moving to a modern site** — I built a [free tool that estimates your site move](/en/tools/site-move), it is also worth reading the [technical SEO checklist](/en/posts/technical-seo-checklist), and you can always [talk to me about building a new site](/en/services/websites). And if you'd rather build and run it yourself — the [website building with AI path](/en/services/ai-web-development) teaches exactly that in ten personal lessons.
