# Desensitized Contrast Atlas (Before → After + Boundary Cases)

Use these curated, domain-neutral pairs as **rule evidence and vocal calibration**, never as literal text to copy. All examples use fictional engineering systems (`ShopMate` e-commerce assistant and `DevPilot` automated debugging platform) to illustrate transferable slide-editing moves.

---

## Part A: Positive Benchmark Cadence (Target Vocal Anchor)

Study how clean senior-engineer slides sound before looking at broken ones:

- **Problem statement card:**
  - `缺少适应多人并行迭代的研发体系：业务竞争激烈，需支持 50+ 研发人员同时开发，并配套快速评测机制`
  - `模型基线效果与业务预期存在明显差距：复杂规则场景基线 40%，业务上线要求 95% 以上`
- **Solution & impact card:**
  - `自动化评测为主、人工抽检为辅：引入要点级打分与多模型投票，评测波动从 5%~10% 降至 1% 以内`
  - `沉淀检索、记忆、工具调用等通用组件，3 天可搭建一个满足上线标准的业务 Agent`
- **Thinking / decomposition slide (lower layer):**
  - Left box (`单步检索优化`): `通用混合检索` / `权威数据源校验` / `知识库增量更新与淘汰`
  - Right box (`多步复杂推理`): `多步检索循环` / `强化学习训练底座` / `高质量轨迹合成`

**Why these work:** Everyday two-syllable verbs (`缺少`, `需要`, `降至`), concrete numbers without chest-beating adjectives, zero fake `4-char:` prefixes when the sentence already flows, and crisp module nouns where full sentences would crowd the diagram.

---

## Part B: 14 Before → After Calibration Pairs

### 1. Career / Milestone Card — Zero-Information Internal Rebrand (Pass 2)
- **Carrier & budget:** Personal intro / milestone card bottom box, 2 lines × ≤19 Chinese chars per line.
- **Before:**
  - Line 1: `支撑星云导购全面升级为 ShopMate`
  - Line 2: `Chatbot → Agent → Personal Agent`
- **Why it fails:** External panelists do not know internal brand names (`星云导购` vs. `ShopMate`) and read "全面升级" as a marketing rename; the English arrow chain looks conceptual rather than a delivered engineering result.
- **After:**
  - Line 1: `推动产品从单轮问答演进为个人购物助手`
  - Line 2: `支撑日均 1500 万咨询，推理成本降低 55%`
- **Offloaded to Speaker Notes:** `"过去一年完成了从早期星云导购向独立应用 ShopMate 的架构升级…"`
- **Do not imitate mechanically:** Do not force user-volume numbers onto every milestone if pure engineering cost/reuse metrics represent the author's direct ownership more accurately (offer both as options).

### 2. Current Issues Slide — Noun-Stack Jargon & Single-Char Contractions (Pass 2 + Pass 7)
- **Carrier & budget:** Pain-point card, 3 bullets, ≤26 chars each.
- **Before:**
  - `意图路由架构遇到效果瓶颈：1.0 架构迭代一年后评测仅 0.68`
  - `前置意图分错无法补救，比价、退换、物流等复合问题答不全`
  - `退改签后旧订单状态不更新，新旧信息易冲突`
- **Why it fails:** `"评测仅"` and `"易冲突"` are stiff single-character contractions; `"前置意图分错"` and `"复合问题"` are system-insider noun stacks; `"不更新"` is slightly ambiguous (never updates vs. does not auto-update).
- **After:**
  - `原有意图路由架构效果见顶：持续优化一年后端到端评测一直卡在 0.68`
  - `第一步意图一旦分错就没法补救，同时问比价、退换、物流也答不全`
  - `退改签后旧状态不会自动更新，新旧信息容易冲突`

