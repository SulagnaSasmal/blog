---
title: "My chatbot read everything I wrote. It still missed the point."
date: 2026-12-29
draft: false
description: "I gave the chat on my portfolio a search over 121 of my own pages. The search was the easy part. What it could not find taught me more about writing documentation than about AI."
tags: ["documentation-engineering", "rag", "ai", "docs-as-interface", "information architecture"]
series: ["Docs as Interface"]
author: "Sulagna Sasmal"
cover:
  image: "share-card.png"
  alt: "A chat asked who has the best developer docs in banking. It replies: I don’t have that detail."
  relative: true
  hiddenInSingle: true
showToc: true
TocOpen: false
discussionPrompt: "What question should your documentation answer easily, but doesn't? Have you tried asking a chatbot?"
---

A week after I published a post comparing the developer documentation of nine companies, I asked the chat on my own website a simple question.

*Who has the best developer docs in banking, according to her blog?*

It replied: "I don't have that detail."

The post has a whole section on what is working best. It names names. The chat had read it that same day, and it still sent me to my own email address for the answer.

It would have been easy to blame the AI. The model did exactly what I had asked: if the answer isn't in front of you, say so. The problem was that my own writing never made it to the model.

## What I built

The chat is called [Ask Sulagna](https://sulagnasasmal.com/ask-sulagna.html). Its first version worked from one fixed brief: my roles, my skills, a list of projects. It could tell you where I work. It could not tell you what I think, because my thinking was in blog posts and sample docs that it had never seen.

So I gave it a search. The technique is called retrieval-augmented generation, or RAG, and the idea is simpler than the name. Before the model answers, a search finds the most relevant pieces of my writing. The model then answers from those pieces and links to them.

Think of an open-book exam. The model is the student. The search decides which pages of the book the student is allowed to see.

That second part is what people underestimate. If the search hands over the wrong page, a brilliant student still fails.

## The decisions that mattered

**I cut the pages at their headings.** The search does not return whole pages. It returns passages of up to 130 words, and my 121 pages became 1,386 of them. A heading already marks where one topic ends and the next begins, so I used the headings as the cutting lines. Every writer who has argued for one topic per section was preparing content for this, whether they knew it or not.

**I searched twice.** One search looks for meaning, so "false alarms" finds a page about "false positives". The other looks for exact words, so a payment message name like `pacs.008` finds the page that uses it. Then the two rankings are merged.

**I didn't use a vector database.** Most RAG tutorials start with one. With fewer than 1,400 passages, comparing the question with every passage takes a few milliseconds. The search model is 7.6 MB and runs inside the chat's own code.

**I wrote the test before I trusted the result.** I have 50 questions, each labelled with the page that holds the answer. This is how each search did on 29 December 2026, just before I added this post:

| Search | Right page first | Right page in the top five |
|---|---|---|
| Exact words only | 40 of 50 | 47 of 50 |
| Meaning only | 36 of 50 | 49 of 50 |
| Both, merged | 41 of 50 | 48 of 50 |

The gaps are small, and merging doesn't win every column. I kept it because the first result matters most: the model leans on it.

## Three things that went wrong

### The model disappeared

The first failure had nothing to do with search. The company hosting my AI model retired it, and every question on the live site returned an error. Now there is a second model waiting if the first one fails, and visitors see a plain message with my email address instead of an error code.

If you document a product that depends on someone else's model, write down which model it is and what happens when it goes away. It will.

### It cited a source for something the source didn't say

I asked, "What is her current role?" The answer was correct. It came from the fixed brief. But the chat attached a link to an unrelated page, as if that page had said it.

A wrong answer with no source looks doubtful. A right answer with a wrong source looks trustworthy, until somebody clicks. For anyone in a regulated industry, that is the more dangerous failure. The code now compares each statement with the passage it cites, and drops the link when they clearly don't match.

### It found the page and missed the point

This brings me back to the question it couldn't answer.

The search had found the right post. It ranked it first. But it picked the wrong sections: the history, the introduction. The section with my conclusion came tenth, and the model only sees the top five.

I tried adjusting the search. I tested 24 combinations of settings, and none of them found it. I tried letting it read up to six more passages from the winning page. That didn't work either.

Then I read the section the way a search engine would. It opens like this:

> In my view, the winning pattern is one source of truth published three ways: for people to read, for developers to try, and for machines to parse.

I still like that sentence. But a reader asks, "Which company has the best developer documentation?" Nothing in my section says that. A person who has read the post from the top makes the connection without noticing. A passage pulled out on its own has no top.

## The fix was a writing fix

I added two short statements to the search index, which I call key points. Each one takes a question that a reader would ask, answers it in plain words, and links to the section of the post that says so. The first is about which company has the best developer documentation. The second is about whether to keep documentation behind a login.

The question that had failed now finds its answer first. The scores on my 50 test questions did not change.

It isn't a complete fix. I tried rewording the question in ways I hadn't planned for. "Is Stripe better than Temenos for documentation?" worked. "Whose API docs does she rate highest?" did not. A key point helps with the questions you thought of.

And that is information architecture. Deciding which questions a page must answer, and making sure the answer stands on its own, was the job long before there was a chatbot to test it.

## What I would tell a documentation team

**Say the conclusion in the reader's words.** Clever headings and gradual build-ups work for someone reading from the top. A search lands in the middle.

**Make each section survive alone.** Take any section of your docs and read it without the page around it. If it needs the previous section to make sense, a chatbot will get it wrong.

**Test with real questions before you change any settings.** Fifty questions in a file cost me very little, and they told me when a change helped, when it didn't, and when it quietly made something else worse.

**Check the citations, not only the answers.** Click them.

**Read the "I don't know" replies.** Each one is either a real gap in your content or an answer that your content hides. Both are worth knowing.

## What it still can't do

It can still make mistakes. A job that runs once a day adds new posts, so it can be a day or so behind. And it doesn't notice when two of my pages disagree, which is the problem I wrote about in [Federation Solved Discovery. It Didn't Solve Agreement](/blog/posts/federation-solved-discovery-not-agreement/). I haven't solved that one for my own site either.

You can [see how it works, step by step](https://sulagnasasmal.com/ask-sulagna.html), or open the chat there and ask it something. The chat sends me each question with its answer, your IP address and approximate location, so I can see where my writing falls short. If it says it doesn't have the detail, the gap may well be in my writing.

I write about this in *Docs as Interface*. Leave your email below to get the next post.
