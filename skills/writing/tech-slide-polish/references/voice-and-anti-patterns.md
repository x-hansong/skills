# Voice Standard and 7 Slide Anti-Patterns

This reference defines the target vocal register, the three-tier carrier gradient, four decidable diagnostic tests, and the 7-category slide audit order for technical presentation copy.

---

## 1. Target Register & Three-Tier Carrier Gradient

Negative word lists alone fail: stripping AI buzzwords without an architectural register floor pushes the model to the opposite extreme — flattening real system abstractions into casual business-script talk (`"共用一套代码"`, `"写脏生产库"`). Aim for **crisp senior-architect precision**: zero corporate hype, zero telegraphic single-character fragments, and zero code-plumbing flattening.

Match vocal density to the **Three-Tier Carrier Register**:

1. **Slide Titles, Layer Headers & Core Architecture Modules:** Use **canonical domain and system-architecture nouns** (`统一 Agent 运行时`, `分支写隔离`, `工具分级加载与统一执行`). Never expand a module header into a chatty spoken sentence (`1. 线上、评测与训练共用同一套服务代码`) or flatten an architectural layer into code-reuse talk (`线上代码复用`).
2. **Challenge / Solution / Impact Cards & Flowchart Steps:** Use **crisp written-engineering clauses** with standard technical predicates (`产生训评偏差`, `污染生产库`, `高并发数据冲突`) and complete two-syllable verbs/measure words (`容易冲突`, `只能试 1 轮`, `4 个团队`). Avoid both telegraphic single-character contractions (`易冲突`, `关兜底`, `写拦截`) and loose conversational phrasing (`如果…直接连会写脏生产库，批量并发跑还会…`).
3. **Speaker Notes:** Use **natural spoken cause-and-effect sentences** — the primary home for conversational transitions, why an alternative was rejected, enumerated sub-categories, and metric scope boundaries.

Keep every edit inside four tension boundaries:

- **Architecturally sharp without puffery.** Name real system abstractions with standard industry terms (`统一运行时`, `前缀缓存`, `读写分流`) while stripping empty consulting wrappers (`赋能闭环`, `硅基范式`).
- **Compact without becoming telegraphic.** Fit tight boxes by cutting throat-clearing prefixes, intra-item repetition, and empty tail clauses — never by chopping natural two-syllable words into single-character classical tokens (`易`, `仅`, `禁`, `返`) or dropping measure words (`4 团队`, `2.8 万+`).
- **Outsider-legible without dumbing down.** Translate internal project rebrands, team slang, and unprimed abbreviations into externally legible system roles or capability leaps. Keep standard technical terms (`RAG`, `Serverless`, `对象存储（OSS）`) and gloss non-obvious acronyms inline on first appearance.
- **Visual-light, notes-rich.** Architecture cards carry the constraint, design choice and verified outcome (`≤ 3` points per card). Let diagrams show the control in action and notes explain trade-offs. Keep limits that change the conclusion visible.

---

## 2. Four Decidable Diagnostic Tests

Apply these four tests to judge any line on a slide:

1. **Carrier-Matched Read-Aloud Test.**
   - For **cards, flow steps, and Speaker Notes**, read the line aloud to a peer architect: if nobody says `"人工改码评测"`, `"年初人工串行"`, `"仅返总分"`, or `"Prompt edit hard fix"` in real engineering discussion, expand the compression slop (`"人工调试"`, `"人工处理"`, `"只返回总分"`, `"Prompt tuning alone cannot fix..."`). Offloaded **Speaker Notes** must also avoid 60+ character double-dash nested written sentences (`"没有选 X——因为…——而是…"`): state the chosen architecture first in one clean sentence, then add a short spoken sentence on why the alternative was rejected.
   - For **slide titles and architecture module headers**, ask whether a staff architect would write that term as a canonical box name on a system diagram — keep crisp noun phrases (`"Unified Agent Runtime"` / `"训推评统一 Agent 运行时"`) rather than conversational explanations.
