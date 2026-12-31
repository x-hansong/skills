# Two-Layer Engineering Doc Rules and Anti-Patterns

This reference defines the two-layer audit model for engineering documents, RFCs, ADRs, architecture specs, READMEs, and structured YAML or JSON decision boards:

1. **Layer 1 (Deterministic mechanical guards):** low-false-positive token, length, and rhetorical-density checks implemented in [`scripts/scan-copy.js`](../scripts/scan-copy.js).
2. **Layer 2 (Four judgment criteria):** semantic and architectural checks that regular expressions cannot automate.
3. **Genre protection boundaries:** habits from blog, essay, or chat "humanizer" guides that corrupt engineering writing and must not be applied.

## 1. Layer 1: Deterministic mechanical guards

Scope mechanical rules strictly to **reader-facing surfaces** (titles, short lane titles, executive summaries, pitch cards, and rationale overview prose). Exempt fenced code blocks, contract headings (`## Contract`, `## Schema`, `## API`, `## Error codes`, `## Code anchors`, `## 接口契约`, `## 架构契约`), and contract fields (`summary_arch`, `chosen.mechanism`, `code_anchors`, `evidence.*`).

### 1A. Reader-surface internal identifier leak (`PITCH_JARGON` and `SHORT_TITLE_LEN`)

- **What fires:**
  - Bare uppercase error constants with underscores (`CROSS_TENANT_WRITE_DENIED`, `QUOTA_LOCK_TIMEOUT`) and bare `snake_case` field or table identifiers (`operator_note`, `replay_patch`, `pending_append`) placed directly inside titles, short lane headers, or pitch summaries.
  - Lane or card `short_title` strings exceeding `24` characters.
- **Fix:** Replace internal identifiers on reader surfaces with the domain meaning (`跨工作区写入拦截`, `人工备注字段`, `回放补丁模式`) and **relocate** the exact `ALL_CAPS_CODE` or `snake_case` symbol to `summary_arch`, `chosen.mechanism`, or `## Contract` so zero contract detail is lost.

### 1B. Hollow AI buzzwords, evaluation-word substitutes, and unbounded overclaims (`AI_SLOP`)

- **What fires:**
  - *Hollow hype and template connectors:* `赋能`, `重塑`, `彰显`, `全方位`, `全新体验`, `丝滑`, `极致`, `抓手`, `夯实`, `心智`, `生态位`, `范式转移`, `本质上`, `归根结底`, `总而言之`, `值得注意的是`, `不言而喻`, `显而易见`; English `delve`, `underscore`, `pivotal`, `testament`, `seamless`, `holistic`, `synergy`, `paradigm shift`, `game-changer`, `it is worth noting`, `at its core`, `in essence`.
  - *Evaluation-for-content verbs (praising an outcome while omitting the action):* `拉满`, `沉降`, `打通`, `兜住`, `做实`, `打透`, `跑顺`, `对齐颗粒度`.
  - *Unbounded certainty claims:* `彻底消灭`, `一劳永逸`, `零风险`, `完美解决`, `100% 杜绝`.
- **Fix:** State the concrete mechanism, system boundary, or bounded measurement (`实测 21 轮真模型回放零编造时间戳` rather than `彻底消灭假时间`; `卡片纠错通过率从 0/2 提升到 2/2` rather than `纠错能力拉满`).

### 1C. Telegraphic contractions and self-certifying scaffolding (`TELEGRAPHIC`)

- **What fires:**
  - Single-character classical verb/noun contractions coined under card-width anxiety: `防盲撤`, `走专具`, `禁擅改`, `仅返`, `禁读` (outside `严禁读取`), `易冲突` (outside `容易冲突`), `关兜底`, `写拦截`, `覆层`, `失槽`, `免改表`, `难根治`.
  - Outline or card self-certifying labels and cross-card geometry pointers: `→N12`, `→P10`, `详见 P12`, `样张`, `单周实证`, `读写推演`.
- **Fix:** Expand into natural two-syllable verbs and explicit nouns (`防止误撤回`, `定时任务走专用工具`, `不擅自涂改`, `只返回总分`, `容易冲突`, `关闭降级兜底`), and replace self-certifying meta-labels with the real artifact or cohort (`单周线上 320 单统计`, `写入校验拦截示例`).

### 1D. False-positive-aware rhetorical density thresholds (`RHETORICAL_DENSITY`)

