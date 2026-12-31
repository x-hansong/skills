# Desensitized Contrast Atlas (Engineering Docs and Decision Boards)

Use these domain-neutral examples as vocal and structural calibration, never as text to paste verbatim. All examples use fictional engineering systems (`TenantVault` multi-tenant storage, `QuotaLedger` billing ledger, and `ReplayGate` evaluation harness).

## Part A: Target vocal cadence across the three tiers

Observe how the same architectural decision separates cleanly across the three document tiers:

- **Tier 1 (Title and short lane label: `title` / `short_title`):**
  - `title`: `跨工作区写入统一在入口层核验归属并拒绝越权覆盖`
  - `short_title`: `跨工作区写入归属核验` *(10 chars, <= 24 ceiling, zero internal error codes)*
- **Tier 2 (Reader-facing pitch and rationale: `summary_pitch` / RFC summary):**
  - `会话中途切换工作区时，模型可能把新指令写进旧工作区的草稿。入口层在落盘前统一核对当前激活工作区：1. 归属一致才允许追加或更新；2. 发现目标记录属于其他工作区时立即拒绝写入，并返回明确提示要求先切换上下文（例如当前在「个人空间」却试图修改「团队空间」的配额卡）。`
- **Tier 3 (Architecture contract: `summary_arch` / `## Contract`):**
  - `write_entry() 校验 active_workspace_id == record.owner_workspace_id；不匹配时抛出 CROSS_WORKSPACE_WRITE_DENIED，保留原草稿 snapshot_rev 不变。`

**Why this works:** An external reviewer grasps the failure scenario and two-rule behavior in 3 seconds from Tier 2 without tripping over `CROSS_WORKSPACE_WRITE_DENIED` or `owner_workspace_id`, while implementers still find every exact symbol in Tier 3.

## Part B: 12 before/after calibration pairs

### 1. Decision card pitch: leaked `ALL_CAPS` error codes and `snake_case` fields
- **Surface:** YAML decision card (`N11.summary_pitch` + `N11.summary_arch`).
- **Before (`summary_pitch`):**
  `写前校验 VERIFIED_TENANT、operator_note 与 CROSS_WORKSPACE_WRITE_DENIED，若 pending_patch 的 target_scope 不一致则直接拒写。`
- **Why it fails:** Four internal identifiers force a cold reviewer to reverse-engineer source types before understanding what user problem the decision solves.
- **After (`summary_pitch`):**
  `落盘前统一核对租户实名状态、人工备注与目标工作区归属；一旦待提交草稿指向非当前工作区，立即拦截写入并提示先切换工作区。`
- **Relocated to Contract (`summary_arch`):**
  `校验 VERIFIED_TENANT 状态与 operator_note 字段；当 pending_patch.target_scope 与当前会话不一致时返回 CROSS_WORKSPACE_WRITE_DENIED。`

### 2. Evaluation words replacing concrete deltas (`拉满` / `全链路` / `兜住`)
- **Surface:** Architecture RFC executive summary.
- **Before:**
  `新版本把账单纠错能力拉满，全链路兜住多租户时间窗口边界。`
- **Why it fails:** `"拉满"`, `"全链路"`, and `"兜住"` praise the design while hiding the baseline, the target score, which entrypoints are covered, and what the boundary rule actually is.
- **After:**
  `账单卡片纠错评测从 0/2 提升到 2/2；写入、查询和归档三个入口统一按自然月账期分界。`

### 3. Commitment-strength inflation (`彻底消灭` vs. bounded empirical evidence)
- **Surface:** Decision card (`N04.summary_pitch`), where experiment JSON shows 21 live-model turns with 0 fabricated timestamps.
- **Before:**
  `引入服务端基准时钟注入后，彻底消灭了模型编造历史日期的问题，实现零风险写入。`
- **Why it fails:** `"彻底消灭"` and `"零风险"` turn a 21-turn sample measurement into an unbounded production guarantee that any skeptical reviewer will challenge.
- **After:**
  `每次推理在上下文顶部注入服务端当前日期并拦截缺少年份的模糊输入；实测 21 轮真模型回放零编造假日期。`