2. **Cold-Panelist Test.**
   - *Insider-rename, unexpanded-count & unprimed-term check:* Assume an external senior engineer with zero knowledge of your team's history or later slides. Replace zero-signal renames (`"支撑星云全面升级为灵犀"`) with capability transitions or scale (`"推动产品从单轮问答演进为个人购物助手"`). Watch for **unexpanded taxonomy counts** (`"按需拉起 5 类动态隔离环境"` when neither diagram nor card names the 5 types — inviting needless Q&A challenges) and **unprimed cross-slide shorthand** (e.g., bare `"评测与采样"` / `"sampling"` on an evaluation slide one page before reinforcement learning is introduced, where cold panelists hear `"线上流量抽样"` / `"live traffic sampling"` rather than `"强化学习训练采样"` / `"RL trajectory rollout"`).
   - *Context-colliding homonym & baseline-precision check:* Catch terms that collide with the slide's primary topic — e.g., `"经统一代理入口调用"` (meaning a tool proxy) on an **Agent** slide misleads reviewers into thinking you added a Sub-Agent (`"通过统一调用入口执行"`); `"预检索"` sounds like offline index building (`"明确意图提前检索"`); low-level plumbing phrasing like `"动态变量打断前缀缓存"` is slower to parse than `"提示词前缀变化导致缓存失效"`. Avoid baseline oversimplifications **when they contradict facts stated elsewhere in the deck or notes** (e.g., calling a legacy workflow `"单步生成"` when earlier slides/notes state it also ran fixed database queries → `"多了模型调工具的推理轮次"`; never assume unstated baseline behavior without evidence).
   - *Timeline, rollout-status & mental-arithmetic check:* Audit numbers and deployment states the way a skeptical panelist cross-checks them live:
     - **Stale rollout residue:** Catch transitional milestone phrases left over from weekly reports (`"预发全量切流"`, `"灰度联调完成"`) that puzzle outsiders ("how does staging carry full traffic?") and contradict `"常态化支撑 2.8 万+ 条评测"` or `"已上线日常运行"` on the same or adjacent slides. Recommend replacing the stale phrase with the steady-state guarantee (`"生产库零污染"`) and offer a trade-off check in case it refers to a separate staging-only scope.
     - **Duration-vs-frequency arithmetic clash:** If a slide pairs `"跑一轮要 2~3 小时"` with `"每天只能试 1 轮"`, reviewers immediately calculate an 8-hour workday and question why only one run happens. Never erase numbers silently — flag the arithmetic nitpick risk, center the primary rewrite on the real mechanism blocker (`"部署和跑评测都要在网页上手动操作，没法自动连续跑多轮实验"`), and offer keeping the raw frequency as an explicit trade-off.
3. **Deletion & Referent Tests.**
   - *Deletion test:* Delete leading `Category:` tags inside already-titled cards, empty tail clauses (`"难以满足实时交互要求"`), subtext that merely rewords its bold headline, or an **orphan top summary banner** that breaks deck-wide layout consistency and repeats the previous slide's scale context.
   - *Referent test:* Strip nouns that describe the slide/diagram artifact rather than the system — `"拦截样张"`, `"单周实证"`, `"读写推演"`, `"详见 P16"`, `"上半图 ·"`.
4. **Two-Layer Offloading Test.** When a card bullet crams *outcome + cross-team implementation action + defensive scope qualifier* into one breathless clause, keep the outcome on the card and move the action, caveat, or category breakdown into breathable Speaker Notes sentences.

---

## 3. Slide Audit Order

Audit items 1 through 7 in order. Structural clutter, scope mismatches, and timeline contradictions must come out before word-level polishing.

### 1. Slide Overload, Orphan Banners, Duplicate Callouts, and Timeline / Arithmetic Clashes

- **Symptoms:**
  - **Orphan or zero-increment top summary banners:** A full-width banner beneath the slide title on an isolated page (where sibling slides have none) repeating the previous slide's scale (`"业务升级为个人购物助手（单日咨询近 1500 万次）"`) plus a generic `"原有架构遇到瓶颈"` transition that squeezes the main containers vertically.
  - **Stacked visual callouts & chart-card metric duplication:** Hanging a floating red capsule above a flowchart step while the bottom return arrow and right card repeat the same bottleneck; or a summary card bullet restating the exact `2.1% → 2.9% (+38%)` series already plotted in an adjacent chart, or repeating the same award 3 times on one page.
  - **Stale rollout-status contradictions, arithmetic clashes & micro-constants:** Transitional rollout residue (`"预发全量切流"`) clashing with `"常态化运行 / 已上线"`; paired numbers failing live mental arithmetic (`"跑一轮 2~3 小时"` + `"每天只能试 1 轮"`, or `"支持连续运行 16h"` directly above `"数小时"`); or low-level byte caps (`≤20KB`, `≤4K 字符`) cluttering a macro architecture layer.
  - **Intra-item self-repetition, empty tail padding & card line-count overflow:** Subtext repeating its bold headline; bullets trailing off with zero-information clauses (`"…响应明显变慢，难以满足实时要求"`), wrapping into `3 × 3 = 9` lines inside a 6-line card; narrow centered capsules cramming comma-split sentences; or process actions (`"联合底层平台提供命令行工具链"`) and defensive qualifiers (`"覆盖范围内…"`) stuffed into a Results card.
