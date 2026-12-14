# Desensitized Multi-Slide Contrast Atlas (Before → After + Boundary Cases)

Use these domain-neutral multi-slide slices as **structural calibration and output-format anchors**, never as literal domain text to copy. All examples use two fictional engineering systems — **`ShopMate`** (an e-commerce shopping assistant) and **`DevPilot`** (an automated bug-triage and repair platform) — to demonstrate cross-slide spoiler relocation, `总—分—总` hierarchy alignment, and exemption boundaries.

---

## Part A: Target Benchmark Arcs (`总—分—总` Without Spoilers or Causal Gaps)

A clean 5-slide technical battle chapter reveals information in strict progressive layers using one of two coherent `总—分—总` opener patterns:

### Pattern 1 — Spatial Architecture-Map Opener *(recommended for system/architecture replacement chapters)*
- **S09 (`导购问答架构升级 - UnifiedAgent 整体架构` · 总起):**
  - *Left diagram:* `1.0 意图路由架构（12 条独立工作流与微调模型，卡在 0.68）──架构升级──▶ 2.0 UnifiedAgent 四层整体架构`, stamping three mechanism anchors directly on the diagram (`① 工具分级加载 / 统一执行`, `② 20 项工具规范`, `③ 提前检索 · 固定前缀缓存`) + one end-to-end composite query trace.
  - *Right 3 cards:* Cross-generation challenges → 3 core mechanisms matching `①/②/③` → architectural coverage scope (`统一承接售前、比价与售后多类场景，接入 70+ 个工具与 15+ 个业务 Skill`; **zero finale benchmark/GPU totals**).
- **S10 (`UnifiedAgent 架构 - 工具分级加载与统一执行` · 分 1 / 锚点 ①):**
  - *Visuals & local results:* Unpacks 3-tier on-demand loading (`常驻工具从 70+ 个压缩至约 18 个，工具列表固定不变，Skill 支持 5 分钟热更新`) + unified tool execution & text-vs-order-card decoupled rendering.
- **S11 (`UnifiedAgent 架构 - 工具标准化与效果优化` · 分 2 / 锚点 ②):**
  - *Local milestone:* `不微调模型情况下，端到端评测追平 1.0 基线（0.68），沉淀 20 项工具接入规范`.
- **S12 (`UnifiedAgent 架构 - 全链路耗时优化` · 分 3 / 锚点 ③):**
  - *Local milestone:* `端到端平均耗时从 5.8s 压回 4.1s，前缀缓存命中率从 68% 提升到 89%`.
- **S13 (`导购问答架构升级 - 整体成果` · 总收):**
  - *First and only full detonation of chapter-wide business & infra payoffs:* `升级新一代基座零代码改动评测跃升至 0.73（+5pp），线上 AB 转化率 +38%` / `下线 12 条独立工作流与 12 个专用微调模型，GPU 利用率 22%→52%（节省 55% 推理卡）`.

### Pattern 2 — Same-Generation Bottleneck/Challenge Decomposition Opener *(when keeping a Thinking opener slide)*
- **S09 (`导购问答架构升级 - 架构演进思考` · 总起):**
  - *Upper:* Left evolution anchor (`1.0 意图路由 [卡在 0.68] ↓ 升级 UnifiedAgent 单主模型`) → Right **3 production landing challenges of 2.0** (`1. 12 条工作流合并后 70+ 个工具全放进上下文容易选错` / `2. 去掉专用微调改用通用大模型后，初期评测低于 1.0 基线 0.68` / `3. 多了调工具的推理轮次且前缀缓存易失效，首字耗时从 3.0s 涨到 5.8s`) — **never** listing 1.0 GPU-fragmentation pain above while solving 2.0 latency below.
  - *Lower:* `①/②/③` roadmap cards biting `1:1` onto Challenges `1/2/3` and matching `S10–S12` sub-titles verbatim (`*(Zero outcome numbers here.)*`).

