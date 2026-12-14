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
- **Architecture title & card register (calibrate misapplied coinages, never flatten into casual talk):**
  - *Misapplied coinage (Before):* `线上线下同构 Agent 运行内核（一套执行代码）` / `评测直接调工具会污染库`
  - *Over-flattened casual talk (AVOID):* `线上、评测与训练共用同一套服务代码` / `如果另写脚本容易不一致，直接连会写脏生产库，批量跑还会互相覆盖`
  - *Target senior-architect register (TARGET):* `训推评统一 Agent 运行时（消除线下模拟偏差）` / `离线另建模拟脚本，提示词与工具协议容易与线上链路产生训评偏差` / `直连线上工具会污染生产库，高并发执行还会产生数据冲突`

**Why these work:** Canonical architecture nouns on titles and module headers (`统一 Agent 运行时`, `强化学习训练底座`), crisp written-engineering predicates on cards (`产生训评偏差`, `污染生产库`), everyday two-syllable verbs (`缺少`, `需要`, `降至`), concrete numbers without chest-beating adjectives, and zero fake `4-char:` prefixes.

---

## Part B: 19 Before → After Calibration Pairs

### 1. Career / Milestone Card — Zero-Information Internal Rebrand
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

### 2. Current Issues Slide — Noun-Stack Jargon & Single-Char Contractions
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

### 3. Bottleneck Diagram — Invented 4-Char Shorthand & Contradictory Badges
- **Carrier & budget:** Comparison bar labels + badge in an efficiency dashboard.
- **Before:**
  - Header: `问题处理全流程周期` — Bars: `年初人工串行（11.5 天）` vs. `自动流转（1~2 天）`
  - Header: `单类问题调试耗时` [Badge: `支持连续运行 16h`] — Bars: `人工改码评测（约 3 天）` vs. `自动迭代（数小时）`
- **Why it fails:** Nobody says `"人工改码评测"` or `"年初人工串行"` aloud; hanging `"支持连续运行 16h"` directly above `"数小时"` confuses first-time viewers about whether a run takes a few hours or 16 hours.
- **After:**
  - Header: `线上问题平均处理周期` — Bars: `人工处理（11.5 天）` vs. `自动处理（1~2 天）`
  - Header: `单类问题调试耗时` *(badge removed; already covered on the loop slide)* — Bars: `人工调试（约 3 天）` vs. `自动迭代（数小时）`

### 4. Sibling Category Tags — Broken Parallel Grammar
- **Carrier & budget:** Three side-by-side category chips under `"已覆盖问题类型（占线上工单 25%）"`.
- **Before:** `提示词冲突` ｜ `工具描述` ｜ `常规代码与检索参数调优`
- **Why it fails:** Mixed parts of speech: item 1 is a problem state, item 2 is a bare noun (`工具描述` — what happened to it?), and item 3 is a remediation action (`调优`).
- **After:** `提示词冲突` ｜ `工具描述不清` ｜ `常规代码与检索参数问题`

### 5. Tool Standardization Card — Cramped On-Slide JSON & Jargon Headers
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

### 6. Architecture Loop Nodes — Literary Single-Char Verbs & Gaming Slang
- **Carrier & budget:** Flowchart node labels inside an automated optimization loop diagram.
- **Before:** `主控父 Agent · 管轮次与最优状态` → `验证集盲测 · 仅返总分` → `禁读验证原题` → `超最优且无回退?` → `更新最优版本（擂主）`
- **Why it fails:** `"管…"`, `"仅返"`, `"禁读"`, and `"超最优"` read like compressed telegrams; `"（擂主）"` injects unnecessary arena slang into an architecture diagram.
- **After:** `主 Agent（负责轮次调度与版本择优）` → `验证集评测不暴露题目 · 只返回总分` → `训练集与验证集物理隔离` → `得分提升且无回退？` → `更新最优版本`

### 7. Decomposition / Thinking Slide — Redundant Prefixes & Telegraphic Clauses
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

### 8. Adoption & Rollout Box — Consulting Wrappers & Dropped Measure Words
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

### 9. Impact Summary Card — Defensive Padding, Slogan Triads & Notes Offload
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

