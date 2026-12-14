# Spatial Archetypes, Micro-Artifacts & Visual Hygiene

Use this reference to diagnose flat or prose-heavy technical slide diagrams and select a crisp spatial skeleton, concrete data payload, three-tier container hierarchy, and orthogonal routing scheme. Never cite internal codes (`A1`–`A6`, `M1`–`M7`, `Check 1`–`Check 6`) in user-facing output.

---

## 1. The 6-Check Visual Composition Audit

Run these checks in order before redesigning or approving a technical diagram:

1. **Prose-in-boxes, adjacent-card recitation & internal script identifiers.**
   - *Symptom:* Diagram boxes contain multi-line `•` bullet lists, full causal sentences, defensive parentheticals (`(prevent overfitting)`, `（避免打断缓存）`), verbose `> 20`-character conclusion banners, rejected candidate architectures or top baseline-comparison banners that repeat an adjacent Challenge card, or raw CLI flags, mock class names, and internal deployment codenames.
   - *Why it fails:* When the diagram reads like a second text document or an internal script dump, reviewers stop tracing topology, lose 25% of vertical canvas to duplicate challenge banners, and stumble over private parameter names.
   - *Fix:* Compress box labels to `2–8` word operator nouns or state transitions; delete top comparison banners that duplicate adjacent challenge cards so full height serves the adopted flow and concrete payloads; distill script flags and internal infra codenames into plain cross-org mechanism roles (e.g., `connection-pool reuse` / `实例池长连接复用`, `unified Agent runtime` / `统一 Agent 运行时`); convert defensive prose into visual topology (e.g., a red dashed physical-isolation line + vector lock badge between train and validation sets) and move causal explanations to adjacent cards or Speaker Notes. Main-deck diagrams show only the adopted path; keep rejected alternatives in verbal notes or Backup slides.

2. **Slot cramming, multi-mechanism stacking & bloated architecture maps.**
   - **Reading path:** Where should a viewer look first, and which failure or decision should they see next? When several symptoms share a cause, use one dominant architecture trace. Place consequences beside the relevant nodes. Keep separate systems outside the runtime boundary. A main trace with two supporting details is fine when both clarify that trace. Redesign competing diagrams that each require a fresh start. Avoid arbitrary panel counts and layout bans.
   - *Symptom:* A 4-layer full-stack architecture or 5-stage pipeline is crammed into a half-screen split slot at tiny font sizes; two independent heavy mechanisms (e.g., an end-to-end latency Gantt plus a prefix-cache compaction diagram, or a `4×4` config matrix atop a full read/write DB isolation topology) are stacked vertically into `40–85` boxes and `500+` characters of `12–13px` micro-text; an **Overall Architecture Map** dumps downstream sub-slide cases, local numeric thresholds, and minor branches onto the macro overview; or 8–12 peer rectangles float across the canvas at equal weight without a layer spine, grouping frame, or shared foundation.
   - *Fix:* **Enforce the single-diagram density ceiling:** target **`10–25` boxes (hard ceiling `<= 28`)** and **`80–220` CJK chars / `50–140` English words (hard ceiling `<= 260` CJK chars / `<= 170` English words)** with **`14–15px`** primary module labels. Keep **Overall Architecture Maps** as clean locator maps (layer boundaries, core inter-engine flows, and `15–20` module names within `<= 220` CJK chars / `<= 140` English words — zero sub-slide case studies or local thresholds). When a slide stacks two independent mechanisms or a dense matrix atop a topology, collapse the secondary matrix into a compact 1-row routing cap (e.g., `统一 Agent 运行时 → 三场景运行模式` / `Unified Runtime → 3 Execution Modes`), drop redundant `"Before"` prose boxes, or recommend **splitting into 2 single-focus slides**. Promote full-stack maps, multi-cone pipeline deep-dives, and 3-column `Problem ↔ Response` matrices to **Full-Canvas Visual**, anchored with a **left solid-color layer spine** (or top stage header) plus a **right vertical cross-cutting pillar** (security/governance/tooling) or **bottom full-width foundation bar**.