---

## Part B: 9 Multi-Slide Before → After Calibration Slices

### 1. Opening Timeline Inversion & Parent-Child TOC Collision

- **Deck slice:** `S05` (Business Scope) → `S06` (1.0 Pain Points) → `S07` (Top-Level Solution) → `S08` (Section Divider TOC).
- **Before:**
  - `S05 左图 · 3 个红框职责域`: `导购主对话（UnifiedAgent：Skill · Tool 动态管理）` / `用户偏好记忆（跨季订单与尺码偏好）` / `线上工单自动修复（DevPilot 闭环）`
  - `S05 右上卡 · 我的工作`: `工单效能工程：建设线上 badcase 自动定位、修复与回归验证闭环，缩短处理周期`
  - `S06`: Steps backward to `1.0 静态意图路由（0.68）` + `人工跨分支排障（平均 11.5 天）`.
  - `S07`: Presents `Agent 架构升级 = UnifiedAgent + 偏好记忆系统` and `工单效能工程 = 单问题自动修复 | 全流程自动流转`.
  - `S08 章节目录`: `01 Agent 架构升级` / `02 工单效能工程` / `03 偏好记忆系统升级` / `04 团队建设`
- **Why it fails:**
  1. `S05` leaks 2.0 solution names (`UnifiedAgent`, `Skill · Tool`, `自动修复闭环`) before `S06` introduces 1.0 pain points, inverting the timeline.
  2. `S07` defines `Agent 架构升级` as the parent of both Q&A and Memory, yet `S08` lists `01 Agent 架构升级` as a flat sibling beside `03 偏好记忆系统升级` (parent-child collision).
  3. `S07` sub-labels (`单问题自动修复 / 全流程自动流转`) drift from `S16/S17` titles (`单问题自动迭代 / 多 Agent 工单自动流转`).
- **Suggested Replan Table:**

  | Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |
  | :--- | :--- | :--- | :--- |
  | `S05 左图 · 职责红框` | `导购主对话（UnifiedAgent：Skill · Tool 动态管理）` / `线上工单自动修复` | 尚未讲 1.0 痛点就提前剧透 2.0 架构与自动修复解法，翻到 S06 时间线倒置 | `导购主对话（多轮导购 · 任务规划）` / `用户偏好记忆（跨季订单与尺码偏好）` / `线上工单修复与迭代（定位修复 · 回归准出）` |
  | `S05 右上卡 · 我的工作` | `建设线上 badcase 自动定位、修复与回归验证闭环` | 提前把 S07 才亮牌的自动化解法写成背景职责 | `主导线上 badcase 修复与回归验证体系建设，缩短问题处理周期` |
  | `S07 右框 · 子模块` | `单问题自动修复` ｜ `全流程自动流转` | 与后文 S16/S17 实际分项页标题名词飘移 | `单问题自动迭代` ｜ `多 Agent 工单自动流转` |
  | `S08（及各章过渡页）目录 01` | `01 Agent 架构升级` | 与 `03 偏好记忆系统升级` 父子概念平级撞名 | `01 导购问答架构升级`（同步更新 S09/S13 标题前缀） |

- **Speaker Notes Sync:** Update `S05` narration to introduce neutral ownership domains (`"一是导购主对话，负责多轮选购与任务规划……三是线上工单修复与迭代体系"`), holding `"UnifiedAgent"` and `"自动流转"` until `S07`.

---

### 2. Baseline Slide False Umbrella Grouping & Overview-vs-TOC Order Jump

