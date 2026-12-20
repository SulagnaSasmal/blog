---
title: "Developer documentation in composable banking: what is working, and why"
date: 2026-12-21
draft: false
description: "Payments companies treat developer documentation as part of the product. Most core banking platforms offer sandbox access on request or to customers. A comparison of nine companies, and what I think works best."
tags: ["developer documentation", "docs-as-code", "API documentation", "composable banking", "BIAN", "AI agents", "llms.txt", "docs-as-interface"]
series: ["Docs as Interface"]
author: "Sulagna Sasmal"
showToc: true
TocOpen: false
cover:
  image: "five-layers.png"
  alt: "Five layers of a developer documentation system"
  relative: true
  hiddenInSingle: true
narration: "narration.mp3"
---

## Suppose you want to build on a bank

Suppose you run a small lending startup. You want customers to open a savings account with your partner bank without ever leaving your app. Your developer has one question before they write a single line: how does the bank's system expect to be spoken to?

They need to know how to prove who they are, what to send to open an account, what comes back, and what happens when something fails at two in the morning. If the bank has written that down clearly and lets them try it on fake accounts, they have a working version by Friday. If the answers sit behind a sales contract and a partner login, they wait weeks for a call.

That written-down answer is developer documentation. Whether it is open, clear and current now decides how fast banks, fintechs and even AI assistants can build on a platform. I compared how nine companies handle it, from payments firms to the core banking platforms that banks run on. The short version: payments companies treat documentation as part of the product, and most core banking vendors offer sandbox access on request or to customers.

> Disclosure: I work for a banking technology company that has commercial partnerships with some of the vendors named here. This is independent personal research based only on public information. I have not used any partner or customer access.

## What developer documentation is

Most people have read a user manual. It tells you how to use a product: which button to press, what the screen means. Developer documentation is different. It tells a programmer how to make their software talk to yours.

Think of a wall socket. A user manual tells you to plug the kettle in. Developer documentation is the wiring standard that lets any manufacturer build a kettle that fits the socket safely. Get it wrong and nothing connects, or worse, something connects badly.

In practice it usually holds five things:

- **What you can ask for.** Open an account, move money, check a balance. Each of these is an API, a door into the system.
- **How to prove who you are.** Keys, tokens and permissions.
- **Examples.** Real requests and real responses a developer can copy.
- **What goes wrong.** Error messages and what each one means.
- **A place to practise.** A sandbox with pretend customers and pretend money.

## When it started to matter

For a long time, documentation for business software was a thick manual shipped after the product. You bought the software, and then you got the book. Nobody chose a vendor because of its manual.

That changed in three waves.

{{< animated "timeline" >}}

