# Scenarios

## Which skill

| You have | Use | What happens |
| --- | --- | --- |
| A task, question or rough idea; no plan yet | `/native-routed-agy <task>` | This session designs the plan from the worker's exploration, then dispatches implementation and review |
| An agreed plan, a spec file, or one ticket | `/native-implement-routed-agy <plan or ticket>` | Tests first, review, commits, with the worker implementing and the read-only reviewer reviewing |
| A spec split into tickets with blocking edges | `/native-implement-spec-routed-agy <spec>` | Works the ready frontier in parallel shared workspaces, merges onto one integration branch, reviews once at the end |
| Several routed sessions running and you lose track of them | `/native-watch-agy start` | A `schedule` cron patrols registered runs read-only, reports changes, rebuilds each pending decision's background and links to the session to reply. `/native-watch-agy stop` ends it |
| Want other model tiers, or something stopped working | `/native-routed-setup-agy` | Detects, suggests tiers, writes after you confirm, re-checks. `/native-routed-setup-agy check` only reports |

A typical path for a feature: grill or discuss the idea → `to-spec` → `to-tickets` → `/native-implement-spec-routed-agy`. For a single change: agree on the plan in conversation → `/native-implement-routed-agy`.

## Roles

- **This session** designs and orchestrates. It never explores, researches or implements the task itself, and never hands the design to another agent.
- **worker** explores, researches, implements, merges and fixes review findings.
- **reviewer** reviews read-only and diagnoses hard failures. It never reviews work it wrote. It runs in five cases only: an implementation commit about to be delivered, a brief's pre-flight (literal values, data assumptions, CLI commands), a changed skill that performs writes, a failure that happened twice, and a conclusion you or two reports dispute or ask it to check. Exploration and research reports are accepted by this session from their evidence; ask for a check when you want one.
- **committee**: read-only subagents called when the same failure happens twice, one per entry in the `committee` list (two by default); they alternate between digging for the root cause and challenging the approach.

All of them are subagents started with Antigravity's `invoke_subagent` (with `define_subagent` enforcing read-only tools for reviewers and committee members).

## Models

| Role | Default | Change it |
| --- | --- | --- |
| worker | `inherit` (this session's model) | `agy.worker` in the config, or `--worker <tier>` |
| reviewer | `pro` | `agy.reviewer`, or `--reviewer <tier>` |
| committee | `pro` and `pro` | `agy.committee` |

The config is `~/.native-routed/config.yaml`, written by `/native-routed-setup-agy`. Values are the tiers `invoke_subagent` accepts (`inherit`, `flash_lite`, `flash`, `pro`); Antigravity resolves each tier dynamically and has no separate `effort` parameter. `inherit` omits `Model`, so the subagent uses this session's model. If a configured tier fails mid-run, the run falls back in a fixed order and lists the fallback in its report.

## Common questions

**How is this different from paseo-routed?** No Paseo daemon, profiles or rosters: roles are Antigravity subagents, and tiers come from one small config (or defaults). In exchange, subagents end with this session and `invoke_subagent` only exposes model tiers (`inherit`, `flash_lite`, `flash`, `pro`), not cross-vendor models.

**Where do notes go?** `~/.native-routed/notes/<topic>/`, outside the repo, so every subagent can read them and they never get committed. `session.json` there lets `native-watch-agy` find the run.

**Can the reviewer write files?** No — reviewers and committee members run as custom read-only subagents (`EnableWriteTools: false`), and the orchestrator still checks `git status` after every review.

**A run stopped halfway.** Say "continue". Subagents don't survive a restart, so the orchestrator reads the notes and checks each worktree's `git log` and `git status`, then re-dispatches what's unfinished.

**The same failure keeps happening.** On its second occurrence the orchestrator calls the committee for an independent root-cause analysis instead of retrying.

**Can the watch send my answers to other sessions?** Not directly — Antigravity has no cross-session peer relay tool for independent top-level conversations. `native-watch-agy` is a read-only patrol: it gives you a `conversation://` link and a ready-to-paste answer block so you can reply in the target session.