- **Deck slice:** `S06` (Current Issues — left diagram vs. right 3 pain-point cards) → `S07` (Solution Map) → `S08` (TOC).
- **Before:**
  - `S06 左图大框标题`: `ShopMate 1.0 在线架构现状` — wraps `前置意图分类`, `偏好记忆数据库`, AND `每周数百单人工排障与手动部署评测（1 轮/天）` inside one single system boundary box.
  - `S06 右栏痛点顺序`: `1. 导购问答 (0.68)` → `2. 偏好记忆 (0.54)` → `3. 线上工单修复 (11.5天)`, whereas `S08 目录` presents `01 导购问答升级` → `02 工单效能工程` → `03 偏好记忆升级` (items 2 and 3 swap places!).
- **Why it fails:**
  1. Online Q&A routing, user memory storage, and offline human bug-fixing workflows are three distinct engineering dimensions; stuffing offline human ops into `"ShopMate 1.0 在线架构现状"` misrepresents system boundaries.
  2. Presenting pain points as `A → B → C` on `S06/S07` and jumping to `01 A → 02 C → 03 B` in the chapters breaks the viewer's mental index.
- **Suggested Replan Table:**

  | Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |
  | :--- | :--- | :--- | :--- |
  | `S06 左半区 · 现状图` | 单张大框 `ShopMate 1.0 在线架构现状` 包住意图路由、偏好数据库与线下人工修单 | 把在线问答、记忆存储和线下人工排障三件不同维度的事误归进同一个“1.0 在线架构”框内 | 拆分为上下三块独立现状流程图（`原有导购问答 1.0` / `原有偏好记忆系统` / `原有线上问题修复流程`），与右栏三张瓶颈卡逐行 1:1 对齐 |
  | `S06 / S07 第 2、3 项顺序` | `问答 → 记忆 → 工单修复`（与 S08 目录 `01 问答 → 02 工单 → 03 记忆` 顺序跳变） | 痛点/总图顺序与实际章节展开顺序不一致 | 将 S06/S07 第 2、3 项顺序调为 `问答 → 工单修复 → 记忆` 与章节目录 1:1 咬合（或作为显式取舍项供确认） |

---

### 3. Sub-Slide 1 Premature Business Payoff & Ambiguous Prefixes

- **Deck slice:** `S09–S13` (5-slide architecture upgrade chapter).
- **Before:**
  - `S09 上半区 · 问题拆解`: Prematurely draws the `2.0 UnifiedAgent` main-loop diagram instead of dissecting why 1.0 plateaued at `0.68`; `S09 下半区` lists two vague slogans not mapped to `S10–S12`.
  - `S10 标题`: `导购架构升级 - UnifiedAgent 整体架构`
  - `S10 右卡 3 · 成果`: `一套架构统一承接售前、比价与售后全场景，下线原有的 12 条独立工作流与微调模型`
  - `S11`: Explains how initial un-tuned accuracy fell below `0.68` and climbed back to `0.68`.
  - `S12`: Explains how multi-turn latency jumped to `5.8s` and was cut back to `4.1s`.
  - `S13 整体成果`: Repeats `下线 12 条独立工作流与微调模型` alongside `0.68 → 0.73` and `省 55% 推理卡`.
