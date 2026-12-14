---
name: tech-slide-diagram
description: "Choose, design, review and redraw technical slide diagrams in PPT, SVG, HTML or Markdown. Use for architecture, runtime decisions, data lineage, evaluation loops, performance comparisons and deck visual planning, especially when a diagram feels abstract, reads like a business flowchart or needs to connect two views of one mechanism."
argument-hint: "[--diagnose | --deck-plan] <slide outline, SVG/diagram file, or slide directory>"
license: MIT
compatibility: "Claude Code, Codex, or Antigravity. Standalone; requires no external tools."
metadata:
  author: x-hansong
---

# Tech Slide Diagram

**Target:** $ARGUMENTS

Help a reviewer explain the technical decision from the diagram alone. Reply in the user's language using plainspoken words. Keep reference filenames, check numbers and rubric codes out of user-facing output.

## Modes

- **Design / Redraw (default):**
  - *Preview before approval:* When the user wants to see a draft before applying it, render a separate preview outside the source deck. Keep the original slides, notes and exports untouched until approval.
  - *Blueprint first (when given an outline, notes, or an audit/redesign request without explicit "edit/draw immediately" intent):* Inspect the target slide(s) read-only. Deliver a **Diagram Redesign Blueprint** specifying: (1) canvas slot (`Split ~70:30` — side-by-side or stacked — vs. `Full-Canvas Visual`), (2) chosen spatial archetype and a **4-column Zone Layout Table** (`| Zone / Container | Tier & Visual Role | Operators & Flow | Concrete Micro-Artifact / Quantitative Anchor |`), (3) prose offloaded from the diagram to adjacent summary cards/takeaway slots or Speaker Notes, and (4) **1–2 explicit layout trade-offs**. Wait for confirmation before modifying files.
  - *Direct authoring (when asked to draw, redraw, or update an SVG/diagram file directly):* Apply the full audit, archetype selection, micro-artifact purification, and canvas recipes directly to the target file(s), preserve host-deck chrome (title alignment, footer, adjacent-card styling and slot coordinates) when editing inside an existing deck, and run workspace validation plus rendered PNG inspection (when available) to fix missing-glyph boxes, edge crowding, or line crossings.
- **Diagnose (`--diagnose` or when asked only to critique/review diagram quality):** Audit the diagram read-only against all 6 visual checks. Report confirmed composition flaws with exact region locators, why a cold cross-org reviewer struggles to parse them, and the recommended spatial archetype + micro-artifact fix — without rewriting files.
- **Deck Visual Plan (`--deck-plan` or when planning visuals across a multi-slide outline):** For each technical slide identify the reader's question, leading relationship, slot and any supporting evidence. Vary repetitive layouts where the question changes. Keep matching views aligned when comparison depends on it.
- **Capture lesson (when the user confirms a recurring project visual convention and asks to save it):** Record a desensitized rule in the active project's instructions file; never write private product names, people, or internal metrics into a shared skill directory.

## Hard invariants

**Local edits.** Start from the current source slide and apply only the requested part of a preview. For diagram-only requests (e.g., `"diagram only"` / `"只改左图"`), preserve the title, adjacent cards/copy and layout, footer and notes, even if the preview changed them. Keep essential evidence inside the permitted area. Suggest any moves outside it separately. Check a source diff for unrelated changes and compare protected regions in renders when available.

1. **Separate diagrams from prose and preserve the evidence.** Show topology, boundaries, state or request flow, compact operator labels, examples and measurements in the diagram. Move prose lists, causal explanations, defensive notes, long verdicts and rejected alternatives to editable cards or notes when in scope. In a diagram-only edit, retain substantive facts, baselines, targets and placeholders (`[TBD]`, `[TODO]`, `[待填]`, `[待订正]`) as compact labels or examples within the diagram.
2. **Let the slide's question determine what leads.** On an architecture detail slide, make the technical decision and its dependencies the main diagram. When a reviewer says the diagram feels abstract, use check 3 to add evidence beside the relevant control while preserving sound architecture. A trace can lead when the claim depends on event order. Keep overview maps free of detail examples and omit raw logs.
3. **Leave clean, high-signal diagrams alone (`Keep as-is`).** Check for a clear reading path, legible hierarchy, compact labels, evidence appropriate to the slide's role, non-crossing connectors where needed and no prose clutter. If all applicable checks pass, **short-circuit immediately** without proposing cosmetic rearrangements and state clearly that the diagram should be **保持原样 / 无需重绘 (Keep as-is)**.

## Steps

