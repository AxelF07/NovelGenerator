# Bestbook: plan for integrating authorial craft into the engine

Status: implementation in progress. The connected mechanisms and the unfinished real-text verification are listed in `BESTBOOK_ENGINE_PROGRESS.md`; this plan remains the full scope of the task.

Basis: `bestbook.md`, primarily sections 0–4, 5.3, 6–8 and 10–13. The numbering 1–16 corresponds to the sixteen gaps from the latest review.

This document describes the target design of the engine and the order of adoption. A module named here does not mean the corresponding item is already complete. The actual state is tracked separately in [BESTBOOK_ENGINE_PROGRESS.md](BESTBOOK_ENGINE_PROGRESS.md).

Read the plan in this order: §2 — the full process, §4 — all 16 mechanisms, §6 — the adoption queue, §10 — how decisions pass between mechanisms. The guide remains the source of principles; the working system consists of operations, state, and directives for the specific scene.

## 1. Goal and boundaries

The engine must sequentially **invent, build, write and rework the story** following the guide's principles. The deliverable of the implementation is new authorial actions and related data that determine the next scene, not additional lists of remarks on an already finished book.

Working principle: every decision becomes the input of the next step. If the hero loses an ally, the next scene is built accounting for that loss; if a clue is prepared, the engine knows where the reader will see it and when its meaning will change.

Constraints:

- Do not send the whole guide, or a truncated large block of it, into prompts. Short rules derived for specific operations come out of it.
- Preserve the existing saves, continuation, writer isolation, export, observer, the former Dual Review and the new editorial capabilities.
- Change the internals of the relevant stages while keeping useful mechanisms. Do not create two competing sources of truth.
- Run automatically, without human approval between stages.
- Preserve the user-set premise, mandatory events, genre, length, chapter count and explicitly set ending. Authorial freedom acts within this contract.
- Distinguish mandatory user requirements from the model's creative decisions. The latter can be revisited while preserving change history.
- Do not turn every book into a thriller, a positive arc, or an identical three-act formula. The mechanics are chosen for the story.
- Acknowledge the boundary of automation: code manages dependencies and data access; the model makes the semantic authorial decisions. This is not a promise of a guaranteed bestseller.

## 2. Target working sequence

```text
Book contract
  → Form and working method choice
  → Logline → short synopsis → story construction
  → Real events + hero + opposing force
  → Resolution and pivot points
  → Promises + setups + revelations + emotional movement
  → Causal scene network
  → Execution packet for the current scene
  → Draft writing → recording what actually happened
  → State update → preparation of the next scene
  → Finished draft
  → Whole-book reconstruction
  → Prose work → copyedit → proofreading
  → Existing final audits and reader passes
```

The reader model observes already written text. The authorial model receives its reaction, decides how to change the further delivery, and passes to the writer only the safe directive for the current scene. The observer records events; literary polishing does not interrupt the creation of each draft scene.

## 3. Common data foundation

Introduce a versioned craft-engine state, separate from the current `AuthorDraft.version`. In the first phase use the existing `DeskState.files`, `ProjectStore` and project export; do not introduce a new database without need.

Main artifacts:

| Artifact | Content and purpose |
| --- | --- |
| `book-contract.json` | Mandatory requirements, permitted authorial decisions, genre promise, length and ending constraints |
| `form-plan.json` | Structure, working method, POV, time lines, chapter and scene policy |
| `concept.json` | Logline, short synopsis, central conflict and thematic question |
| `story-truth.json` | The real sequence of events, causes, actor actions, access and traces |
| `character-engines.json` | Goals, beliefs, tactics, mistakes, decision prices, voices and perception modes |
| `opposition-plan.json` | The antagonist's or other opposing force's own line of action |
| `beat-plan.json` | Pivot events, strategy changes, climactic choice, final state |
| `promises.json` | Promises, progress steps, payoff, links between scales |
| `setups-payoffs.json` | Setups, reminders, false interpretations, application and rethinking |
| `revelation-plan.json` | What each character and the reader knows, what they assume, when and how they learn |
| `pacing-plan.json` | Emotional contrasts, action/reaction, distance, time compression, word budgets |
| `scene-graph.json` | Causal links, entry conditions and consequences of each scene |
| `enacted-state.json` | Only actually shown events, knowledge, resources and relationships, with text references |
| `revision-plan.json` | A single structural change plan for the book and the scope of dependent edits |
| `engine-state.json` | Engine version, current phase, completed operations, revisions and dependencies |