3. **Technical decisions and supporting examples.**
   - **Identify the question first.** For an architecture detail, name the decision a reviewer should be able to explain across requests. When using a reference slide, inspect its visual hierarchy. Which dependencies occupy the main view? Where does it enlarge a detail? Transfer that relationship to the target. A walkthrough can lead when event order itself explains the result, as in a recovery replay.
   - **Draw the decision.** Pick the relationship that explains the choice. These are options for the main view. Use only the boundaries and paths supported by the source.

     | Decision | What the reader should see |
     |---|---|
     | Reuse | Multiple callers converge on one component. Label what they share and what each caller still owns. |
     | Decoupling | Place responsibilities on either side of an interface. Label the request, result or event that crosses it. |
     | Isolation | Draw separate scopes side by side. Trace each writer and reader to its own state. Mark any shared read-only source separately. |
     | Asynchronous work | Branch at the handoff. Show where the caller continues and where a later result is consumed, if known. |
     | Outcome verification | Bring the expected state and the observed state for the same task into a comparison. Show the acknowledgement on its own return path. |
     | Performance | Mark measured endpoints, parallel work and waits on the actual call path. Put comparable timings beside the affected stages. |
     | Layered controls | Group checks by responsibility. Label what each layer controls and where it acts. Connect layers only for real dependencies. |

   - **Hide the examples.** At thumbnail size, can a reviewer point to what is shared, what varies and which component controls the outcome? If the main view reads as one customer's journey, recover the components and their dependencies. Keep arrows for actual calls, data or control. Move the conversation and incidental steps to notes.
   - **Restore the examples.** At presentation size, what specific rule becomes easier to understand? Keep the architecture prominent and attach the smallest complete comparison or sequence to the relevant control. Reduce decoration and repeated prose first. Before removing an event, check whether a reader could still tell who acted, which state changed and why the outcomes differed. Retain the success and failure together when their contrast explains the rule. Draw system arrows between components even when the example sits beside an endpoint. Drop an inset that only repeats a label. If the controlling rule is unknown, flag the gap.
   - **Swap the example.** Substitute another input governed by the same rule. The main dependencies should still hold. If changing a sample value forces a redraw, move incidental steps into the inset. Keep genuine conditional paths visible when the input selects a different branch.
   - **Choose evidence by claim.** A counterexample that exposes a misleading success signal is especially useful. If the diagram already shows the distinction, keep the argument card concise.

     | Claim | Evidence to draw |
     |---|---|
     | An agent handles a previously missed request | Follow the same request through both paths and mark the missing and completed actions. |
     | Users wait less | Trace dependencies between measured endpoints using comparable workloads. See check 4. |
     | An evaluator detects false success | Align the reported outcome, observed state and expected state for one case. |
     | Infrastructure is shared or saves capacity | Mark actual consumers and the shared boundary, or compare resources at equal load. |
     | Iteration resists regressions | Show one candidate kept or rejected, the validation evidence and the next starting version. |
     | Concurrent work preserves state | Order the conflicting events and show the state observed before and after the control. |

     Keep the diagram, results and notes on the same example when they claim to explain one event. Make separate cases distinguishable. Label illustrations as such and keep measured outcomes tied to their original scope.

4. **Adjective-only comparison.**
   - **Latency:** Define the user-visible interval, metric and comparable workload first. Label the interval by its measured endpoints. A server trace ending at assembly cannot prove first paint. Trace the actual dependencies, including the join or wait that determines completion. Attach measured stage deltas to the responsible nodes. If only durations changed, use one call graph. When concurrency, ordering or round count changed, align two timelines to show the difference. Never add savings across overlapping branches or sum stage percentiles. Keep measured end-to-end time separate from cache hit rate and other explanatory metrics.
   - *Symptom:* `Legacy 1.0` vs. `New 2.0` (or `Single-Agent` vs. `Multi-Agent`) sits side-by-side trading vague claims (`上下文长、易超限、轮次少` vs. `上下文隔离、容量充足、轮次多`).
   - *Fix:* Hold the relevant input constant across both sides (`A4`). Use the same request for routing, equivalent workloads for throughput, or the same starting state for recovery. Mark the observed difference at the step that changes. If the source offers only a trace, show behavior and leave aggregate gains unclaimed.

