# Desensitized Diagram Contrast Atlas (Naive Layout → Redesigned Blueprint)

Use these domain-neutral before/after pairs to calibrate diagram composition judgment. Never copy example domain nouns verbatim into a user's slide. All examples use three fictional engineering systems: **`ShopMate`** (e-commerce shopping & post-purchase assistant), **`DevPilot`** (cloud-native automated incident debugging platform), and **`DocHub`** (enterprise multi-source knowledge & partner integration gateway).

---

## Part A: 10 Flawed-to-High-Signal Redesign Pairs

### 1. Legacy Pain-Point Slide — Prose Flowchart vs. Missed-Silo Trace & Regression Loop
- **Slide context:** Baseline `1.0` issues slide explaining why legacy intent routing capped quality at `0.68` and why manual bug-fixing averaged `9.5 days`.
- **Naive / flawed diagram (Before):**
  - Top box: `1.0 问答存在三大问题：① 意图路由分错后无法补救，复合问题答不全；② 单轮结束即清空状态，缺少跨天物流跟进；③ 离线题库不调真实接口，线上评测失真。`
  - Bottom box: `1. 线上巡检 → 2. 人工分派 → 3. 改提示词 → 4. 网页手点部署 → 5. 上线（痛点：单轮 2~3h，容易引发老场景回退，平均 9.5 天）`
- **Why it fails:** Boxes hold bulleted essays that repeat the right-side cards word-for-word; nothing visually shows *how* silo isolation drops sub-questions or *why* regressions create multi-round churn.
- **Redesigned blueprint (After — `Full-Canvas`, Dual-Zone `A4`):**
  - **Simpler variant:** If the claim concerns only missed sub-questions, enlarge the single-choice router and the missed branches. Keep the manual repair cycle outside the routing boundary as a short supporting fact. Use the full two-zone version below when both claims matter.
  - **Upper L1 Zone (`原有 1.0 意图路由架构`, top-right red-tinted pill `端到端评测卡在 0.68`):**
    - Left (`52%` width): Concrete composite user query bubble `"满减凑单怎么算？跨店退运费谁出？大件周六能约安装吗？"` → red single-choice router `① 单选意图路由（每次只进 1 条分支）` → **4 vertical silo columns**: Silo 1 (`促销烟囱 · 命中`, solid blue header, `调用步骤写死` / `✓ 仅答满减凑单` / `专用小模型 1`) beside Silos 2–3 (`售后烟囱 · 未进`, `履约烟囱 · 未进` in **muted slate-grey dashed borders** with red `✗ 退运费漏答`, `✗ 预约安装漏答`) + Silo 4 (`... 12+ 业务烟囱`, `独立维护提示词与专用模型`). Bottom strip: `12+ 专用模型独立部署 ｜ GPU 利用率仅 22% ｜ 换基座需逐个重训`.
    - Right (`48%` width): Two stacked pain sub-cards — `② 单轮结束即断`: `Day 1 下单咨询` —`[⊗ 断连]`→ muted dashed `Day 3 物流异常` (`✗ 无跨天状态`) → `Day 15 价保到期` (`✗ 无主动提醒`); `③ 离线静态评测与线上脱节`: `离线纯文本题（不调接口）` —`[≠ 脱节]`— `线上 90+ 真实读写接口（直调污染生产库）`.
  - **Lower L1 Zone (`原有线上问题人工修复流程`, top-right pill `平均修复周期 9.5 天`):**
    - 3 horizontal stage cards: `① 人工去重与跨组串行转单` (stacked ticket cards `每周数百工单` → `导购 ⇄ 检索 ⇄ 订单`) → `② 网页控制台手动点击` (browser window dots `● ● ●` + `[改配置] → [手动点部署] → [手动点评测]` + red note `无命令行工具 · 没法连续跑多轮实验`) → `③ 改一处易致老场景回退` (green row `当前问题：凑单门槛漏算 ✗→✓ 已修好` above red row `老场景：定金预售退改 ✓→✗ 效果回退`), with a **red dashed feedback loop** returning from Stage 3 bottom back to Stage 2 (`老场景回退，打回重新改测`).

