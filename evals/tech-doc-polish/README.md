# Tech Doc Polish Evaluation Suite

Regression suite for [`tech-doc-polish`](../../skills/writing/tech-doc-polish/SKILL.md), built on [Promptfoo](https://www.promptfoo.dev/).

[中文说明](README.zh-CN.md)

## What it tests

`prompts/skill_runner.js` loads the live `SKILL.md` and `references/*.md` directly from `skills/writing/tech-doc-polish/`, so edits to the skill take effect immediately without prompt drift.

Each case in [`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) pairs desensitized **Before** engineering prose or YAML decision cards (`raw_copy`) with a human-verified **Gold After** target (`human_gold_after`) across two assertion layers:

1. **Deterministic guard (`assertions/doc_guard.js`):** Parses the 4-column Markdown comparison table and contract-relocation section to check:
   - Banned AI buzzwords, vague evaluation verbs, absolute overclaims, bare pitch-surface identifiers, and telegraphic contractions (`赋能`, `拉满`, `全链路`, `彻底消灭`, `防盲撤`, `走专具`, `样张`, `→N12`, `pivotal`, `delves`) are eliminated from reader-facing rewrites.
   - Exact error codes and `snake_case` fields removed from pitch copy survive in the **Relocated to Contract** block (`must_relocate_to_contract`).
   - Quantitative metrics, sample bounds, and unfilled placeholders (`[待填]`, `[TBD]`) survive verbatim.
   - `"不是…而是…"` / `"not X, but Y"` rhetorical density stays at or below `1` per decision node or section.
   - Blog or chat humanizer overcorrections (`～`, `哈哈`, `说实话我也`) and internal rubric label leaks (`PITCH_JARGON`, `AI_SLOP`, `Contrast Atlas`) are rejected.
   - Clean engineering specs, single genuine contrasts, literal domain terms (`端到端评测`, `闭环反馈控制`), and Tier-3 contract sections short-circuit cleanly as `Keep as-is`.
2. **LLM rubric (`llm-rubric`):** Compares candidate rewrites against `human_gold_after` for cold-reviewer 3-second clarity, senior-architect register calibration, and factual fidelity.

## Usage

```bash
# Default run (uses PROMPTFOO_MODEL, or falls back to OPENAI_API_KEY / GEMINI_API_KEY)
./evals/tech-doc-polish/run-eval.sh

# Override target and judge models explicitly
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-doc-polish/run-eval.sh

# Run a single test case by description filter
./evals/tech-doc-polish/run-eval.sh --filter-pattern "05"

# Open interactive side-by-side comparison UI
npx promptfoo@latest view
```
