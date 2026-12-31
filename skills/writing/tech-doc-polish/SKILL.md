---
name: tech-doc-polish
description: "Audit and rewrite engineering documents, RFCs, ADRs, architecture specs, READMEs, and YAML or JSON decision boards to remove AI-sounding phrasing without dumbing down technical precision. Route bare error codes and field names to contract sections, replace hollow buzzwords and vague evaluation words with concrete actions or numbers, expand telegraphic shorthand, calibrate commitment strength, and optionally embed low-false-positive repo copy guards."
argument-hint: "[--diagnose | --embed-guard] <file path, YAML/JSON decision graph, or draft text>"
license: MIT
compatibility: "Claude Code, Codex, or Antigravity. Standalone; optional bundled scanner runs on Node.js stdlib."
metadata:
  author: x-hansong
---

# Tech Doc Polish

**Target:** $ARGUMENTS

Turn stiff, buzzword-padded, or jargon-tangled engineering prose and decision cards into clear senior-engineer writing across a three-tier document register. Keep canonical domain or system-architecture phrases on titles, plain written-engineering cause-and-effect sentences in summaries and comparisons, and exact error codes, `snake_case` fields, and schemas in contract sections. Reply in the user's language with everyday words. Never cite internal rule IDs, check numbers, or reference filenames in user-facing output.

## Modes

- **Rewrite (default):** Inspect the target files or draft read-only first. Deliver a 4-column Markdown comparison table (`| Section / Field | Original (Before) | Issue | Suggested Rewrite (After) |`), a **Relocated to Contract** list for exact identifiers moved out of pitch prose, and **1 to 3 trade-offs to confirm** where terminology or claim scope has two valid readings. Wait for user confirmation before editing files unless the user asked to apply edits immediately.
- **Diagnose (`--diagnose` or audit-only requests):** Report confirmed defects with exact `file:line` or field locators, verbatim quotes, why a cold cross-team reviewer stumbles, and the fix direction in plain words. Do not rewrite whole documents or output an AI-probability score.
- **Embed guard (`--embed-guard` or requests to bake checks into a repository):** Propose a two-layer repository plan before writing:
  1. Deterministic low-false-positive lint checks over reader-facing docs or YAML/JSON pitch fields (reusing or adapting [`scripts/scan-copy.js`](scripts/scan-copy.js) inside `pre-commit`, CI, or unit tests, with density thresholds and contract-field exemptions).
  2. A compact ~35-line project reference card (for example `docs/copy-style.md`, reached via a one-line pointer at the top of the target doc or YAML file rather than inlined into `AGENTS.md`) carrying the 4 judgment criteria that regex cannot enforce.
  Wait for confirmation, write the files, and run the repository's checks and tests.

## Hard invariants

1. **Fact, commitment-strength, and placeholder conservation.** Preserve every quantitative metric, cohort bound, mechanism, and unfilled placeholder (`[TBD]`, `[TODO]`, `[待填]`, `[待订正]`). Never invent numbers, latencies, timestamps, or user stories to manufacture specificity. Never inflate bounded empirical results into absolute guarantees (`21 replay turns with 0 fabricated dates` cannot become `eliminates fabricated dates`), and never present Phase-2 roadmap items or prototypes as live production behavior.
2. **Protect engineering genre structure against blog or chat overcorrection.** Engineering specs and decision cards require deterministic structure and fast scanning. Keep numbered rule breakdowns, parallel comparison tables, semicolons where appropriate, and standard terminal periods (`。` / `.`). Never inject essay-style hesitation, artificial roughness, chat particles (`～`, `哈`), or social-media one-line paragraph spacing.
3. **De-jargon reader surfaces by routing, never by deleting contracts or flattening architecture.** Move bare `ALL_CAPS_CODE` error constants and internal `snake_case` field names out of titles and executive summaries into contract sections (`## Contract`, `summary_arch`, `mechanism`, `code_anchors`) so technical precision survives intact. Calibrate coined pseudo-architecture terms to standard systems nouns rather than flattening them into casual code-plumbing talk.
4. **Short-circuit clean engineering prose.** Preserve consistent `GLOSSARY` terms, literal domain phrases (`end-to-end evaluation` / `端到端评测`, `closed-loop feedback control` / `闭环反馈控制`), and single genuine contrasts (`"不是 X，而是 Y"` once in a section). When zero concrete defects fire across both mechanical and judgment checks, stop immediately without a comparison table and state **`Keep as-is` (`保持原样 / 无需修改`)**.

