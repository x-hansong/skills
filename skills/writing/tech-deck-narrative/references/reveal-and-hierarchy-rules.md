# Progressive Reveal Rules and 6 Cross-Slide Anti-Patterns

AI slide generators optimize one page at a time. Faced with an empty "Architecture" or "Results" slot on slide *k*, the model stuffs in the project's final architecture terminology and end-to-end business numbers so slide *k* looks impressive in isolation — inverting chronological arcs, collapsing Summary → Detail → Finale (`总—分—总`) hierarchy, and turning the actual finale slide into a third-time rerun.

Use the **Genre & Reveal Budget Matrix**, **Four Decidable Narrative Tests**, and **Cross-Slide Audit Order** below to audit multi-slide technical decks. Worked multi-slide before/after cases live in [`contrast-atlas.md`](contrast-atlas.md).

---

## 1. Genre Contract & Slide Role Reveal Matrix

First classify the deck's **reveal genre**, then identify each chapter's **reasoning starting point**:

- **Reveal genre:**
  - *Progressive / chronological arc* (architecture reviews, postmortems, engineering retrospectives, promotion defenses): build baseline stakes and failure mechanisms before unveiling the target architecture and chapter-wide outcomes.
  - *Answer-first / BLUF or conference hook* (explicit `Executive Summary / TL;DR` slides, leadership decision proposals, or external conference opening hooks): front-loading the thesis, chosen design name, and headline ROI on the designated summary/hook slide is intentional. Protect that opener, and apply reveal discipline to prevent repetitive mid-deck recitation, spoiler-hollowed chapter finales, and broken summary-to-detail mapping.
- **Chapter starting points** (a deck may combine all three):
  - **Architecture migration:** explain the old assumption, what broke it, the design decision and the new constraints it introduced. Keep post-migration side effects separate from the original pain.
  - **New capability (`0 → 1`):** start with a new need, the capability gap and the conditions the system must meet. Connect each requirement to an implementation and show actual adoption or verified behavior. Skip invented predecessors, comparison scores and obligatory industry benchmarks.
  - **Performance optimization:** start with the user-visible metric and its baseline. Locate the bottleneck, explain the change on the critical path, and close on a comparable end-to-end result. Mark missing evidence rather than inferring a total from overlapping stage times.

Use the existing slide budget and apply the following roles where relevant:

| Slide Role | What Belongs on Screen | Forbidden Premature Leaks / Collisions |
| :--- | :--- | :--- |
| **Executive Summary / Opening Hook** *(answer-first decks only)* | Core thesis, chosen approach, and 1–3 headline takeaways or ROI anchors | Repeating the exact same headline bullets verbatim on every subsequent overview and detail slide |
| **Career / Context Timeline** *(chronological decks)* | Time spans, role scope, systems built, stage milestones/awards | Detailed metric deltas or solution mechanics of the main deep-dive chapters ahead |
| **Domain Scope & Ownership** *(before baseline pain points)* | Landscape highlighting **neutral responsibility domains**; macro scale & external recognition (users, daily volume, awards) | **Target-solution proper nouns or mechanisms** (e.g., `UnifiedAgent`, `"automated repair loop"`) before baseline problems are introduced |
| **Baseline or Capability Gap** | What the current system cannot handle, with concrete consequences or an unmet requirement | Grouping unrelated offline workflows inside an online runtime box, or inventing a previous implementation |
| **Top-Level Solution Map** | Connect the main decisions to earlier needs. Match explicit navigation labels to the promised detail titles | Unexplained modules, missing responses, or an umbrella pillar competing with its own child |
| **Section Divider / TOC** | Peer chapter titles at the **same abstraction level** with mutually exclusive scope | **Parent-child collision:** naming Chapter 1 after an umbrella parent while Chapter 3 is one of its own sub-components |
| **Chapter Opener** *(two valid patterns)* | **Pattern 1 — Architecture Overview Opener** *(for 4–5 slide system chapters)*: `<Chapter> - <Target System> Overall Architecture` drawing the overall evolution diagram stamped with numbered mechanism anchors + adjacent summary cards/takeaways (architecture scope only, zero finale totals).<br>**Pattern 2 — Thinking / Bottleneck Decomposition** *(for staged workflow/efficiency chapters)*: **Upper visual diagram** dissecting existing bottlenecks, new requirements or same-generation landing challenges; **Lower zone:** 1-line direction + numbered module labels linking 1:1 to promised details. Pair rows only where the layout promises matched responses | Placing a target-architecture diagram inside a baseline-problem box; **cross-generation causal mismatch** (copying legacy baseline pain points into upper items while lower items solve post-migration side-effects); diagram-free text walls forcing vertical matching; hanging **final outcome badges** on lower roadmap boxes; reciting full next-slide prose one slide early |
| **Sub-Module / Deep-Dive** *(1..k, when chapter has a Finale)* | Secondary architecture prefix (`<Target System> - <Sub-module>`), a mechanism with evidence suited to its claim, and **local technical results** in the module's results card or takeaway slot | Claiming **chapter-wide end-to-end totals** (e.g., full legacy retirement count, overall cycle reduction, total resolution share) before later sub-problems are solved |
| **Chapter Finale / Overall Results** | First concentrated payoff of end-to-end chapter outcomes: benchmark jump, A/B lift, cost/resource savings, overall cycle reduction, cross-team adoption | Being hollowed out into zero-increment repetition because sub-slides already announced every headline number |
| **Compact 2-Slide Chapter** *(Thinking + Solution, no separate Finale)* | **Slide 1 (Thinking):** 1-line direction + navigation labels mapped 1:1 to Slide 2's diagram layers. **Slide 2 (Solution + Payoff):** full architecture + challenges/solutions + **enriched final outcomes** (promoting hard runtime ratios from Notes if the visual takeaway slot looks thin) | Stripping Slide 2's final metrics under a misapplied sub-module rule when no Slide 3 Finale exists; promising 2 layers in navigation when Slide 2 presents 3 |
| **Future Roadmap** | Next-stage bets anchored directly on **next-frontier boundaries or remaining unsolved scope** acknowledged in earlier slides/notes | Restating capabilities earlier chapters just claimed as solved breakthroughs without narrowing to a harder boundary |

---

## 2. Four Decidable Narrative Tests

Run these four concrete tests across slide boundaries instead of relying on vague impressions of "flow":

1. **Timeline-Rollback Test.**
   In a chronological deck, read Slide *k* and Slide *k+1* in presentation order. If Slide *k* (e.g., Scope & Ownership) already labels boxes with the target architecture name or automated loop, and Slide *k+1* (Baseline Issues) suddenly steps backward to legacy manual routing, followed by Slide *k+2* unveiling that same target architecture as the proposed solution, the timeline is inverted. Neutralize Slide *k* to domain ownership names so problems precede solutions (skip this test on explicit `Executive Summary` or conference hook slides).

2. **Finale Suspense Test.**
   For any multi-slide chapter that ends with a dedicated Overall Results slide, cover that final slide and read only the preceding slides in the chapter. If the audience already knows the chapter's end-to-end cycle time, total automation share, or full legacy retirement count from sub-module takeaway cards, the finale has been **spoiler-hollowed**. Relocate those chapter-level payoffs to the finale, and scope sub-slide results strictly to local module deliverables.

