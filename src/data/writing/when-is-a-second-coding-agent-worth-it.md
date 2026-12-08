---
title: When is a second coding agent worth it?
description: A practical test for splitting coding work between agents, with two examples from SubKeep.
preview: Split work when each agent can finish without waiting for the other.
publishedAt: 2026-12-08
topics:
  - AI-assisted engineering
  - Code review
path: /writing/when-is-a-second-coding-agent-worth-it/
canonicalUrl: https://skorudzhiev.github.io/writing/when-is-a-second-coding-agent-worth-it/
relatedWork: subkeep
featured: false
external: false
---

Before I give a coding task to two agents, I ask: **If agent A changes its mind halfway through, does agent B’s work become wrong?** If the answer is yes, I usually give the whole change to one agent or do it in sequence.

## When I’d split the work

Take [SubKeep](https://www.subkeep.fyi/), my browser extension for organising Google Keep. One agent could improve the wording of an empty sidebar while another adds a test for importing a saved label tree. The first can change its wording without affecting the import test. Each task has a separate owner and a clear way to check the result.

## When I’d keep one owner

I wouldn’t give one agent the Free-plan rules and another the sidebar behaviour if both are part of the same change. If the first agent changes what counts as an active label, the second may be implementing yesterday’s rules. Both branches can pass their own tests and still show the wrong labels after a reload.

I’d give one agent the full change, then use a second as a reviewer. I’d ask it to check one concrete flow: choose a different active label, reload, and confirm the sidebar still reflects that choice.

## What I check before splitting

- Can both agents finish without waiting for a decision from the other?
- Can I name the files or behaviour each agent owns and say what passes?
- Do I have time to check the combined result, not just the two diffs?

Separate worktrees keep parallel edits apart. They don’t tell you whether the changes work together. That’s what the final test and a walk through the user flow are for.

Further reading: Anthropic’s [Building effective agents](https://www.anthropic.com/research/building-effective-agents) explains why it’s worth starting with the simplest workflow that works.
