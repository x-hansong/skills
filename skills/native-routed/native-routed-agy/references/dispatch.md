# Dispatch and waiting

All agents are subagents started with `invoke_subagent`. They see none of this conversation: everything they need is in the brief or in files the brief names.

## Starting a subagent

| Parameter | Value |
| --- | --- |
| `TypeName` | `"self"` for write-enabled workers; built-in `"research"` for offline read-only code exploration (no network); or a custom read-only type defined once per session with `define_subagent` (`EnableWriteTools: false`, `EnableSubagentTools: false`) for `reviewer`, `committee`, and read-only web research |
| `Role` | Short 2–5 word title for role and unit, e.g. `Worker: unit B parser`, `Reviewer: diff check` |
| `Model` | The role's resolved tier (`inherit`, `flash_lite`, `flash`, `pro`); omit for `inherit` |
| `Prompt` | The brief. Long briefs go to a file under the notes directory and the prompt points to it |
| `Workspace` | `"share"` for an independent unit that runs in parallel; omit (`"inherit"`) for serial units, reviews, research and the committee |

Start parallel units with several `invoke_subagent` calls in one turn. Every brief forbids spawning nested subagents: all dispatching stays in this session.

A `Workspace: "share"` subagent works in its own shared-repo working copy (similar to a git worktree). Have the worker report its workspace path and branch, and record both in `session.json` before dispatching anything that depends on them. Killing a subagent with `manage_subagents` deletes its shared workspace, so always land or merge its commits first.


## Waiting

Subagents run in the background and wake this session automatically when they finish or send a message. Wait for the notification; don't poll, and don't describe a result before it arrives. While agents run, keep to orchestration work that doesn't depend on them, or tell the user what is running and stop calling tools.

## Follow-ups and stopping

- `send_message(Recipient=<conversationId>, Message=...)` continues a subagent with its context: use it for clarifying questions and missing information.
- `manage_subagents(Action="list" | "kill" | "kill_all")` inspects live subagents or stops a runaway one. Remember that killing a subagent deletes its shared/branched workspace.

Review fixes always go to a fresh worker, never back to the author.

## Read-only agents

Reviewers, researchers and committee members get a brief that says read-only: no edits, no commits, no branch switches, no worktrees. To review a branch, they read it through git (`git diff <baseline>..<branch>`, `git show`) instead of checking it out. After each one finishes, run `git status` in every tree it could reach; any change is a finding to report, and is undone only with the user's agreement.

## Passing methods

Subagents get the test discipline, the review method and the design principles as files: the copies in `~/.native-routed/notes/<topic>/`, passed by path. Never point a subagent at a skill's install path, and never ask it to load a skill the user has to run by hand.

The review method reports two axes, Standards and Spec. Without a ticket, the confirmed requirement and the scope notes are the Spec source.

## Session record

`~/.native-routed/notes/<topic>/session.json` tells `native-watch-agy` which session runs this topic and where its work lives:

```json
{
  "version": 1,
  "host": "antigravity",
  "skill": "native-routed-agy",
  "topic": "<topic>",
  "conversationId": "<this session's Conversation ID>",
  "appDataDir": "<this session's App Data Directory>",
  "repo": "<git rev-parse --show-toplevel>",
  "baseline": "<full SHA>",
  "worktrees": [{ "path": "<absolute path>", "branch": "<branch>" }],
  "status": "running",
  "startedAt": "<ISO time>",
  "updatedAt": "<ISO time>"
}
```

- `conversationId` and `appDataDir` come from this session's runtime context (`Conversation ID` and `App Data Directory`). `native-watch-agy` uses them to read `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` and build `conversation://<conversationId>` links. If either is unavailable, write `null`.
- Update `worktrees` as they are created and removed, and set `status` to `done` or `stopped` at wrap-up.
- Write the whole file to `session.json.tmp`, then rename it over `session.json`.