- **Fix:** Keep one authoritative placement per fact. **Delete orphan recap top banners outright** (move transitions to Speaker Notes; rewrite a top bar in place under item 5 *only* when the slide intentionally uses a takeaway-bar layout for its sole architecture thesis). Delete duplicate chart bullets from adjacent summary cards (tightening the card title to match remaining items) and remove redundant floating flowchart capsules. Resolve stale rollout residue (`"预发全量切流"` → `"生产库零污染"`) and arithmetic clashes via mechanism-focused rewrites plus explicit author trade-offs, flagging any sibling slides/notes repeating the clashing phrase. Cut empty tail padding and intra-item repetition so cards stay strictly within their total wrapped-line ceiling (e.g., `3 × 2 = 6` lines).

### 2. Zero-Information Rebrands, Unexplained Jargon, Homonyms, Unexpanded Counts & Unprimed Terms

- **Symptoms:**
  - Internal product renames presented as self-explanatory results (`"支撑 X 全面升级为 Y"`).
  - Team shorthand (`"主问答"`, `"单任务修复"`, `"每轮常驻"`, `"前置预判"`, `"免改表"`), **context-colliding false-friend homonyms** (`"统一代理入口"` on an Agent slide; `"预检索"`), **deck-contradicting baseline simplifications** (claiming legacy was `"pure single-step generation"` when earlier slides/notes document fixed DB queries), or org metaphors for software modules (`"扩建多模态与风控垂直小队"` — sounds like requesting headcount).
  - **Unexpanded taxonomy counts:** Writing `"按需拉起 5 类动态隔离环境"` on screen without explaining which 5 types exist anywhere on the slide.
  - **Unprimed cross-slide shorthand:** Using bare `"采样"` for RL trajectory rollout one slide before the RL chapter/page appears (external reviewers default to `"线上流量抽样"`).
  - Dense insider noun stacks (`"前置意图分错无法补救，跨场景复合问题答不全"`).
- **Fix:** Translate internal names, homonyms, and org metaphors into unambiguous roles (`"核心问答"`, `"单个问题修复"`, `"默认加载文件"`, `"通过统一调用入口执行"`, `"明确意图提前检索"`, `"扩展多模态与风控专项修复能力"`). For unexpanded taxonomy counts, recommend dropping the bare count on screen (`"按需拉起独立隔离环境"`) while enumerating the categories in Speaker Notes, and offer keeping the number with prepared Q&A notes as Option B. Qualify unprimed cross-slide terms on first appearance (`"强化学习训练采样"`). Unpack dense noun stacks into clear conditional clauses (`"第一步意图一旦分错就没法补救，同时问多个场景也答不全"`).

### 3. Broken Parallel Grammar, Container Scope / Granularity Mismatches, Challenge–Solution Disconnects & On-Slide Pseudo-Code

**Case substitution test for architecture cards.** Replace the example mentally with another instance of the same failure. If the challenge disappears, identify the shared constraint. If the wording fits almost any system, restore the condition that makes this decision necessary. Use only facts supported by the supplied material.

**Read the whole slide before expanding a card.** Read the challenge and solution without field names or step sequences. What did the team choose to share, isolate, delegate or protect, and why? Check any gap against the diagram, example, measurements and notes. If these explain the decision together, keep the concise cards. If a gap remains, fix only the part responsible and flag anything outside scope. Keep qualifications that change the claim visible on the slide.

For example, “Concurrent replays can interfere with one another” is enough when the solution names per-job isolation and the diagram shows each job writing and reading its own state. The talk can explain a possible collision. If the only visible label is “Improve reliability” and the diagram also omits the control, recover the actual decision from the notes if supported.

**Check for lost scope when making a challenge more concrete.** If a reader would think the design solves only the example, keep the broader constraint. “Live requests prioritize availability. Experiments need every response to come from the assigned model.” explains why routing differs. Replacing that challenge with “Disable fallback on timeout” would hide the reason and narrow the concern to timeouts.

