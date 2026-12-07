# Voice Standard and 7 Slide Anti-Patterns

This reference defines the target vocal register, four decidable diagnostic tests, and the 7-pass scan order for technical presentation copy.

---

## 1. Target Register: Plainspoken Senior Engineer at a Whiteboard

Negative word lists alone fail because deleting one AI pattern without a positive vocal target pushes the model toward another stiff register. Anchor every rewrite to these four tension boundaries:

- **Plainspoken without becoming sloppy.** Use everyday two-syllable verbs and complete cause-and-effect clauses (`光靠改提示词很难解决…` instead of `单靠改词难根治…`), while keeping exact engineering mechanisms, baselines, and failure modes intact.
- **Compact without becoming telegraphic.** Fit tight slide boxes by cutting throat-clearing prefixes and offloading secondary details to Speaker Notes — never by crushing natural words into literary single-character fragments (`易`, `仅`, `禁`, `返`) or dropping measure words (`4 团队`).
- **Outsider-legible without dumbing down.** Translate internal project rebrands, service codenames, and pipeline slang into universally understood system shapes, capability leaps, or scale numbers. Keep real technical terms (`RAG`, `Serverless`, `对象存储（OSS）`); gloss non-obvious acronyms inline on first appearance (`知识检索（RAG）`).
- **Visual-light, notes-rich.** A slide visual carries the problem-led headline, clean architecture/flow labels, one concrete user case, and at most 3 crisp points per card. Historical context, rejected alternatives, metric scope caveats, and cross-team plumbing move to Speaker Notes.

---

## 2. Four Decidable Diagnostic Tests

Apply these four tests to judge any line on a slide:

1. **Read-Aloud Test (开口朗读测试).** Read the phrase aloud as if speaking to a peer architect across a table. If nobody says it in real speech — e.g., `"人工改码评测"`, `"年初人工串行"`, `"仅返总分"`, `"免改表记录偏好"` — it is compression slop. Expand it into natural spoken phrasing (`"人工调试"`, `"原有人工流程"`, `"只返回总分"`).
2. **Cold-Panelist Test (外域冷评委测试).** Assume the reviewer is a senior engineer from another division or company who has never heard your product's old or new name. If a milestone reads `"支撑星云助手全面升级为灵犀"`, they see a cosmetic rename, not an engineering achievement. Replace or pair it with the actual capability transition (`"从单轮问答演进为多步任务代理"`) or hard scale (`"支撑日均千万级请求"`).
3. **Deletion & Referent Tests (删除与指代测试).**
   - *Deletion test:* Delete a leading `Category:` tag, slogan badge, or framing clause. If the technical fact stands unchanged, the deleted text was scaffolding.
   - *Referent test:* Check whether the noun points at the slide/deck artifact rather than the system or domain — e.g., `"拦截样张"`, `"单周实证"`, `"真实评测题"`, `"详见 P16"`, `"上半图 ·"`. Artifact-referential labels belong in design drafts, never on the finished slide.
4. **Two-Layer Offloading Test (画面↔备注分流测试).** When a card bullet crams *outcome + cross-team implementation action + defensive scope qualifier* into one breathless clause, keep the outcome on the card and move the action/qualifier into Speaker Notes.

---

## 3. The 7-Pass Scan Order

Run passes 1 through 7 in order. Structural clutter and misplaced notes must come out first; otherwise you waste effort polishing a phrase that should not be on the slide at all.

### Pass 1: Slide Overload, Duplicate Accolades, and Notes Misplacement

- **Symptoms:**
  - Process actions masquerading as impact bullets inside a Results card (e.g., `"联合平台提供命令行工具链"` sitting inside a results summary).
  - Defensive qualifiers padded onto headline numbers (`"覆盖范围内…"`, `"在已接入场景下…"`), signaling insecurity on the visual card instead of explaining scope calmly in Speaker Notes.
  - The same award, scale number, or chart metric repeated 2–3 times across adjacent cards, callouts, and charts on one slide (e.g., a right-hand summary card restating the exact `A → B (+42%)` numbers already plotted in an adjacent bar chart).
  - Micro-configuration constants (`≤20KB`, `≤4K 字符`, `连续运行 16h` contradicting `数小时` below it) cluttering an architecture overview box.