- **Why it fails:** Drawing 2.0 in `S09`'s problem zone skips 1.0 root causes and duplicates `S10`; announcing full production retirement of all `12` legacy workflows on `S10` makes `S11` (still struggling to match `0.68`) and `S12` (fixing `5.8s` latency regressions) feel chronologically backwards, while stealing `S13`'s thunder. Also, calling `S10` `导购架构升级 - 整体架构` hides the `总（S09）— 分（S10/11/12）— 总（S13）` hierarchy.
- **Suggested Replan Table:**

  | Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |
  | :--- | :--- | :--- | :--- |
  | `S09 上半区 · 问题拆解` | 提前画出 `2.0 UnifiedAgent` 单模型主循环与 Skill 加载框 | 问题拆解区未拆透 1.0 触顶根因就提前画 2.0 架构，与 S10 重复 | 移除 2.0 架构图，专门拆解 1.0 卡在 `0.68` 的三大瓶颈（① 单次静态路由分错无回退；② 固定流程锁死多步规划；③ 12 个微调模型算力分散、换基座需逐个重训） |
  | `S09 下半区 · 技术应对` | 两条宽泛口号，未对应后三页 | 与后文 S10–S12 三个分项缺少 1:1 模块映射 | 1 句总方向 + 与后三页逐字对齐的三卡：`① 整体架构与分级加载` / `② 问答效果优化` / `③ 全链路耗时优化` |
  | `S10 标题` | `导购架构升级 - UnifiedAgent 整体架构`（或 `导购架构升级 - 整体架构`） | 沿用大章前缀且写“整体架构”像第二个总起页，且未与 S09 的 `①` 同名咬合 | `UnifiedAgent 架构 - 整体架构与分级加载` |
  | `S10 左图 · 主模型框` | `UnifiedAgent 主模型（Base-V2 / Base-V3）` | 提前并列下一代升级型号 `Base-V3`（S11 仍在讲切 Base-V2 追基线，Base-V3 零代码涨分属 S13 压轴成果） | `UnifiedAgent 主模型`（把换代 Base-V3 零代码跃升留到 S13 首次揭晓） |
  | `S10 右卡 3 · 成果` | `一套架构统一承接全场景，下线原有的 12 条独立工作流与微调模型` | 展开第 1 页就把全章终局结果报光，与后两页攻坚时间线倒置，掏空 S13 | `打通多场景共享多轮上下文，统一接入 70+ 个工具与 15+ 个业务 Skill` / `平时仅约 18 个高频工具常驻上下文，业务 Skill 支持 5 分钟热更新` |
  | `S11 / S12 标题` | `导购架构升级 - 问答效果优化` / `导购架构升级 - 全链路耗时优化` | 沿用一级大章前缀，看不出与 S10 并列同属 UnifiedAgent 方案的三个分项 | `UnifiedAgent 架构 - 问答效果优化` / `UnifiedAgent 架构 - 全链路耗时优化` |
  | `S13（总收）` | `0.68 → 0.73`、`下线 12 条独立工作流与 12 个微调模型`、`省 55% 推理卡` | 消除前序剧透后作为全章业务与算力总账首次集中引爆 | 画面保持不变 |

---

### 4. Triple-Repeated Metrics Hollowing Out Chapter Finale

- **Deck slice:** `S15` (Thinking) → `S16` (Sub 1) → `S17` (Sub 2) → `S18` (Overall Results).
- **Before:**
  - `S15 下层左框`: `阶段一：单问题自动修复` [右上胶囊：`单个问题：约 3 天 → 数小时`]
  - `S15 下层右框`: `阶段二：全流程自动流转` [右上胶囊：`自动处理周期：11.5 天 → 1~2 天`]
  - `S16（单问题自动迭代）右下成果`: `支持连续自动运行 16 小时，单类问题调试耗时从约 3 天缩短到数小时`
  - `S17（多 Agent 工单自动流转）右下成果`: `纳入自动流转的工单，平均处理周期从 11.5 天缩短到 1~2 天` / `自动解决约 25% 的线上工单`
  - `S18（整体成果）`: Plots `11.5 天 → 1~2 天（缩短 83%~91%）` and `自动解决约 25% 线上工单` for the **third time**.
