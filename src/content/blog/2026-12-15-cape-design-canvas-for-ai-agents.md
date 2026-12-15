---
title: "Cape Gives Your AI Agents a Design Canvas, and It's Free"
date: 2026-12-15
description: "Junior García and the HeroUI team just shipped Cape: a native Mac canvas where Claude, Cursor or Codex design in real HTML and CSS while you watch."
takeaways:
  - "Cape lets you ask Claude, Cursor or Codex for a design and watch it appear live on a canvas."
  - "The designs are real HTML and CSS, so there's nothing to translate when it's time to build."
  - "Pin a comment on the canvas and your agent answers it. That's design feedback without the back-and-forth."
  - "The best AI tools don't replace your workflow. They give your agents a place to work inside it."
tags: ["AI", "design", "tools", "agents"]
published: true
---

**Credit where it's due:** Cape was built by [Junior García (@jrgarciadev)](https://x.com/jrgarciadev) and the team behind [HeroUI](https://heroui.com), the open-source React component library many of you have probably used under its old name, NextUI. Here's [Junior's launch post](https://x.com/jrgarciadev/status/2131004401707778523):

> Introducing Cape, the fastest design canvas for your agents 🦸
>
> Native macOS, written in Rust, 27 MB
>
> Ask Claude, Cursor or Codex for a design and watch it appear live

That one stopped my scroll, so here's why I think it's worth your attention.

## What Cape is

[Cape](https://cape.so) is a design canvas that your AI coding agent can draw on. You keep using Claude Code, Cursor or Codex the way you already do, and when you ask for a design, it shows up on Cape's canvas in real time.

From Junior's post and the [Cape site](https://cape.so):

- **It's real HTML and CSS.** Every frame on the canvas is an actual web page, not a picture of one. In Junior's words, it's "ready to become code."
- **You can comment, and the agent answers.** Pin a comment on part of a design and your agent picks it up and responds.
- **It connects through MCP.** MCP is the standard way AI agents plug into other tools. Cape runs a small server on your Mac, and your agent connects to it.
- **Your designs stay on your Mac.** They're saved as files in a Cape folder. Syncing is opt-in.
- **It's tiny and fast.** It's a native Mac app written in Rust, and the download is about 27 MB.
- **It's free, with no account needed.** There's an optional Cape Pro plan ($10 a month) for syncing across Macs and team features.

It's in **beta** right now and requires **macOS 26 or later**, so expect it to move quickly.

## Why this matters

The usual design process has a translation problem. Someone designs a screen in a design tool, someone else rebuilds it in code, and a lot gets lost between the two. AI agents made the coding part faster, but they've mostly been designing blind: you describe what you want in a chat, the agent writes code, and you check the result somewhere else.

Cape closes that loop. The agent designs where you can see it, the design is already code, and your feedback goes straight back to the agent as a comment on the canvas. That's a much tighter loop than copying screenshots into a chat.

## What it means for businesses

You don't have to be a designer or a developer to see the value here:

- **Faster first drafts.** A landing page, a pricing table or an onboarding screen can go from idea to something clickable in minutes.
- **Less lost in handoff.** When the design is already HTML and CSS, there's no step where someone redraws it.
- **Clearer feedback.** Pointing at the exact spot on the canvas beats a paragraph of "make the second button a bit bigger."
- **Your work stays private.** Designs living on your own machine is a big deal if you're working on client projects or anything unreleased.

## The bigger trend

This is the pattern I keep seeing across AI tools: the most useful ones don't try to replace how you work. They give your agents a proper place to work inside your existing setup. Skydive does it for your whole computer. Cape does it for design.

I'll be digging into tools like this as they land. If you try Cape, I'd love to hear what you think.

## Go show some love

If this looks useful, go [follow Junior on X](https://x.com/jrgarciadev), check out [HeroUI](https://heroui.com), and [download Cape](https://cape.so) to try it yourself. Builders shipping free tools this good deserve the support.

And follow me on [X (@rndx_dev)](https://x.com/rndx_dev) for more AI tools that actually save time.
