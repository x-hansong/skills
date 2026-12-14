# Tech Deck Narrative — 跨页叙事与禁剧透回归评测集

[`tech-deck-narrative`](../../skills/writing/tech-deck-narrative/SKILL.md) 的多页结构自动化回归评测工程，基于 [Promptfoo](https://www.promptfoo.dev/) 构建。

[English](README.md)

## 评测机制

`prompts/skill_runner.js` 在运行时直接读取 [`skills/writing/tech-deck-narrative/`](../../skills/writing/tech-deck-narrative/) 下的真实 `SKILL.md` 与 `references/*.md` 组装上下文，修改技能文档后无需维护第二份测试提示词即可直接回归。

[`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) 中的每道脱敏多页切片题均保留**修改前连续页面与备注（`raw_deck`）**及**人工确认标杆重排方案（`human_gold_after`）**，通过双层断言检验：

1. **跨页状态确定性门禁（`assertions/deck_guard.js`）**：按页码定位符解析 4 列改稿对照表并还原改后每页有效状态：
   - **前序剧透清零（`forbidden_on_slides`）**：校验开篇职责页提前泄露 2.0 解法名、思考页挂终局结果胶囊、分项页越级报全章业务总账、目录父子概念撞名及未来规划撞车原句在目标前序页中彻底清零；
   - **总分 1:1 咬合（`must_appear_on_slides`）**：校验总起页 `①/②/③` 子模块名与下游分项页标题（或两页紧凑章的三层架构图）一字不差对齐；
   - **终局战果与占位符守恒（`must_survive_on_slides`、`must_keep_tokens`）**：校验从前序页挪走的大盘总账在总收页完整保留、无独立总收页的 1–2 页紧凑章节不误删收口指标，且 `[待填]`、`[待订正]` 占位符零丢失；
   - **口播同步与健康样本免改保护（`expect_notes_sync`、`expect_keep_as_is`）**：校验口播过渡句同步去剧透，且原本健康的总—分—总章节与合法开篇宏观规模直接短路免改。
2. **黄金标杆对照裁判（`llm-rubric`）**：对照 `human_gold_after` 评估时间线顺畅度、分项局部指标替换合理性及结构取舍质量。

## 运行方式

```bash
# 默认运行（读取 PROMPTFOO_MODEL，或自动识别 OPENAI_API_KEY / GEMINI_API_KEY）
./evals/tech-deck-narrative/run-eval.sh

# 显式指定被测模型与裁判模型
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-deck-narrative/run-eval.sh

# 按编号或关键词只跑单条用例
./evals/tech-deck-narrative/run-eval.sh --filter-pattern "06"

# 启动本地可视化面板，并排查看「修改前多页切片 vs 模型重排方案 vs 黄金参照」
npx promptfoo@latest view
```