3. **1:1 Decomposition & Same-Generation Causal Mapping Test.**
   - **Recover the chapter decision.** For an architecture chapter, read the detail slides together. State privately what shared constraint motivated the design and which responsibility, boundary or trade-off changed. If that explains multiple details, let the existing opener express it, even through a diagram alone. Keep the implementation on the detail slides and the verified benefit on the results slide. For example, scheduling and recovery can both follow from storing task progress independently of a worker's lifetime. A file name and a retry count alone cannot support that inference.
   - **Check the level of the outline.** A design choice and a field used to implement it rarely belong at the same level. Keep the field with its mechanism unless it warrants a separate decision or test. Preserve independent decisions when the material gives no shared rationale. Do not add an extra summary slide, force a slogan or claim reuse beyond the evidence.
   - **Trace the solution map both ways.** For every material pain or new requirement, locate the decision that addresses it or an explicit remaining limit. For every major decision, find its motivation. Look for visible actions, shared terms, numbered links or topology. Flag links that only the speaker can explain. Allow many-to-many coverage. If a neighboring page was not supplied, leave that direction unverified.
   - **Separate references from navigation.** Problem numbers can repeat across decisions. Compare counts, names and order only for lists that promise a sequence of details. Check row alignment only where the author actually pairs challenges and responses.
   - **Navigation anchor lock:** Do explicit numbered navigation anchors (`①/②/③` or `1/2/3`) on the Opener have the **exact same count, reading order, and core module names** as the detail slide titles or diagram layers?
   - **Same-generation causal bite:** Whenever an Opener pairs `Problems/Challenges 1..k` with `Solutions 1..k`, verify each pair solves the **exact problem above it in the same architecture generation** — never list legacy 1.0 symptoms as Problem 3 while Solution 3 solves a brand-new post-migration side-effect introduced by 2.0.
   - **Peer-dimension & dual-overview check:** Can a first-time viewer tell at a glance from the detail slide titles (`<Target System> - <Sub-module>`) that they are sibling sub-parts at the **same abstraction level**, rather than a text-only Thinking slide followed by Sub-slide 1 (`Overall Architecture & <Local Mechanism>`) creating a **dual-overview** collision beside optimization sub-slides?

4. **Taxonomy & Boundary Orthogonality Test.**
   - *Vertical vs. horizontal TOC check:* Draw the concept tree implied by the opening overview slides. If `System A` contains `Sub-A1` and `Sub-A2`, `System A` cannot appear as Chapter `01` alongside `Sub-A2` as Chapter `03` — narrow Chapter `01` to `Sub-A1`.
   - *Solved vs. Roadmap check:* Compare every bullet on the Future Roadmap against all earlier Results/Solution cards. Any overlap in problem scope without narrowing to a harder frontier boundary (e.g., multi-year archive compaction, high-frequency multi-account switching, or remaining long-tail edge cases) is a self-contradiction.

---

## 3. Cross-Slide Audit Order

### 1. Opening Timeline Inversion (Pre-Baseline Solution Spoilers)

- **Symptoms:**
  - In chronological decks, intro/role cards blurting out chapter-specific benchmark deltas that belong in a later chapter finale, **or repeating a parent-child taxonomy collision in role summaries**.
  - Pre-baseline business landscape or ownership boxes stamped with target-architecture proper nouns or automated solution claims before baseline bottlenecks are introduced.
- **Fix:** Rename pre-baseline ownership boxes and role bullets to **neutral responsibility domains** (what problem space or service boundary the team owns, saving *how* the new architecture solved it for the Solution Map). Keep macro product scale and accolades untouched, preserve intentional `Executive Summary / Hook` slides in answer-first decks, and sync Speaker Notes so spoken intros do not leak the punchline early.

### 2. Thinking / Decomposition Slide Leaks, Cross-Generation Causal Gaps & Pure-Text Walls

- **Symptoms:**
  - Upper problem-decomposition zone skips dissecting failure mechanisms and prematurely draws the target architecture inside a baseline-problem container.
  - **Cross-generation causal disconnect & baseline recitation:** Upper zone copies legacy baseline pain points almost word-for-word from an earlier Pain-Points slide, while the downward arrow points to lower modules that actually solve **new production side-effects created *after* adopting the new paradigm** (e.g., tool-catalog context overflow, un-tuned general-model dip, or multi-turn latency spikes). Viewers match `1↔①`, `2↔②`, `3↔③` and hit a logical wall.
  - **Diagram-free "vertical matching game":** Both upper and lower zones are dense text boxes with zero visual diagram, forcing reviewers who just read the Pain-Points and Solution-Map slides to read a third text-only TOC.
  - Lower roadmap boxes wear **final outcome badges** in their corners before any mechanism is explained, or recite full sentences repeated verbatim on the next slide.