5. **Muddy container depth & rainbow fills.**
   - *Symptom:* `4+` nested boxes-within-boxes; large outer containers flooded with heavy dark/saturated fills; or `6+` decorative colors assigned randomly across sibling boxes.
   - *Fix:* Cap nesting at **3 tiers** (`L1` ultra-light zone → `L2` white group card → `L3` operator pill/badge). Reserve high-saturation fills strictly for narrow card header bars (`24–32px` tall), left layer spines (`90–110px` wide), and small metric badges. Follow the **4-color semantic budget** (Section 4), and add a compact top-right **2-color ownership legend** (`[Light Blue: Platform Core] [Light Amber: External Partner]`) whenever internal and external modules interleave.

6. **Spaghetti arrows & forced connectors.**
   - *Symptom:* Arrows connect static capability matrices that have no runtime sequence; diagonal lines slice across neighboring boxes; `1 → N → 1` parallel calls draw tangled crossing fan-lines; or retry loops cut straight through middle boxes.
   - *Fix:* Omit arrows completely when spatial containment and grid alignment express categorization (e.g., layered security defense matrices). Where flow exists, route **strictly orthogonally** (90° Manhattan turns), group parallel fan-out/fan-in branches on a shared vertical bus bracket, and route feedback/rollback loops along clean outer top or bottom corridors with crisp trigger labels (`未达标回退`, `是 / 否`, `1. req → 2. fetch`).

---

### Readback and repair

Use the slide alone first. For a blueprint, read only the proposed diagram cells. For a render, start at thumbnail size, then inspect at presentation size. Apply the rows relevant to the claim. Compare the answers with the source afterwards.

| Ask the reviewer to point to… | A wrong answer reveals… | Repair and retry |
|---|---|---|
| The starting point and the relationship the slide explains | Several equally prominent panels require independent starts | Enlarge the primary relationship. Attach the other view to a shared stage, record, date or actor. Remove an unconnected digression within scope. |
| What survives with the example covered | A customer story is carrying the entire architecture | Restore the controlling component, inputs, shared dependencies and rule owner. Apply the hide, restore and swap tests in check 3. A replay whose claim is event order needs its events visible. |
| The meaning of a line between two regions | Membership, reporting or publication reads as a runtime call | Use grouping for membership, labeled edges for transfers and matching keys for correspondence. Follow a real request without crossing an offline publishing boundary. |
| The next actor, what it receives and what it does on each branch | “Correct and retry” hides who supplied a missing fact or resubmitted it | Separate detection, feedback, correction and execution where they have different owners. Carry the decisive field or state through the handoff. Show a stop or question when required. |
| What changed between two results | Unmatched inputs, units or windows make the conclusion unsafe | Hold the comparison basis fixed. Attach measurements to their endpoints. Preserve reported values but narrow unsupported interpretations. |
| The evidence for a label, edge or outcome | A plausible example has been mistaken for an observed event | Check against the provided slide, notes, trace or contract. Mark a teaching example as illustrative. Keep an unknown branch unknown. |

When a reviewer says **“too abstract”**, keep sound dependencies and add the missing observation at the decision. For **“too much process”**, recover the dependencies before trimming the example. For **“what comes next?”**, label the actual handoffs or align turns by actor. For **“too busy”**, remove duplicated wording and incidental branches first. Repeat the failed test after the change. An attractive redraw that still admits the same wrong answer has not fixed the problem.

### Architecture review

