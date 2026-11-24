# Model resolution

Each role runs on a model tier that `invoke_subagent` accepts in its `Model` parameter: `inherit`, `flash_lite`, `flash`, or `pro`. Antigravity resolves each tier dynamically on the backend and has no separate `effort` parameter on `invoke_subagent`.

## Sources, first match wins

1. Arguments: `--worker <tier>`, `--reviewer <tier>` (remove them from the task text).
2. The `agy:` section of `~/.native-routed/config.yaml`, written by `native-routed-setup-agy`.
3. Defaults:

| Role | Default | Why |
| --- | --- | --- |
| `worker` | `inherit` | Inherits this session's selected model |
| `reviewer` | `pro` | Reviews and diagnosis always run on the strong tier |
| `committee` | `pro` and `pro` | Two independent read-only `pro` subagents with contrasting briefs (root-cause vs challenge approach); `invoke_subagent` exposes only one strong tier, so cross-vendor diagnosis requires `paseo-routed` |

## Values

A role is one of `inherit`, `flash_lite`, `flash`, or `pro`. `committee` is a list of two or more of these.

- `inherit` means omitting `Model`, so the subagent runs on this session's model.
- `committee` has two or more entries, one member per entry, so its length sets how many members run.


## Config file

```yaml
version: 1
agy:
  worker: inherit        # optional: inherit | flash_lite | flash | pro
  reviewer: pro
  committee: [pro, pro]  # two or more entries
cc:
  # written by native-routed-setup-cc; this skill ignores it
```

- A missing file or a missing `agy:` section means the defaults apply.
- A file that doesn't parse, or `version` other than `1`: stop and tell the user the path and the error. Suggest `native-routed-setup-agy check`.
- A tier `invoke_subagent` doesn't accept (must be `inherit`, `flash_lite`, `flash`, or `pro`), or a `committee` with fewer than two entries: stop and name the bad key. Don't substitute another value.

## Model rejected mid-run

A value that passed these checks can still fail when a subagent starts, for example when the model is withdrawn or over quota. Then fall back in this order, skipping any value that already failed in this run:

1. the role's default from the table above, when it differs from the failed value;
2. `inherit`.

Never fall back silently. Record each fallback (role, configured value, value used, the error) in `scope.md` and list it in the final report. When the reviewer falls back to the worker's model, say that the review is no longer independent.

## Record

Write each role's resolved tier, and where it came from (argument, config or default), to the run's `scope.md`.