1. **Choose the relationship before choosing the layout.**
   From the source and notes, finish “After seeing this, the reviewer can explain ___.” Identify what would be lost if two boxes traded places or a link disappeared. Use the answer to choose what leads. The same topic can need very different drawings.

   | Reader needs to explain | Lead with |
   |---|---|
   | What exists, who owns it or what supports it | Grouped layers, a capability hub or a goal over its enabling teams and platform. Avoid invented execution order. |
   | Why a design was chosen | A symptom broken down by evidence, with each intervention aligned to its cause. |
   | Why similar requests lead to different actions | The shared component, the rule owner and the deciding condition. Place paired outcomes beside that rule. |
   | What happened first or what failed to recover | A sequence of named actors and state changes. Keep entry, decision and terminal state visible. |
   | Where a record came from or who can approve it | Trace one artifact through its transformations, handoffs, decisions and destination. |
   | What feeds the next iteration | The object that returns, its recipient and the change it enables. Use a loop only for a documented return. |
   | What changed, when or by how much | Comparable paths, dated tracks or measured spans aligned on a common basis. |

   When architecture **and** order matter, draw components once and number the actual handoffs. Keep parallel branches parallel. Attach the shortest example that explains the decision. Lead with a trace when the claim depends on event order. For a requested reference style, transfer its reading order, relative emphasis and evidence placement. Preserve the target's facts and edit boundary.

2. **Choose one main view and add only what connects to it.**
   - Start with the [base layouts and evidence guide](references/archetypes-and-micro-artifacts.md). For an abstract diagram, a walkthrough that displaced the architecture or a close analogy, consult the matching [worked example](references/contrast-atlas.md). For shared rules plus tool-specific corrections, use the shared contract example.
   - When one view hides a necessary relationship, consult the question index in [combined views](references/composite-diagrams.md) and read the matching section. This includes milestones and ownership, configuration and runtime, dataset preparation and execution, simulation and review, graph sampling, offline training and serving, and timing mapped to workers. Name what joins the two views. Align that object, stage or date across them. Use the section's check before accepting the drawing.
   - Resolve close calls by asking what evidence the audience will point at. For training, service **ownership** calls for topology, **where the data came from** calls for lineage, **a slow step** needs its measured boundaries, and **an improvement** needs comparable runs. If a single view answers the question, stop there. If a topic has two independent claims, suggest separating them within the user's scope.
   - Respect a fixed host-deck slot (side-by-side, top-and-bottom, or left-cards/right-diagram). Otherwise prefer **Split** (roughly 70% diagram and 30% adjacent argument cards) for one focused mechanism, **Full-Canvas** for a dense map or aligned views needing width. For SVG, DrawingML or pixel-bounded work, load the [canvas recipes](references/svg-and-canvas-recipes.md). For multiple proposed versions vary what leads or where evidence attaches, while keeping the facts fixed.

3. **Run the 6-check composition audit and select archetype + micro-artifact.**
   Evaluate the target against the 6 composition checks in [`references/archetypes-and-micro-artifacts.md`](references/archetypes-and-micro-artifacts.md):
   1. *Prose-in-boxes, adjacent-card recitation & internal script identifiers* (`•` bullet paragraphs, full-sentence explanations, defensive parentheticals, verbose `✓/✗` banners, rejected alternatives or top baseline-comparison banners repeating adjacent challenge cards, or raw CLI flags, internal class names, and infra codenames drawn inside the diagram slot)
   2. *Competing focal points, slot cramming, multi-mechanism stacking & spineless flat box soup* (full-stack diagrams squeezed into a split slot, `>= 2` independent heavy mechanisms or a `4×4` config matrix stacked atop a full topology on one slide, overall architecture maps polluted with sub-slide cases/thresholds, or peer rectangles floating without a left/top layer spine, cross-cutting side pillar, or shared bottom foundation)
   3. *Missing mechanism or misplaced evidence.* Use the decision table in check 3 to choose the relationships to draw. Hide, restore and swap a supporting example to test the input and the proposed layout.
   4. *Adjective-only comparisons and unsupported latency totals* (compare matching requests, workloads or starting states and mark the measured difference)
   5. *Muddy container depth & rainbow fills* (`> 3` nesting levels, dark/saturated fills flooding large container backgrounds instead of crisp header bars/spines, `> 4` competing hues without semantic meaning, or multi-party architecture maps missing a 2-color ownership legend)
   6. *Spaghetti arrows & forced connectors* (arrows drawn between static peer categories that have no runtime flow, diagonal lines cutting across boxes, fan-out/fan-in branches missing a clean bus bracket, or retry loops cutting through interior nodes instead of an outer orthogonal corridor)
   **Short-circuit gate:** Test the existing diagram against the reader's question and the applicable checks, including the readback below. If it already passes and fulfills the request, return a concise **保持原样 / 无需重绘 (Keep as-is)** verdict. Otherwise repair the confirmed defect. Keep sound regions in place.
   *Done when:* the existing diagram passes or the proposed layout shows how to resolve each confirmed defect.