- **Why it fails:** Cover `S18` and the audience already knows every headline number by `S15` and `S17`. By the time `S18` appears, its core chart delivers zero new information.
- **Suggested Replan Table:**

  | Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |
  | :--- | :--- | :--- | :--- |
  | `S15 下层 · 左框标题与右上签` | `阶段一：单问题自动修复` + 胶囊 `单个问题：约 3 天 → 数小时` | 思考总起页提前剧透结果数字，且标题与 S16 不一致 | 标题：`① 单问题自动迭代`<br>副标：`解决手动部署评测慢、单集调试容易过拟合`（删结果胶囊） |
  | `S15 下层 · 右框标题与右上签` | `阶段二：全流程自动流转` + 胶囊 `自动处理周期：11.5 天 → 1~2 天` | 提前剧透全章终局周期，且标题与 S17 不一致 | 标题：`② 多 Agent 工单自动流转`<br>副标：`解决每周数百单人工去重、派单与跨组转单排队慢`（删结果胶囊） |
  | `S16（分 1）` | 标题 `单问题自动迭代`；成果报单任务 `16 小时` 与单点调试 `约 3 天 → 数小时` | 作为分 1 单模块局部调试指标合理，且与 S15 `①` 已严格咬合 | 画面保持不变 |
  | `S17（分 2）右卡 3 · 成果` | `平均处理周期从 11.5 天缩短到 1~2 天` / `自动解决约 25% 的线上工单` | 分项页提前把 S18 全章总账报光，掏空总收页 | `打通 7×24 小时自动去重、按模块派单与跨团队转单闭环` / `多 Agent 独立审查与回归验证把关，保障上线修改全量评测无回退` |
  | `S18（总收）` | `11.5 天 → 1~2 天`、`自动解决约 25%`、`推广 4 个团队 + 行业大会分享` | 前序去剧透后，全章大盘总账在此首次集中引爆 | 画面保持不变（承接全部端到端效率与覆盖率总账） |

- **Speaker Notes Sync:** Strip `"压到几小时 / 压到 1 到 2 天"` from `S15`'s closing transition and strip `"11.5 天降到 1 到 2 天、解决 25%"` from `S17`'s ending sentence so spoken delivery also saves the reveal for `S18`.

---

### 5. Compact 2-Slide Chapter: Dimension Mismatch, Prose Recitation & Stranded Proof

- **Deck slice:** `S20` (Memory Evolution Thinking) → `S21` (Memory Solution & Results) — *only 2 slides in this chapter; no `S22` Finale exists.*
- **Before:**
  - `S20 下层 · 技术应对` (split into **2 left/right boxes** with 6 full sentences):
    - Left (`分层 Markdown 记忆文件`): `核心偏好摘要直接放进对话上下文` / `按家庭账号和品类分文件管理` / `每次结合整份文档合并更新旧记录`
    - Right (`云端文件存储 + 数据库原话校验`): `文件存放在对象存储（OSS）支撑亿级用户` / `数据库保留原始指令与账号归属` / `写回前自动核对尺码禁忌等关键信息`
  - `S21 左图`: Drawn as **3 horizontal layers** (`在线读写` / `数据存储` / `记忆构建`); `S21 右卡 2 · 技术方案` repeats the same 6 points from `S20`.
  - `S21 右卡 3 · 成果`: `偏好记忆评测：0.54 → 0.69（+28%）` / `线上 AB 实验中重复追问等 5 类负反馈明显下降` *(while `S21` Speaker Notes mention: `"91.8% 的会话首轮已带齐核心偏好，记忆检索调用率从 78% 降到 46.5%"`)*.
