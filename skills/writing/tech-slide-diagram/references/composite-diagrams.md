# Combining views on a technical slide

Use a second view when the reader must connect two facts to explain **one decision**. Name the link in ordinary words, such as “the published rubric used in this run” or “the worker that owns this wait”. If deleting the second view leaves the claim fully visible, keep the simpler drawing. If no supported link exists, keep the questions separate.

Find the reader's question below. Use only the matching section. The sketches show placement. Arrows carry the meaning stated in each section. Names, values and relationships are illustrative. Use the target's evidence for the drawing.

| Reader's question | Section | What joins the views |
|---|---|---|
| Which change explains the current division of work? | [Evolution and ownership](#evolution-and-ownership) | Changed responsibility |
| How did two groups progress over the same period? | [Aligned milestones](#aligned-milestones) | Calendar date |
| Why do similar symptoms require different designs? | [Diagnosis and design choice](#diagnosis-and-design-choice) | Discriminating observation |
| Which teams cooperate, and who manages them? | [Collaboration and reporting](#collaboration-and-reporting) | Team identity |
| Which capabilities belong around a common core? | [Capability hub](#capability-hub) | Core and scope of evaluation |
| What does an authored definition become when deployed? | [Authoring and runtime](#authoring-and-runtime) | Published artifact or binding |
| Which stage writes each store, at what scale? | [Processing and storage](#processing-and-storage) | Output type and unit |
| Who writes a criterion, and who applies it? | [Evaluation design and execution](#evaluation-design-and-execution) | Released test and rubric |
| Why did this record survive cleaning? | [Cleaning and selection](#cleaning-and-selection) | Record and rule |
| Who generates, judges and approves a sample? | [Simulation and review](#simulation-and-review) | Candidate and decision rights |
| How does a sampled graph become training data? | [Graph sampling and synthesis](#graph-sampling-and-synthesis) | Selected path and derived samples |
| How does offline learning change online search? | [Online retrieval and offline training](#online-retrieval-and-offline-training) | Published model or index |
| What travels between simulation, scoring and training services? | [Training services](#training-services) | Typed exchanges |
| Which step in one interaction takes time? | [Interaction and step time](#interaction-and-step-time) | Turn and measurement boundaries |
| How did a scheduling change affect the critical path? | [Topology and timing](#topology-and-timing) | Stage, worker and interval |

## Decisions over time and across teams

### Evolution and ownership

Use a short history above the **current** architecture when a change in how work is done explains today's interfaces.

```text
manual release  →  shared runner  →  self-service release
                                      │ owner of release rules
product team [policy] ── publishes ── [runner]    platform team
                                     [workers]
```

Keep one changed responsibility aligned with the current component. Put a supplied cycle time under its own era. Show current collaborators at the sides and common services below. Collapse prior architectures to milestones unless the migration itself is the claim.

**Check.** Cover the history. Can the reader still see who changes policy and who runs it? If past components look live, move them wholly above the boundary.

### Aligned milestones

Use one calendar axis for two independent streams. Put one above and one below, with short vertical leaders. Stagger labels away from the axis before reducing type size.

```text
external     release                             new standard
               │                                   │
              Jan ─────── Feb ─────── Mar ─────── Apr
                           │                       │
internal                 pilot                  rollout
```

Space dates to scale when elapsed time matters. Mark skipped spans or use an explicitly categorical axis for sparse milestones. Keep each stream's date precision. A quarter-wide bracket can show an event whose month is unknown.

**Check.** Read the two events at one date. If alignment suggests an unsupported response to a competitor, remove connecting arrows and keep only date ticks.

### Diagnosis and design choice

Start with one observed gap. Separate possible causes from the test used to choose an intervention. Place each response under the observation it addresses. Lines here express reasoning, never runtime order.

```text
                   incomplete answer
          evidence missing      evidence present but misread
          one lookup  linked lookups       │
          index fix   iterative search    reader evaluation
```

For example, check whether the right passage was retrieved before blaming the reader. Within retrieval, use a second distinction only if direct lookup and dependent searches require different responses. Label hypotheses as such. Leave an unconfirmed cause open.

**Check.** Trace each proposed design backwards to evidence. If two designs can swap places without changing the explanation, supply the distinguishing condition or remove the unsupported assignment.

### Collaboration and reporting

Use a top goal, a middle band for the teams doing the work together and a compact management tree below. Put enabling functions at the sides only when relevant.

```text
                    release quality
         [build team] ── test plan ── [QA team]
                       director
                 ┌────────┴────────┐
             build team          QA team
```

Repeat stable team labels or align the matching columns. Give collaborations a named deliverable. Use unheaded tree branches for verified reporting lines. If the source gives only an ownership matrix, omit the tree.

**Check.** Ask separately who hands over the plan and who reports to whom. If the answers depend on color alone, distinguish the connectors and label the work.

## Capabilities, configuration and data

### Capability hub

Use when several peer capabilities surround one actor. Place the core centrally, capability families on three sides and peers below. Keep leaves close to their parent. A hub expresses access or composition. A sequence belongs on the actual call path.

```text
         [evaluation suite]    [field failures]
                    [memory]
          [tools] ─ [agent] ─ [planning]
              [peer]       [peer]
```

- **Scope overview.** Use a quiet upper band for what evaluates the whole system. Put collaborating peers beyond the core's boundary. Use lines or grouping without arrowheads for membership.
- **Improvement mechanism.** When supported, add a labeled outer return from observed failures to evaluation and a distinct path from accepted changes to the component being updated. Name the handoff. Keep the agent's ordinary calls visually separate.

**Check.** Can someone distinguish a peer from an internal capability, and evaluation from a request step? Remove the return path if no change or feedback is documented.

### Authoring and runtime

Place development tools and editable objects on the left, deployed consumers on the right. Reserve the middle for the publication boundary. Align configuration, behavior and infrastructure in separate rows where relevant.

```text
authoring              released artifact          runtime
route editor           route table v3             gateway
step builder           workflow v5                executor
                                                  worker pool
```

Label publication, compilation or binding at the seam. A shared artifact can feed several consumers via one bracket. Keep runtime calls inside the runtime region. Give runtime-only components empty source cells.

**Check.** Follow one edit to its actual consumer. If the editor appears on every request, separate publication from calls. Do not invent a one-to-one mapping.

### Processing and storage

Use the processing topology as the center, sources at the edge and stores next to their writers. Put volume labels at the boundary where the counted object exists.

```text
documents → parser → chunks ──────────→ object store
                       └→ embedder ───→ vector index
           scheduler · compute pool     shared services
```

For a dense batch system, group stages by job or cluster. Show metadata and scheduling outside the content path, with labeled control links only where needed. Distinguish documents, chunks, bytes and throughput. Use a separate line for a confirmed downstream read.

**Check.** Can a viewer name the producer, destination and unit for each count? Move a global scale badge to its actual edge. Never equate source records with generated chunks.

## Evaluation and sample production

### Evaluation design and execution

Separate the slower work of building a benchmark from running it. Place one small scoring row by the rule it describes and carry that same criterion across the boundary.

```text
prepare and review      published set       execute and verify
case + rubric R2    ─── case K · R2 ───→    run K → grade with R2
review revisions                           disputed → adjudicate
```

Keep creation, expert review and revision on the left, automated scoring and any exceptions on the right. Show an example such as “citation matches source · 1 point” only when supplied. Draw a revision loop only when a result actually changes the benchmark. Use a lifecycle loop alone for a slide about iteration.

**Check.** Can a reader identify who can change the rule and who merely applies it? Avoid two apparently independent rubrics or a fresh authoring step per evaluation.

### Cleaning and selection

Anchor each split at the rule that makes the decision. Keep rejected records off the accepted path. Attach a short excerpt beside the rule if a field or turn explains the outcome.

```text
events → deduplicate → consent check ── yes → eligible set
              │               └ unknown → review
          duplicate → exclude
```

Use the same record key at the input, excerpt and decision. A second source or a return from review enters only at a verified merge. Scope counts to their branch and denominator.

**Check.** Trace one accepted and one held or rejected record. A held record cannot reach the training set without an explicit acceptance decision. If the excerpt could sit anywhere, align it with the decisive gate.

### Simulation and review

Group the simulated roles around one exchange. Put the generated candidate at the exit, scoring below it and the person with approval authority before the destination.

```text
scenario → [buyer ⇄ assistant] → draft → selection → reviewer → corpus
                                            ↑
                                     model score
```

Give each handoff a payload or a decision. Use a separate upper route for records that bypass review only if the source confirms that exception. If showing dialogue, keep the minimum turns needed to see what was judged.

**Check.** Who spoke, scored, rejected and committed the result? If a score appears to grant approval, move it to a labeled input on the decision that actually uses it. Keep automated and manual paths distinct.

### Graph sampling and synthesis

Lead with sample lineage. Draw a small full graph with a selected path, the extracted subgraph with the same node labels, then the derived question or evidence. Use the next band for parallel producers and their common destination.

```text
network {A,B,C,D} → selected A–B–C → question needing both edges
                                     ├→ answer + evidence ─┐
                                     └→ search trace ──────┴→ sample pool
```

Keep a recognizable node or relation across the transformation. If different templates or samplers produce different training sets, retain their separate outputs. Label what the storage symbol contains. Keep the sample pool distinct from the served knowledge index.

**Check.** Work backwards from a stored sample to its supporting path. If the graph is only decoration, show which edges make the question possible. Do not infer a live traversal from an offline sampler.

### Online retrieval and offline training

Lead with the online request when explaining serving behavior. Use an upper path for the planner, dependent searches, aggregation and any documented replan condition. Put training below, with one explicit boundary crossing.

```text
online     request → planner v2 → search workers → combine → answer
                        ↑              ↑
                     deploy          index
offline                 └── release v2 ← train ← traces ← paths
```

Align the release and its consumer or label both with the same artifact identifier. Use an outer corridor for deployment. If production traces feed training, draw that separate direction only with evidence. Enlarge the sampling step locally if needed. Lead with graph sampling instead when sample provenance is the question.

**Check.** Follow one request from start to finish with the lower band hidden. No request should wait for training unless the source says so. Restore the band and name exactly what crosses into serving. Mark an unknown deployment link as unresolved.

## Runtime and performance

### Training services

Use a topology when ownership of interactions is the question. Group substitutable environments and reward providers behind their own interfaces. Place the running actor and trainer below or alongside them.

```text
[environment]                         [scoring service]
 ↑ action   ↓ observation             ↑ candidate   ↓ reward
[actor runtime] ───── trajectory ───→ [trainer]
        ↑                                 │
        └───────── updated weights ────────┘
```

Label each direction separately in the drawing. Route an action from the actor to the environment and the observation back. Attach scoring to its documented caller. Separate sample transfer from weight synchronization. Number only exchanges whose order is known. Use a common boundary for shared infrastructure when present.

**Check.** Identify the sender and receiver of a sample, a score and a parameter update. If the diagram implies a single serial pipeline, restore independent services and the return path. Do not imply a synchronization frequency from adjacency.

### Interaction and step time

Choose this view to explain what one training step includes. Put a short interaction at the side, the runtime in the center and an interval below the relevant modules. Mark the turn or batch that the measurement covers.

```text
one turn             actor ⇄ environment       scorer      trainer
call / reply            │                         │           │
one measured step    [sample several turns] [score batch] [update]
```

Use exact start and stop events. Show a turn as one member of a batch when appropriate. Include model size, batch size or sampling settings if needed for comparability. Give overlapping spans separate rows. If only stage durations are known, list them without invented positions on an axis.

**Check.** Would someone mistake a whole batch for one user's wait? Label each unit and boundary. A single observation supports a breakdown, not an improvement claim.

### Topology and timing

Choose this view when the mechanism changes which worker blocks completion. Keep each stage aligned to its owner. Use paired time rows for a changed schedule and a single topology with local deltas for unchanged order.

```text
schematic     before                             after
sampler       [batch A][batch B]                 [batch A][batch B]
scorer                          [A][B]                    [A]      [B]
trainer                               ↑ join                          ↑ join
```

Use a common origin and scale only for comparable intervals. Mark the dependency that releases the next stage and any join that still waits. Keep a sample buffer, partial result or update path visible when it explains the overlap. Label unmeasured sketches as schematic. Place observed totals separately.

**Check.** Can the viewer point to the worker, handoff and measured interval behind each claimed gain? Match workload and endpoints, account for waits and avoid adding parallel savings or stage percentiles. If runs differ in batch size or there is only one run, show the configurations and withhold the causal speedup.
