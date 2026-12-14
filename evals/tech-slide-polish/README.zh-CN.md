# Tech Slide Polish — 回归评测集

[`tech-slide-polish`](../../skills/writing/tech-slide-polish/SKILL.md) 的自动化回归评测工程，基于 [Promptfoo](https://www.promptfoo.dev/) 构建。

[English](README.md)

## 评测机制

`prompts/skill_runner.js` 在运行时直接读取 [`skills/writing/tech-slide-polish/`](../../skills/writing/tech-slide-polish/) 下的真实 `SKILL.md` 与 `references/*.md` 组装上下文，修改技能文档后无需同步第二份测试提示词即可直接回归。

[`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) 中的每道脱敏黄金题均保留**修改前原句（`raw_copy`）**与**人工确认标杆改写（`human_gold_after`）**，通过快慢两层断言检验：

1. **确定性门禁（`assertions/slide_guard.js`）**：解析 4 列对照表中的「建议改写」列与演讲者备注：
   - **病灶清零**：校验单字文言缩略、生造简称、咨询包装词与大纲元语言（如 `易冲突`、`仅能`、`人工改码评测`、`三步法`、`样张`、`→P10`）零残留；
   - **事实与占位符保真**：校验原句关键数字及 `[待填]`、`[待订正]` 占位符完整保留、零编造；
   - **成果上屏**要求 `must_appear_in_after` 指定的证据出现在建议改写列。只在问题分析或备注中提及不算通过。
   - **框宽与分层卸载**：校验窄框字数上限（`max_line_chars`）及次要细节向 `Speaker Notes` 的分流；
   - **免改好样本保护（`expect_keep_as_is`）**：校验原本自然准确的工程师表达（如规范使用 `端到端评测`、`闭环反馈控制`）不会被强行改坏。
2. **黄金标杆对照裁判（`llm-rubric`）**：对照 `human_gold_after` 评估开口朗读自然度、跨部门冷评委可读性与取舍建议质量。

## 运行方式

```bash
# 默认运行（读取 PROMPTFOO_MODEL，或自动识别 OPENAI_API_KEY / GEMINI_API_KEY）
./evals/tech-slide-polish/run-eval.sh

# 显式指定被测模型与裁判模型
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-slide-polish/run-eval.sh

# 按编号或关键词只跑单条用例
./evals/tech-slide-polish/run-eval.sh --filter-pattern "08"

# 启动本地可视化面板，并排查看「修改前 vs 模型输出 vs 黄金参照」
npx promptfoo@latest view
```