- **Fix:**
  - Keep a visual anchor in the upper zone (a requirement trace, a baseline bottleneck flow, a paradigm-shift comparison, or — when upgrading the slide to an **Architecture Overview Opener** — the overall target architecture diagram with numbered mechanism anchors). Never place the target architecture inside a baseline-problem container.
  - **Lock same-generation causality:** When downstream sub-slides unpack post-migration landing challenges rather than legacy pain points, summarize the paradigm shift briefly at the top/left and dedicate the paired challenges strictly to those **same-generation landing trade-offs** so they bite `1:1` onto the lower modules (or pair `"Challenge → Mechanism"` inside each stepped stage card).
  - Strip final outcome badges from lower roadmap cards, cap each card at 2–3 concise mechanism phrases, and trim premature numbers from closing Speaker Notes transitions.

### 3. Sub-Module Premature Grand-Finale Payouts

- **Symptoms:**
  - On an early sub-slide of a multi-slide chapter that has a dedicated Finale, the takeaway/results slot announces the chapter's ultimate end-to-end victory (full legacy system retirement, overall cycle reduction, or total automation share), **or a diagram node / backup note prematurely stamps a later-stage upgrade** whose lift is the Finale's climax before baseline recovery is explained.
- **Fix:** Scope every sub-module's takeaway/results slot strictly to **that module's own technical or operational deliverable** (e.g., unified multi-turn context, resident vs. on-demand capacity ratio, hot-reload latency, or automated dispatch and zero-regression gating). Reserve end-to-end benchmark gains, legacy retirement totals, resource savings, and later-stage upgrade leaps for the **Chapter Finale** slide — and relocate premature upgrade tags or backup notes there so the chronological progression stays intact. *(Check Hard Invariant 2 first: apply this relocation ONLY when a separate Chapter Finale slide exists.)*

### 4. Broken Summary-to-Detail Mapping, Dual-Overview Headers, and Drifting Module Names

- **Symptoms:**
  - Overview/Thinking slide names stages one way while the detail slides (or Top-Level Solution Map) use drifting titles.
  - Overview slide groups the lower zone into **2 left/right blocks**, while the next slide's architecture diagram is organized into **3 top-to-bottom layers**, forcing viewers to mentally re-cluster on the fly.
  - Detail slides keep the broad chapter prefix (`<Chapter> - Overall Architecture / Quality / Latency`), making the first detail slide read like a redundant chapter summary rather than sub-part 1 of the target system.
  - **Dual-overview & pseudo-peer Sub-slide 1:** A multi-slide architecture chapter opens with a text-heavy Thinking slide, followed by Sub-slide 1 titled `<System> - Overall Architecture & <Sub-mechanism>` (`整体架构与<局部机制>`) alongside peer optimization sub-slides. Reviewers experience **two competing chapter openers**, wonder why `"Overall Architecture"` sits as a peer beside local optimizations, and see Sub-slide 1 overcrowd both the macro system map and a local mechanism onto one canvas.