- **Fix:** Keep one authoritative placement per fact on the slide. When a summary card bullet repeats the exact metric series already shown in an adjacent chart on the same slide, **recommend deleting the duplicate card bullet as the primary fix** (and tighten the card title to match its remaining bullets). Strip defensive qualifiers and plumbing actions from visual cards and write a natural 1-sentence Speaker Notes line for them. Offer an explicit Option A (full short sentences) vs. Option B (crisp module names only, explanation in Notes) when a lower-half diagram duplicates the next slide.

### Pass 2: Zero-Information Internal Rebrands and Unexplained Team Jargon

- **Symptoms:**
  - Treating an internal product rename or version bump as a self-explanatory key result (`"支撑 X 全面升级为 Y"`).
  - Internal shorthand for modules or workflows (`"主问答"`, `"单任务修复"`, `"每轮常驻"`, `"前置预判"`, `"免改表"`, `"内灰"`), or organizational metaphors for software modules (`"扩建多模态与风控垂直小队"` when referring to sub-agents, which misleads external reviewers into thinking you are requesting headcount).
  - Stiff system-centric noun stacks (`"前置意图分错无法补救，跨场景复合问题答不全"`).
- **Fix:** Translate internal names and org-metaphor module names into externally legible system roles (`"核心问答"`, `"单个问题修复"`, `"默认加载进对话上下文"`, `"扩展多模态与专项修复能力"`). Unpack dense noun stacks into natural conditional clauses (`"第一步意图一旦分错就没法补救，同时问多个场景也答不全"`).

### Pass 3: Unreadable On-Slide Pseudo-Code and Broken Parallel Grammar

- **Symptoms:**
  - Raw minified JSON or code snippets (`{"desc":"仅查商品｜店铺→shop_search","params":{"q":"array[1..2]"}}`) crammed into a comparison card where reviewers cannot parse syntax in 5 seconds.
  - Sibling badges or bullets mixing incompatible grammatical shapes — e.g., `"提示词冲突"` (noun + verb) | `"工具描述"` (bare noun — what is wrong with it?) | `"常规代码与参数调优"` (remediation action).
- **Fix:** Replace cramped JSON strings on overview slides with a clean 3-row structured natural-language table (`工具描述 / 输入参数 / 返回结果` before vs. after). Align sibling items to the same grammatical role — either all **problem types** (`提示词冲突 ｜ 工具描述不清 ｜ 常规代码与参数问题`) or all **actions**.

### Pass 4: Outline Meta-Language and Self-Certifying Scaffolding

- **Symptoms:**
  - Cross-slide pointers and layout notes left on screen: `"→P10"`, `"详见 P16"`, `"催生下章…"`, `"上半图 ·"`, `"下半图 ·"`, `"（对准步骤 3）"`.
  - Self-certifying prefixes that try to prove authenticity by labeling it: `"拦截样张"`, `"真实复合 Query"`, `"真实评测题"`, `"单周实证"`, `"外部顶会受邀演讲实证"`.
  - Argument self-commentary: `"这组数据最能说明问题"`, `"核心边界在于"`.
- **Fix:** Name the domain object directly from the audience's perspective (`"防刷分拦截案例"`, `"复合提问示例"`, `"单周运行数据"`, `"行业技术大会主题分享"`). Move cross-slide transitions exclusively to Speaker Notes.

### Pass 5: Consulting Packaging and Mechanical `Category:` Prefixes

- **Symptoms:**
  - Grand methodology wrappers around ordinary workflows: `"跨团队推广三步法"`, `"双轮驱动赋能闭环"`, `"定方向、划边界与上线审核"` (forced 3-part slogan).
  - **Mechanical `4-char:` prefixes inside an already-titled card:** When a card header already states the category (`技术挑战`, `技术方案`, `核心痛点`), starting every bullet inside it with `延迟瓶颈：…`, `状态割裂：…`, `维护昂贵：…` wastes 5 characters per line and creates a robotic drumbeat.
  - **Binary rhetorical top bars:** `"架构升级不是简单的模块拼凑，而是…"` or `"不只是 X，更是 Y——更快、更稳、更智能"`.
