---
name: native-routed-setup-agy
description: "Set up, or health-check, what the native-routed Antigravity skills need: the agy section of ~/.native-routed/config.yaml (which model tier plays worker, reviewer and committee), the notes directory, the host tools the skills use, and the skills they depend on. Detects what exists, suggests defaults, writes only after confirmation, and re-checks. Safe to rerun; rerunning is the health check."
argument-hint: "[check | <role>=<tier> ...]"
disable-model-invocation: true
license: MIT
compatibility: "Antigravity only, on macOS or Linux. No Paseo needed."
metadata:
  author: x-hansong
---

# Setup Native Routed (Antigravity)

Get this machine ready for `native-routed-agy`, `native-implement-routed-agy`, `native-implement-spec-routed-agy` and `native-watch-agy`, or check that it still is. Reply in the user's language.

The routed skills run without a config: they fall back to the tier defaults (`worker: inherit`, `reviewer: pro`, `committee: [pro, pro]`). This skill writes an `agy:` section when the user wants different tiers, and checks everything else either way.

Explore read-only, present what you found, propose a plan, confirm with the user, then write and re-check.

- `check`: stop after the report, and write nothing.
- `<role>=<tier>` arguments (`worker=flash`, `reviewer=pro`, `committee=pro,pro`): skip the suggestions and plan exactly these changes; still confirm before writing.

## 1. Detect (read-only)

Run every check in [detection](references/detect.md) and keep the raw results. Don't install, create or edit anything in this step.

## 2. Report

Show one table, one row per check: ✅ ready, ⚠️ partial, ❌ missing, with the evidence in a few words. Then summarise in one line, for example "6 of 7 ready, 1 partial".

If everything is ✅ and the user asked for nothing else, say so and stop. That is the health-check result.

## 3. Plan

For every ⚠️ and ❌, and for any role the user wants changed, propose the smallest change that fixes it: the exact command, or the file and its new content as a diff.

- **Model tiers.** Suggest one tier per role from the values `invoke_subagent` accepts (`inherit`, `flash_lite`, `flash`, `pro`), with one sentence of reasoning each:
  - `worker`: `inherit` (or `flash` if the user wants faster, cheaper implementation runs);
  - `reviewer`: `pro`, so reviews and diagnosis always run on the strong tier;
  - `committee`: `[pro, pro]`; `invoke_subagent` exposes only one strong tier, so independence comes from separate clean contexts and contrasting briefs.

- **Fill gaps only.** Never remove an existing key. Changing an existing value needs its own line in the plan with the old and new value. Leave the `cc:`, `codex:` and any other sections untouched.
- **Skills.** Missing skills are installed into Antigravity's global (`~/.gemini/config/skills/`) or project (`.agents/skills/`) skills directory, or via `npx skills add x-hansong/skills --skill <name>`; ask once for scope.

Show the whole plan, then ask the user to confirm or edit it. Don't write until they confirm.

## 4. Write

Apply the confirmed plan in this order, stopping at the first failure and reporting it:

1. **Back up** `~/.native-routed/config.yaml`, when it exists, to `config.yaml.bak-<timestamp>` in the same directory.
2. **Config:** write the new file to `config.yaml.tmp`, then rename it over `config.yaml`. The shape is in [config example](references/config.example.yaml). A new file gets `version: 1`.
3. **Notes directory:** create `~/.native-routed/notes/` if missing.
4. **Skills:** run the confirmed install commands.

## 5. Re-check

Run the detection again and show the new table next to the old one. Everything the plan covered must now be ✅. Parse the written config back and compare it with the plan; if anything differs or a check isn't ✅, say so plainly with the evidence and show how to restore the backup. Don't report success.

End with one line on how to override a tier for a single run (`--worker flash` or `--reviewer pro`), then point to `native-routed-guide-agy` for a first run.