When only a diagram example feels abstract, keep the architecture title and sound challenge and solution cards intact. Replace the vague label locally with the smallest supported contrast, such as “quantity validation” becoming “submitted 0, minimum 1”. Keep the module name above it. Move incidental dialogue to speaker notes if in scope. If a value is illustrative, label it accordingly and keep it separate from measured outcomes.

For example, “read the report, compare scores, save a file” describes procedure. “Continuous improvement through version management” supplies no selection rule. If the source supports it, write “Keep the analysis from every trial. Only a candidate that wins on independent validation replaces the baseline.” Leave the individual trials in the comparison table.

**Match the claim to the evidence.** On a technical detail slide, remove the project name mentally. If only a common technique and a promise remain, look in the slide and its notes for the failure condition and the specific action that changes the outcome. Keep familiar terminology when the mechanism is already clear. Scope labels, navigation and diagrams that already carry the proof need no extra prose.

- Read the claim and result together. Coverage counts establish reach. Reliability calls for successful attempts, recovery rates or a documented failure trace. A single trace proves behavior on that case only. A cache hit rate cannot by itself establish a latency gain.
- If local notes supply a direct measure, promote it with the original cohort, units, timeframe and comparison. Move secondary scale to context or notes. Respect the chapter's reveal order. Keep chapter totals for the finale when one exists.
- If evidence is missing, preserve counts and placeholders, narrow the claim to the demonstrated behavior and identify the missing measurement in the review. Never transplant a nearby metric or invent a number, cause, previous system or control. Keep material limits such as manual review or partial rollout visible.

- **Symptoms:**
  - **Challenge ↔ Solution target disconnect:** In a `技术挑战 / 技术方案 / 成果` card stack, a Solution bullet highlights a dedicated concurrency or safety mechanism (`"通过环境锁与库分支锁防止并发干扰"`), while the Challenge card only mentions production pollution and completely omits the concurrent data-collision pain point — leaving the mechanism unmotivated.
  - **Diagram-entity granularity mismatch:** A container header names the wrong entity level for its contents — e.g., `"BranchDB 隔离分支表 #102"` sitting over rows from **two distinct tables** (`order_record` and `after_sale_todo`), where the isolated unit is actually a database branch (`"隔离库分支 #102"`).
  - **Half-duplicate split-box headers:** Left diagram box (`"ShopMate 1.0 问答架构"`) and right problem box (`"ShopMate 问答架构"`) describing two sides of the **same legacy system** under slightly different bare-noun titles, or dropping modifiers across sibling labels (`"12 个微调模型"` vs. `"12 个专用微调模型"`; `"平均周期 11.5 天"` vs. `"平均修复周期 11.5 天"`).
  - **Container header/badge scope overreach & misaligned `N → N` arrow pairs:** A `"业务升级后的新要求"` box sneaking in a supply-side tech trend (`"基座模型升级快"`), a corner badge (`"端到端评测卡在 0.68"`) governing a cost/retraining bullet unrelated to accuracy, or a `3 bullets ──▶ 3 bullets` visual packing left 1+2 into right 1 and leaving right 2 dangling.
  - Cramped raw JSON/code strings (`{"desc":"仅查商品｜店铺→shop_search",...}`) on overview cards, or sibling tags mixing incompatible parts of speech (`"提示词冲突"` | `"工具描述"` | `"常规代码与参数调优"`).
- **Fix:** Tie each mechanism to a supported problem or requirement. Mention concurrent writes only when the source establishes the risk. Match container titles to the exact entity granularity shown inside (`"隔离库分支 #102"`), while leaving already-clean concrete micro-artifacts (sample user prompts, `<tool_call>` read/write rows) untouched. Ensure every container header and corner badge strictly governs **all** items inside it, and align explicitly paired `N → N` arrows row-for-row. Allow multiple problems to share a solution on a global map. For same-subject left/right boxes, recommend merging under one shared full-width header (or, when template layout slots are locked by a deck spec, pairing explicit role headers `"原有 1.0 意图路由架构"` ↔ `"1.0 架构的主要问题"`). Replace cramped raw JSON/code strings with a compact 2–4 row structured field summary matched to the payload's schema (e.g., `工具描述 / 输入参数 / 返回结果` for a tool schema, or `状态 / 缺失字段 / 处理动作` for an API error response) and align sibling tags to one grammatical role (`提示词冲突 ｜ 工具描述不清 ｜ 常规代码与检索参数问题`).

