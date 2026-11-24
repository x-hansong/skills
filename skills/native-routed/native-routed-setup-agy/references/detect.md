# Detection

Run these read-only checks in order. When a prerequisite fails, mark the checks that depend on it ❌ "blocked by <check>" instead of running them.

| # | Check | How | ✅ when |
| --- | --- | --- | --- |
| 1 | Git | `git --version` | Found |
| 2 | Subagent tools | `invoke_subagent`, `define_subagent`, `send_message`, `manage_subagents` in this session's tools, and the `Model` enum values | All present and `Model` accepts `inherit`, `flash_lite`, `flash`, `pro` |
| 3 | Watch tools | `schedule`, `manage_task` in this session's tools | Both present. Missing ones are ⚠️: only `native-watch-agy` needs them |
| 4 | Config | Read `~/.native-routed/config.yaml` | Missing is ✅ "defaults apply". Otherwise it parses, `version` is `1`, and the `agy:` section, when present, has only `worker`, `reviewer`, `committee`. ❌ when it doesn't parse |
| 5 | Config values | Each value in `agy:` against check 2 | Every value is `inherit`, `flash_lite`, `flash`, or `pro`, and `committee` has two or more entries. Each bad value is a problem |
| 6 | Notes directory | `~/.native-routed/notes/` | Exists and is writable, or doesn't exist yet (⚠️, created on write) |
| 7 | Skills | See below | All present for Antigravity |

## Skills check

| Skill | Needed by | Install |
| --- | --- | --- |
| `native-routed-agy`, `native-implement-routed-agy`, `native-implement-spec-routed-agy`, `native-watch-agy`, `native-routed-guide-agy` | this skill set | `npx skills add x-hansong/skills --skill <name>` |

A skill counts as present when it is in this session's available-skills list, or when `<skill>/SKILL.md` exists in Antigravity's global or project skill directory (`~/.gemini/config/skills/`, `.agents/skills/`).