### 10. Architecture Overview Diagram — Implementation Micro-Specs on Main Canvas
- **Carrier & budget:** Layer box inside a high-level system architecture diagram.
- **Before:** `常驻文件（首轮注入）：核心摘要 MEMORY.md ≤20KB ｜ 成员目录 INDEX.md ｜ 沟通偏好 ≤4K 字符 ｜ 指代不明主动追问 ｜ 查原话出处`
- **Why it fails:** `"常驻（首轮注入）"` is low-level implementation jargon; byte/char caps (`≤20KB`, `≤4K 字符`) clutter the macro architecture view.
- **After:** `默认加载文件：核心摘要 MEMORY.md ｜ 成员目录 INDEX.md ｜ 沟通偏好摘要` (and action label: `按行读取 · 查询出处`; move the `20KB` budget detail to Speaker Notes).

### 11. Future Roadmap Slide — Academic Buzzwords & Vague "Closed Loop"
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

### 12. Slide Titles & Callout Headers — Outline Meta-Language
- **Carrier & budget:** Card headers and bottom-left example callout titles.
- **Before:** `真实复合 Query 实证（→P10 架构拆解）` / `上半图 · 防刷分拦截样张` / `单周 320 单运行实证`
- **Why it fails:** Exposes outline navigation (`→P10`), layout geometry (`上半图`), and self-congratulatory labels (`实证`, `样张`).
- **After:** `复合提问示例` / `防刷分拦截案例` / `单周运行数据（320 单）`

### 13. Team Building Slide — Forced Symmetry & Buzzword Pillars
- **Carrier & budget:** Team culture & capability pillars + results box with unfilled placeholders.
- **Before:**
  - `全栈赋能闭环：打破工程算法部门墙，沉淀自研硅基研发范式`
  - Results: `全栈人才覆盖率 [待填]` / `AI 研发提效 [待填]`
- **Why it fails:** `"全栈赋能闭环"`, `"部门墙"`, and `"硅基研发范式"` are pure corporate hype. Notice that `[待填]` placeholders MUST remain untouched.
- **After:**
  - `打造大模型应用全栈团队，减少跨角色沟通成本，加快产品迭代速度`
  - `工具文化（使用和创造）：推广 AI Coding、自研自动化调试工具等；30% 时间投入技术课题`
  - Results: `满足全栈画像占比 [待填]` / `AI Coding 等工具提效 [待填]` *(placeholders strictly preserved)*

### 14. Multi-Agent Dispatch Flow — Stiff Routing Labels
- **Carrier & budget:** Node labels in a multi-agent triage flowchart.
- **Before:** `非本模块问题 → 退回重派` / `① 问题去重与分组` / `320 条` / `② 调度 Agent 派单` / `✓ 复核上线`
- **Why it fails:** `"退回重派"` is clipped; bare `"320 条"` lacks time scope; `"复核"` is bureaucratic compared to everyday `"人工审核"`.
- **After:** `不属于本模块 → 退回重新分派` / `① 问题去重与归类` / `单周 320 条` / `② 按模块自动派单` / `✓ 人工审核上线`

### 15. Top Takeaway Bar & Titled Challenge Card — "Not X But Y" + Mechanical 4-Char Prefixes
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