Characters, events, scenes, promises and setups have stable IDs. Chapter number and scene order are stored separately from IDs so a scene can be moved.

Each operation saves: input revisions, result, status `pending/running/committed/failed` and scope of influence. Continuation repeats only the incomplete or outdated operation. Changing a source decision marks dependent directives stale but does not delete written prose.

A planned event never automatically becomes a fait accompli. A reader's hypothesis never automatically becomes a world fact.

## 4. Integration of the sixteen principles

### 1. Gradual growth of the concept

**Basis:** §6.1–6.4, §13.

Split the current single dossier generation into operations:

1. Extract the book contract from the request.
2. Formulate the logline: hero, disturbance of equilibrium, goal, stake.
3. Expand it into a short synopsis with the outcome of the central conflict.
4. Develop the acting characters and the construction of events.
5. Build the pivot points and only then the scenes.

Generate several alternatives only for a specific unresolved fork, for example the choice of the crime mechanism. Save the choice and its consequences. Do not multiply variants for quantity.

**Integration:** new `craft/planning.ts`; `runCraftBook` calls the operation sequence instead of one monolithic request. `dossier.md` remains a readable representation of the accepted decisions.

**Behavior change:** cards are born from a developed synopsis, not from an approximate set of psychological and plot wishes.

### 2. Real causal construction of the story

**Basis:** §3.3, §6.3, §6.4; for mysteries also §2.2.

Build the real chain first: actor → intention → action → feasibility conditions → result → traces. For important actions specify time, place, access, resources and knowledge source.

For a detective story keep two linked lines: the crime that happened and the sequence of its disclosure. A clue references a real event; the hero's conclusion references the clues available to them. In other genres this mechanism describes the corresponding conflict, without imposing a crime.

Uncertainty deliberately left to the reader is separated from a mechanism the author has not resolved. If the story promises an explanation, the authorial version must exist before the disclosure is built.

**Integration:** `craft/storyWorld.ts`, artifact `story-truth.json`; `projection.ts` receives events as the bases of scenes.

**Behavior change:** sending a character to the bathroom and announcing their death is not enough; between these events the engine must first invent a concrete causal link.

### 3. Promise → progress → payoff

**Basis:** §0, §3.2, §10, §13.

For each main promise define: the expected reader outcome, the basis of the expectation, intermediate changes, the price, the payoff event and the expectation arising after it.

The planner assigns scenes a contribution to these chains: bring the answer closer, complicate the path, change the interpretation, fulfill the promise. The central payoff is bound to the hero's action and the conflict outcome. A small closed question need not mechanically spawn a new one: what matters is the overall flow of expectation.

**Integration:** `craft/promises.ts`; the existing `openLoopsIntroduced/Resolved` and `projectionMetrics` become representations of this model, not a second independent list.

**Behavior change:** the next scene is chosen with an understanding of what progress the reader expects after the previous one.

### 4. Causal generation of the next scene

**Basis:** §3.3–3.4, §5.3–5.4.

Instead of one `causalLink` field the scene receives references to concrete consequences: what was done, what became possible, what was lost and why a new goal arose.

Before writing the first scene a shared causal frame is built. During drafting the next directive is derived from the actually shown state. If a scene's outcome differs from the planned one, the author corrects the dependent unwritten scenes; already written events must not be silently replaced.

**Integration:** `craft/sceneGraph.ts`; `projection.ts` keeps the cards and batched projection but derives them from the causal network; `packet.json` remains a compatible representation for execution.

**Behavior change:** a lost key changes the available actions in the next scene instead of remaining a decorative price in the card.

### 5. The hero's arc through decisions

**Basis:** §4.9–4.9.1, §6.4.

Develop the chain belief/code → method of pursuing the goal → initial benefit → mistake or trial → growing price → climactic choice.