Before accepting a detailed architecture, follow one representative request without the notes. Apply the relevant checks to the draft and again to the delivered format.

- **Reference fidelity.** List the source's decisive components, edges, branch conditions and boundaries. Locate each in the redraw. Keep a literal field or service name beside its plain-language role when it proves which path is taken. Distinguish a source of technical evidence from a style example.
- **Execution.** Trace the request from entry through the scheduler, routing decision, runtime and downstream actions to the observable result or write-back. Point to the actor that owns each decision and the state it reads or changes. Leave undocumented steps open.
- **Reuse and differences.** Hold the input constant and trace each supported mode. Draw the shared path once. Mark where the paths diverge, what is replaced, which writes are isolated and what happens on failure. For example, selecting an isolated runtime and selecting a training model can be separate decisions.
- **Status.** Tie each claimed result to observed evidence. Distinguish data collection from a verified learning loop. Mark planned or unverified steps where the claim occurs, retaining the source's qualification.
- **Legibility.** At presentation size, hide color. A reader should still match each branch and component to its legend by distinct shapes, labels or line styles. Restore color and check that the same cue carries the same meaning throughout. When exporting slides, inspect the rendered presentation for accidental line breaks, collisions and missing connectors.

## 2. The 6 Canonical Spatial Archetypes (`A1`–`A6`)

Use these as starting points. If a single layout hides a necessary link, choose a [combined view](composite-diagrams.md) based on that link. Keep the lead relationship dominant. Preserve matching layouts when the reader needs to compare them.

| Archetype | Best for | Recommended Slot | Signature Visual Structure |
| :--- | :--- | :--- | :--- |
| **A1. Left-Spine Layered Stack + Cross-Cutting Pillar** | Full-stack architecture, multi-source data/knowledge platform, ecosystem integration | `Full-Canvas` (or `Split` if `<= 3` compact layers) | Left column of solid color spine blocks (`Layer 1..4`); horizontal dashed/tinted swimlanes containing white functional group cards; bottom DB cylinder array or foundation bar; optional full-height right vertical pillar (`Security / Governance / Tooling`) or flat triangular roof cap. Short wide block chevrons (`支撑` / `应用`) between layers instead of noodle arrows. |
| **A2. Macro Pipeline + Spotlight Zoom-In Cones** | End-to-end multi-stage pipeline where 2–3 sub-mechanisms hold the real technical depth | `Full-Canvas` or wide `Split` | Top `25–30%` draws the full 4–5 stage horizontal pipeline for global orientation. Translucent trapezoidal **spotlight cones** project downward from 2–3 key stages into lower `65–70%` deep-dive cards containing purified micro-artifacts (code/protocol snippet, compression bar, before/after JSON diff, evidence pyramid). |
| **A3. Mechanism topology with local evidence** | Stateful runtime, guarded execution, shared rules, recovery or tuning | `Split (~70:30)` | Give the main area to the components and controls. Place a field comparison next to its rule. Use a shared lower strip only when one event crosses several components and the order is essential. Align its actors with the topology. |
| **A4. Matched Comparison** | Baseline vs. target diagnosis, context budgets, latency or recovery | `Full-Canvas` or `Split (~70:30)` | Identify the common request, workload or starting state. Use a single annotated graph for stable dependencies or paired traces when paths differ. Mark changes with measured intervals, proportional resource bars or observed states. |
| **A5. Multi-Loop / Quadrant Flywheel** | Closed-loop quality/eval lifecycle (`Discover → Triage → Iterate → Benchmark`), outer-triage + inner-fix dual loop | `Full-Canvas` or `Split (~70:30)` | Central core circle + 4 dashed quadrant zones with solid corner title badges and outer curved cycle arrows (or paired outer-triage and inner-iteration loop cards over a shared tooling foundation bar). One zone embeds a live mini rubric/rule table. |
| **A6. Value–Capability–Platform Sandwich** | Top-level strategy & solution overview, separating direct architecture ownership from cross-team platform dependencies | `Full-Canvas` | Top solid primary banner (`North-Star Business / Engineering Goal`) ← upward block chevrons (`Supports`) ← middle accent pillars (`Core Architecture Pillars` + optional cross-cutting foundation bar) → downward block chevrons (`Drives / Consumes`) → bottom grey dashed container holding 3–5 infrastructure platform cards. |