### 16. Baseline Pain-Point Two-Row Slide — Orphan Recap Banner, Half-Duplicate Split-Box Headers & Arithmetic Nitpick
- **Carrier & budget:** Baseline pain-point slide (`当时的现状与问题`; sibling content slides in the deck have no top banner, and the previous slide just introduced the product's upgrade to a personal shopping assistant at `1500 万` daily queries). Two horizontal rows, each split into a left diagram box and a right 3-bullet problem box.
- **Before:**
  - Orphan top banner: `业务升级为个人购物助手（单日咨询近 1500 万次），原有的问答架构和线上问题修复流程都遇到了明显瓶颈`
  - Row 1 headers: Left box `ShopMate 1.0 问答架构` (diagram footer: `… 共 12 条独立工作流与 12 个微调模型`) ｜ Right box `ShopMate 问答架构` [Red badge: `端到端评测卡在 0.68`], bullet 1: `用户一句话同时问比价、优惠和退换时，每次只走单条固定分支，跨场景答不全`
  - Row 2 headers: Left box `原有线上问题修复流程` (floating top-right red capsule: `跑一轮评测 2~3 小时 · 每天只能试 1 轮`; step 4: `网页手动部署与手动跑评测`; bottom 4→3 loop arrow: `回退则反复重调`) ｜ Right box `线上问题修复` [Red badge: `平均周期 11.5 天`], bullet 2: `部署和跑评测都要在网页上手动操作，跑一轮要 2~3 小时，每天只能试 1 轮`
- **Why it fails:** (1) The top banner breaks deck-wide layout consistency, repeats the `1500 万` background just covered on the previous slide, and squeezes both main rows vertically. (2) In both rows, left and right boxes describe two sides of the **same legacy system** ("how it worked" vs. "its bottlenecks") under half-duplicate bare-noun titles (`1.0` on the left, dropped on the right; `"平均周期"` missing `"修复"`), making reviewers wonder how left and right relate; the diagram footer also drops `"专用"` from `"微调模型"`. (3) Row 2 stacks a floating red capsule on top of a bottom red loop arrow for the same step, repeats `"手动"` twice, uses classical `"回退则…"`, and pairs `"跑一轮 2~3 小时"` with `"每天只能试 1 轮"` — inviting panelists to calculate an 8-hour workday and challenge why only one run happens.
- **After (Recommended — delete orphan banner + merge each row under one shared header + center on mechanism blocker):**
  - Top banner: **整条删除**（业务升级串场保留在口播讲稿，释放纵向高度让上下两行主体框舒展开）
  - Row 1 unified full-width container header: `原有问答架构（1.0 意图路由）` [Top-right red badge: `端到端评测卡在 0.68`]
    - Left diagram footer: `… 共 12 条独立工作流、12 个专用微调模型`
    - Right bullet 1: `用户一句话同时问比价、优惠和退换时，每次只能走一条固定分支，跨场景问题答不全`
  - Row 2 unified full-width container header: `原有线上问题修复流程` [Top-right red badge: `平均修复周期 11.5 天`]
    - Left flowchart: **删掉右上悬空红胶囊**（四步流程框垂直居中）；step 4: `网页手动部署与跑评测`；bottom 4→3 arrow: `↻ 效果回退就要反复重调`
    - Right bullet 2: `部署和跑评测都要在网页上手动操作，没法自动连续跑多轮实验` *(plus sync removal of any matching `"2~3 小时"` residual on the downstream chapter bottleneck slide and Speaker Notes)*
- **Trade-offs to surface:** (1) Container structure: Option A (recommended single full-width box per row sharing one header) vs. Option B (keep left/right boxes with explicit role-paired headers `原有 1.0 意图路由架构` ↔ `1.0 架构的主要问题` and `原有线上问题修复流程` ↔ `线上问题修复的主要问题`); (2) Whether to drop `"2~3 小时 / 每天只能试 1 轮"` in favor of the pure mechanism blocker (recommended) or retain `"每天只能试 1 轮"`.

### 17. Agent Mechanism Slide — Context-Colliding Homonyms (`代理入口` / `预检索`), Objectless Compound Title & 9-Line Card Overflow
- **Carrier & budget:** Agent architecture sub-slide header + diagram labels + right-hand 3-bullet card (width `268px`, font `14px`, strict height cap of **6 wrapped lines total** = `3 × 2` lines) + Speaker Notes transition.
- **Before:**
  - Slide title: `UnifiedAgent 架构 - 分级按需加载与执行解耦` *(sibling latency slide titled: `UnifiedAgent 架构 - 预检索与前缀缓存加速`)*
  - Diagram nodes: `上下文与预取层` / `经统一代理入口调用长尾工具` / `重复调用拦截与写限流` / trace: `按需调找店铺 → 装配商品卡`
  - Right card (`技术挑战`, 3 bullets wrapping to `3 × 3 = 9` lines and splitting `上下 / 文` across lines):
    - `1.0 前置路由每次只走单条分支，跨场景上下文不通，持续优化一年卡在 0.68`
    - `合并为单一通用主模型后，70+ 个工具与 15+ 个 Skill 全塞进上下文容易选错，且不微调初期效果下跌`
    - `从单步生成变为多轮自主调工具，动态变量打断前缀缓存，响应明显变慢，难以满足实时导购要求`
  - Right card (`技术方案` bullet 2): `统一工具执行层负责多线程并发调用，统一做参数校验、报错重试与重复拦截`
  - Draft Speaker Notes: `随着基座能力成熟，我们将原本分散的十多条固定工作流——当时不仅跨品类上下文无法互通，而且每次扩展新工具都要改多处路由代码——统一收敛为 UnifiedAgent 架构，并在执行层对写操作次数做限流保护。`
- **Why it fails:** (1) `"执行解耦"` is an opaque objectless compound (decouple what from what?) and `"分级按需加载"` drops `"工具"`; on an Agent slide, `"统一代理入口"` misleads external reviewers into thinking you added a Sub-Agent, while `"预检索"` sounds like offline indexing or reverting to static routing. (2) `"调找店铺"` collides two verbs awkwardly, `"写限流"` squeezes a single-char verb onto a noun, `"装配商品卡"` is mechanical code-speak, `"单步生成"` oversimplifies 1.0 workflows that also ran DB queries, `"动态变量打断前缀缓存"` is low-level plumbing slang, and `"统一…统一…"` echoes within one sentence. (3) Trailing filler (`"难以满足实时导购要求"`) pushes 3 bullets to 9 wrapped lines (overflowing the 6-line card) and splits `"上下 / 文"`, while the Speaker Notes sentence tangles two dashes across 75 characters.
- **After (Measured to `3 × 2 = 6` wrapped lines with zero mid-term splits):**
  - Slide titles: `UnifiedAgent 架构 - 工具分级加载与统一执行` *(sibling slide: `UnifiedAgent 架构 - 全链路耗时优化`)*
  - Diagram nodes: `共享多轮上下文（标注：提前检索 · 固定前缀缓存）` / `通过统一调用入口执行` / `重复调用拦截与限流` / trace: `按需调用找店铺 → 渲染商品卡片`
  - Right card (`技术挑战`, `3 × 2 = 6` lines):
    - `1.0 架构每次只走单条固定分支，跨场景答不全，端到端评测卡在 0.68`
    - `70+ 个工具全放进上下文容易选错；改用通用模型不微调，初期效果下降`
    - `多了调工具的推理轮次，加上提示词前缀变化导致缓存失效，线上耗时明显增加`
  - Right card (`技术方案` bullet 2): `统一工具执行层负责并发调用，集中处理参数校验、错误重试与限流`
  - Offloaded to Speaker Notes (split into breathable spoken sentences): `"随着基座模型的推理和工具调用能力成熟，我们将原本分散的十多条固定工作流统一收敛为 UnifiedAgent 架构，由通用主模型共享多轮上下文，统一调度所有工具和 Skill。同时在执行层集中校验参数，并对写操作次数做限流保护。"`

### 18. Paired Requirements-to-Problems Boxes — Category Intrusion, Badge Scope Overreach & `3 → 3` Row Misalignment
- **Carrier & budget:** Upper zone of an architecture evolution slide: Left narrow box (`业务升级后的新要求`, 3 bullets) `──▶` Right wide box (`1.0 意图路由架构的三大问题` wearing top-right red badge `端到端评测卡在 0.68`, 3 bullets with bold headline + subtext) + bottom-right footnote `业界背景：基座模型推理与工具调用能力成熟`.
- **Before:**
  - Left box (`业务升级后的新要求`):
    - `• 一句话同时问比价、优惠券和退换货`
    - `• 多轮导购中连续补充预算、切换品类话题`
    - `• 基座模型升级快，需要低成本接入`
  - Right box (`1.0 意图路由架构的三大问题` [Red badge: `端到端评测卡在 0.68`]):
    - `1. 第一步意图分错无法补救，多条工作流上下文不通`（*小字：每次只走单条分支，跨场景问题答不全，多轮对话切话题就会断掉*）
    - `2. 调用步骤人工写死在代码里，模型不能自主规划和补调工具`（*小字：检索结果不够时没法继续追查*）
    - `3. 线上维护 12 个专用微调模型，算力分散、升级基座成本高`（*小字：每次升级基座都要逐个重新训练*）
- **Why it fails:** (1) **Row misalignment (`2 → 1` + dangling item 2):** Reviewers read `3 bullets ──▶ 3 bullets` row-by-row, yet left demands 1 and 2 are both stuffed into right problem 1, leaving right problem 2 (multi-step dynamic follow-up) with zero counterpart on the left. (2) **Category intrusion & duplicate footnote:** Left bullet 3 (`"基座模型升级快"`) is a supply-side industry trend, not a business requirement — and repeats the bottom-right `"业界背景"` note. (3) **Badge scope overreach:** The red `"端到端评测卡在 0.68"` badge governs the entire right box, even though problem 3 (GPU fragmentation & retraining cost) is an efficiency/cost issue, not why accuracy stalled at `0.68`.
- **After (Clean evolution anchor on left + scope-accurate challenges on right):**
  - Left box (`架构演进方向`, narrow two-step card):
    - `1.0 意图路由架构`（`12 条独立工作流与微调模型` / `端到端评测卡在 0.68`）
    - `↓`
    - `UnifiedAgent 架构`（`一个通用主模型共享多轮上下文` / `统一调度所有工具与 Skill`）
  - Right box (`升级为 UnifiedAgent 架构面临的三大挑战` — badge moved to 1.0 baseline where it belongs, and bottom-right duplicate footnote removed to Speaker Notes):
    - `1. 12 条工作流合并后，70+ 个工具与 15+ 个 Skill 全放进上下文容易选错`（*多场景共享同一套多轮上下文，全量工具定义占空间，并发调用也缺少统一管控*）
    - `2. 去掉专用微调、改用通用大模型后，初期端到端评测低于 1.0 基线（0.68）`（*原有业务接口边界不清、返回字段过多，老分支提示词合在一起也容易互相冲突*）
    - `3. 多了模型调工具的推理轮次，线上首字耗时从 3.0s 涨到 5.8s`（*每次调工具多跑一轮推理，加上提示词前缀变化导致缓存失效、前置准备与检索串行执行*）

### 19. Simulation Runtime Slide — Misapplied "Isomorphic Kernel" Calibration, Stale Rollout Residue, Unexpanded Count & Challenge–Solution Lock
- **Carrier & budget:** Simulation platform slide (`Slide 19`, right before `Slide 20` introduces RL post-training): page header + two-zone left architecture diagram (containing a clean sample prompt `"退掉昨天的耳机并补发 20 元券"` and `<tool_call>` read/write rows over two tables `order_record` and `coupon_todo`) + right-hand 3-card stack (`技术挑战` / `技术方案` / `成果`, width `268px`, `3 × 2 = 6` lines max).
- **Before:**
  - Slide title: `训推评一体仿真底座 - 同构内核与写库隔离`
  - Diagram upper banner: `1. 线上线下同构 Agent 运行内核（一套执行代码）` — modes: ① `线上生产服务 / 流式直连线上生产库` ｜ ② `离线回归评测（3.2 万+） / 沙箱并发 + BranchDB 写隔离` ｜ ③ `RL 真实环境采样 / 关兜底 + BranchDB 写隔离`
  - Diagram lower banner: `2. 动态隔离环境与 BranchDB 读写推演（5 类环境池 · 双锁）` — lock node: `双锁网关（环境锁 + 分支锁） / 高并发批量评测互不串扰` — DB header: `BranchDB 隔离分支表 #102（真实执行落库）` *(containing rows for both `order_record` and `coupon_todo`)* — reset box: `任务结束 · 秒级 Reset`
  - Right card 1 (`技术挑战`):
    - `原有离线评测只能测只读查询题，测不了写操作与多步售后任务`
    - `若为评测和采样另写简化脚本，提示词与工具协议容易和线上产生偏差`
    - `评测与采样若直接调用线上 70+ 个真实工具，写操作会污染生产数据库`
  - Right card 2 (`技术方案`):
    - `建设同构 Agent 运行内核，线上、评测与采样共用同一套执行逻辑`
    - `按需拉起 5 类动态隔离环境，用环境锁与数据库分支锁防止并发干扰`
    - `8 个核心应用接入分支克隆隔离库，商品知识检索只读直连线上库`
  - Right card 3 (`成果`):
    - `完成 8 个核心应用、24 张业务表的写入隔离与自动校验，预发全量切流`
    - `常态化执行 3.2 万+ 条真实工具评测，并为强化学习训练提供隔离底座`
- **Why it fails:**
  1. **Misapplied pseudo-architecture term (risk of over-flattening):** `"同构内核"` misfires (`"同构"` implies two separate systems with similar shapes, hiding the zero-skew single runtime; `"内核"` sounds like an OS kernel, forcing a `"（一套执行代码）"` crutch). Yet rewriting it as `"共用一套服务代码 / 线上复用"` would flatten an architectural runtime abstraction into casual code reuse.
  2. **Stale rollout-status clash:** `"预发全量切流"` is leftover staging-milestone jargon that puzzles external panelists and contradicts `"常态化执行 3.2 万+ 条评测"` right below it (and `"已上线"` on Slide 20).
  3. **Unexpanded taxonomy count & unprimed term:** `"5 类动态隔离环境"` names none of the 5 types on screen (handing panelists an easy nitpick), and bare `"评测和采样"` on Slide 19 (before Slide 20 introduces RL) sounds like online traffic sampling rather than RL training rollout.
  4. **Challenge ↔ Solution disconnect & entity granularity mismatch:** Solution bullet 2 introduces environment + branch locks for concurrency, yet Challenge bullet 3 omits concurrent data collisions; `"隔离分支表 #102"` governs **two** tables (`order_record`, `coupon_todo`), so the isolated unit is a database branch (`隔离库分支`), not a single table; `"关兜底"`, `"读写推演"`, `"秒级 Reset"`, and `"3.2 万+"` (missing `"条"`) mix telegraphic shorthand and diagram meta-words. *(The concrete耳机退货 prompt and `<tool_call>` rows are already crisp and stay untouched.)*
- **After (Calibrated to canonical architecture register, `3 × 2 = 6` lines preserved):**
  - Slide title: `训推评一体仿真底座 - 统一 Agent 运行时与分支写隔离`
  - Diagram upper banner: `1. 训推评统一 Agent 运行时（消除线下模拟偏差）` — modes: ① `线上生产服务 / 开启容错兜底 · 直连线上生产库` ｜ ② `离线回归评测（3.2 万+ 条） / 动态隔离环境 · BranchDB 分支写隔离` ｜ ③ `强化学习训练采样 / 关闭降级兜底 · BranchDB 分支写隔离`
  - Diagram lower banner: `2. 读写分流与 BranchDB 分支隔离机制` — lock node: `并发隔离（环境锁 + 分支锁） / 高并发评测与采样状态互不干扰` — DB header: `BranchDB 隔离库分支 #102（真实写入落库）` — reset box: `任务结束 · 秒级清理重置`
  - Right card 1 (`技术挑战`):
    - `原有离线评测只能测静态只读问答，无法覆盖写操作与多步售后任务`
    - `离线另建模拟脚本，提示词与工具协议容易与线上链路产生训评偏差`
    - `直连线上 70+ 个工具会污染生产库，高并发执行还会产生数据冲突`
  - Right card 2 (`技术方案`):
    - `构建统一 Agent 运行时，一套执行链路按请求切换生产、评测与采样`
    - `按需拉起独立隔离环境，通过环境锁与库分支锁保障高并发状态隔离`
    - `8 个核心应用接入 BranchDB 分支写隔离，商品知识检索只读直连线上库`
  - Right card 3 (`成果`):
    - `完成 8 个核心应用、24 张业务表写入隔离与终态自动校验，生产零污染`
    - `常态化支撑 3.2 万+ 条真实工具评测，并为强化学习提供隔离采样底座`
- **Trade-offs to surface on Turn 1:** (1) Core naming register & cross-slide sync: Option A (`统一 Agent 运行时`, recommended canonical term) vs. Option B (`训推同源运行时` or plain `线上执行链路复用`), listing sibling architecture/RL slides to sync; (2) Replace stale `"预发全量切流"` with `"生产零污染"` (recommended) vs. clarify if a separate staging scope still applies; (3) Drop bare `"5 类"` on screen and list categories in Speaker Notes (recommended) vs. keep `"5 类动态隔离环境"` with prepared Q&A notes.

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

5. **Canonical system-architecture terms on titles, layer headers, and solution cards:**
   > - 页眉标题：`训推评一体仿真底座 - 统一 Agent 运行时与分支写隔离`
   > - 卡片要点：`构建统一 Agent 运行时，一套执行链路按请求切换生产、评测与强化学习采样，消除训评偏差`
   > - 卡片要点：`直连线上 70+ 个工具会污染生产库，高并发执行还会产生数据冲突`
   *Why keep:* `"统一 Agent 运行时"`, `"分支写隔离"`, and `"训评偏差"` are standard, high-signal system-architecture abstractions — never flatten them downward into casual code-plumbing talk like `"共用一套代码"` or `"写脏生产库"`.

## Part D: Matching claims to evidence

### ShopMate dispatch reliability

- **Before:** `统一治理工具调用，稳定支持 36 个工具`. The notes say `缺少订单号时，返回缺失字段并请求补齐。同一批 500 次缺参回放，当轮恢复率从 54% 提升至 83%。`
- **After:** `缺少订单号时，工具返回缺失字段，模型当轮补齐后重试`. Result card: `同一批 500 次缺参回放，当轮恢复率从 54% 提升至 83%`. Keep `36 个工具` as scope. These replays do not establish production success across all calls.
- **Without the replay data:** keep the documented recovery behavior and `36 个工具`. Ask for comparable recovery data before promising a reliability gain. If the page only introduces rollout coverage, `已接入 36 个工具` is sufficient.

### DevPilot release approvals

- **Before:** `全自动上线`. The notes describe an automated test run followed by owner approval.
- **After:** `自动完成回归测试，负责人审核后上线`. A reader can tell where automation ends without consulting the notes.