### 4. Outline Meta-Language and Self-Certifying Scaffolding

- **Symptoms:** Cross-slide pointers and layout geometry left on screen (`"→P10"`, `"详见 P16"`, `"催生下章…"`, `"上半图 ·"`, `"（对准步骤 3）"`), diagram-narration words (`"BranchDB 读写推演"` instead of `"读写分流与分支隔离机制"`), self-certifying labels (`"拦截样张"`, `"真实复合 Query"`, `"单周实证"`), and self-congratulatory commentary (`"这组压测对比最有说服力地证明了…"`).
- **Fix:** Name the domain object or mechanism directly (`"防刷分拦截案例"`, `"复合提问示例"`, `"单周运行数据（320 单）"`, `"读写分流与分支隔离机制"`), delete self-commentary, and move cross-slide transitions to Speaker Notes.

### 5. Consulting Packaging and Mechanical `Category:` Prefixes

- **Symptoms:** Consulting methodology wrappers (`"跨团队推广三步法"`, `"全栈赋能闭环"`, `"定方向、划边界与上线审核"`), mechanical `4-char:` prefixes inside an already-categorized card (`"技术挑战"` containing `"延迟瓶颈：… / 状态割裂：… / 维护昂贵：…"`), and performative `"不是 X，而是 Y——更快、更稳、更智能"` top takeaway bars.
- **Fix:** Call workflows what they are (`"外部团队接入流程"`, `"人工只需确认方案、做上线前审核"`). Strip all `XXXX：` prefixes inside already-titled cards so bullets begin directly with crisp clauses. On slides that intentionally use a takeaway bar, rewrite `"不是 X 而是 Y"` rhetoric into a direct architecture + problem statement (`"统一单模型主循环架构，解决多跳调用耗时长与多模型维护成本高的问题"`).

### 6. Pompous Buzzwords vs. Misapplied Pseudo-Architecture Terms (Calibrate, Never Flatten)

Separate **empty hype** from **misapplied architecture coinages** — they require opposite fixes:

- **6A. Empty academic/corporate buzzwords & gaming slang → strip to concrete engineering meaning:**

  | Hype / Gamified Slang | Crisp Engineering Replacement |
  | :--- | :--- |
  | `将规划能力内化进主模型` | `结合强化学习提升主模型的规划能力` |
  | `构建可交互模拟环境与奖励机制` | `搭建模拟环境与打分机制` |
  | `超长记录动态浓缩` | `长期记录的整理与更新` |
  | `效率扩面` / `能力扩面` | `扩大线上问题自动解决范围` / `拓展可处理的问题类型` |
  | `形成服务前到服务后闭环` (vague) | `持续收集后续反馈与偏好，让回答更贴合个人情况` |
  | `常驻文件（首轮注入）` | `默认加载文件` |
  | `更新最优版本（擂主）` | `更新最优版本` |

  *Protect literal domain terms:* Keep `"闭环反馈控制"` and `"端到端评测"` when naming an actual control loop or test scope.

- **6B. Misapplied or coined pseudo-architecture terms → calibrate to canonical system-architecture terminology (NEVER flatten into casual code-reuse talk):**
  When an author coins `"同构运行内核"`, `"双锁网关"`, or `"写库隔离"`, the slot needs an **architectural abstraction name**, not casual business-dev talk. Diagnose why the coinage misfires (e.g., `"同构"` implies two separate implementations with similar shapes, hiding the win of a single execution layer; `"内核"` implies an OS/C++ kernel) and calibrate to a **standard system/AI-infra term at the same architectural elevation**:

  | Misapplied / Coined Term | Flattened Slop (AVOID) | Canonical Architecture Term (TARGET) |
  | :--- | :--- | :--- |
  | `线上线下同构 Agent 运行内核（一套执行代码）` | `线上、评测与训练共用同一套服务代码` / `线上代码复用` | `训推评统一 Agent 运行时` *(or `训推同源运行时`)* |
  | `同构内核与写库隔离` | `线上链路复用与数据库写隔离` | `统一 Agent 运行时与分支写隔离` |
  | `双锁网关（高并发互不串扰）` | `加两把锁防止批量跑互相覆盖` | `并发隔离（环境锁 + 分支锁）` / `高并发状态互不干扰` |
  | `另写简化脚本易和线上不一致` | `如果另写脚本容易不一致` | `离线另建模拟脚本，容易与线上链路产生训评偏差` |
  | `直接调工具写操作污染数据库` | `直接连会写脏生产库，批量跑互相覆盖` | `直连线上工具会污染生产库，高并发执行还会产生数据冲突` |

  *First-turn naming gradient rule:* Whenever calibrating a core architecture term that recurs across multiple slides, **offer a naming-register choice in `Trade-offs to confirm` on Turn 1** — Option A (canonical industry architecture term, e.g., `Unified Agent Runtime` / `统一 Agent 运行时`, recommended) vs. Option B (root-calibrated alternative or plain mechanism phrase, e.g., `训推同源运行时` / `线上执行链路复用`) — together with the exact cross-slide sync list.