### 4. Telegraphic box-anxiety contractions (`防盲撤` / `走专具` / `禁擅改` / `仅返`)
- **Surface:** Decision graph `short_title` and `summary_pitch`.
- **Before:**
  - `short_title`: `撤单防盲撤 · 定时走专具 · 禁擅改`
  - `summary_pitch`: `验证集盲测仅返总分、禁读原题，失槽时关兜底防覆层。`
- **Why it fails:** Single-character coinages (`防盲撤`, `走专具`, `禁擅改`, `仅返`, `禁读`, `失槽`, `关兜底`, `覆层`) read like encrypted shorthand to anyone outside the author's desk.
- **After:**
  - `short_title`: `撤单二次确认与定时专用工具`
  - `summary_pitch`: `验证集评测不暴露原题、只返回总分；必填参数缺失时关闭默认兜底，不覆盖已有草稿。`

### 5. High-density `"不是…而是…"` lecturing (`>= 2x` in one node)
- **Surface:** Decision card (`summary_pitch` + `chosen.user_experience`).
- **Before:**
  - `summary_pitch`: `额度修正不是直接覆盖旧流水，而是追加一条带冲正关联的新记录。`
  - `chosen.user_experience`: `用户看到的不是两条互相打架的扣款记录，而是合并展示后的当前有效余额；系统不是事后异步对账，而是写入当轮实时校验。`
- **Why it fails:** Three `"不是…而是…"` frames in one node sound like AI rhetoric lecturing the reader.
- **After (keep the 1 genuine architectural contrast, state the rest directly):**
  - `summary_pitch`: `额度修正不是直接覆盖旧流水，而是追加一条带冲正关联的新记录。`
  - `chosen.user_experience`: `界面自动折叠被冲正的旧记录，只展示修正后的当前有效余额，并在写入当轮同步完成余额校验。`

### 6. Dense multi-rule paragraph unpacked into numbered rules with concrete example
- **Surface:** ADR decision rationale (`rationale.why_chosen` / Markdown `## Decision`).
- **Before:**
  `全量替换提交时如果模型漏抄已有条目会导致静默丢数据，因此系统对行数缩减做非预期删除拦截并要求显式删除标记，同时对新增重复主键做幂等合并。`
- **Why it fails:** Two distinct validation rules are fused into one 70-character clause with no concrete case, failing the cold-reviewer 3-second test.
- **After:**
  `全量提交按两条规则防止模型漏抄或重复写入：`
  `1. 拦截漏行静默删除：原有 3 条白名单规则而模型提交稿只剩 2 条、且未标注显式删除时，直接拒绝写入并提示补齐缺失条目。`
  `2. 重复主键幂等合并：同一批次重复提交相同规则名时合并为单条更新，不生成重复记录。`
  *(Tier 3 `## Contract` carries `deleted: true` and `ERR_IMPLICIT_ROW_DROP`.)*

### 7. Coined pseudo-architecture terms: calibrate, never flatten
- **Surface:** RFC section headers and architecture overview bullets.
- **Before:**
  `基于线上线下同构运行内核与双锁网关，重塑评测底座范式。`
- **Over-flattened rewrite (AVOID):**
  `线上和离线评测共用同一套服务代码，加两把锁防止批量跑互相写脏数据库。`
- **After (calibrated senior-architect register):**
  `采用训推评统一 Agent 运行时与并发隔离机制（环境锁 + 分支锁），消除离线模拟脚本与线上链路的训评偏差。`

### 8. Portable zero-information boilerplate and mechanical `4-char:` prefixes
- **Surface:** Markdown RFC `## Key advantages` section.
- **Before:**
  `本方案本质上彰显了高内聚低耦合的设计理念，全方位夯实了系统底座：`
  `- 性能卓越：缓存命中后大幅降低推理延迟。`
  `- 安全可靠：权限拦截机制有效保障了数据安全。`
  `- 扩展灵活：模块化架构为未来演进打下坚实基础。`