- **Why density matters:** A single `"不是修改旧流水，而是追加带修正标记的新记录"` clarifies a real state-model distinction. Banning `"不是…而是…"` at count 1 creates false positives on legitimate engineering contrasts; allowing 2 or more inside one decision card or section produces preachy AI lecturing.
- **Thresholds:**
  - `"不是…而是…"` / `"not (just) X, but Y"`: **allow `<= 1` per section or decision node**; flag at **`>= 2`**. Keep the single sharpest contrast and rewrite the rest as direct declarative statements.
  - Mechanical `Category:` bullet prefixes (`延迟瓶颈：…` / `状态割裂：…` / `维护昂贵：…` or `**Latency:** Latency increased...`) inside an already-titled section: flag when **`>= 3` bullets** in one section wear mechanical prefixes. Strip redundant prefixes so bullets start directly with the subject or condition.

## 2. Layer 2: Four judgment criteria

Regular expressions catch surface tokens; they cannot catch muddled logic, missing evidence, or over-flattened architecture. Apply these four judgment rules to every Tier 1 and Tier 2 block.

### Criterion 1: Three-tier register split (de-jargon without dumbing down)

Match technical density to the reader's question at each tier:

1. **Tier 1 (Titles and short lane headers: `title`, `short_title`, `# / ##` headings):**
   Use externally legible business or standard system-architecture phrases (`统一 Agent 运行时`, `写入、查询和归档统一按 30 天窗口分界`). Do not stack three or more internal abbreviations, leak bare `snake_case` fields, or flatten architectural abstractions into loose chatty clauses (`线上和评测共用同一套代码`).
   - *Calibrate coined pseudo-architecture terms:* When a draft invents opaque compounds (`同构运行内核`, `双锁网关`, `状态覆层`), diagnose the intended mechanism and calibrate to a canonical systems term at the same elevation (`统一 Agent 运行时`, `并发隔离（环境锁 + 分支锁）`, `会话内待确认草稿层`) rather than flattening into casual plumbing talk.
2. **Tier 2 (Summaries, rationale, and comparison cards: `summary_pitch`, `rationale`, `visual_compare`, RFC overview):**
   Write crisp cause-and-effect engineering sentences covering: **what scenario triggers the problem -> how the naive or rejected option fails -> what the chosen mechanism does**. When a single decision node or section packs two or more rules (for example validation + rollback + cross-account guard), break them into a **numbered list** and attach **one concrete input/output example** so an outsider never has to decode dense prose.
3. **Tier 3 (Architecture contracts: `summary_arch`, `chosen.mechanism`, `code_anchors`, `## Contract / Schema`):**
   Concentrate exact error codes (`CROSS_TENANT_WRITE_DENIED`), field names (`operator_note`), table names, function signatures, and file-line anchors here.

### Criterion 2: Unpack evaluation words into concrete actions or numbers

Whenever a draft uses single-character or compound evaluation crutches that only signal "good, complete, or aligned" while hiding what the system actually does (specifically `透、通、满、实、全、顺、贴、准、稳、兜、落、沉、闭环`, `全链路`, `全方位`, `大幅提升`, `显著收敛`, `有效保障`), ask: **"Which step, system boundary, or measurement was omitted?"**

- Replace the evaluation word with the concrete objects, enumerated stages, or baseline-to-target metric from the source:
  - *Vague:* `把卡片纠错能力拉满，全链路兜住租户边界。`
  - *Concrete:* `卡片纠错通过率从 0/2 提升到 2/2；写入、查询和归档三个入口统一校验租户归属。`
- If the source document contains no supporting fact or number, **delete** the evaluation modifier rather than substituting a softer adjective (`较好地保障`).
- *Exception for literal technical terms:* Keep `"闭环反馈控制"` (`closed-loop feedback control`) or `"端到端评测"` (`end-to-end evaluation`) when naming a genuine feedback loop or test harness tier.

### Criterion 3: Fact, referent, and commitment-strength conservation

Check every sentence for **actor, active verb, unambiguous referent, consistent naming, and claim strength** (adapted from ASD-STE100 for software specs):