- **6C. English deck equivalents:** Strip empty corporate/academic verbs (`"operationalize holistic synergy"`, `"internalize planning capabilities"`, `"champion model"`) to concrete mechanisms (`"train planning via RL"`, `"active baseline model"`), and calibrate coined pseudo-architecture nouns (`"isomorphic execution kernel"`, `"dual-lock gateway"`) to standard systems terms (`"Unified Agent Runtime"`, `"Concurrency Isolation (Env + Branch Locks)"`) without flattening them into chatty `"share the same service code"` prose.

### 7. Box-Anxiety Contractions, Objectless Compounds, Verb Collisions, Dropped Measure Words & Bad Line-Wrap Splits

- **Symptoms:** Narrow containers tempt authors and models into classical single-character fragments, objectless compound headers, verb-on-verb collisions, mid-sentence word echoes, dropped measure words, or awkward line-wrap splits:

  | Telegraphic / Compressed Slop | Crisp Engineering Form |
  | :--- | :--- |
  | `新旧信息易冲突` / `修改易引发回退` | `新旧信息容易冲突` / `改一处容易导致其他场景效果回退` |
  | `每天仅能试 1 轮` / `评测得分仅 0.68` | `每天只能试 1 轮` / `端到端评测卡在 0.68` (or `只有 0.68`) |
  | `仅返总分` / `禁读验证原题` | `只返回总分` / `验证集评测不暴露题目` |
  | `关兜底 + 写隔离` / `写拦截` | `关闭降级兜底 · 分支写隔离` / `拦截测试写入` |
  | `秒级克隆 Fork 分支` / `秒级 Reset` | `秒级克隆隔离分支` (drop EN/ZH tautology) / `秒级清理重置` |
  | `单靠改 Prompt 难根治…` | `光靠改提示词很难解决…` |
  | `人工改码评测` / `年初人工串行` | `人工调试` / `人工处理` (or `原有人工流程`) |
  | `分级按需加载与执行解耦` (missing object) | `工具分级加载与统一执行` |
  | `按需调找店铺` / `装配商品卡` / `写限流` | `按需调用找店铺` / `渲染商品卡片` / `重复调用拦截与限流` |
  | `统一工具执行层负责并发，统一做参数校验` | `统一工具执行层负责并发调用，集中处理参数校验` |
  | `接入 4 团队` / `离线评测（2.8 万+）` | `已落地 4 个团队` / `离线回归评测（2.8 万+ 条）` |
  | `防模型编造、防记错账号` / `校验不过保留旧版` | `防止模型乱编或记错人` / `核对不过就不覆盖旧文件` |
  | `1. 先建自动化评测 → 2. 跑通…` (dangling `先`) | `1. 搭建自动化评测 → 2. 跑通…` |

- **Fix:** Restore natural two-syllable Chinese verbs (`容易`, `只能`, `只返回`, `关闭`, `拦截`, `调用`, `渲染`), explicit title objects (`工具分级加载`), varied verbs to break close-range echoes (`统一…集中处理…`), and required units/measure words (`个`, `类`, `条`, `次`). **In English decks**, expand article-dropped telegraphic headline-ese (`"Prompt edit hard fix regression"` → `"Prompt tuning alone cannot prevent regressions"`), supply missing objects on abstract noun stacks (`"Execution decoupling"` → `"Tiered tool loading & unified execution"`), replace weak nominalizations (`"Perform validation of parameters"` → `"Validate parameters centrally"`), and attach explicit nouns to bare counts (`"4 teams / 28k+"` → `"Adopted by 4 teams · 28k+ regression cases"`). Reclaim width by trimming empty tail clauses rather than re-contracting verbs. When pixel widths or measurement helpers are available, verify wrapped lines so core nouns (`上下 / 文`) and `number + unit` pairs (`20 / 个`, `28k / cases`) never split across line breaks.
