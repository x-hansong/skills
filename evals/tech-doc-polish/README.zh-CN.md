# Tech Doc Polish — 回归评测集

[`tech-doc-polish`](../../skills/writing/tech-doc-polish/SKILL.md) 的自动化回归评测集，基于 [Promptfoo](https://www.promptfoo.dev/) 构建。

[English](README.md)

## 评测机制

`prompts/skill_runner.js` 在运行时直接读取 [`skills/writing/tech-doc-polish/`](../../skills/writing/tech-doc-polish/) 下的真实 `SKILL.md` 与 `references/*.md` 组装系统提示词，修改技能文档后无需同步第二份提示词即可直接回归。

[`datasets/golden_cases.yaml`](datasets/golden_cases.yaml) 中的每道脱敏黄金题均保留**修改前原文（`raw_copy`）**与**人工标杆改写（`human_gold_after`）**，通过两层断言检验：

1. **确定性门禁（`assertions/doc_guard.js`）**：解析 4 列对照表中的「建议改写」列与「下沉至架构契约」段落：
   - **病灶清零**：校验宣讲/摘要层零残留空泛 AI 词、评价词代内容、绝对化承诺、裸露内部字段/错误码与电报体单字压缩（如 `赋能`、`拉满`、`全链路`、`彻底消灭`、`防盲撤`、`走专具`、`样张`、`→N12`）；
   - **契约无损下沉**：校验从宣讲层移出的精确错误码与 `snake_case` 字段完整落入契约区（`must_relocate_to_contract`），技术契约零丢失；
   - **事实与占位符守恒**：校验样本量、基线对比数字及 `[待填]`、`[TBD]` 占位符原样保留；
   - **套话密度阈值**：校验单节点/单小节内「`不是…而是…`」不超过 1 次；
   - **防随笔/私聊风矫枉过正与防内部标签泄漏**：拦截 `～`、`哈哈`、`说实话我也` 等公众号/微信口癖及 `PITCH_JARGON`、`Contrast Atlas` 等内部规则名；
   - **免改好样本保护（`expect_keep_as_is`）**：校验原本清晰的编号工程步骤、单次合理纠偏、规范术语（`端到端评测`、`闭环反馈控制`）以及契约专节不会被强行改写。
2. **黄金标杆对照裁判（`llm-rubric`）**：对照 `human_gold_after` 评估跨团队陌生评审 3 秒可读性、架构语域校准与承诺强度守恒。

## 运行方式

```bash
# 默认运行（读取 PROMPTFOO_MODEL，或自动识别 OPENAI_API_KEY / GEMINI_API_KEY）
./evals/tech-doc-polish/run-eval.sh

# 显式指定被测模型与裁判模型
PROMPTFOO_MODEL="openai:chat:gpt-4.1" \
PROMPTFOO_JUDGE_MODEL="openai:chat:gpt-4.1" \
  ./evals/tech-doc-polish/run-eval.sh

# 按编号或关键词只跑单条用例
./evals/tech-doc-polish/run-eval.sh --filter-pattern "05"

# 启动本地可视化面板，并排查看「修改前 vs 模型输出 vs 黄金参照」
npx promptfoo@latest view
```
