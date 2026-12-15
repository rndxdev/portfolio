---
title: "Claude Duet Is Impressive. Connecting It to Claude Code Shouldn't Be This Hard."
date: 2026-12-15
description: "I've been using Anthropic's Claude Duet, and I like it. But getting it to work with Claude Code took more digging than it should have, so I'm still in the terminal."
takeaways:
  - "Claude Duet is a proactive AI agent: it messages you first with briefs, meeting prep and drafts."
  - "Duet can start and message Claude Code sessions, but the setup is spread across settings, slash commands and permissions."
  - "Claude Code's own docs barely mention Duet. Most of what I learned came from blog posts."
  - "Until the connection feels effortless, Claude Code in the terminal is still where my real work gets done."
tags: ["AI", "Claude", "agents", "opinion"]
published: true
---

I've been using **Claude Duet**, Anthropic's new AI agent for work, and I want to like it more than I do right now. Not because Duet is bad. It's genuinely impressive. It's because the one thing I wanted most from it, working hand in hand with Claude Code, was way harder to set up than it should be.

So for now, I'm still doing my real work in the terminal.

## What Claude Duet is

If you haven't seen it yet: [Claude Duet](https://claude.com/product/claude-duet) is a different kind of Claude. Instead of waiting for you to type something, **it messages you first**. It sends you a brief in the morning, preps you for meetings, catches things you might have missed, and starts first drafts of work you hand it, all in one continuous thread.

It launched as a research preview in October and, as of December 10, has [dropped its waitlist](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/). It's on iOS, Android, Mac and the web for paid Claude plans, and it shares the same usage limits as Claude and Claude Code.

That last part matters. Same subscription, same limits. It feels like Duet and Claude Code should be two halves of the same thing.

## The dream setup

Here's what I wanted:

1. Duet notices something that needs doing (a bug report in my email, a client request, a task I forgot).
2. Duet hands it to **Claude Code**, which actually does the technical work on my machine.
3. Claude Code reports back, and Duet keeps me in the loop.

An assistant that manages the work, plus an agent that does the work. That's the future everyone keeps promising, and Anthropic owns both pieces.

## The reality

The good news is this is officially possible now. According to [a write-up of the latest Claude Code release](https://dev.classmethod.jp/en/articles/20261211-cc-updates-v2-1-345/), Duet can start Claude Code sessions and send messages to ones that are already running, in the cloud or on your own computer.

The bad news is how much assembly is required:

- **You have to turn on access in Claude's settings** so Duet is allowed to work with your Claude Code sessions.
- **You have to open up each local session** with Claude Code's Remote Control (the `/remote-control` command) before Duet can reach it.
- **You have to sort out permissions** for what Duet can send without asking you every time.

None of those steps is hard on its own. The problem is they live in three different places, and nothing walks you through them as one flow.

And the documentation doesn't help much. As [one write-up pointed out](https://vanja.io/claude-duet/), Claude Code's own docs and changelog barely mention Duet at all. Almost everything I figured out came from blog posts and other people's notes, not from one clear official guide.

When the setup for your flagship agent depends on community blog posts, something's off.

## Why I'm still in the terminal

Claude Code in the terminal just works. I open it in a project, tell it what I need, and it does it. No settings pages, no wondering whether two apps can see each other.

Duet adds a layer on top of that, and right now that layer costs more effort than it saves me. For a quick bug fix or a client task, it's faster to open a terminal and ask Claude Code directly than to make sure the bridge between Duet and Code is wired up.

That will change. But it hasn't yet.

## What would fix it

If anyone at Anthropic is reading, here's my wishlist:

1. **One "Connect Claude Code" button in Duet** that handles the access, the session and the permissions in one go.
2. **One official page** that explains exactly how Duet and Claude Code work together, linked from both products.
3. **Let Duet see what the session actually did**, not just whether it answered, so the handoff feels like a real teammate reporting back.

## Where I land

I'm bullish on Duet. A proactive agent that runs your day and hands technical work off to a coding agent is exactly where this is all heading, and I said as much in my [Skydive article](/articles/skydive-and-the-2030-workday): the average workday is about to change fast.

But "possible" and "effortless" are two very different things. Right now Duet plus Claude Code is possible. When it's effortless, I'll move in. Until then, you'll find me in the terminal.

Are you using Duet with Claude Code? I'd genuinely like to know if you've found a smoother setup. Tell me on [X (@rndx_dev)](https://x.com/rndx_dev).
