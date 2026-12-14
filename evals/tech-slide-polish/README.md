# Tech Slide Polish — Evaluation Suite

Regression suite for [`tech-slide-polish`](../../skills/writing/tech-slide-polish/SKILL.md), built on [Promptfoo](https://www.promptfoo.dev/).

[中文说明](README.zh-CN.md)

## What It Tests

`prompts/skill_runner.js` loads the live `SKILL.md` and `references/*.md` directly from `skills/writing/tech-slide-polish/`, so every edit to the skill is tested immediately with zero prompt drift.

Each test case in [`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) carries desensitized **Before** slide copy (`raw_copy`) alongside a human-verified **Gold After** reference (`human_gold_after`) and runs two assertion layers:

1. **Deterministic Guard (`assertions/slide_guard.js`):** Parses the 4-column Markdown comparison table to inspect only the proposed rewrite + Speaker Notes:
   - Verifies banned contractions, consulting wrappers, and slide meta-labels (`易冲突`, `仅能`, `人工改码评测`, `三步法`, `样张`, `→P10`, etc.) are eliminated;
   - Verifies quantitative metrics and unfilled placeholders (`[待填]`, `[待订正]`) survive verbatim.
   - Checks that evidence marked `must_appear_in_after` is present in the proposed on-slide copy. A mention only in the critique or notes does not count.
   - Verifies narrow card line-width budgets (`max_line_chars`) and Speaker Notes offloading (`expect_notes_offload`);
   - Verifies **clean engineering prose** boundary cases (`expect_keep_as_is`) are left alone rather than over-edited.
2. **LLM Rubric (`llm-rubric`):** Compares the candidate output against `human_gold_after` for spoken naturalness, cold-panelist clarity, and structural trade-off quality.

## Usage

```bash
# Default run (uses PROMPTFOO_MODEL, or falls back to OPENAI_API_KEY / GEMINI_API_KEY)
./evals/tech-slide-polish/run-eval.sh

# Override target and judge models explicitly
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-slide-polish/run-eval.sh

# Run a single test case by description filter
./evals/tech-slide-polish/run-eval.sh --filter-pattern "08"

# Open interactive side-by-side comparison UI (Before vs. Output vs. Gold After)
npx promptfoo@latest view
```