### 3. Bottleneck Diagram — Invented 4-Char Shorthand & Contradictory Badges (Pass 1 + Pass 7)
- **Carrier & budget:** Comparison bar labels + badge in an efficiency dashboard.
- **Before:**
  - Header: `问题处理全流程周期` — Bars: `年初人工串行（11.5 天）` vs. `自动流转（1~2 天）`
  - Header: `单类问题调试耗时` [Badge: `支持连续运行 16h`] — Bars: `人工改码评测（约 3 天）` vs. `自动迭代（数小时）`
- **Why it fails:** Nobody says `"人工改码评测"` or `"年初人工串行"` aloud; hanging `"支持连续运行 16h"` directly above `"数小时"` confuses first-time viewers about whether a run takes a few hours or 16 hours.
- **After:**
  - Header: `线上问题平均处理周期` — Bars: `人工处理（11.5 天）` vs. `自动处理（1~2 天）`
  - Header: `单类问题调试耗时` *(badge removed; already covered on the loop slide)* — Bars: `人工调试（约 3 天）` vs. `自动迭代（数小时）`

### 4. Sibling Category Tags — Broken Parallel Grammar (Pass 3)
- **Carrier & budget:** Three side-by-side category chips under `"已覆盖问题类型（占线上工单 25%）"`.
- **Before:** `提示词冲突` ｜ `工具描述` ｜ `常规代码与检索参数调优`
- **Why it fails:** Mixed parts of speech: item 1 is a problem state, item 2 is a bare noun (`工具描述` — what happened to it?), and item 3 is a remediation action (`调优`).
- **After:** `提示词冲突` ｜ `工具描述不清` ｜ `常规代码与检索参数问题`

### 5. Tool Standardization Card — Cramped On-Slide JSON & Jargon Headers (Pass 3 + Pass 6)
- **Carrier & budget:** Left-side visual comparison card on an engineering optimization slide.
- **Before:**
  - Title: `工具标准化：Tool Schema 重构样张`
  - Box: `{"desc": "仅查商品｜店铺→shop_search", "params": {"query_list": "array[1..2]"}, "empty": {"hint": "放宽检索词重查"}}` + tag `混同报错` / `上下文去噪与回归评测闭环`
- **Why it fails:** Raw JSON punctuation wastes visual space and forces reviewers to parse braces on a projector; `"重构样张"`, `"混同报错"`, and `"上下文去噪闭环"` are stiff insider labels.
- **After:**
  - Title: `工具标准化改造示例（以商品查询接口为例）`
  - Structured 3-row table (Before → After):
    - `工具描述`：`只写“查询商品信息”，与查店铺容易混淆` → `写清适用边界，查店铺引导调用专用接口`
    - `输入参数`：`未限制关键词数量，过滤规则散落在代码里` → `限制每次最多 2 个词，枚举参数收敛进接口定义`
    - `返回结果`：`查无结果只返回 0，未与接口报错区分` → `只保留核心摘要字段，空结果明确提示放宽条件重试`

### 6. Architecture Loop Nodes — Literary Single-Char Verbs & Gaming Slang (Pass 6 + Pass 7)
- **Carrier & budget:** Flowchart node labels inside an automated optimization loop diagram.
- **Before:** `主控父 Agent · 管轮次与最优状态` → `验证集盲测 · 仅返总分` → `禁读验证原题` → `超最优且无回退?` → `更新最优版本（擂主）`
- **Why it fails:** `"管…"`, `"仅返"`, `"禁读"`, and `"超最优"` read like compressed telegrams; `"（擂主）"` injects unnecessary arena slang into an architecture diagram.
- **After:** `主 Agent（负责轮次调度与版本择优）` → `验证集评测不暴露题目 · 只返回总分` → `训练集与验证集物理隔离` → `得分提升且无回退？` → `更新最优版本`

