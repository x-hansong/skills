# Tech Slide Diagram — Evaluation Suite

Regression suite for [`tech-slide-diagram`](../../skills/writing/tech-slide-diagram/SKILL.md), built on [Promptfoo](https://www.promptfoo.dev/).

[中文说明](README.zh-CN.md)

## What It Tests

`prompts/skill_runner.js` loads the live `SKILL.md` and `references/*.md` (`archetypes-and-micro-artifacts.md`, `composite-diagrams.md`, `contrast-atlas.md`, plus `svg-and-canvas-recipes.md` for SVG/pixel-bounded cases) directly from `skills/writing/tech-slide-diagram/`, testing every rule update with zero prompt drift.

All 23 cases in [`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) use domain-neutral fictional systems (`ShopMate`, `DevPilot`, `DocHub`) and pass through two assertion layers:
1. **Deterministic Diagram Guard (`assertions/diagram_guard.js`):** Verifies 4-column blueprint structure, diagram-to-card/notes prose offloading, quantitative/placeholder conservation, `Keep as-is` boundary short-circuiting, and zero leakage of internal codes (`A1..A6`, `M1..M7`, `Check 1..6`, or reference filenames).
2. **LLM Rubric (`llm-rubric`):** Evaluates relationship selection, combined-view alignment, spatial archetype fit, and purified micro-artifacts.

## Run

1. Offline deterministic unit tests (runs in `scripts/check.sh`, no API key required):

```bash
./scripts/test-tech-slide-diagram.sh
```

2. Full LLM regression suite via Promptfoo:

```bash
OPENAI_API_KEY=... ./evals/tech-slide-diagram/run-eval.sh
# or override model explicitly:
PROMPTFOO_MODEL="openai:chat:gpt-4.1" ./evals/tech-slide-diagram/run-eval.sh
```