For the positive, negative and testing arc set different trajectories. Supporting characters receive their own wants and alternative answers to the thematic question; their acts create pressure on the hero.

**Integration:** `craft/characters.ts`, `character-engines.json`; the scene receives the active motives and tactics available at the current stage, not the future moral resolution.

**Behavior change:** the hero arrives at the final choice through a series of their own decisions, not through repeated internal formulations of "now she understood".

### 6. An independent line of opposition

**Basis:** §4.2, §4.9, §4.11.

Build for the antagonist a goal, justification, resources, knowledge limits, constraints and a sequence of actions. After a significant hero move, plan the opposing force's response accounting for what it actually knows.

The opponent can be a person, an institution, an environment or an internal conflict. Do not add a villain to a story that does not need one. Actions outside the POV are kept in authorial reality; they enter the text through observable consequences or a permitted point-of-view change.

**Integration:** `craft/opposition.ts`; the shared event model from item 2 and the causal network from item 4.

**Behavior change:** the opponent achieves results through concrete moves and can be wrong, instead of receiving retroactive unlimited awareness and capabilities.

### 7. Stakes through reduction of possibilities

**Basis:** §4.3, §4.6, §4.8, §4.10.

Track the paths available to the goal, time, support, resources, cover and relationships. A decision states the change to this state and the price of success or defeat.

Pivot points change the set of possibilities and the fitness of the former strategy. The world actively influences the choice: the layout of a place, the rules of a profession, social connections and technique limits become causes of actions.

**Integration:** `storyWorld.ts` stores the state; `sceneGraph.ts` builds complications; the card's `stakes` fields are derived from resource and relationship changes.

**Behavior change:** a repeated threat differs from the previous one by a newly lost exit or a new price, not only by the strength of anxious epithets.

### 8. Preparing the resolution backwards

**Basis:** §2, §4.6, §4.12.

From the final action determine the needed skills, items, knowledge, relationships and conditions. Place their early appearances, reminders and changing interpretations. For mysteries link the initial clue, a plausible misinterpretation and the later rethinking.

The setup is woven into the ordinary actions of a scene with its own goal, not presented as a list of "important items". When a new solution is found in the draft, create a retrospective-setup task for the structural editor; do not silently insert it into earlier chapters.

**Integration:** `craft/payoffs.ts`, `setups-payoffs.json`; the existing `propAnchors` are extended with references to events and meaning functions. Setups can be traits and relationships, not only items.

**Behavior change:** the resolution uses what is already familiar to the reader and acquires a new meaning.

### 9. Direction of knowledge and revelations

**Basis:** §2.2, §4.4, §4.6, §7.1.

For each important fact store separately the objective version, the characters' knowledge and beliefs, the testimony shown to the reader, and the disclosure plan. A global `learnsAt` is not enough for several POVs: the moment and manner of learning are needed per character.

Choose the delivery mode: hide a past event for a mystery, show an approaching danger for suspense, give the reader an advantage over the hero for irony. Forbid a repeated "first discovery" of an already reported fact; a new meaning for old information is allowed.

**Integration:** `craft/revelations.ts`; `Fact` extension, `povKnows/newFacts` migration; `blindContext.ts` receives the permitted knowledge of the specific POV and the current scene's learning event.

**Behavior change:** the author consciously distributes information, and the writer does not receive the future solution together with the shared premise.

### 10. The author's work with the blind reader's reaction

**Basis:** §3.1–3.2, §4.4, §12.

After the reader's reaction add a short authorial decision: the expectation develops as intended; a progress step is needed; the hint is too transparent; the basis for the needed hypothesis is missing; a lost personal meaning must be restored.

The result is a concrete change to the next directive or a future disclosure, bounded by the book contract and what is already written. Do not rewrite the story after every guess: the reader may correctly predict an event and the tension still works.

**Integration:** `craft/readerAdaptation.ts`; `readBlind` remains the source of the reaction, the authorial operation gets permitted access to the plan, and `blindWriterContext` receives only the final scene directive without explaining future secrets.

The reader's reaction is bound to the revision of the text read. After the source changes it becomes stale. For the first empty text use the initial state without a meaningless paid call.