---

### 2. Top-Level Solution Map — Bullet Columns vs. Value–Capability–Platform Sandwich (`A6`)
- **Slide context:** Overview slide connecting business goals, the speaker's two core architecture pillars, team building, and underlying infrastructure collaboration.
- **Naive / flawed diagram (Before):** Three equal grey columns (`业务目标` | `我负责的两大方向` | `协同平台`) filled with 4–5 text bullets each and horizontal thin arrows.
- **Why it fails:** Reads like an org-chart table; fails to distinguish what the speaker directly architected from underlying platform dependencies they pushed across sibling teams.
- **Redesigned blueprint (After — `Full-Canvas`, `A6` Sandwich):**
  - **Top bar (solid brand blue):** Two side-by-side goal banners (`支撑跨场景导购、全周期订单管家与真实环境模型迭代` | `保障多业务上线质量，加快线上问题修复速度`).
  - **Upward wide chevrons (`支撑`)** rising from **Middle Core Ownership Zone (accent amber headers, white bodies)**:
    - Left pillar (`定义与落地统一 Agent 架构`): 3 inner white module cards (`统一调度与订单管家` / `全链路耗时与上下文治理` / `训推评一体仿真底座`).
    - Right pillar (`定义与落地自动化排障工程`): 2 inner white module cards (`专项问题多轮自动调优` / `日常工单多 Agent 自动流转`).
    - Spanning bar beneath both pillars (`大模型应用全栈团队建设` + 3 rounded specialty pills: `工程架构` | `应用算法` | `数据与评测`).
  - **Downward wide chevrons (`推动落地`)** pointing into **Bottom Dashed Slate Container**: 3 light-blue infrastructure platform cards (`评测平台：自动化评测、动态沙箱` | `研发平台：命令行部署、分支隔离库` | `推理平台：前缀缓存、统一算力池`).

---

### 3. Full-Stack Architecture — Half-Screen Box Soup vs. Left-Spine 4-Layer Map (`A1`)
- **Slide context:** Complete 2.0/3.0 online + simulation architecture across interaction, runtime, tool execution, and sandbox data layers.
- **Naive / flawed diagram (Before):** Squeezed into a `Split` left slot (`856px` wide) with 18 uniform blue boxes, tiny `10px` labels, and criss-crossing vertical arrows.
- **Why it fails:** Half-screen width starves a 4-layer architecture of horizontal breathing room; uniform rectangles hide which modules are fast/slow paths, UI surfaces, or isolated databases.
- **Redesigned blueprint (After — `Full-Canvas`, `A1` Left-Spine + `M3` + `M5`):**
  - **Left Spine (`w=104px`):** 4 solid stacked layer blocks (`交互展现层` mid-blue, `在线运行层` deep-blue, `工具执行层` sky-blue, `仿真环境层` warm-amber).
  - **Layer 1 (`交互展现层`):** 3 white group cards — `多模态流式会话` (`App端` / `小程序` / `客服工作台`), `主动履约推送` (`限频 ≤5条/周` + green notification preview `"价保到账提醒：立退 ¥42 →"`), and `受限动态交互界面` (`<UI/> 按需协议 → Python 静态编译` + **mini UI wireframe card** with two SKU checkboxes and a 4-point price-trend sparkline).
  - **Layer 2 (`在线运行层`):** Blue `日常问答快阶段` card (cache-locked context blocks `静态前缀+18高频工具` → `摘要回填` → `外置长文指针` → `当轮增量`, `首字 4.8s→2.9s`) linked via `同轮流式切换` block arrow + shared `订单档案库` cylinder to Amber `长程订单管家与主动唤醒` card (`订单目标 18 类事项` branching to `状态汇聚 / 待办排期 / 定时跟进` and `查近期互动 → 静默跳过 or 触发推送`).
  - **Layer 3 (`工具执行层`):** Left `三级能力池按需加载（常驻 90+ → 18）` (3 sub-buckets: `常驻高频 18` | `业务技能包 15+ 热更新` folded docs | `长尾目录 60+ 按需`) → Right `统一执行与返回防幻觉治理` (`参数校验/限流` → **parallel bus fork** `接口 A / B / C 独立超时` → `长文句末截断 + 假成功翻转`).
  - **Layer 4 (`仿真环境层`):** Shared runtime bar (`统一 Agent 运行时：① 线上生产服务 ｜ ② 端到端回归评测（2.4万+） ｜ ③ RL 轨迹采样`) above **7 vector DB cylinders** — 4 blue cylinders (`BranchDB 写隔离克隆分支：订单库 / 售后库 / 卡券库 / 履约库`) + 3 green cylinders (`只读直连：商品标准库 / 促销规则库 / 商家政策库`).