### Quick ASCII Skeletons

```text
[A1: Left-Spine Stack + Side Pillar]          [A2: Macro Pipeline + Spotlight Cones]
+-------+-------------------------+----+      +----------------------------------------+
|Layer 1| [Card A] [UI Micro-Card]| S  |      | [1.Assemble] -> [2.Sanitize] -> [3.Out]|
+-------+-------------------------+ E  |      +------+---------------+-----------------+
|Layer 2| [Fast Path] => [Slow]   | C  |            / \             / \   (translucent
+-------+-------------------------+ /  |           /   \           /   \   polygons)
|Layer 3| [Pool] -> [Bus A/B/C]   | G  |      +-------------+ +------------------------+
+-------+-------------------------+ O  |      | <tag> quote | | [Raw JSON] -> [Fixed]  |
|Layer 4| (DB1) (DB2) | (RO-DB3)  | V  |      | 100% -> 21% | | Concrete payload diff  |
+-------+-------------------------+----+      +-------------+ +------------------------+

[A3: Mechanism + Bottom Case Strip]           [A4: Same-Query + Quantitative Meter]
+--------------------------------------+      +----------------------------------------+
| [Main Loop / Tiered Executor]        |      | Shared Query: "Compare 5 models..."    |
|  [Input] -> <Check?> -> [Bus A/B/C]  |      +------------------+---------------------+
|                |                     |      | Single-Agent     | Multi-Agent         |
|          [Fallback / Retry]          |      | [Search] -> [2k] | [Plan] -> [Sub 1k]  |
+--------------------------------------+      | [Read 1] -> [30k]| [Sub Read] -> [3k]  |
| Case: "User asks X..." -> [Parallel  |      | [Read 2] -> [28k]| [Sub Read] -> [2k]  |
| fetch A+B] -> [One-shot complete]    |      | [TANK FULL: OOM] | [TANK 18%: 10x runs]|
+--------------------------------------+      +------------------+---------------------+
```

---

## 3. Concrete Micro-Artifact Catalog (`M1`–`M7`)

When the proof needs a supporting example, choose a compact form below. Keep just the lines or fields needed to see the decision. A diagram that already shows the evidence needs no additional sample.

- **M1. Folded-Corner Document / Dual-Profile JSON Card:** Draw a pale-tinted document shape (with a top-right folded dog-ear corner) holding `4–6` clean key-value lines — e.g., two side-by-side user/tenant records (`id=0001` vs. `id=1001`) proving schema isolation or conflict resolution without curly-brace noise.
- **M2. Mini 3-Column Rubric or Extraction Table:** Inside a data-ingestion or evaluation zone, embed a crisp `3-column × 4-row` micro-table with a colored header row (`Dimension | Check Criterion | Weight`, showing `+20`, `+10`, and high-risk `-50` penalty rows) or (`Category | Action | Target Group`).
- **M3. DB Cylinder Array & Schema Entity Tree:** Render persistent stores as vector **database cylinders** rather than plain rectangles — pairing blue solid-stroke cylinders (`Isolated Read/Write Branch`) against green cylinders (`Read-Only Live Reference`), or hanging a compact 3-line field checklist (`✓ structured`, `✓ text`) beneath rounded entity pills.
- **M4. Red/Green Payload or Rule Diff Pair:** Contrast `[原回执 / Naive Rule]` (red badge + 1-line defective payload + failure outcome `→ 误报写入成功`) directly above `[治理后 / Generalized Rule]` (green badge + 1-line sanitized payload + fixed behavior `→ 拦截缺参并引导补齐`).
- **M5. Minimalist UI / Timeline / Chat Wireframe:** Use `3–4` simple geometric primitives to sketch an input chat bubble with a real user question, a structured state card (`#TASK-108` + green `[进行中]` pill + blue/green/red timeline dots for Day 1 / Day 2 / Day 3 events), or a mini interactive card (two checkboxes + a 4-point sparkline).
- **M6. Proportional Budget Meter & Lock Bracket:** Draw quantitative savings to scale — a `100%` pale-red bar shrinking to a `21%` solid-green bar (`-79% tokens`), a green horizontal bracket `[ (vector lock icon) Prefix Cache Locked Zone (Hit 65% → 92%) ]` spanning static + append-only segments while isolating the orange dynamic tail, or a vertical `64k` context tank filling up step by step.