**Behavior change:** the reader model actually influences the delivery of the next scene instead of only filling the journal.

### 11. Emotional movement and rhythm

**Basis:** §4.5, §4.7–4.8, §5.3, §10.

Compose the sequence of emotional states and contrasts; assign intensity, closeness to the character and narrative speed separately. Keep the "plus/minus" polarity but do not treat it as the full model of emotion.

Decide where action, an expanded reaction, a short transition, compressed time, a pause or a quiet ending is needed. Carry the cliffhanger's consequences into the next scene. Give space to relationships and empathy before a great loss.

**Integration:** `craft/pacing.ts`; `targetWords`, `sceneType`, `rhythm` and `endingCadence` are computed together with the dramatic function, not independently.

**Behavior change:** the book gains contrast and acceleration instead of uniform anxious density in all scenes.

### 12. Form for the story

**Basis:** §1.2, §5, §6.1–6.3.

Before the detailed projection choose a suitable structure and degree of preliminary development. For a mystery — a detailed causal construction; for the hybrid method — a known ending and pivot events with open links; for an exploratory draft — more freedom and mandatory later reconstruction.

Support these branches one at a time: first the linear detailed plan, then the hybrid method, then the exploratory one. A frame story, several POVs and two time lines are connected after the separate time and knowledge models are introduced. Do not mix all schemes in one prompt.

**Compatibility:** the restored `classic-three-scenes` mode remains the current default mode. The flexible 1–4 scenes per chapter scheme is introduced as a separate explicit setting for a new project, not a silent behavior change. Authorial length recommendations do not override the user-set size.

**Integration:** `craft/form.ts`, `metrics.ts`, `ProjectInput`, `generationSettings.ts`; the chosen form is saved in the project and participates in the compatibility key.

**Behavior change:** the engine stops emitting one construction method as universal, while keeping the already restored scheme.

### 13. Character voices and perception

**Basis:** §7.1, §7.3.

For the key characters compose short working profiles: habitual line length, degree of directness, vocabulary, defense mode, forbidden topic, the nature of their silence. For the POV — professional attention, emotional blind spots, bodily perception and characteristic comparisons.

Provide several short samples of speech in different states. Pass to the scene only the profiles of the present characters, their current goals and the context of shared relationships. Samples are used as orientation, not copied verbatim.

**Integration:** `characters.ts`, `craft/prose.ts`, `blindContext.ts`. Biographical secrets are not included in the speech profile as plain text.

**Behavior change:** the same room is described differently by different heroes, and dialogue differs not only by speakers' names.

### 14. Conscious prose management

**Basis:** §4.5, §7.1–7.4, §10.

Before the scene choose distance, time scale, detail density and syntactic movement. A distant view or narrative compression is not handled as an error merely for differing from Deep POV.

Choose sensory details by function: characterize the gaze, hinder the action, create expectation or remind of something significant. Apply micro-detail at points of expectation and impact, not to every glass. Set subtext through collision of intentions, not mandatory evasiveness of all answers.

**Integration:** `prose.ts` forms the execution profile; shared absolute stylistic bans in `CRAFT_SYSTEM` become contextual rules. The anti-metaphorical directive keeps its meaning: metaphor does not replace a necessary event, but imagery is not forbidden by itself.

**Behavior change:** prose matches the scene's function; bodily reactions and object gestures stop being mandatory filler of every paragraph.

### 15. Reconstruction of the book as a single work

**Basis:** §6.2, §8.1, §8.3.

Before rewriting, compose one coherent plan of operations over the scenes: delete, compress, merge, split, move, change the outcome, add setup. First fix the causal and information construction; then execute the text edits coherently.

The operation lists the dependent scenes, new input and output states, disclosures that move, and successful fragments that are kept. All executors receive one accepted version of the changes. Replacements are first assembled into a separate revision; application happens as a whole. On failure the source remains available.

Keep the chapter count per contract; redistribute scenes within the permitted form. In classic mode, coordinate internal composition changes with the three-scene contract instead of bypassing it with hidden insertions.

**Integration:** `craft/revision.ts`, `sceneGraph.ts`; `editorial.ts` passes structural tasks to this mechanism. Existing source archives, history, formatting and final reviews are preserved.

