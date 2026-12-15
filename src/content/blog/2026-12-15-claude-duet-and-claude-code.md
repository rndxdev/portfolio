---
title: "Claude Duet Is Out of Sync With the Rest of Claude"
date: 2026-12-15
description: "Claude Duet told me it couldn't open claude.ai links, and that the Claude Chrome extension couldn't either. So I tried it myself. The extension did everything. Duet doesn't seem to know what its own siblings can do."
takeaways:
  - "Duet told me it can't open claude.ai links, and that Claude in Chrome can't either. Claude in Chrome did it without a problem."
  - "An agent that underestimates its own tools is worse than one that just tries. It sends you off doing work it could have handed off."
  - "Duet, Claude Code and Claude in Chrome feel like separate products that don't know about each other yet."
  - "Until Duet catches up, Claude Code in the terminal and Claude in Chrome are where my real work gets done."
tags: ["AI", "Claude", "agents", "opinion"]
published: true
---

I've been using **Claude Duet**, Anthropic's new AI agent for work, and something keeps bugging me: **Duet doesn't seem to know what the rest of Claude can do.**

Here's the moment it clicked for me.

## "I can't do that"

I asked Duet to open a claude.ai link. It told me it **can't open claude.ai links.** Fine. So I asked about the obvious workaround: the Claude extension for Chrome, which can browse and click around websites for you.

Duet told me **the Chrome extension can't do it either.**

So I tried it myself.

**Claude in Chrome did everything.** It opened the link, did the work, and even recorded a video of the whole thing while it was at it.

Same company. Same Claude. One part of it confidently telling me something was impossible, while another part just did it.

## Why this matters more than it sounds

On its own, "Duet can't open a link" is a small limitation. Every tool has limits. That's not the problem.

The problem is that **Duet was wrong about what another Claude tool could do**, and it said so with confidence. That's worse than a limitation, because:

- **It sends you in the wrong direction.** If I'd believed it, I would have done the task by hand.
- **It undermines the whole idea of Duet.** The point of a work agent is to know what to hand off, and to whom. If it doesn't know what its own siblings can do, it can't delegate well.
- **It erodes trust.** Once an agent tells you something false about its own ecosystem, you start double-checking everything else it says.

## What Claude Duet is supposed to be

If you haven't seen it: [Claude Duet](https://claude.com/product/claude-duet) is a different kind of Claude. Instead of waiting for you, **it messages you first**: a brief in the morning, prep for your meetings, things you might have missed, and first drafts of work you hand it.

It [dropped its waitlist](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/) on December 10 and shares the same subscription and usage limits as Claude and Claude Code.

That's what makes this frustrating. Duet is meant to be the manager that sits on top of everything else. A manager has to know what the team can do.

## Duet feels out of sync with everything else

This wasn't the only time I've felt it. Getting Duet to work with **Claude Code** took more digging than it should have, too. The access setting, the `/remote-control` command in each session, and the permissions all live in different places, and Claude Code's own docs [barely mention Duet](https://vanja.io/claude-duet/).

Put those together and a pattern shows up. Right now there are three Claudes that each feel great on their own:

- **Claude Code** in the terminal does real technical work on my machine.
- **Claude in Chrome** handles anything in the browser, apparently including claude.ai links.
- **Claude Duet** runs my day and wants to delegate.

But they don't feel like they know about each other yet. Duet is the one that most needs to, and it's the one that seems most out of date.

## What I'd want fixed

1. **Duet should know what the other Claude tools can actually do**, and stay up to date as they change.
2. **When it can't do something, it should hand it off** to the tool that can, instead of saying no.
3. **"I'm not sure" beats "that's impossible."** If Duet doesn't know, it should say so, or just try.

## Where I land

I'm still bullish on Duet. A proactive agent that runs your day and hands work off to the right tool is exactly where this is all heading. I said as much in my [Skydive article](/articles/skydive-and-the-2030-workday): the average workday is about to change fast.

But right now Duet is the newest member of the family, and it shows. Until it catches up, I'm doing my real work in Claude Code in the terminal and Claude in Chrome, and double-checking whenever Duet tells me something can't be done.

**Have you seen this too?** I'd genuinely like to know if Duet has told you something was impossible that another Claude tool handled fine. Tell me on [X (@rndx_dev)](https://x.com/rndx_dev).