---

### 4. Multi-Source Platform & Ecosystem Map — Rainbow Cloud vs. Ownership Legend + Data Shape Thumbnails (`A1` + `M2/M3`)
- **Slide context:** Enterprise knowledge & external partner integration platform (`DocHub`) ingesting heterogeneous sources into hybrid retrieval.
- **Naive / flawed diagram (Before):** 20 multicolored boxes connected by diagonal arrows from bottom to top with generic labels (`解析 → 清洗 → 入库 → 检索`).
- **Why it fails:** Viewers cannot tell partner-supplied assets apart from platform-owned modules, nor see how raw PDFs, API tables, and trees differ in processing.
- **Redesigned blueprint (After — `Full-Canvas`, `A1` + Top-Right Legend + Intermediate Data Thumbnails):**
  - **Top-right 2-color legend:** `[Light Blue: DocHub 平台底座]` `[Light Amber: 外部生态接入]`; **Right full-height vertical pillar:** `鉴权 / 审计 / 限流 / 计费 / 质量评测`.
  - **Bottom `数据接入层`:** Spectrum arrow `结构化 ┄┄┄┄► 非结构化` above 5 monochrome vector icons (`业务配置表`, `开放 API 文档`, `FAQ 工单`, `产品手册 PDF`, `行业规范网页`).
  - **Middle `结构化构建层` → `索引构建层` transition:** 4 vertical processing pipelines (`标准实体抽取`, `办事流程表`, `树状权限规则`, `故障因果图谱`), **each topped with a concrete micro-sample of its output data shape**:
    - Above `办事流程表`: a **3-column mini table** (`业务分类 | 操作动作 | 适用角色`) transforming into a Q&A pair card.
    - Above `树状权限规则`: a **mini hierarchy tree wireframe** transforming into `chunk_1 | content | source_url` slice cards.
    - Above `故障因果图谱`: a **6-node mini graph sketch** transforming into structured citation cards.
  - **Upper `多路索引与混合检索层`:** Row of `10` DB cylinders (`内存索引 + 向量库`) feeding `Query 改写 → 多路并发召回（BM25 / 向量 / 图谱） → 权威度重排`.

---