- **Why it fails:** Opening sentence and bullet3 could be pasted into any project on Earth; `"性能卓越 / 安全可靠 / 扩展灵活"` are mechanical 4-char fillers; `"大幅降低"` and `"有效保障"` omit numbers and boundaries.
- **After:**
  `- 提示词前缀固定后，多轮会话 KV 缓存命中率从 38% 升至 91%，P95 首字延迟从 1.8s 降至 0.7s。`
  `- 租户查询在存储网关层强制注入租户过滤条件，跨租户读取在单元测试与回放集（120 例）中全部拦截。`
  *(Bullet 3 deleted because the source supplied no concrete extension mechanism.)*

### 9. Roadmap vs. live production conflation + placeholder preservation
- **Surface:** System architecture README.
- **Before:**
  `网关已打通四套核心账本库，支持跨区域实时双活容灾，端到端切换耗时低于 [TBD] 秒。` *(Note in repo says only 2 ledgers are live in Phase 1; cross-region active-active is Phase 2.)*
- **After:**
  `一期已连通订单与配额两套核心账本库；收款与审计账本连通及跨区域双活切换列入二期规划（目标切换耗时 < [TBD] 秒）。`

### 10. Self-certifying outline scaffolding (`→N12`, `样张`, `单周实证`)
- **Surface:** Decision board `visual_compare` and `evidence` summary.
- **Before:**
  `反例拦截样张与单周实证数据（详见 P14 / →N12）充分证明了前置校验的必要性。`
- **After:**
  `灰度的首周 320 次写入请求中，前置校验拦截了 14 次跨租户覆盖尝试，零误拦正常更新。`

### 11. English RFC prose: AI vocabulary, nominalizations, and double `"not X, but Y"`
- **Surface:** English architecture ADR (`## Context` and `## Decision`).
- **Before:**
  `It is worth noting that schema drift serves as a pivotal bottleneck in our holistic pipeline. At its core, this ADR delves into a seamless validation gate. The gate is not merely a passive logger, but a synchronous blocker; it does not just check types, but enforces version monotonicity.`
- **Why it fails:** Packed with classic English AI tells (`It is worth noting`, `serves as`, `pivotal`, `holistic`, `At its core`, `delves into`, `seamless`) and back-to-back `"not merely... but"` / `"not just... but"` frames.
- **After:**
  `Unchecked schema changes broke 3 nightly replay runs last month. The ingestion gateway now rejects payloads whose schema version is older than the target table's active revision, rather than logging mismatches asynchronously, and validates required column types before opening a transaction.`

### 12. Blog / chat overcorrection anti-example (what NEVER to produce)
- **Original clean-ish spec draft:**
  `写入网关按以下两步处理超时：1. 下游账本在 800ms 内未响应时中止当前事务；2. 返回可重试状态码，由调用方按幂等键重放。`
- **Corrupted by blog/chat "humanizer" habits (FORBIDDEN):**
  `说实话超时这块挺容易踩坑的～我们后来想清楚了，下游 800ms 没回就别硬等了，直接停掉事务，给上游回个能重试的状态码就行哈`
- **Correct verdict:** **`Keep as-is` (`保持原样 / 无需修改`)**. The original numbered two-step specification is unambiguous, concrete, and punctuated properly.

## Part C: Clean boundary cases (`Keep as-is` / `保持原样`)

Do **not** rewrite any of the following legitimate patterns:

1. **Single genuine contrast (`<= 1` per section/node):**
   `快照回滚不是原地涂改历史事件，而是追加一条指向目标版本的恢复记录。` -> **Keep as-is.**
2. **Literal technical terms containing `"闭环"` or `"端到端"`:**
   `离线回归采用端到端评测（240 条多轮样本），线上限流器基于队列深度做闭环反馈控制。` -> **Keep as-is.**
3. **Exact identifiers inside Tier-3 contract sections or fields:**
   In `summary_arch` or under `## Error codes`:
   `当 active_tenant_id != row.tenant_id 时抛出 CROSS_TENANT_WRITE_DENIED，并记录 audit_event_id。` -> **Keep as-is.**