**Behavior change:** a repeated disclosure can actually be moved and removed from its former place, instead of being rewritten twice in different words.

### 16. Separating creation from finishing

**Basis:** §0, §8.1, §12–13.

In draft mode the observer is responsible for what actually happened, the available knowledge and the executability of the current action. A canon violation requires local recovery or correction of the unwritten plan. Clichés, phrase length and an insufficiently elegant metaphor become tasks of the late editor, not the reason for endlessly rewriting the scene.

After the draft is complete: structure of the whole book → prose → copyedit → cold proofreading. Within a single pass do not mix these works. In structural editing first look for reduction and merging, then for adding explanations.

The first and last 10% receive separate authorial tasks: entry into the promise and full scenic execution of the climax with consequences. Do not replace the resolution with a retelling of investigation results.

**Integration:** the `draft/structural-revision/line-edit/copyedit/proofread` modes in the orchestrator; splitting `sceneNeedsRepair` into an execution violation and deferred quality work. Existing audits remain diagnostics and the source of targeted tasks, but do not replace these operations.

**Behavior change:** the engine first carries the story to the end, then reworks it top-down.

## 5. How to distribute the guide's rules

Introduce a small operations registry in `craft/craftRules.ts`. For each operation list the concrete applicable principles and references to `bestbook.md` sections. Include in the request only the rules of that operation and the necessary artifacts.

Examples:

- Building the resolution: choice, price, causal result, fulfillment of the genre promise.
- Preparing a clue: early appearance, natural context, false interpretation, later rethinking.
- Writing a scene: current goal, opposition, behavior, POV, speech profiles and the chosen distance.
- Cutting a chapter: the dramatic function of parts, causal dependencies, preservation of significant information.

Remove `guide.slice(0, 20000)` from working planning after the corresponding rules are connected. Keep the guide itself as the source and readable documentation. Do not create a second inconsistent set of general "literary wisdom".

## 6. Order of adoption

The review items are implemented accounting for dependencies. This order is the working roadmap; each stage ends with connected behavior in the main engine.

| Stage | What is adopted | Items | Concrete result |
| --- | --- | --- | --- |
| 0 | Versioning, artifacts, contract, resumption, operation rules | Foundation | A new stage can be continued without losing the old project or re-composing finished work |
| 1 | Logline, synopsis, basic form choice | 1, basic part of 12 | The dossier is obtained from sequential decisions |
| 2 | Real event line, hero and opposition mechanics | 2, 5, 6 | The story has a concrete outcome and actors who act on their own |
| 3 | Consequences of decisions and reduction of possibilities | 4, 7 | The next scene follows from the current situation |
| 4 | Promises, backward setup and revelations | 3, 8, 9 | The finale is prepared and information is disclosed per the accepted design |
| 5 | Emotional movement, voices and prose management | 11, 13, 14 | The scene packet sets character and execution mode |
| 6 | Reader reaction → authorial decision → next scene | 10 | Reader feedback changes delivery without replacing canon |
| 7 | Draft cycle without premature polishing | Draft part of 16 | A full draft with current state and deferred tasks |
| 8 | Reconstruction plan, coherent editing, sequential finishing | 15, remaining part of 16 | The book changes as a whole, not as a set of independent chapter edits |
| 9 | Hybrid/exploratory work, flexible composition, then complex POV and time | Remaining part of 12 | Capabilities are enabled explicitly and use already working shared mechanisms |

After each stage update this document: what is actually connected, which artifacts are created, which example went through the main pipeline and what remains. A created module without a call from the main engine does not count as adoption.

## 7. Changes to existing modules