### 5. Multi-Stage Pipeline Deep-Dive — Four Cramped Columns vs. Macro Pipeline + Spotlight Cones (`A2` + `M4/M6`)
- **Slide context:** Context engineering and tool-return governance across 4 stages (`ShopMate`).
- **Naive / flawed diagram (Before):** Four tall columns (`输入组装`, `工具返回治理`, `多轮摘要`, `流式校验`), each stuffed with 5–6 text bullets and raw `{ "status": "PARTIAL", ... }` JSON lines wrapping awkwardly across 4 narrow lines.
- **Why it fails:** Equal column heights hide the end-to-end sequence while squeezing concrete code/JSON examples into unreadable narrow strips.
- **Redesigned blueprint (After — `Split 70:30`, `A2` Macro Pipeline + 3 Translucent Spotlight Cones):**
  - **Top band (`y=114..258`):** Clean 4-stage horizontal pipeline (`① 输入组装` → `② 接口返回治理` → `③ 多轮摘要回填` → `④ 流式输出校验`) with top-right scope badges (`治理 55 个接口` | `覆盖 40 类高敏场景`).
  - **Three translucent spotlight polygons** projecting from Stages `①`, `②`, and `③+④` into three wider lower detail cards:
    - **Middle-left cone card (from `①`):** `<prompt_guard id="promo_rule" sig="ok">` header + **proportional token-slimming bar**: `瘦身前 [ 冗长分支与重复格式叮嘱 100% ]` (pale red full bar) vs. `瘦身后 [ 22% ]` (compact solid green bar) + pill `体积 -78% → 规则遵循率 +8.6pp`.
    - **Middle-right cone card (from `③+④`):** Turn-9 follow-up mini flow (`1~8 轮历史摘要` + blue anchor `[补回订单号与尺码锚点]` + green `[恢复在用比价技能包 v2]`), paired below with streaming filter (`过滤内部草稿` → red `拦截无依据编造优惠` → green `清屏重答有据正文`).
    - **Bottom full-width cone card (from `②`, `M4` Diff Pair):** Two side-by-side real API return transformations — e.g., Case 1 (`缺必填参数收货城市`): Red `[原回执]` `{"ok":true, "saved":0} → 模型误答“地址已修改”` above Green `[治理后]` `{"status":"error", "msg":"未保存，缺 city"} → 引导当轮补齐城市后写入`.
  - **Offloaded to Right Cards:** Challenge / Solution / Impact summary bullets (`不微调追平 1.0 基线 0.68`, `技能包精简 78% 后准确率 +8.6pp`).

---

### 6. Architecture Paradigm Comparison — Qualitative Claims vs. Same-Query 64k Context Budget Tank (`A4` + `M6`)
- **Slide context:** Proving why `Single-Agent` fails on deep multi-document synthesis while `Multi-Agent` completes `10×` more research rounds under the same `64k` context window.
- **Naive / flawed diagram (Before):** Left box (`单 Agent：读取原文长、上下文容易爆、搜索轮次少`) vs. Right box (`多 Agent：子任务隔离、只传摘要、完成 10 倍轮次`).
- **Why it fails:** Pure assertion without visual proof — reviewers have to take the `10×` claim on faith.
- **Redesigned blueprint (After — `Full-Canvas`, `A4` Same-Query Trace + Dual `64k` Vertical Budget Tanks):**
  - **Top full-width query header:** `复杂评测任务：对比近三年五款嵌入式洗碗机的烘干能耗实测、售后故障率与老厨房橱柜改造尺寸限制`.
  - **Left frame (`Single-Agent` + vertical `总上下文 64k` meter tank):**
    - `LLM` → `SearchTool：五款洗碗机能耗评测` (`2k` yellow block into tank) → `ReadTool：读取长篇拆机报告原文 1` (`29k` huge block) → `SearchTool：售后故障率统计` (`2k`) → `ReadTool：读取安装改造手册原文 2` (`28k` huge block) → tank hits ceiling labeled **`上下文不足（仅读 2 份长文档即溢出）`**.
  - **Center transition arrow:** `复杂任务分而治之`.
  - **Right frame (`Multi-Agent` + identical vertical `总上下文 64k` meter tank):**
    - `PlanAgent` dispatches isolated sub-agent capsules (`[LLM → SearchTool]` / `[LLM → ReadTool]`), each distilling raw 30k docs in its own disposable context and returning only compact yellow summary blocks (`1k` 大纲, `1k` 检索摘要, `3k` 报告1要点, `1k` 检索摘要, `3.5k` 手册10要点 ...) into the main `64k` tank — leaving the tank `< 25%` full labeled **`上下文充足（完成 10 倍轮次深度调研）`**.