- **Why it fails:** `S20` (2 columns) and `S21` (3 layers) break visual decomposition mapping, `S20` recites `S21`'s full implementation details one slide early, and `S21`'s final payoff card looks thin because its hardest engineering ratio is stranded in Speaker Notes.
- **After:**
  - Restructure `S20 下层` to match `S09`'s overview style and map **1:1 to `S21`'s 3 layers**:
    - Banner: `升级为文件记忆方案：面向模型提供分层可读 Markdown 文件，底层用数据库记录原话出处与校验`
    - `① 在线读写`（`解决前置盲猜漏检与长历史超长`）：`核心摘要默认放进上下文` ｜ `详细历史按需检索读取` ｜ `用户当场纠错实时改文件`
    - `② 数据存储`（`解决亿级存储成本与记录溯源`）：`对象存储（OSS）存放分层文件` ｜ `按成员与品类分目录管理` ｜ `数据库记录原话与账号归属`
    - `③ 记忆构建`（`解决新旧偏好冲突与关键信息核对`）：`从对话与订单抽取核对身份` ｜ `结合完整文档合并替换旧记录` ｜ `写回前核对原话与关键禁忌`
  - **Keep `0.54 → 0.69（+28%）` on `S21 右卡 3`** (since `S21` is the chapter's payoff slide!) and promote the Notes metric onto screen: `91.8% 提问首轮已带核心偏好，记忆检索调用率从 78% 降至 46.5%`.
  - Offer **Trade-off Option B**: if the author wants all three chapters to have uniform 3-to-5-slide depth and has timing buffer, promote the Backup concurrency/compaction deep-dive into `S21.5`.

---

### 6. Closing Roadmap Self-Contradiction

- **Deck slice:** `S21` (Memory Solution) vs. `S25` (Future Plan, Column 2).
- **Before:**
  - `S21` claims solved: `针对长周期复购场景，结合完整文档合并更新替换过期偏好记录`.
  - `S25 中列 · 02 个性化与主动服务`: `针对复购等长周期场景，持续优化长期偏好记录的整理与更新效果`.
- **Why it fails:** A skeptical panelist asks immediately: *"Didn't you just tell us on S21 that you already solved long-term record updating?"*
- **After:** Narrow `S25` Column 2 to the genuine deep-water boundary acknowledged in `S21` notes and Backup: `针对跨年超长消费档案与多家庭成员频繁切换，持续打磨档案精简与上下文隔离`.

---

### 7. Clean `总—分—总` Arc & Legitimate Opening Macro Scale (Keep As-Is)

- **Input slice:**
  - `S05` shows neutral domain boxes (`核心导购问答`, `偏好记忆系统`, `工单修复体系`) and macro product scale in the bottom-right (`累计服务 1.2 亿用户，日均咨询 1500 万，全端 MAU [待填]`).
  - `S09–S13` already follows `S09` (1.0 root causes + `①/②/③` roadmap without numbers) → `S10–S12` (`UnifiedAgent 架构 - ...` with local technical metrics only) → `S13` (end-to-end `0.68→0.73` and `55%` GPU savings).
- **Required Verdict:** **保持原样 / 无需修改 (Keep as-is).** Do NOT strip `1.2 亿用户` from `S05` (macro business stakes are not a 2.0 mechanism spoiler), do NOT touch `[待填]`, and do NOT invent unnecessary edits.

---

### 8. Standalone 1-Slide Battle Without Separate Finale (Keep As-Is)

- **Input slice:** A deck's TOC lists `03 搜索链路改造（仅 S14 共 1 页）` followed by `04 团队建设（S15）`, and `S14` (`搜索链路改造 - 挑战、方案与成果`) carries `检索端到端相关性提升 12%，P99 耗时从 420ms 降至 190ms` in its bottom-right Results card.
- **Required Verdict:** **保持原样 / 无需修改 (Keep as-is).** Because there is no separate `搜索整体成果` finale slide after `S14`, `S14` legitimately owns its end-to-end payoff. Short-circuit immediately in prose — do **not** output a 4-column rewrite table and do **not** pad or tweak `S14`'s existing challenge or solution bullets.

---

### 9. Cross-Generation Causal Disconnect & Dual-Overview (`Thinking + 整体架构与局部机制`)

- **Deck slice:** `S06` (already covered 1.0 Intent Routing's 3 pain points) → `S09–S13` (5-slide architecture chapter).
- **Before:**
  - `S09（导购问答架构升级 - 架构演进思考）`:
    - *Upper (`1.0 三大问题`, repeating `S06`)*: `1. 第一步意图分错无法补救，多分支上下文不通` / `2. 调用步骤写死在代码里，不能自主补调工具` / `3. 维护 12 个专用微调模型，算力分散、升级重训成本高`
    - *Big downward arrow `▼` to Lower (`技术应对 ①/②/③`)*:
      - `① 整体架构与分级加载（解决 70+ 工具全放进上下文容易选错）`
      - `② 问答效果优化（解决通用模型不微调、初期低于 0.68）`
      - `③ 全链路耗时优化（解决多轮调工具、首字耗时涨到 5.8s）`
  - `S10（UnifiedAgent 架构 - 整体架构与分级加载）`: Crams both the 4-layer macro architecture diagram and 3-tier tool loading onto one slide, forcing order-card decoupled rendering off the page.
  - `S11（UnifiedAgent 架构 - 问答效果优化）` & `S12（UnifiedAgent 架构 - 全链路耗时优化）`: Look like reactive post-launch patches rather than peer architectural mechanisms.
- **Why it fails:**
  1. **Cross-generation causal disconnect (`1/2/3 ≠ ①/②/③`):** `1.0` never had `"70+ tools in one context"` or `"5.8s multi-turn latency"` (`1.0` was `3.0s`). Upper `1/2/3` repeat `S06`'s reasons for leaving `1.0`, while lower `①/②/③` solve new side-effects born *after* merging into `2.0` (`Problem 3` talks about GPU fragmentation, `Solution ③` talks about `5.8s` latency).
  2. **Dual-overview & pseudo-peer Sub-slide 1:** `S09` (text-only overview) + `S10` (`整体架构与分级加载`) give reviewers two overlapping chapter openers, while `"整体架构"` is not a logical peer to `"效果优化"` and `"耗时优化"`.
- **Suggested Replan (two clean options — fix same-generation causality in place, or upgrade `S09+S10` to spatial `总—分—总`):**
  - **Conservative 1-slide fix (keep `S09` Thinking layout):** Anchor `1.0 → UnifiedAgent` briefly on the upper-left, and rewrite upper-right `1 / 2 / 3` into **`升级为 UnifiedAgent 架构面临的三大挑战`** (`1. 12 条工作流合并后 70+ 个工具全放进上下文容易选错` / `2. 去掉微调改用通用模型后初期评测低于 0.68` / `3. 多了调工具推理轮次且缓存易失效，耗时从 3.0s 涨到 5.8s`), biting `1:1` onto lower `①/②/③` and eliminating repetition with `S06`.
  - **Recommended architectural restructuring Trade-off (upgrade `S09–S10` to Spatial Architecture-Map Opener):** Turn `S09` into `导购问答架构升级 - UnifiedAgent 整体架构` (drawing `1.0 → 2.0` full architecture with `① / ② / ③` anchors), and refocus `S10` as `UnifiedAgent 架构 - 工具分级加载与统一执行` (dedicated purely to 3-tier loading + unified tool execution & order-card decoupled rendering), aligning `S11` (`工具标准化与效果优化`) and `S12` (`全链路耗时优化`) as three peer mechanisms before `S13` (`整体成果`).

## Part C: Deciding what deserves a page

### ShopMate adds delivery alerts

- **Before:** S04 promises cross-day tracking and fewer duplicate messages. S05 only names a task store and a dispatcher. The speaker explains the connection in notes.
- **After:** S05 shows `按订单保存订阅状态 → 跨天继续跟进` and `按订单与事件去重 → 重复回调只通知一次`. The same subscription record supports both needs. S06 shows actual usage if available. This new capability needs no fictitious failure rate for an older alert service.
- **Boundary:** Two needs can share one decision. Only labels explicitly advertising the next two pages have to match their titles.

### DevPilot recovers identifiers after summarization

- **Before:** S12 shows the summarization steps. S13 only says to restore the ticket ID.
- **After:** Put the missing ID and its recovery at the summarization step. If the page count is fixed, use S13 to trace the supplied failure and recovery. If the source independently compares recovery strategies or measures cross-ticket errors, keep the deep dive. Preserve any unresolved figures.