### 7. Decomposition / Thinking Slide — Redundant Prefixes & Telegraphic Clauses (Pass 5 + Pass 7)
- **Carrier & budget:** Two-column lower layer of a design-thinking slide (`技术应对`).
- **Before:**
  - Left header: `上下文形态：分层可读 Markdown 记忆文件` [Badge: `解决记录割裂`]
    - `核心偏好摘要每轮常驻，去掉前置预判`
    - `按项目与模块分文件管理，免改表记录各类约定`
  - Right header: `生产底座：云端文件存储 + 数据库原话核验` [Badge: `支撑千万级用户与防错`]
    - `数据库记录原始指令与归属人，防模型编造、防记错账号`
    - `更新时独立核验权限配置等关键信息，校验不过保留旧版`
- **Why it fails:** Leading `形态：`/`底座：` tags add zero meaning; `"每轮常驻"`, `"前置预判"`, `"免改表"`, `"防xx、防xx"`, and `"校验不过保留旧版"` sound machine-compressed.
- **After (Option A — self-contained plainspoken bullets):**
  - Left header: `分层 Markdown 记忆文件`
    - `核心摘要直接放进对话上下文，不用提前猜查不查`
    - `按项目和模块分文件管理，详细历史按需检索读取`
  - Right header: `云端文件存储 + 数据库原话校验`
    - `数据库保留原始指令和账号归属，防止模型乱编或记错人`
    - `写回前自动核对关键配置，核对不过就不覆盖旧文件`
- **After (Option B — crisp module blocks when the next slide shows the full architecture):**
  - Left box: `核心摘要默认加载` / `按项目与模块分文件` / `整篇合并更新消除冲突`
  - Right box: `对象存储（OSS）按需读写` / `数据库记录原话与归属` / `关键信息写回前自动校验`

### 8. Adoption & Rollout Box — Consulting Wrappers & Dropped Measure Words (Pass 5 + Pass 7)
- **Carrier & budget:** Bottom-left rollout card + 3 horizontal process arrows.
- **Before:**
  - Header: `跨团队推广三步法` [Badge: `接入 4 团队 · 分享 5 次`]
  - Scope: `DevPilot 内部日常运行：主问答 / RAG 检索 / 记忆模块`
  - Arrows: `1. 先建自动化评测` → `2. 跑通单任务修复` → `3. 定时触发自动运行`
- **Why it fails:** `"跨团队推广三步法"` smells like a consulting pitch; `"接入 4 团队"` drops the measure word `"个"`; `"主问答"` and `"单任务"` are internal slang; `"1. 先建…"` dangles without a `"再…"`.
- **After:**
  - Header: `外部团队接入流程` [Badge: `已落地 4 个团队`]
  - Scope: `团队内部日常使用：核心问答 / 知识检索（RAG） / 记忆系统`
  - Arrows: `1. 搭建自动化评测` → `2. 跑通单问题修复` → `3. 接入定时自动处理`

### 9. Impact Summary Card — Defensive Padding, Slogan Triads & Notes Offload (Pass 1 + Pass 5)
- **Carrier & budget:** Right-hand impact summary card (3 compact bullets) + bottom callout.
- **Before:**
  - `效率与覆盖：线上问题平均修复周期从 11.5 天缩短至 1~2 天；覆盖范围内约 25% 常规问题自动生成修复方案，人工仅需定方向、划边界与上线审核`
  - `跨团队复用：已在内部日常运行，联合底层平台提供标准命令行工具链，在公司内分享 5 次、接入 4 团队；受邀在 InfoCon 2026 做主题分享，获评明星讲师` (while bottom-right poster caption also repeats `明星讲师` twice)
- **Why it fails:** `"覆盖范围内"` weakens the metric defensively; `"定方向、划边界与上线审核"` is a synthetic 3-beat slogan; `"联合底层平台提供标准命令行工具链"` is an implementation action stuffed into a results bullet; `"明星讲师"` appears 3 times on one page.
- **After (Visual Card):**
  - `处理效率：线上问题平均修复周期从 11.5 天缩短至 1~2 天，单类问题调试从约 3 天缩短至数小时`
  - `自动解决率：约 25% 的常见线上问题可自动生成修复方案，人工只需确认方案、做上线前审核`
  - `落地与行业认可：支撑核心问答、RAG、记忆系统日常迭代，集团内分享 5 次、落地 4 个团队；受邀在 InfoCon 2026 做主题分享` (keep `"获评大会明星讲师"` once inside the poster callout box)