---

### 7. Latency & Prefix-Cache Optimization — Vague Speed Arrows vs. Straddling Delta Pills & Lock Bracket (`A4` + `M6`)
- **Slide context:** Cutting end-to-end first-token latency (`4.8s → 2.9s`) and raising KV prefix-cache hit rate (`65% → 92%+`) in `ShopMate`.
- **Naive / flawed diagram (Before):** Four generic boxes (`并发加载` / `提前查库` / `固定前缀` / `历史压缩`) pointing into a big green circle `首字降低 39.6%`.
- **Why it fails:** Hides *which* serial round was eliminated and *why* the prefix cache kept invalidating before.
- **Stable dependencies, single graph alternative:** In a separate ShopMate trace, request setup takes `40 ms`, then parallel price and stock checks take `160 → 100 ms` and `90 → 60 ms`. The response waits for both, then renders in `20 ms`. Draw one fork and join. Label the matched request `220 → 160 ms` end to end. The longer branch sets the wait. The two savings overlap, so claiming a 90 ms improvement would overstate the benefit. Use the paired rows below when a round disappears.
- **Redesigned blueprint (After — `Split 70:30`, Stacked Dual Before/After `A4`):**
  - **Upper L1 Zone (`请求链路对比：并发准备 + 明确意图预检索`, top-right sample query pill `示例：“这款空调杭州有以旧换新补贴吗？”`):**
    - Row 1 (`优化前 4.8s` red tag): `1. 串行前置准备 1.4s` → red dashed box `2. 第 1 轮模型推理（只判调工具 0.9s）` crowned with solid red pill **`优化后省去`** → `3. 串行慢检索 1.8s` → `4. 第 2 轮推理生成`.
    - Row 2 (`优化后 2.9s` green tag): `前置上下文并发准备 1.4s→0.95s` (crowned with green pill **`并发 -450ms`**) → `明确意图提前检索 1.8s→0.98s` (crowned with **`检索 -820ms`**) → solid amber `主模型 1 轮直接作答（不锁死分支）` + green dashed summary box (`首字省 1.9s / -39.6%`) + bottom amber dashed fallback (`复杂跨品类问题不够 → 继续并行补调工具`).
  - **Lower L1 Zone (`前缀缓存锁定与分层上下文压缩`):**
    - Row 1 (`改造前 约 65%` red tag): `[动态时间/城市放开头]` + `[动态增删接口列表 · 触发 4.6万 token 重算]` + `[万字商品详情塞历史]` → `[前缀频繁失效全量重算]`.
    - Middle green orthogonal bracket **`[ (vector lock badge) 前缀缓存复用区（平时只追加不改写 · 命中率提升至 92%+） ]`** spanning Blocks 1 & 2 of Row 2:
    - Row 2 (`改造后 92%+` green tag): Block 1 (`1. 静态前缀锁定：固定系统提示词与接口目录`) + Block 2 (`2. 长详情外置存储 + 借摘要切换批量压缩旧工具返回（省 5K~15K token）`) + Block 3 in dashed amber (`3. 末尾增量（仅算此段）：当轮提问 + 当前时间/城市`).

---