## Steps

1. **Map document surfaces and run the deterministic scanner on local files.**
   Classify each target region into one of three tiers:
   - *Tier 1 (Titles, lane labels, short titles):* externally legible domain or architecture phrases.
   - *Tier 2 (Executive summaries, pitch cards, rationale, rejected-vs-chosen comparisons):* reader-facing engineering prose for a cold cross-team reviewer.
   - *Tier 3 (Architecture contracts, API schemas, `summary_arch`, `mechanism`, `code_anchors`, fenced code):* exact identifiers and implementation contracts.
   When the target is one or more local `.md`, `.yaml`, `.yml`, or `.json` files and Node.js is available, run `node <this-skill-dir>/scripts/scan-copy.js <target-paths...>` to collect deterministic hits (`PITCH_JARGON`, `SHORT_TITLE_LEN`, `AI_SLOP`, `TELEGRAPHIC`, `RHETORICAL_DENSITY`) with exact line numbers before reading deeper. Keep exploration local to the target files and the project's `GLOSSARY` or local style card.
   *Done when:* all target regions are mapped to tiers and deterministic hits (if local files exist) are collected.

2. **Load the rules and contrast atlas.**
   Read [`references/rules-and-anti-patterns.md`](references/rules-and-anti-patterns.md) and [`references/contrast-atlas.md`](references/contrast-atlas.md) in full before judging or rewriting copy.
   *Done when:* both reference files are loaded in context.

3. **Run the two-layer audit (mechanical hits plus 4 judgment criteria).**
   Verify every mechanical hit in context and evaluate Tier 1 and Tier 2 prose against the 4 judgment criteria in [`references/rules-and-anti-patterns.md`](references/rules-and-anti-patterns.md):
   1. Three-tier register split, contract routing, multi-rule numbered breakdown with concrete examples, and pseudo-architecture calibration without flattening.
   2. Evaluation words (`透、通、满、实、全、顺、贴、准、稳、兜、落、沉、闭环`, `全链路`, `拉满`, `兜住`, `做实`, `显著提升`) unpacked into the omitted step, boundary, or baseline-to-target measurement, or deleted when unsupported.
   3. Actor, active verb, referent clarity, consistent `GLOSSARY` naming (one name per domain object), and commitment-strength fidelity.
   4. Cold-reviewer 3-second comprehension (`what scenario triggers it -> how the naive option fails -> what the chosen mechanism does`) and deletion of portable boilerplate that could sit unchanged in any other project's docs.
   **Short-circuit gate:** If zero defects fire across Layer 1 and Layer 2, return **`Keep as-is` (`保持原样 / 无需修改`)** in one short paragraph with no table.
   *Done when:* every Tier 1 and Tier 2 block is audited and clean documents have short-circuited.

4. **Verify candidate rewrites against four gates.**
   - *Contract-preservation gate:* Did every bare error code or `snake_case` field removed from Tier 1 or Tier 2 land in Tier 3 (or already exist there) without losing technical accuracy?
   - *Fact & strength gate:* Are all numbers, cohort bounds, rollout stages, and placeholders verbatim, with zero invented details and zero upgraded guarantees?
   - *Cold-reviewer & anti-flattening gate:* Can a senior engineer outside the team grasp each summary or card in 3 seconds, with standard architecture terms intact and zero telegraphic contractions (`防盲撤`, `走专具`, `仅返`, `易冲突`)?
   - *Genre-hygiene gate:* Re-scan proposed rewrites (or rerun `scripts/scan-copy.js` after editing) to confirm zero residual slop tokens, zero double `"不是…而是…"` lecturing in one section, and zero blog/chat mannerisms.
   *Done when:* every candidate rewrite passes all four gates.

5. **Deliver the comparison table, contract relocations, and trade-offs (or embed the guard).**
   - In **Rewrite** mode, output `| Section / Field | Original (Before) | Issue | Suggested Rewrite (After) |`, followed by **Relocated to Contract** (when identifiers moved to Tier 3) and **Trade-offs to confirm** (1 to 3 choices max). When confirmed, apply edits and rerun `scripts/scan-copy.js` plus any repository checks.
   - In **Diagnose** mode, list grouped findings with exact locators, quotes, reviewer friction, and plainspoken fix directions.
   - In **Embed guard** mode, present the proposed mechanical rule scope, false-positive exemptions, and compact style-card path, then implement and run tests once confirmed.
   *Done when:* the requested deliverable is presented clearly (or confirmed file edits pass validation).