- **Offloaded to Speaker Notes:** `"这 25% 主要覆盖提示词冲突、工具描述不清和常规检索参数问题；依托与平台团队共建的命令行工具，外部团队接入成本很低。"`

### 10. Architecture Overview Diagram — Implementation Micro-Specs on Main Canvas (Pass 1 + Pass 6)
- **Carrier & budget:** Layer box inside a high-level system architecture diagram.
- **Before:** `常驻文件（首轮注入）：核心摘要 MEMORY.md ≤20KB ｜ 成员目录 INDEX.md ｜ 沟通偏好 ≤4K 字符 ｜ 指代不明主动追问 ｜ 查原话出处`
- **Why it fails:** `"常驻（首轮注入）"` is low-level implementation jargon; byte/char caps (`≤20KB`, `≤4K 字符`) clutter the macro architecture view.
- **After:** `默认加载文件：核心摘要 MEMORY.md ｜ 成员目录 INDEX.md ｜ 沟通偏好摘要` (and action label: `按行读取 · 查询出处`; move the `20KB` budget detail to Speaker Notes).

### 11. Future Roadmap Slide — Academic Buzzwords & Vague "Closed Loop" (Pass 6 + Pass 7)
- **Carrier & budget:** Three-column future plan slide, 2–3 short bullets per column.
- **Before:**
  - Column 1: `单靠改 Prompt 难根治复杂跨领域推理与幻觉，需将规划能力内化进主模型` / `构建可交互模拟环境与奖励机制`
  - Column 2: `持续打磨超长记录动态浓缩与多成员隔离` / `将后续反馈持续回写记忆，形成服务前到服务后闭环`
  - Column 3 Header: `关注点：效率扩面`
- **Why it fails:** `"单靠…难根治"`, `"内化进"`, `"可交互…奖励机制"`, `"动态浓缩"`, `"形成…闭环"`, and `"效率扩面"` stack six corporate/academic buzzwords onto one slide.
- **After:**
  - Column 1: `光靠改提示词很难解决复杂跨领域推理与幻觉问题，需要结合强化学习提升模型能力` / `基于现有工具和评测集搭建模拟环境与打分机制，利用线上真实调用轨迹做后训练`
  - Column 2: `针对长周期场景，持续优化长期记录的整理与更新效果，做好多成员信息隔离` / `持续收集后续反馈与用户偏好，让系统回答更贴合个人情况`
  - Column 3 Header: `扩大线上问题自动解决范围`

### 12. Slide Titles & Callout Headers — Outline Meta-Language (Pass 4)
- **Carrier & budget:** Card headers and bottom-left example callout titles.
- **Before:** `真实复合 Query 实证（→P10 架构拆解）` / `上半图 · 防刷分拦截样张` / `单周 320 单运行实证`
- **Why it fails:** Exposes outline navigation (`→P10`), layout geometry (`上半图`), and self-congratulatory labels (`实证`, `样张`).
- **After:** `复合提问示例` / `防刷分拦截案例` / `单周运行数据（320 单）`

### 13. Team Building Slide — Forced Symmetry & Buzzword Pillars (Pass 5 + Pass 6)
- **Carrier & budget:** Team culture & capability pillars + results box with unfilled placeholders.
- **Before:**
  - `全栈赋能闭环：打破工程算法部门墙，沉淀自研硅基研发范式`
  - Results: `全栈人才覆盖率 [待填]` / `AI 研发提效 [待填]`
- **Why it fails:** `"全栈赋能闭环"`, `"部门墙"`, and `"硅基研发范式"` are pure corporate hype. Notice that `[待填]` placeholders MUST remain untouched.
- **After:**
  - `打造大模型应用全栈团队，减少跨角色沟通成本，加快产品迭代速度`
  - `工具文化（使用和创造）：推广 AI Coding、自研自动化调试工具等；30% 时间投入技术课题`
  - Results: `满足全栈画像占比 [待填]` / `AI Coding 等工具提效 [待填]` *(placeholders strictly preserved)*