### 8. Stateful Fast/Slow Runtime — Empty Component Boxes vs. Live 3-Layer State Record Card (`A1` + `M5`)
- **Slide context:** Combining low-latency daily Q&A with multi-day order/price-protection tracking and non-intrusive proactive notifications (`ShopMate`).
- **Naive / flawed diagram (Before):** Three plain boxes (`在线对话模块` → `订单事项数据库` → `定时推送模块`) connected by two arrows.
- **Why it fails:** Looks trivial; fails to show fast/slow non-blocking handoff, the 3-layer state model, or anti-spam suppression before push.
- **Redesigned blueprint (After — `Split 70:30`, 3-Band Left-Spine `快慢协同 / 事项引擎 / 主动关怀` + `M5` State Wireframe):**
  - **Band 1 (`快慢协同`):** Top green pill `共享上下文前缀 · 连续缓存命中 97%`; Path A (`对话提问“帮我盯这双鞋降价”` → `快阶段轻挂载 → 长期诉求? → 同轮转交慢阶段管家挂载 8 个工具`); Path B (`上传长截图账单` → `流式先答不阻塞` —`异步触发`→ `后台子 Agent OCR 提取并末尾补发追踪卡`).
  - **Band 2 (`事项引擎`, Amber L1 with live `M5` 3-layer data sample):**
    - Card 1 (`持续事项 #ORD-409` + green `[追踪中]` pill: `分类：大促价保（18类之一）` | `目标：低于 ¥1299 自动提醒退差` | `版本：乐观锁 v3 · 周期 15 天`) → Card 2 (`4 类进展时间轴` with blue/green/red status dots: `● D1 下单锁定 ¥1399` / `● D4 签收入档` / `● D9 监测到券后 ¥1249 ↓`) → Card 3 (`用户待办卡：一键申请退差 ¥150` above `后台定时巡检：Cron · 每 12h`).
  - **Band 3 (`主动关怀`):** `定时到期` + `价格异动` → `查近期会话与点击状态` → `<刚聊过或已领退差?>` —`是`→ grey dashed `[静默跳过：1h 前刚咨询过，不打扰]`; —`否`→ `[全局限频 ≤5条/周]` → green notification card `"您关注的跑鞋已降 ¥150，点此回原会话一键退差 →"`.

---

### 9. Automated Debugging Loop — Defensive Parenthetical Prose vs. Train/Val Isolation Line + Case Strip (`A3` + `M4`)
- **Slide context:** Automated multi-round prompt/rule tuning loop (`DevPilot`) that prevents single-case overfitting.
- **Naive / flawed diagram (Before):** Loop of 5 boxes with long parenthetical caveats inside nodes: `自动评测（注意：验证集盲测不暴露原题仅返总分防止针对单题作弊过拟合，训练集开放错题供独立子 Agent 分析避免历史上下文污染）`.
- **Why it fails:** Stuffing anti-overfitting defenses inside node labels creates unreadable walls of text.
- **Redesigned blueprint (After — `Split 70:30`, `A3` Isolation Loop + Bottom Overfitting-Interception Case Strip):**
  - **Upper Main Loop (`主 Agent · 轮次调度与版本择优`):** `人工输入问题与评测集` → `① 预发部署` → `② 自动评测` splitting across a **bold red horizontal dashed barrier** crowned with solid red pill **`训练集与验证集物理隔离`**:
    - Above barrier (red card): `验证集盲测（矢量锁徽章 · 不暴露题目 · 只返回总分）` → green diamond `<③ 得分提升且无回退?>` → `✓ 更新最优版本` (or `✗ 放弃本轮回退至最优版本`).
    - Below barrier (green card): `训练集错题（开放错题与扣分原因）` → feeds external orange sub-box `④ 分析与修改子 Agent [每轮新建独立上下文]` (`读取最优版本+错题 → 定位原因修改规则`), supported by bottom `CLI / Skill 工具条` (`代码 CLI | 发布 CLI | 评测 Skill | 日志 Skill`).
  - **Bottom Case Walkthrough Strip (`案例：大促运费计算错误 —— 验证集自动拦截单题死规则`):**
    - `1. 训练集暴露错题` (`问：“满299包邮为何收了12元？” 模型编造“偏远地区加收88%附加费”`) → red `2. 只针对单题加死规则 · ✗ 自动回退` (`加规则：“不要写88%附加费” → 训练集涨分，验证集未涨分被打回`) → green `3. 改为通用约束 · ✓ 验证通过` (`加规则：“运费金额与免邮门槛必须引用运费模板接口返回值” → 同类编造一并解决`).