| Module | Change |
| --- | --- |
| `utils/novel/craft/craftOrchestrator.ts` | Coordination of phases and operations instead of holding all authorial decisions in one file |
| `utils/novel/craft/projection.ts` | Projection of the causal plan into scenes; batched processing is kept |
| `utils/novel/craft/blindContext.ts` | Assembling the scene directive from permitted knowledge, character, rhythm and current events |
| `utils/novel/craft/observer.ts` | Recording shown events and knowledge; separating the execution violation from the future style edit |
| `utils/novel/craft/editorial.ts` | Passing structural changes into a single plan; then sequential finishing passes |
| `utils/novel/craft/baselineReviews.ts` | Keeping the former final audits, without turning them into the main composition mechanism |
| `utils/novel/craft/metrics.ts` | Representations of current promises, rhythm and length from the shared model |
| `utils/novel/craft/readerTools.ts` | Reader perspectives, series and comparisons; connection with the new state |
| `utils/novel/author.ts`, `v2/types.ts` | Craft state types and versions; compatibility key update |
| `utils/novel/v2/store.ts`, `persistent.ts`, `export.ts` | Saving artifacts, revisions, links and atomic application of structural changes |
| `utils/novel/v2/orchestrator.ts` | Operation resumption and budgets by actual work size; budget exhaustion saves the state |
| `hooks/useBookGenerator.ts`, `utils/generationSettings.ts` | Starting and continuing new phases; form settings without reusing an incompatible plan |
| `utils/novel/deskTabs.ts` | Readable representations of authorial decisions and their links to the written text |

The new modules from items 1–16 are introduced by stages, not all at once. Shared types and storage operations are placed in `craft/state.ts` and `craft/types.ts` to avoid circular dependencies on the orchestrator.

## 8. Saves and compatibility

- Before migration save the original project snapshot. Introduce the new scheme with its own version.
- Existing books remain readable and exportable. Old cards are not passed off as a full causal model.
- To continue an old project use its saved mode. Moving to the new architecture is a separate plan-recovery-from-text operation that keeps the unknown as unknown.
- Do not retroactively compose a "proven" crime history and do not write it into the shown canon. New authorial proposals are kept separately until the coherent edit.
- Keep sources when deleting and merging scenes; assembling a new revision does not destroy the previous one.
- Bind reader reactions, scene packets and edit plans to source revisions. Do not apply a stale result to a changed book.
- All operations are bounded by a call budget and input size. For a long book use structured summaries and targeted source fragments with saved references, instead of endlessly sending the whole history.

## 9. How to show that book writing itself changed

Tests serve as confirmation that the mechanics work; growth in the number of checks is not the goal of this plan.

For each stage show the chain **authorial decision → change of the scene directive → change of the written event**. Use several short plots with different tasks:

1. **Detective:** a real crime method, traces, a misinterpretation error, the hero's conclusion and action. The solution is not replaced by an accusation announcement.
2. **Thriller:** independent enemy moves, loss of safe exits, a strategy change and an expensive climactic choice.
3. **Testing arc:** the hero keeps the code and pays for it; the engine does not add mandatory psychological healing.
4. **Relationship story:** closeness, a concrete obstacle, acts with consequences, distinguishable voices and emotional payoff.

Separate technical evidence: continuation from every phase, canon preservation, absence of future data in the writing directive, coherent moving of a disclosure between scenes, source preservation and working export.

After the full path is connected — an end-to-end generation of at least one new story and its complete reading. The previous book can be used for structural editing, but it does not serve as evidence that the new creation process works.

If a real model run has not been performed, record that directly in the stage status. Scripted answers confirm process control, not the literary effect.

## 10. Executable links between all 16 mechanisms

Each row below requires implementing the whole transition: input → authorial action → saved decision → use in the text. A single saved JSON or an additional reviewer is not enough.