- **Bounded evidence vs. universal promise:** Keep empirical results tied to their sample and environment. Never upgrade `"实测 21 轮真模型回放零编造日期"` into `"彻底消灭假日期"` or `"保证绝不编造"`.
- **Rollout stage vs. steady-state capability:** Keep prototypes, staging experiments, and Phase-2 plans labeled accurately. Never write planned or mocked paths in the same declarative tense as live production traffic.
- **Zero fabricated specificity:** Never invent sample sizes, latencies, dates, or user cases to make abstract prose sound concrete. Keep `[TBD]`, `[TODO]`, `[待填]`, and `[待订正]` placeholders verbatim.
- **One name per domain object:** Align every noun to the repository's `GLOSSARY` (if present). Do not rotate synonyms (`草稿区` / `暂存层` / `候选缓冲` for the same struct) within one document.
- **Explicit referents:** Replace bare `"该机制"`, `"这"`, or `"this"` pointing at an entire preceding paragraph with the specific noun (`"版本前置校验"`, `"the lease check"`).

### Criterion 4: Cold-reviewer 3-second test, portable-slop deletion, and keep-as-is restraint

- **Cold-reviewer 3-second test:** Assume a senior engineer from another org who has never opened the codebase reads one decision card or RFC summary. Within 3 seconds they must see *what changed, why this design won, and how the rejected alternative fails on a real case*.
- **Portable-slop deletion test:** Mentally swap the project's name for an unrelated service (for example a billing cron job). Any sentence that still reads as true (`"通过精细化治理兼顾了系统的灵活性与稳定性"`, `"This design balances scalability and maintainability"`) carries zero project information. Delete it outright.
- **Keep-as-is restraint:** Do not rewrite clean, unambiguous engineering sentences just to display effort. If a document or card already passes Layer 1 and Criteria 1 to 4, output **`Keep as-is` (`保持原样 / 无需修改`)** immediately.

## 3. Genre protection boundaries (what NOT to copy from essay or chat de-AI guides)

General-purpose "AI humanizer" prompts target blog posts, social essays, or private chat messages. Applying their stylistic advice to engineering documents introduces new defects:

| Blog / Chat Humanizer Rule | Why It Breaks Engineering Docs | Engineering Doc Rule |
| :--- | :--- | :--- |
| "Add personal hesitation, rough edges, or vulnerability (`说实话我也纠结过…`)" | Spec readers need decidable constraints and trade-off evidence, not narrator mood. | State constraints, rejected alternatives, and failure modes directly. |
| "Avoid numbered lists and semicolons; write in casual chat flow" | Multi-rule invariants collapse into unreadable walls of text without numbered boundaries. | Use numbered lists for multi-rule contracts and sequences; keep semicolons for tight parallel clauses. |
| "Add conversational particles (`～`, `哈`, `其实吧`)" | Undermines contract clarity in ADRs, RFCs, and review boards. | Keep a calm, direct peer-engineer register. |
| "Strip terminal periods (`。`) at the end of paragraphs" | Author-specific social-media habit that looks like truncated copy in repo docs and YAML cards. | Keep standard Chinese and English punctuation (`。`, `.`). |

## 4. Blueprint for `--embed-guard` (two-layer repository integration)

When a user asks to bake these rules into a repository so future edits stay clean without bloating `AGENTS.md`:

1. **Mechanical guard in `pre-commit` / repo tests:**
   - Either copy/invoke [`scripts/scan-copy.js`](../scripts/scan-copy.js) on the repository's reader-facing docs and decision YAML/JSON files, or port the four low-false-positive checks (`PITCH_JARGON`, `AI_SLOP`, `TELEGRAPHIC`, and `<= 1` `"不是…而是…"` `RHETORICAL_DENSITY`) into the repo's existing validator.
   - Add unit tests covering at least: bare `ALL_CAPS_CODE` + `snake_case` rejection in pitch fields, hollow buzzword rejection, telegraphic shorthand rejection, and `"不是…而是…"` **1x allowed vs. 2x rejected**.
2. **Compact ~35-line project judgment card (`docs/copy-style.md`):**
   - Record only the 4 judgment criteria (three-tier register split matched to the repo's actual field/section names, evaluation-word unpacking, commitment-strength fidelity, and cold-reviewer 3-second + keep-as-is restraint) plus the 3 non-adopted blog/chat boundaries.
   - Link to `docs/copy-style.md` via a one-line comment or pointer at the top of the decision YAML or docs index rather than pasting prose checklists into `AGENTS.md`.
