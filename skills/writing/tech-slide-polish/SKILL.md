---
name: tech-slide-polish
description: "Audit and rewrite technical slide copy, architecture review decks, and engineering reports. Tie each claim to evidence, surface concrete mechanisms from notes, correct scope and timeline conflicts, and preserve metrics, placeholders, engineering terminology and box budgets. Use when polishing PPT, SVG or Markdown slides and speaker notes, checking results cards or removing AI-sounding phrasing."
argument-hint: "[--diagnose] <slide copy, file path, or slide number>"
license: MIT
compatibility: "Claude Code, Codex, or Antigravity. Standalone; requires no external tools."
metadata:
  author: x-hansong
---

# Tech Slide Polish

**Target:** $ARGUMENTS

Turn stiff, over-compressed, or over-packaged technical slide copy into **crisp senior-architect language** across a three-tier carrier gradient: canonical architecture nouns on titles and module headers, clean written-engineering clauses on cards, and natural spoken sentences in Speaker Notes — calibrating misapplied pseudo-architecture coinages to standard domain terms rather than flattening them into casual code-reuse talk. Reply in the user's language using clear everyday phrasing; never mention reference titles (`Contrast Atlas`, `Voice Standard`), internal check numbers, or rubric labels in user-facing output.

## Modes

- **Rewrite (default):** Scan the target slide(s) read-only first. Deliver a structured **Before / Issue / Suggested Rewrite** table, secondary details **offloaded to Speaker Notes**, and **1–3 explicit trade-off choices** where naming register, density, or framing could go two ways. Wait for user confirmation before modifying source files unless the user explicitly asked to apply edits immediately.
- **Diagnose (`--diagnose` or when asked only to review/audit):** List only confirmed anti-patterns with exact quotes, why a cold external reviewer stumbles on them, and the direction of the fix in plain words (no internal check numbers or skill labels). Do not rewrite whole slides or score AI probability.
- **Capture lesson (when the user confirms a recurring wording preference and asks to save it):** Distill the preference into a neutral, desensitized rule in the active project's instructions file; never write private product names, people, or internal metrics into a shared skill directory.

## Hard invariants

**Local edits.** Use the current source as the baseline. Apply only the requested regions of a draft, including when the user approves one part of a broader preview. Preserve all other wording, diagrams, layout and notes. If a proposed rewrite needs a change elsewhere, describe it separately. Compare the source diff and, when available, the rendered slide against the baseline.

1. **Fact, mechanism, placeholder, and timeline fidelity.** Preserve every quantitative metric, baseline-to-target scope, distinct engineering mechanism, and unfilled placeholder (`[TBD]`, `[TODO]`, `[待填]`, `[待订正]`, red-flag markers). Never invent numbers or erase clashing figures silently: when transitional rollout residue (e.g., staging cutover phrasing alongside steady-state production claims) or duration-vs-frequency figures self-contradict, explain the panelist nitpick risk in `Issue`, center the primary rewrite on the steady-state guarantee or real mechanism blocker, and offer keeping/clarifying the original phrase as an explicit trade-off.
2. **Leave clean engineering lines, canonical architecture terms, and deck-wide navigation headers alone.** Preserve structural `Section - Topic` headers, clean engineering sentences, and standard architecture/domain terms (e.g., `Unified Agent Runtime` / `统一 Agent 运行时`, `branch write isolation` / `分支写隔离`, `prefix-cache locking` / `前缀缓存保护`, `end-to-end evaluation` / `端到端评测`, `closed-loop feedback control` / `闭环反馈控制`). Never invent synonym swaps or flatten clean architectural nouns into chatty code-plumbing talk just to look busy. When zero concrete defects from the 7 audit categories fire, **short-circuit immediately without a rewrite table** and state that the copy is clean (**`Keep as-is` / `保持原样 / 无需修改`**).
3. **Respect 2D box budgets, template locks, and carrier register through offloading — never telegraphic squeezing.** Every rewrite must fit both per-line width and total wrapped-line height (e.g., `3 × 2 = 6` lines inside a 6-line card; comma-free phrases inside narrow centered capsules). Reclaim space by cutting intra-item repetition and empty tail padding and offloading enumerations or caveats to **Speaker Notes** — never by chopping words into single-character Chinese shorthand or cryptic article-dropped English headline-ese. Verify wrapped lines with workspace measurement helpers when available so core terms and `number + unit/measure word` pairs do not split across line breaks, and preserve locked template slots when present.

## Steps

1. **Anchor audience, carrier tiers, box budget, and deck-local scope.**
   Assume **cold cross-org senior engineers** unless told otherwise. Map each text unit to its carrier tier (slide title / architecture module header, flow step / capsule, challenge–solution–impact card, top banner, or speaker notes) and establish its single-line width plus wrapped-line ceiling.
   **Deck-local scope guard:** Read only the target slide(s), matching Speaker Notes, and the active deck's local guide/glossary (plus one lightweight grep across sibling slides/notes when checking cross-slide sync for a renamed term or clashing bottleneck). **Do not wander into external source-code repositories, frozen archive dumps, or deep git archeology** during copy polish — if an underlying mechanism is genuinely ambiguous from the deck and notes, surface it as a `Trade-offs to confirm` question rather than running dozens of exploratory searches.
   *Done when:* audience prior knowledge, carrier tiers, 2D length bounds, and local cross-slide sync hits are established.