---

### 10. Closed-Loop Quality Flywheel — Slogan Quadrants vs. Quadrant Flywheel + Embedded Mini Rubric Table (`A5` + `M2`)
- **Slide context:** End-to-end evaluation benchmark & online badcase lifecycle (`DevPilot` / `ShopMate`).
- **Naive / flawed diagram (Before):** Four circular arrows around four empty boxes (`发现问题` → `流转修复` → `评测集建设` → `自动化回归`), each holding 3 generic bullet slogans.
- **Why it fails:** Zero concrete evidence of evaluation rigor; looks like any generic PDCA clip-art slide.
- **Redesigned blueprint (After — `Full-Canvas`, `A5` 4-Quadrant Flywheel + `M2` Rubric Table):**
  - **Center solid blue circle (`线上效果持续优化闭环`)** surrounded by 4 dashed quadrants with solid blue corner badges (`评测集管理`, `评测自动化运行`, `线上问题发现`, `问题归因与流转`) and 4 outer curved cycle arrows.
  - **Top-left quadrant (`评测集管理`) embeds a live 3-column mini Rubric table (`Query: 退货商品已拆封还能七天无理由吗？`):**
    - Colored header: `维度 | 具体评测要点 | 权重`
    - Rows: `规则准确性 | 区分普通商品完好标准与特殊不适用类目 | +20`; `履约指引 | 给出运费承担方与上传凭证步骤 | +15`; `高危违规 | 承诺违背平台规则的强制仅退款 | -50`
    - Beside the table: `问题收集 → 算法辅助扩写 → 业务专家双盲验收 → 评测集圆柱库`.
  - Remaining 3 quadrants draw crisp orthogonal mini-flows (7 discovery channels funneling into triage platform → `分发 → 日志定位 → 策略迭代 → 回归验证 → 发布`, with a horizontal `benchmark 扩充` arrow feeding new hard cases back into Top-left `问题收集`).

---

## Part B: Boundary Cases (Do Not Over-Edit & Multi-Slide Rhythm)

### 11. Clean Categorization Matrix — Short-Circuit (`Keep as-is`)
- **Input diagram:** A 3-layer security defense diagram topped by a flat light-grey triangular roof (`三层安全防护体系`) over three light-grey horizontal bands (`应用接入层安全`, `检索内容层安全`, `模型内生层安全`), each containing white risk-category cards (`稳定性风险`, `越权与合规风险`, `防刷与蒸馏防控`) holding tidy solid-blue 4-word operator pills (`主动限流熔断`, `热点识别`, `柔性小模型降级`) — **with zero arrows**.
- **Correct action:** **保持原样 / 无需重绘 (Keep as-is).** Categorization matrices have no runtime execution order; forcing arrows between sibling risk categories or stuffing JSON samples into a clean taxonomy overview adds clutter, not clarity.

### 12. Multi-Slide Chapter Rhythm (`--deck-plan` Variety Rule)
- **Scenario:** A 5-slide architecture deep-dive chapter (`S10` Overall Architecture, `S11` Tiered Tool Loading, `S12` Latency & Prefix Cache, `S13` Context Governance, `S14` Stateful Order Butler).
- **Anti-pattern:** Drawing all 5 slides as identical 3-band horizontal boxes inside `Split 70:30`.
- **Target `--deck-plan` assignment:**
  - `S10` (Overall Architecture) → **`Full-Canvas` + `A1` Left-Spine 4-Layer Stack** (`M3` DB cylinders + `M5` mini UI card)
  - `S11` (Tiered Tool Loading) → **`Split 70:30` + `A3` 3-Bucket Top + Parallel Bus Executor + Bottom Composite-Query Case Strip**
  - `S12` (Latency & Prefix Cache) → **`Split 70:30` + `A4` Paired Before/After Rows** (`M6` `-450ms` straddling delta pills + vector-lock cache reuse bracket)
  - `S13` (Context Governance) → **`Split 70:30` + `A2` 4-Stage Top Pipeline + 3 Spotlight Zoom-In Cones** (`M4` red/green JSON return diff + `M6` `100%→22%` bar)
  - `S14` (Stateful Order Butler) → **`Split 70:30` + `A1/A3` 3-Stage Spine** (`M5` `#ORD-409` live 3-layer timeline state card + quiet-skip diamond)

