---
name: tech-slide-polish
description: "Audit and rewrite technical slide copy, architecture review decks, and engineering reports into plainspoken senior-engineer language. Strips telegraphic contractions, consulting or academic packaging, unexplained internal jargon, cramped pseudo-code, and slide meta-scaffolding while preserving metrics and box-width limits. Use when polishing PPT/slide text, speaker notes, SVG/Markdown slide copy, or removing AI smell from technical presentations."
argument-hint: "[--diagnose] <slide copy, file path, or slide number>"
license: MIT
compatibility: "Claude Code, Codex, or Antigravity. Standalone; requires no external tools."
metadata:
  author: x-hansong
---

# Tech Slide Polish

**Target:** $ARGUMENTS

Turn stiff, over-compressed, or over-packaged technical slide copy into **plainspoken senior-engineer language** — the way a sharp tech lead explains an architecture at a whiteboard to cross-org peers. Reply in the user's language using everyday words; do not leak internal skill labels (`Pass 6`, `contractions`, `cold-panelist`) into user-facing explanations.

## Modes

- **Rewrite (default):** Scan the target slide(s) read-only first. Deliver a structured **Before / Issue / Suggested Rewrite** table, any secondary details **offloaded to Speaker Notes**, and **1–3 explicit trade-off choices** where density or framing could go two ways. Wait for user confirmation before modifying source files unless the user explicitly asked to apply edits immediately.
- **Diagnose (`--diagnose` or when asked only to review/audit):** List only confirmed anti-patterns with exact quotes, why a cold reviewer stumbles on them, and the direction of the fix. Do not rewrite whole slides or score AI probability.
- **Capture lesson (when the user confirms a recurring wording preference and asks to save it):** Distill the preference into a neutral, desensitized rule in the active project's style/instructions file (never write private product names, people, or internal metrics into a shared skill directory).

## Hard invariants

1. **Fact, mechanism, and placeholder fidelity.** Preserve every quantitative metric, baseline-to-target number, comparison scope, independent technical mechanism (e.g., isolation, fallback, verification), and unfilled placeholder (`[待填]`, `[待订正]`, `[TBD]`, red-flag markers). Never invent numbers or drop a distinct engineering mechanism while simplifying buzzwords.
2. **Leave clean engineering lines and deck-wide navigation headers alone.** Preserve structural slide headers that follow a deck-wide `Section - Topic` convention (e.g., `网关架构升级 - 架构演进思考`) unless they contain explicit hype or unexplained codenames. When every input line already passes all 7 scans — everyday two-syllable verbs, clear subject-verb-object clauses, zero buzzwords or structural clutter — **short-circuit before building a rewrite table**: state clearly that the copy is already clean and should be **保持原样 / 无需修改 (Keep as-is)**, instead of inventing nitpicks or synonym swaps to look busy. Never strip standard domain terms (`RAG`, `端到端评测`, `闭环反馈控制`, `对象存储（OSS）`) when used precisely.
3. **Respect box-width budgets through offloading, never telegraphic squeezing.** Every suggested rewrite must fit the carrier's line count and character width. When expanding unnatural single-character contractions pushes a line over budget, reclaim space by cutting redundant category prefixes or moving secondary caveats/process steps into **Speaker Notes** — never by squeezing words back into telegraphic shorthand.

## Steps

1. **Anchor audience, carrier, and box budget.**
   Unless the brief states otherwise, assume **cold cross-org senior engineers** with zero background in your team's internal codenames, rebrand history, or custom tooling. Identify each text block's carrier (top takeaway bar, diagram node/arrow label, right-hand challenge/solution/impact card, case callout, or speaker notes) and its line/character ceiling.
   *Done when:* audience prior knowledge and per-carrier length bounds are established.

2. **Load the voice standard and contrast atlas.**
   Before judging or rewriting any copy, read [`references/voice-and-anti-patterns.md`](references/voice-and-anti-patterns.md) and [`references/contrast-atlas.md`](references/contrast-atlas.md) in full. Use the positive benchmark lines in the atlas as your vocal anchor so edits land on natural engineering cadence rather than generic prose.
   *Done when:* both reference files are loaded in context.

3. **Run the 7-pass scan (structure and offloading before word choice).**
   Evaluate every text unit in the order defined in [`references/voice-and-anti-patterns.md`](references/voice-and-anti-patterns.md):
   1. Slide overload, duplicate accolades, and visual-vs-notes misplacement
   2. Zero-information internal rebrands and unexplained team jargon
   3. Unreadable on-slide pseudo-code/JSON and broken parallel grammar
   4. Outline meta-language and self-certifying scaffolding (`样张`, `实证`, `→P10`)
   5. Consulting packaging (`三步法`, slogan triads) and redundant `Category:` prefixes
   6. Pompous academic/corporate coinages (`内化`, `动态浓缩`, `扩面`, `擂主`)
   7. Box-anxiety single-character contractions and dropped measure words (`易冲突`, `仅能`, `接入 4 团队`)
   *Done when:* every text block on the target slide(s) has been checked against all 7 passes and clean lines are separated from flawed ones.

4. **Verify every candidate rewrite.**
   Run three checks on each proposed line before showing it:
   - **Read-aloud test:** Would an engineer naturally say this exact phrase aloud in a design review? No single-character literary contractions where spoken words fit, no invented 4-character shorthand.
   - **Cold-panelist test:** Can an external senior engineer grasp the mechanism or scale impact in 3 seconds without knowing internal history? Spell out first-use English acronyms inline once when non-obvious.
   - **Fidelity & width check:** Are all numbers/placeholders intact, parallel items grammatically aligned, and character counts within the carrier's box limit?
   *Done when:* zero residual anti-patterns or box overflows remain in the proposed column.

5. **Deliver the before/after comparison and trade-offs.**
   Present results grouped by slide region in a 4-column markdown table:
   `| Region | Original (Before) | Issue | Suggested Rewrite (After) |`
   In the `Issue` column and all surrounding prose, explain why a reader stumbles in plain everyday words (e.g., `"单字缩略读着生硬"`, `"外部门评委看不懂内部改名"`); never cite internal pass numbers (`Pass 1`, `7-pass`) or skill labels (`Clean Engineering Lines`).
   Follow immediately with:
   - **Offloaded to Speaker Notes:** exact conversational phrasing for caveats, historical credit, or cross-team mechanics removed from the visual card (when applicable).
   - **Trade-offs to confirm (1–3 items max):** e.g., Option A (self-contained plainspoken sentences on the slide) vs. Option B (crisp 3–5 word module labels on the slide, explanation in Speaker Notes), or whether to clean up matching shorthand spotted on adjacent slides.
   When the user confirms an option, update the target files and run the workspace's layout/lint checks if present.
   *Done when:* the before/after table, notes offload, and actionable choices are delivered (or confirmed edits pass workspace validation).