- **M7. Multi-turn trace.** When treatment varies by event, read time left to right. Align each source, event and handling decision in one column. Use the same source labels and colors as the mechanism above. Reserve an error accent for the failed event. Adapt the number of columns to the evidence.

  | Source | Model | Tool | Model | Tool | Model |
  |---|---|---|---|---|---|
  | Event | Save draft | Saved | Publish | Denied | “Published” |
  | Loss mask | 1 | 0 | 1 | 0 | 1 |

  In this illustration, 1 includes the model's tokens in the loss and 0 keeps tool feedback as context. The incorrect final claim still came from the model. Omitting the successful save would hide that both tool outcomes receive the same treatment.

---

## 4. Three-Tier Container Depth & Four-Color Semantic Palette

Keep diagrams airy and scannable on bright conference-room projectors:

### Three-Tier Container Hierarchy (Max Depth = 3)
1. **Tier 1 — Domain Zone (`L1`):** Ultra-light high-luminance fill (`#F8FAFC` cool slate, `#F4F8FF` ice blue, or `#FFFDF7` warm cream) with a `1.4–1.6px` dashed or subtle solid border. Top bar pairs a **left-aligned solid title pill** (`1. 模块名称`) with a **right-aligned light metric/constraint pill** (`常驻 90+ → 18 个` or `端到端基线 0.68`) so every zone declares both its identity and its quantitative effect at the top edge.
2. **Tier 2 — Functional Group Card (`L2`):** Pure white `#FFFFFF` background with a `1.2–1.5px` semantic border. If a group needs strong visual emphasis, give it a **narrow solid header bar (`26–32px` tall)** in brand blue or accent amber — **never** flood the entire card body with dark saturated color.
3. **Tier 3 — Atomic Operator / Straddling Delta Badge (`L3`):** Soft-tinted rounded capsules (`rx=4..6`) for normal operators, plus small high-contrast solid pills (`#C62828` red `优化后省去`, `#2E7D32` green `并发 -580ms`) straddling container borders or connectors to spotlight key deltas.

### Four-Color Semantic Discipline
Limit every diagram to four functional roles (plus white/neutral slate):
- **Primary Brand Blue (`#2563EB` / `#3171FA`, light `#EDF4FF`):** Core architecture backbone, adopted primary path, standard platform services.
- **Secondary Accent Amber/Orange (`#D97706` / `#F59E0B`, light `#FFFBEB` / `#FEF3C7`):** Core new innovation engine, slow/async stage, dynamic tail segment, or external ecosystem partner (paired with a top-right 2-color legend).
- **Localized Semantic Red (`#C62828` / `#DC2626`, light `#FEF2F2`):** Strictly for legacy bottlenecks, high-risk rollbacks, error branches, or eliminated steps. *(Tip: mute unhit legacy silos in **pale grey-blue dashed outlines `#94A3B8`** so red highlights only the actual failure point rather than turning the whole slide angry red.)*
- **Localized Semantic Green (`#2E7D32` / `#16A34A`, light `#EEF7EE`):** Strictly for verified outputs, cache-locked reuse zones, read-only safe stores, and positive metric deltas.