- **Fix:** Copy the **exact downstream detail slide sub-titles** (or the diagram layer names of a 2-slide chapter) **verbatim** into the corresponding explicit navigation labels on the Top-Level Solution Map and Chapter Opener. When multiple detail slides unpack one named target system yet still wear the broad chapter prefix, rewrite all detail slide headers to the secondary system prefix (`<Target System> - <Sub-module>`), keeping the chapter prefix on the bookend Opener and Finale slides.
  - **Resolving dual-overview openers:** In a conservative replan, align the opener's challenges and numbered labels 1:1 with the detail slides; **and surface (or apply when restructuring is requested) the spatial `Summary → Detail → Finale` upgrade**: promote the opener into `<Chapter> - <Target System> Overall Architecture` (drawing the macro architecture diagram with numbered mechanism anchors), and dedicate Sub-slide 1 purely to Mechanism `①` alongside sibling mechanisms `②` and `③`.
  - **Plainspoken sub-title guardrail:** Keep slide headers immediately legible to cold cross-org reviewers (explicit objects + clear actions, avoiding opaque objectless compounds or unprimed shorthands), while letting diagram anchors carry compact mechanism tags.
  - **Dual-mechanism split & overview-pileup relief (Trade-off):** When `3–4` consecutive overview slides delay real engineering mechanisms, trim the Thinking opener to `<= 180` CJK chars / `~110` English words and the Architecture Map to `<= 220` CJK chars / `~140` English words (zero sub-slide cases or local thresholds), or merge `Thinking + Overall Architecture` into one spatial opener. Conversely, when slide count is unconstrained and one sub-slide crams `>= 2` independent heavy mechanisms, propose splitting it into **2 single-focus peer slides** sharing `<Target System> - <Mechanism A>` / `<Target System> - <Mechanism B>` while updating the Opener's anchors 1:1.
  - **When to merge:** Ask what judgment or evidence would disappear if a detail became part of its parent. If the parent merely lists a process and another slide explains a single recovery step, put that step where the failure occurs. Retain a separate page for an independent decision, risk or measured result that warrants explanation. Assign a shared mechanism to the claim it best supports, such as latency, cost or information retention. Preserve the other effects in notes or a short reference. With fixed slide counts, redistribute content within the existing pages and offer any merge as an option. Retain every distinct mechanism, metric and placeholder.

### 5. Parent-Child Taxonomy Collisions and False Baseline Grouping

- **Symptoms:**
  - Top-level slides define an umbrella domain as containing two sub-systems, yet section dividers (`01 / 02 / 03`) list the umbrella parent as Chapter `01` alongside one of its own children as Chapter `03`.
  - A baseline slide draws a single `"Legacy Online Architecture"` container around distinct systems and unrelated offline manual workflows (such as manual ticket debugging).
  - **Cross-slide sequence jump & split baseline/metric labels:** Comparable lists of chapter domains on the baseline or solution map are ordered `Domain A → Domain B → Domain C`, while the TOC chapters present `01 Domain A → 02 Domain C → 03 Domain B` without transition rationale; or the same metric/system carries drifting names across slides (e.g., `"GPU utilization"` in a chart vs. `"VRAM utilization"` in the adjacent card/notes).
- **Fix:** Narrow the collided parent chapter title across intro summaries, TOC dividers, and chapter headers to its true peer scope. Preserve distinct system boundaries: keep one dominant runtime trace and place independent offline workflows outside that runtime boundary in a separate zone or callout with its own header. For comparable domain sequences, report any ordering jump; when aligning the order would break a clean visual grouping, keep the layout conservative in the main table and surface **"reorder overview columns vs. keep visual grouping with a verbal transition"** as an explicit Trade-off. Flag drifting metric or baseline names and overlapping speaker-note timestamps for unification.

### 6. Closing Roadmap Self-Contradictions and Notes-Stranded Proof

- **Symptoms:**
  - Future Roadmap promises to optimize a capability that an earlier chapter just claimed as a solved breakthrough, without narrowing to a harder frontier.
  - A compact 2-slide chapter's visual takeaway/results slot lists only an offline score or vague qualitative line while strong production runtime metrics sit hidden in Speaker Notes.
- **Fix:** Reframe Future Roadmap bullets onto genuine **next-frontier boundaries** consistent with acknowledged limits or Backup deep-dives. For compact chapters without a dedicated Finale slide, promote the strongest production runtime metric from Speaker Notes onto the Solution slide's results slot so all chapters close with comparable engineering weight.