2. **Load the voice standard and contrast atlas.**
   Read [`references/voice-and-anti-patterns.md`](references/voice-and-anti-patterns.md) and [`references/contrast-atlas.md`](references/contrast-atlas.md) in full before judging or rewriting any copy. Anchor both register boundaries — neither corporate hype nor casual code-reuse flattening.
   *Done when:* both reference files are loaded in context.

3. **Run the 7-check audit (structure, scope, and timeline before word choice).**
   Evaluate every text block in the order defined in [`references/voice-and-anti-patterns.md`](references/voice-and-anti-patterns.md):
   1. Slide overload, orphan recap banners, duplicate chart/callout facts, intra-item self-repetition, empty tail padding, **stale rollout-status contradictions**, and duration-vs-frequency arithmetic clashes
   2. Zero-information rebrands, unexplained team jargon, context-colliding homonyms, deck-contradicting baseline oversimplifications, **unexpanded taxonomy counts**, and unprimed cross-slide shorthand
   3. Unreadable on-slide JSON/code, broken parallel grammar, half-duplicate split-box headers, container header/badge scope overreach, `N → N` row misalignment, **diagram-entity granularity mismatches, decisions obscured by procedure or vague labels, and gaps between challenges, mechanisms and results**. Check the whole slide and apply the case substitution test in the voice standard before expanding a concise architecture card.
   4. Outline meta-language, diagram-narration labels, and self-certifying scaffolding (`→Slide 10`, `样张`, `实证`)
   5. Consulting packaging (methodology slogans, triads), mechanical `Category:` card prefixes, and `"Not X, but Y"` (`"不是 X 而是 Y"`) rhetorical bars
   6. Empty academic/corporate buzzwords **vs. misapplied pseudo-architecture coinages — calibrating the latter to canonical architecture terms without flattening**
   7. Box-anxiety telegraphic contractions (single-character Chinese compressions or article-dropped English fragments), objectless compound headers, verb collisions, close-range word echoes, and dropped units/measure words
   **Short-circuit gate:** If zero concrete defects fire across items 1–7, stop immediately and return a concise **`Keep as-is` (`保持原样 / 无需修改`)** verdict with no table.
   *Done when:* every text block has been audited against all 7 checks and clean copy has short-circuited.

4. **Verify every candidate rewrite.**
   Check each proposed line against three gates before presenting it:
   - **Carrier-register & read-aloud gate:** Do titles and module headers use canonical architecture nouns (not chatty explanations or code-reuse talk)? Do card bullets use crisp engineering clauses (free of both telegraphic contractions and casual code-plumbing slang)? Do Speaker Notes read aloud smoothly without long double-dash nested sentences?
   - **Cold-panelist gate:** Can an external senior engineer grasp the mechanism in 3 seconds without stumbling over context-colliding homonyms, unprimed cross-slide shorthand, unexpanded category counts, stale staging/rollout residue, or clashing arithmetic?
   - **Fidelity, target-lock & 2D-width gate:** Are all metrics and placeholders intact, mechanisms tied to a stated need and outcomes supported by matching evidence, container titles matched to inner entity granularity (leaving already-clean concrete micro-artifacts untouched), total wrapped lines within the card ceiling, and line breaks free of split terms?
   *Done when:* zero residual anti-patterns, register drops, or box overflows remain.

5. **Deliver the before/after comparison, notes offload, and trade-offs (only when defects exist).**
   Present flawed regions in a 4-column markdown table using plain everyday labels (never citing internal check numbers or reference names):
   `| Region | Original (Before) | Issue | Suggested Rewrite (After) |`
   Follow immediately with:
   - **Offloaded to Speaker Notes.** Suggest spoken sentences for transitions, category breakdowns, rejected alternatives or caveats. Apply them only when notes are in scope.
   - **Trade-offs to confirm (1–3 items max):**
     - When renaming a core architecture concept that recurs across slides, **always include a naming-register gradient on Turn 1**: Option A (canonical industry architecture term, e.g., `Unified Agent Runtime` / `统一 Agent 运行时`, recommended) vs. Option B (root-calibrated alternative or plain mechanism phrase, e.g., `训推同源运行时` / `线上执行链路复用`), listing sibling slides/notes to sync.
     - Surface any rollout-status clarification, unexpanded count (`drop bare count on screen` vs. `keep count + Q&A notes`), arithmetic-clash retention, or split-box header choice.
   When the user confirms an option, update the target files and run the workspace's validation checks if present.
   *Done when:* the comparison table, spoken notes offload, and actionable trade-offs are delivered (or confirmed edits pass workspace validation).
