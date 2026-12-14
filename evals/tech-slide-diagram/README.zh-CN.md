# Tech Slide Diagram — 回归评测集

[`tech-slide-diagram`](../../skills/writing/tech-slide-diagram/SKILL.md) 的回归基准集，基于 [Promptfoo](https://www.promptfoo.dev/) 构建。

[English](README.md)

## 评测范围

`prompts/skill_runner.js` 直接从 `skills/writing/tech-slide-diagram/` 加载最新 `SKILL.md` 与 `references/*.md`（`archetypes-and-micro-artifacts.md`、`composite-diagrams.md`、`contrast-atlas.md`，以及在画布/SVG 场景按需加载 `svg-and-canvas-recipes.md`），保证规则修改与评测零漂移。

[`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) 中的 23 道评测样本均采用完全脱敏的虚构系统（`ShopMate`、`DevPilot`、`DocHub`），通过两层断言校验：
1. **确定性构图门禁（`assertions/diagram_guard.js`）**：校验四列重构蓝图表结构、图内说明文字向伴随卡片/演讲者备注的下沉、指标与占位符守恒、干净图表的 `保持原样（Keep as-is）` 短路保护，以及零内部代号泄漏（拦截 `A1..A6`、`M1..M7`、`Check 1..6` 及参考文件名）。
2. **大模型准则评审（`llm-rubric`）**：评估核心关系选择、双视图对齐连接、六大空间母型匹配度与具象微缩样张提纯效果。

## 运行方式

1. 离线确定性单元测试（已接入 `scripts/check.sh`，无需 API Key）：

```bash
./scripts/test-tech-slide-diagram.sh
```

2. 完整大模型回归评测（Promptfoo）：

```bash
OPENAI_API_KEY=... ./evals/tech-slide-diagram/run-eval.sh
# 或显式指定评测模型：
PROMPTFOO_MODEL="openai:chat:gpt-4.1" ./evals/tech-slide-diagram/run-eval.sh
```
