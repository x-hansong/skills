# Tech Deck Narrative — Evaluation Suite

Regression suite for [`tech-deck-narrative`](../../skills/writing/tech-deck-narrative/SKILL.md), built on [Promptfoo](https://www.promptfoo.dev/).

[中文说明](README.zh-CN.md)

## What It Tests

`prompts/skill_runner.js` loads the live `SKILL.md` and `references/*.md` directly from `skills/writing/tech-deck-narrative/`, testing every rule update with zero prompt drift.

Each case in [`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) feeds a desensitized **multi-slide deck slice** (`raw_deck`) alongside a human-verified **Gold After** structural reference (`human_gold_after`) through two assertion layers:

1. **Deterministic Cross-Slide Guard (`assertions/deck_guard.js`):** Parses slide-anchored rows in the 4-column Markdown replan table and reconstructs post-edit per-slide state:
   - **Spoiler elimination (`forbidden_on_slides`):** Verifies premature 2.0 solution names, outcome badges, and grand-finale business numbers are removed from designated early/sub-module slides (`S03`, `S05`, `S10`, `S15`, `S17`) and collided parent TOC headers (`S08`);
   - **1:1 hierarchy lock (`must_appear_on_slides`):** Verifies overview/thinking boxes lock character-for-character onto downstream sub-module titles or 3-layer diagrams;
   - **Payoff & placeholder conservation (`must_survive_on_slides`, `must_keep_tokens`):** Verifies relocated achievements land intact on chapter-finale slides (`S13`, `S18`), compact 1–2 slide chapters retain and enrich their payoff metrics (`S20`, `S21`), and unfilled placeholders (`[待填]`, `[待订正]`) survive verbatim;
   - **Speaker Notes sync & boundary exemptions (`expect_notes_sync`, `expect_keep_as_is`):** Verifies verbal transitions drop matching spoilers and already-clean arcs or opening macro scale stakes short-circuit as `Keep as-is`.
2. **LLM Rubric (`llm-rubric`):** Compares the structural replan against `human_gold_after` for chronological clarity, local-vs-finale metric scoping, and actionable trade-offs.

## Usage

```bash
# Default run (uses PROMPTFOO_MODEL, or falls back to OPENAI_API_KEY / GEMINI_API_KEY)
./evals/tech-deck-narrative/run-eval.sh

# Override target and judge models explicitly
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-deck-narrative/run-eval.sh

# Run a single test case by description filter
./evals/tech-deck-narrative/run-eval.sh --filter-pattern "06"

# Open interactive side-by-side comparison UI
npx promptfoo@latest view
```