### 13. A payload cannot show recovery on its own

- **Before:** `查看订单 → 修改地址 → 展示结果` with an address sample. This works for product orientation. It leaves duplicate writes unexplained.
- **After:** For a ShopMate write-safety review, trace the documented timeout branch. `提交请求 → 回执超时 → 按请求号查状态` forks into `已提交 → 读取原结果` and `确认未提交 → 重试`. Put the same request ID beside the write and lookup. Keep the address sample secondary. If the design never specified the timeout behavior, ask for it instead of inventing the branch.

### 14. A shared contract with service-specific correction rules

- **Too abstract.** A ShopMate integration slide lists “examples, validation, recovery”. A reviewer cannot tell whether the three modules use the same rules.
- **Too much walkthrough.** A full-page exchange about a parcel moves from a customer quote to a rejected weight, a follow-up question and a resubmission. The audience sees one shipment but loses the shared interface.
- **Architecture first.** Draw one parameter contract feeding both the example generator and the request validator. Show each service supplying its own correction policy to the feedback module. The contract determines which values are legal. The service determines when a correction is justified.
- **Local evidence.** Beside the contract, align the sample field `parcel.weight_kg`, submitted value `0` and constraint `> 0`. Beside the shipping policy, contrast “2 kg stated, omitted in request” with “no weight stated”. Only the first permits filling the missing value. These are separate illustrations. Removing both leaves the two dependencies visible.

**If the audience also needs the execution order**, number the supported exchanges on the architecture. Keep the example near the missing-value rule. Here is an illustrative extension of the parcel case. In this example the model selects the shipping tool, the validator checks required fields, a feedback service applies the tool's policy and the orchestrator controls resubmission.

| Evidence available | First model output | Validator and feedback | Next model output | Orchestrator |
|---|---|---|---|---|
| User supplied 2 kg | Shipping tool, weight omitted | Missing weight. Use the stated weight. | Shipping tool, weight 2 kg | Revalidate, then submit if valid |
| No weight supplied | Shipping tool, weight omitted | Missing weight. Ask for it. | A question about weight | Wait for an answer |

Use either the two rows or a field comparison as needed. The missing field here differs from the invalid zero above. Never combine the two into one incident. These example messages are paraphrases. For a request for actual outputs, use supplied traces or documented strings and identify gaps. Do not transfer the illustrative actors, policy, wording, retry count or outcome to another system without evidence.

### 15. Shared order processing with isolated replay data

**Before.** A ShopMate slide follows a shopper from checkout to a confirmation screen. A large receipt says “Order placed”. The labels “shared runtime” and “isolated tests” leave the write destinations and verdict unexplained.

**After.** Route live orders and replay jobs A and B through the same order processing logic. Show live writes going to production. Bind each replay to its own branch for both orders and inventory reservations. The service acknowledgement returns to the caller. Draw a separate comparison fed by job A’s expected changes and the records read back from branch A. Job B supplies no evidence for A’s verdict.

**Illustrative inset beside the comparison.** The service reports success for A.

| Record | Expected | Read from A | Verdict |
|---|---|---|---|
| Order | Created | Created | Pass |
| Reserved units | 2 | 0 | Fail |

Removing the inset leaves the write destinations and both comparison inputs visible. Changing the requested quantity changes only the inset. The mismatch illustrates how verification catches a partial result. A claim about isolation under concurrency needs separate evidence, such as overlapping runs on the same order key with distinct values read back from each branch.