**Payments made it a selling point.** Stripe, which launched in 2011, became famous for letting a developer take a card payment in ["seven lines of code"](https://stripe.dev/blog/payment-api-design). The phrase was a magazine's, and Stripe says it is still not clear which seven lines were meant. The appeal was real, though: you could paste a snippet and watch a payment go through. Developers started choosing platforms by how quickly they could get something working, and the docs became the shop window.

**Regulation made banks publish.** UK open banking rules took effect on 13 January 2018 and required the nine largest current account providers to share data with approved third parties through secure APIs. Europe's PSD2 rules on secure access followed in September 2019. Suddenly every big bank needed a developer portal. HSBC said openly that it wanted [the best developer experience](https://www.computerworld.com/article/3454610/inside-hsbcs-mission-to-build-the-best-api-developer-portal.html), because every competitor had to publish APIs anyway.

**AI changed the reader.** Today many developers ask an AI coding assistant before they open a docs page. The assistant reads the documentation for them. If the docs are locked, out of date or written only for human eyes, the assistant guesses, and it often guesses wrong.

## How I came to this

I have spent more than twenty years writing documentation for enterprise software, much of it in financial services: payments, compliance, anti-money-laundering. I started in the era of manuals people printed. Over time my work moved from writing pages to building the systems that produce them: documentation kept in Git beside the code, checked automatically, and published from one source.

This week I was reading about how large companies publish developer documentation, and I started with BP's fuel-card portal. It is tidy and sensible. Then I found a second account of the same APIs. API Evangelist, an independent catalogue, publishes its own machine-readable profile of BP. It even keeps [a record of where each file came from](https://github.com/api-evangelist/bp/blob/main/provenance.yml). Some were collected from elsewhere, some were derived or generated, and for some the origin is marked unknown.

That made me ask a question I care about professionally. If an outsider can describe your platform to machines, who owns the accuracy of what developers learn about you? And because composable banking is a field I know well, I wanted to know how banking platforms answer it.

## Why it matters

Good developer documentation does four useful things.

1. **It saves time.** The gap between a first working call in minutes and a first working call after a sales cycle is often weeks.
2. **It saves support cost.** Every clear error message is a support ticket nobody has to raise.
3. **It wins evaluations.** When a bank or fintech compares platforms, the team that got something working first usually has the loudest voice in the room.
4. **It teaches the machines.** AI assistants now explain platforms to developers. They can only explain what they can read.

Banking raises the stakes. Composable banking means a bank assembles its core from parts: a ledger from one vendor, a payments engine from another, an integration layer in between. [BIAN](https://bian.org/), the Banking Industry Architecture Network, gives those parts a shared vocabulary so they can work together. In that world, documentation is not a manual at the end of the project. It is how one part learns to work with another.

## What I compared and how

I looked at nine companies: two payments leaders (Stripe, Plaid), one Indian payments platform (Razorpay), BP as the non-financial starting point, and five core banking platforms that are BIAN members or sell into composable banking (Temenos, Mambu, Thought Machine, Tuum, Constantinople). I judged each against five layers, because a documentation system is more than its website.

{{< animated "layers" >}}

The bottom three layers are what most people mean by documentation. The top two decide whether a developer, or the AI assistant working for them, can learn the platform without asking anyone. For each company I read its public developer pages and its API Evangelist profile, and recorded what was public, what was gated, and who published it.

## How each company does it

The two payments leaders, Plaid and Stripe, are well ahead. To compare fairly, I used API Evangelist's [Kin Score](https://faq.apievangelist.com/questions/what-is-the-kin-score/), created by Kin Lane: an automated 0 to 100 rating that checks only what a company publishes openly, such as specs, sandbox, pricing, status page, changelog and files for AI tools. I read all the scores below on 19 December 2026. They change when the rubric changes, and Mambu's was last calculated in November on an earlier version.

The rating has one honest limit. Excellent docs behind a login score low, because the rating cannot see them. I treat that as part of the finding, since a developer evaluating a platform, and the AI assistant helping them, cannot see them either.

{{< animated "scores" >}}

Here is each company's approach, in one line and then in plain words.

### The payments companies

**[Stripe](https://providers.apievangelist.com/providers/stripe/): make the first try feel effortless.** When you are logged in, Stripe's code samples already contain your own test key, so you copy, paste and it works. It is like a recipe that arrives with your pantry already stocked. Behind the scenes Stripe built its own writing format, [Markdoc](https://stripe.dev/blog/markdoc), so writers can write and engineers can add the interactive parts without getting in each other's way.

**[Plaid](https://providers.apievangelist.com/providers/plaid/): practise with pretend money.** Plaid connects apps to bank accounts, and its sandbox gives developers fake banks and fake customers to test against. It is the driving-school car with a second brake pedal: you learn safely before you go near real traffic.

**[Razorpay](https://razorpay.com/docs/developer-tools.md): speak to people and to machines.** India's payments platform publishes ordinary docs, a Postman workspace for trying calls, and files written specifically for AI tools: an llms.txt index and an MCP server. It is a menu printed in two languages, one for diners and one for the delivery app.

### The non-financial starting point

**[BP](https://providers.apievangelist.com/providers/bp/): good docs, for customers only.** BP's fuel-card portal explains its six APIs clearly, but it is aimed at existing fleet customers, and BP's wider API marketplace sits behind a login. The menu is excellent, but you need a membership card to order. Meanwhile an independent catalogue publishes its own profile of those APIs, open to anyone.

### The core banking platforms

These are the systems a bank runs on: accounts, balances, loans, the ledger itself.

**[Temenos](https://providers.apievangelist.com/providers/temenos/): the incumbent opened the door.** One of the oldest names in core banking runs a public developer portal, with 61 APIs described in a standard format, and invites developers to try its sandbox at no cost. It is the highest-scoring core vendor here, and the only one I found making that offer openly.

**[Mambu](https://docs.mambu.com/docs/developer-overview/): a public list of breaking changes.** Mambu keeps a public page of upcoming and past breaking changes, so a bank can see what will stop working before it does. It also publishes an llms.txt index written to guide AI tools, and an MCP server. Sandbox access comes with a customer's own Mambu instance.

**[Thought Machine](https://providers.apievangelist.com/providers/thought-machine/): detailed specifications, access by arrangement.** Its public material describes its APIs and data events in detail. Its full developer documentation sits behind a partner login, and sandbox access is by application. It [joined BIAN in August 2020](https://www.thoughtmachine.net/blog/shaping-the-future-of-banking-it-weve-joined-the-banking-industry-architecture-network-bian) and takes part in BIAN's [Coreless Bank initiative](https://finextra.com/pressarticle/89719/bian-makes-progress-with-coreless-bank-initiative).

**[Tuum](https://providers.apievangelist.com/providers/tuum/): ready for AI readers, but ask for a key.** Tuum publishes open developer docs and separate APIs for accounts, payments, cards, loans and deposits. That is a clean modular design. Its docs platform also serves [an llms.txt index and an MCP server](https://docs.tuum.com/tuum-developer-docs/llms.txt), and Tuum has a page on connecting its docs to AI tools. There is a sandbox too, but the [quick start](https://docs.tuum.com/tuum-developer-docs/getting-started/get-started/readme/quick-start) begins by asking Tuum for a username and password.

**[Constantinople](https://providers.apievangelist.com/providers/constantinople/): talk to sales first.** The Australian platform describes headless APIs and SDKs, but I found no open specification and no documented sign-in method. A developer, or an AI assistant, cannot learn it without an introduction. It scores zero for AI readiness.

### The standard itself

**[BIAN](https://github.com/bian-official/public): the shared dictionary, fully open.** BIAN publishes its Semantic APIs on GitHub under an open licence, one specification for each banking capability it defines, in current standard formats. Anyone can read them. Very few vendor docs I reviewed point to them, which is a missed opportunity: it is the shared map this industry already has.

## What is working best today, and why

In my view, the winning pattern is one source of truth published three ways: for people to read, for developers to try, and for machines to parse. Stripe and Plaid do all three. Most banking platforms do the first, partly.

{{< animated "pipeline" >}}

Every output builds from the same files, so a change to the spec reaches people, sandboxes and AI agents at the same time.

I would rank what works in this order.

1. **Try before you talk.** Plaid's sandbox and Stripe's test keys let a developer see a real response within minutes. That single moment decides more evaluations than any architecture diagram. Temenos is the only core vendor here I found offering a free sandbox openly, and it is also the highest-scoring core vendor. I do not think that is a coincidence.
2. **Docs that know who is reading.** Stripe puts your own test key into code samples, so copied code runs. It can do this because its authoring format, Markdoc, keeps prose and code separate and treats the docs as data. Writers write; engineers build the interactive parts. That separation is the architecture lesson, more than the three-column layout people copy.
3. **A machine layer the vendor owns.** Razorpay, Mambu and Tuum publish llms.txt files and MCP servers themselves. Where a vendor does not, an outsider's profile may be the clearest account a machine can find. The difference matters. When a coding agent reads a third-party summary, nobody at the vendor is responsible for whether it is right.
4. **Change you can see coming.** Mambu publishes a list of upcoming and past breaking changes, which helps integrators plan. Banking integrations live for years; a changelog is a contract, not a courtesy.

What I would not copy: keeping all documentation behind a login. I understand why core vendors do it. Deals are large and sales cycles are long. But when a portal is gated, an AI assistant can only work from what is public.

## Prior work and the gap

I did not find a published comparison of developer documentation across BIAN-aligned or composable core banking platforms. Three nearby bodies of work exist, and each stops short of it.

- **Scoring without a story.** API Evangelist's [Kin Score](https://faq.apievangelist.com/questions/what-is-the-kin-score/) rates thousands of API providers on public signals, and I relied on it here. It is reproducible and useful, but it is a score per company, not an argument about a sector.
- **Lists of great API docs.** Pieces like Nordic APIs' [examples of excellent API documentation](https://nordicapis.com/5-examples-of-excellent-api-documentation/) praise Stripe and Plaid, but they compare across industries and stop at the page design.
- **Core banking comparisons.** Vendor and analyst comparisons, such as 10x Banking's [core banking platforms compared](https://10xbanking.com/core-banking-platforms-compared), judge architecture and API-first design. Developer documentation is outside their scope.

The current conversation among documentation practitioners is that documentation now has two readers, people and AI agents. Platform vendors are announcing Markdown copies of every page, llms.txt indexes and docs MCP servers. Nobody I found has asked what that shift means for the core systems banks run on. That is the gap this piece tries to start filling.

## What this means for teams building banking platforms

The comparison points to five priorities for any composable banking platform, roughly in this order.

1. **Map every API to its BIAN service domain, in the docs, visibly.** The standard is open and versioned. Linking each endpoint to its service domain costs little and tells an integrating bank exactly where your part fits.
2. **Generate everything from the spec.** Human reference pages, code samples and machine indexes should all build from the same OpenAPI and AsyncAPI files in the same repository, through the same review and lint checks. Two copies of the truth will drift; one will not.
3. **Publish your own llms.txt and Markdown copies before someone else does.** It is a small file. Its real readers are coding agents, not search engines, and if they cannot find your version they will use someone else's.
4. **Open a sandbox, even a limited one.** Synthetic accounts, rate limits, no production data. The evaluation that starts with a working response is the one you win.
5. **Keep a public breaking-changes page.** Banks plan upgrades a year out. Tell them early.

None of this is exotic. It is docs-as-code applied with the discipline banking already applies to its ledgers. The payments companies proved it works. The core banking vendors have the harder engineering problem and, so far, the less open documentation.

---

*The views here are my own and do not represent my employer. I work for a banking technology company that has commercial partnerships with some of the vendors named here. All company information comes from public sources, as of December 2026.*

## Sources

- [API Evangelist: What is the Kin Score](https://faq.apievangelist.com/questions/what-is-the-kin-score/)
- API Evangelist provider pages: [Plaid](https://providers.apievangelist.com/providers/plaid/) · [Stripe](https://providers.apievangelist.com/providers/stripe/) · [Temenos](https://providers.apievangelist.com/providers/temenos/) · [Razorpay](https://providers.apievangelist.com/providers/razorpay/) · [BP](https://providers.apievangelist.com/providers/bp/) · [Mambu](https://providers.apievangelist.com/providers/mambu/) · [Thought Machine](https://providers.apievangelist.com/providers/thought-machine/) · [Tuum](https://providers.apievangelist.com/providers/tuum/) · [Constantinople](https://providers.apievangelist.com/providers/constantinople/)
- [API Evangelist: BP profile, record of file origins](https://github.com/api-evangelist/bp/blob/main/provenance.yml)
- [Mambu: Developer overview](https://docs.mambu.com/docs/developer-overview/)
- [Mambu: Backwards compatibility changes](https://docs.mambu.com/docs/backwards-compatibility-changes/)
- [Temenos: Developer portal](https://developer.temenos.com/)
- [Tuum: llms.txt](https://docs.tuum.com/tuum-developer-docs/llms.txt)
- [Tuum: Quick start](https://docs.tuum.com/tuum-developer-docs/getting-started/get-started/readme/quick-start)
- [Razorpay: Developer tools](https://razorpay.com/docs/developer-tools.md)
- [Stripe: How Stripe builds interactive docs with Markdoc](https://stripe.dev/blog/markdoc)
- [Stripe: Payments APIs, the first ten years](https://stripe.dev/blog/payment-api-design)
- [Computerworld: Inside HSBC's mission to build the best API developer portal](https://www.computerworld.com/article/3454610/inside-hsbcs-mission-to-build-the-best-api-developer-portal.html)
- [Thought Machine: Joining BIAN](https://www.thoughtmachine.net/blog/shaping-the-future-of-banking-it-weve-joined-the-banking-industry-architecture-network-bian)
- [Finextra: BIAN Coreless Bank initiative](https://finextra.com/pressarticle/89719/bian-makes-progress-with-coreless-bank-initiative)
- [BIAN: Semantic APIs on GitHub](https://github.com/bian-official/public)
- [Nordic APIs: Examples of excellent API documentation](https://nordicapis.com/5-examples-of-excellent-api-documentation/)
- [10x Banking: Core banking platforms compared](https://10xbanking.com/core-banking-platforms-compared)