4. **Read the result as a reviewer, then verify the rendering.**
   Without relying on the speaker notes, run the [readback and repair checks](references/archetypes-and-micro-artifacts.md#readback-and-repair) on the proposed zones or the actual render. For architecture details, shared runtimes or a supplied reference, include the [architecture review](references/archetypes-and-micro-artifacts.md#architecture-review). Fix any wrong inference and recheck the affected path before delivery. In diagnose mode report the failing region and repair without editing. Keep internal checks out of the answer.
   Check every element of the proposed blueprint or vector code before delivery:
   - **Density ceiling, single-mechanism focus & label purity:** Keep each diagram focused on **one primary mechanism** within **`10–25` node boxes for dense architectures (hard ceiling `<= 28`)** and **`80–220` CJK chars / `50–140` English words (hard ceiling `<= 260` CJK chars / `<= 170` English words)**, using **`14–15px`** for primary module labels (`12–13px` reserved strictly for local micro-artifacts — never shrink 100% of a diagram to `<= 13px` to cram stacked sub-diagrams). When a slide stacks two independent mechanisms past this ceiling, condense any secondary matrix into a 1-row routing cap or propose splitting into **2 single-focus slides** in Trade-offs. Keep simpler diagrams small when the mechanism is already clear. Operator pills stay `2–8` words (single comma-free phrases); distill internal script flags/codenames into cross-org role nouns; never smuggle multi-line explanations into node boxes via `•` or drawn `<circle>` dot lists; size each example to the evidence, allowing a single decisive row or up to `4–6` lines for a complex sample; L1 zones pair a solid top-left title pill with a right-aligned light metric pill.
   - **Host-deck chrome & edge hygiene:** When redrawing a slide in an existing deck, inherit its title alignment, footer, and adjacent-card chrome/slot bounds; tuck optional legends inside the diagram corner rather than shifting a centered title, and keep `>= 8px` clearance between branch labels and container borders.
   - **Color & depth restraint:** At most `3` container tiers (`L1` ultra-light tinted/dashed zone → `L2` white group card with thin border or narrow solid header bar → `L3` compact operator capsule / high-contrast delta badge); palette restricted to `1` primary brand hue + `1` secondary accent hue + localized semantic red/green + neutral slate grey.
   - **Conservation, SVG geometry and render check.** Verify that each metric, mechanism and placeholder survives within the agreed scope. Keep fonts at least 12px. Route connectors orthogonally (`<path>` trunk + terminal `<line marker-end>`). Use SVG vectors for status badges to avoid missing glyphs. Inspect a rendered PNG when available.
   *Done when:* density, color depth, metric conservation, and connector geometry all pass without overflow or overlap.

5. **Deliver the redesign blueprint (or rendered diagram), offloaded copy, and trade-offs.**
   - In **Blueprint / Replan** output, present:
     1. **Visual Diagnosis & Layout Choice:** 2–3 plainspoken bullets naming why the current or naive layout feels cluttered/empty, followed by the chosen **Canvas Slot + Spatial Archetype**.
     2. **Zone Layout Table:** `| Zone / Region | Container Tier & Style | Operators & Orthogonal Flow | Concrete Micro-Artifact / Quantitative Anchor |` (using everyday region names matching the deck's language, such as `"Top 4-stage pipeline"` or `"上层宏观四步主链"`).
     3. **Offloaded to Adjacent Cards / Speaker Notes:** exact plainspoken bullets moved out of the diagram so the visual breathes without losing facts.
     4. **Trade-offs to confirm (1–2 items max):** e.g., Option A (`Split ~70:30` keeping adjacent summary cards + a compact case strip) vs. Option B (`Full-Canvas Visual` expanding spotlight micro-artifacts when speaker notes carry the verbal narrative).
   - In **Direct Authoring** output, write/update the diagram file(s), run any workspace lint/render checks, and summarize the structural changes and offloaded text concisely.
   *Done when:* the blueprint table (or verified diagram file), offloaded copy, and clear trade-offs are delivered.