| № | Input | What the authorial operation does | What the next stage receives |
| --- | --- | --- | --- |
| 1 | Request, genre, mandatory events | Develops the logline into a synopsis with the conflict outcome | A concrete story construction for developing actors and events |
| 2 | Synopsis, acting characters, world rules | Composes feasible actions, their causes, access and traces | Events from which observable scenes and clues can be derived |
| 3 | Genre expectation and story outcome | Distributes promises, progress and payoff across scenes | The current scene receives a definite contribution to reader expectation |
| 4 | Causal frame and the shown outcome of the previous scene | Derives a new goal from the consequence; changes the unwritten route on divergence | The next directive accounts for actually lost possibilities and acquired knowledge |
| 5 | The hero's want, belief or code | Builds decisions, trials, growing price and the final choice | In the scene the hero chooses an available tactic under concrete pressure |
| 6 | The opposing force's goal and capabilities | Plans its independent move and response to the hero's known actions | An observable obstacle or consequence with a cause in the world |
| 7 | Current resources, time, relationships, paths to the goal | Closes or raises the price of a certain path, leaving the next choice | A changed state of possibilities, mandatory for the following scenes |
| 8 | The decisive action of the resolution | Designs the early setup, natural reminder and later application | Scenic setup actions for the detail; the resolution's meaning is available to the author, not prematurely to the writer |
| 9 | Real events, beliefs, chosen POV | Assigns who, when and through which testimony learns the fact | Permitted knowledge before the scene and a concrete learning event inside it |
| 10 | Reader reaction to already written text and the authorial design | Decides whether clarity, accent or pace of further delivery must change | A targeted directive for the next scene without revealing future secrets |
| 11 | Event sequence and emotional consequences | Chooses action, reaction, pause, contrast and the scene's relative space | Emotional trajectory and scene budget within the total length |
| 12 | Book contract and story character | Chooses structure, working method, composition, POV and time lines | Construction rules and permitted route revision used by all further operations |
| 13 | Scene participants, relationships and current intentions | Sets speech tactics and the POV's specific attention | Distinguishable modes of speaking, noticing, withholding and defending |
| 14 | Dramatic function, optics and rhythm of the scene | Chooses distance, time compression, details, subtext and syntactic movement | A short writing directive on the execution mode of the current event |
| 15 | Full draft and an detected structural problem | Builds one plan of dependent moves, cuts and rewrites | A coherent new version of the affected scenes, applied as a whole |
| 16 | Current phase and manuscript completeness | Carries the draft to the end, then runs separate top-down passes | A structurally reworked book, then line work, copyedit and proofreading |

### Separation of responsibilities between code and model

**The model composes:** the event mechanism, characters and choices, opposition, the meaning of setups, distribution of disclosures, emotional contrasts, scenic action and the prose itself. Short rules from the guide are set for the corresponding operation.

**The code organizes:** the order of operations, stable references, knowledge access, version saving, transmission of consequences, distribution of the shared word budget, resumption and coherent application of changes. For example, the author chooses the relative dramatic capacity of scenes, and the code converts it into numeric budgets with a given total.

**The observer records:** what actually happened in the written text and which knowledge was gained. **The blind reader reports:** what they understood, what they expect and where they lose interest. The decision about the further story stays with the authorial operation.

### One full turn of the scene engine

```text
Authorial plan + shown state + latest reader reaction
  → choice of current goal and available actions
  → opposition move and price of the choice
  → contribution to promises, setups and revelations
  → emotional mode, voice and narrative method
  → isolated directive for the current writer
  → written scene
  → recording of shown events and knowledge
  → update of possibilities and the unwritten route
  → next turn
```

Example: the heroine used a pass and lost her cover. The opponent learns of the intrusion through the planned access log, cancels the pass and moves the document. The next scene requires another access method and a decision on whether to reveal her secret to the ally. A shown peculiarity of the staff route allows action; using it simultaneously advances the investigation and worsens relationships. The writer receives the current situation and available testimony. The reason of the future resolution stays in the authorial plan until the appointed moment.

Here causality, an independent opponent, reduction of possibilities, the hero's choice, setup, knowledge and emotional price all work at once. These are exactly the links that must appear in the main generation loop.

### Order of work on the items

The implementation queue is given in §6 with dependencies accounted for. The numbering 1–16 is kept for tracking the full scope: the basic form choice from item 12 is needed already before scenes, while its complex modes are adopted after the stable linear path. Each stage is connected to the main run before moving to the next.

When a stage completes, record four results: what the engine now does, where it is connected, which scene directive changed and which written fragment shows the effect. Keep unfinished parts explicitly in the plan; additions do not replace previously agreed mechanisms.

## 11. Completion condition of the whole integration

The work is done when the main engine creates linked authorial decisions across all 16 items, uses them in preparing and writing scenes, updates them as the text actually develops, and reworks the book coherently top-down. Each item must have an observable example of influence on the work. Saved guide text, unused fields and a reviewer's positive report do not replace this.