### 14. Multi-Agent Dispatch Flow — Stiff Routing Labels (Pass 2 + Pass 7)
- **Carrier & budget:** Node labels in a multi-agent triage flowchart.
- **Before:** `非本模块问题 → 退回重派` / `① 问题去重与分组` / `320 条` / `② 调度 Agent 派单` / `✓ 复核上线`
- **Why it fails:** `"退回重派"` is clipped; bare `"320 条"` lacks time scope; `"复核"` is bureaucratic compared to everyday `"人工审核"`.
- **After:** `不属于本模块 → 退回重新分派` / `① 问题去重与归类` / `单周 320 条` / `② 按模块自动派单` / `✓ 人工审核上线`

### 15. Top Takeaway Bar & Titled Challenge Card — "Not X But Y" + Mechanical 4-Char Prefixes (Pass 5 + Pass 7)
- **Carrier & budget:** Slide top takeaway bar + right-hand card already titled `"技术挑战"`.
- **Before:**
  - Top bar: `架构升级不是简单的模块拼凑，而是从底座到交互的全面涅槃——更快、更稳、更智能`
  - `"技术挑战"` card bullets:
    - `延迟瓶颈：多跳串行调用导致端到端 P99 耗时高达 8.5 秒`
    - `状态割裂：多子代理各自维护局部上下文，跨轮追问易丢关键条件`
    - `维护昂贵：线上维护 12 个专有小模型，每次基座升级均需全量重训`
- **Why it fails:** The top bar uses a performative `"不是 X，而是 Y——三连排比"` slogan; inside a card already titled `"技术挑战"`, prefixing every sentence with `延迟瓶颈：/状态割裂：/维护昂贵：` is mechanical repetition; `"易丢"` and `"均需"` are stiff contractions.
- **After:**
  - Top bar: `统一单模型主循环架构，解决多跳调用耗时长与多模型维护成本高的问题`
  - `"技术挑战"` card bullets (prefixes dropped completely):
    - `多跳串行调用链路长，端到端 P99 耗时高达 8.5 秒`
    - `多个子代理各自维护局部上下文，跨轮追问容易漏掉关键条件`
    - `线上要维护 12 个专有微调模型，每次升级基座都要逐个重新训练`

---

## Part C: Boundary Cases — Clean Engineering Copy to Keep Unchanged

Do **not** over-edit prose that already speaks plainly and accurately. When encountering lines like the examples below, mark them **Keep as-is**:

1. **Legitimate technical terms (`闭环` / `端到端` used literally):**
   > `线上变更必须端到端评测正向才能发布；控制系统通过闭环反馈动态调整并发阈值。`
   *Why keep:* Here `"端到端评测"` and `"闭环反馈"` name exact engineering mechanisms, not empty hype.

2. **Crisp numeric comparisons with natural two-syllable verbs:**
   > `评测波动从 5%~10% 降到 1% 左右，迭代周期缩短到小时级，累计建设 3 万条评测集。`
   *Why keep:* Natural spoken verbs (`降到`, `缩短到`), concrete baselines, zero filler.

3. **Concise architecture challenge bullets without forced 4-char prefixes:**
   > - `医学与金融场景容错率低，线上回答必须可追溯出处`
   > - `开源方案以单机脚本为主，缺少面向高并发生产的成熟平台`
   *Why keep:* Clear subject-verb-object statements an external reviewer understands immediately.

4. **Honest scope and trade-off notes in Speaker Notes:**
   > `目前这套自动修复流程主要解决提示词冲突和常规参数问题，涉及跨服务架构改动的复杂问题仍由人工主导。`
   *Why keep:* Calm, credible engineering self-awareness — never inflate or delete warranted boundaries.
