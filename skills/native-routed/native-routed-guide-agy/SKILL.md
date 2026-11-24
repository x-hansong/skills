---
name: native-routed-guide-agy
description: "Guide to the native-routed skill set for Antigravity (no Paseo): which of native-routed-agy, native-implement-routed-agy, native-implement-spec-routed-agy or native-watch-agy fits a situation, which model tiers play worker, reviewer and committee and how to change them, and a guided first run. Use when the user asks how to use routed or delegated execution in Antigravity without Paseo, which native-routed skill to pick, or is getting started."
disable-model-invocation: true
license: MIT
compatibility: "Antigravity only. Uses native-routed-setup-agy for its readiness check."
metadata:
  author: x-hansong
---

# Native Routed guide (Antigravity)

Help the user pick and use the right native-routed skill. Reply in the user's language. For a Chinese-speaking user, use the `.zh-CN.md` versions of the references.

Before telling the user what a skill does, read that skill's `SKILL.md`. The summaries here are for orientation only.

## 1. Check readiness first

Load the `native-routed-setup-agy` skill in **check-only** mode (its `check` argument) and show its table. If any row the user's goal needs is not ✅, explain what's missing in one or two sentences and offer `/native-routed-setup-agy` to fix it. Don't walk through a first run on a machine that isn't ready.

## 2. Answer the question

Use [scenarios](references/scenarios.md) ([中文](references/scenarios.zh-CN.md)) to:

- pick the skill for the user's situation;
- explain which models play each role and how to change them;
- answer common questions.

Keep the answer to what the user asked; offer the rest.

## 3. Offer a guided first run

When the user is new, offer a small, safe first run in the current repo: a read-only research task through `native-routed-agy`, for example "explain how <some module> works and where its tests are". Walk through what happens as it happens: model resolution, the notes directory and `session.json`, the worker dispatch, acceptance. Afterwards show where the notes ended up.

Only run it when the user agrees; it starts real subagents that cost tokens.