- **Fix:** Call a workflow what it is (`"外部团队接入流程"`, `"人工只需确认方案、做上线前审核"`). Strip ALL `XXXX：` prefixes inside already-categorized cards so bullets start directly with plain subject-verb clauses (`多跳串行调用链路长，端到端 P99 耗时高达 8.5 秒`). Rewrite `"不是 X 而是 Y"` top bars into a single direct architecture + problem statement (`统一单模型主循环架构，解决多跳调用耗时长与多模型维护成本高的问题`).

### Pass 6: Pompous Academic/Corporate Coinages and Forced Metaphors

- **Symptoms:** High-register buzzwords or gamified metaphors where everyday engineering verbs are clearer:

  | Stiff / AI-Packaged Term | Plainspoken Engineering Replacement |
  | :--- | :--- |
  | `将规划能力内化进主模型` | `结合强化学习提升主模型的规划能力` |
  | `构建可交互模拟环境与奖励机制` | `搭建模拟环境与打分机制` |
  | `超长记录动态浓缩` | `长期记录的整理与更新` |
  | `效率扩面` / `能力扩面` | `扩大线上问题自动解决范围` / `拓展可处理的问题类型` |
  | `形成 X 到 Y 闭环` (when vague) | State the concrete feedback effect: `让后续响应更贴合用户情况` |
  | `常驻文件（首轮注入）` | `默认加载文件` / `直接放进对话上下文` |
  | `更新最优版本（擂主）` | `更新最优版本` (drop martial-arts/gaming slang) |
  | `独立核验` (for an automated check) | `自动校验` / `写回前自动核对` |

- **Protect:** Keep `"闭环"` or `"端到端"` when naming a literal control loop or test scope (`端到端评测`, `闭环反馈控制`). Cut it when used as decorative finality.

### Pass 7: Box-Anxiety Single-Character Contractions and Dropped Measure Words

- **Symptoms:** Because slide containers are narrow, models routinely chop natural two-syllable Chinese words into stiff single-character classical tokens, invent compressed 4-character compounds, or drop measure words (`量词`):

  | Telegraphic / Compressed Slop | Natural Spoken Engineering Form |
  | :--- | :--- |
  | `新旧信息易冲突` / `修改易引发回退` | `新旧信息容易冲突` / `改一处容易导致其他场景效果回退` |
  | `每天仅能试 1 轮` / `每天仅试 1 轮` | `每天只能试 1 轮` |
  | `评测得分仅 0.68` | `评测得分只有 0.68` |
  | `仅返总分` / `禁读验证原题` | `只返回总分` / `验证集评测不暴露题目` |
  | `单靠改 Prompt 难根治…` | `光靠改提示词很难解决…` |
  | `旧记录不更新` (ambiguous) | `旧记录不会自动更新` |
  | `管轮次与最优状态` / `超最优且无回退` | `负责轮次调度与版本择优` / `得分提升且无回退` |
  | `人工改码评测` / `年初人工串行` | `人工调试` / `原有人工流程` |
  | `接入 4 团队` / `覆盖 3 场景` | `已落地 4 个团队` / `覆盖 3 类核心场景` |
  | `防模型编造、防记错用户` | `防止模型乱编或记错用户` |
  | `校验不过保留旧版` | `核对不过就不覆盖旧文件` |
  | `1. 先建自动化评测 → 2. 跑通…` (dangling `先`) | `1. 搭建自动化评测 → 2. 跑通…` (drop unpaired `先`) |

- **Fix:** Always restore natural two-syllable verbs/adverbs (`容易`, `只能`, `只有`, `只返回`, `很难解决`, `防止`) and required measure words (`个`, `类`, `条`, `次`). If the restored phrase exceeds the box width by 2–4 characters, trim filler elsewhere on the line rather than re-contracting the verb.
