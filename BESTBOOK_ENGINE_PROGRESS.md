# Bestbook engine: implementation progress and evidence

Status: implementation continues. The goal is the whole of `BESTBOOK_ENGINE_PLAN.md`; intermediate results do not replace it and do not mean completion.

## Connected path

New projects run the sequential authorial operations from `planning.ts`, then execution of the current scene through `runtime.ts`. The original `packet.json` is now a representation of the authored architecture. Old unfinished projects keep the former continuation path; explicit editing of an old book restores working material from its text.

The guide is no longer sent into requests as a whole. Rules for specific actions live in `craftRules.ts`. The draft writer receives current actions, permitted knowledge, speech profiles and the chosen mode of narration. The resolution and the global authorial plan are not included in its request.

## Plan items

| № | Implemented authorial action | Place in the engine | Current evidence |
| --- | --- | --- | --- |
| 1 | Contract → form → logline → synopsis → further development | `planning.ts` | Sequence in the main `runCraftBook`; `authorEngine` test |
| 2 | Real events with cause, access, means, result and traces | `storyWorld.ts`, `planning.ts` | References and causal order; a separate example of a physical puzzle |
| 3 | Promises, progress and scenic payoff affect directives | `promises.ts`, `runtime.ts` | The current scene's contribution is passed to its executor |
| 4 | Causal network and the actual front of consequences | `sceneGraph.ts`, `runtime.ts` | A lost key changes the next scene's available actions |
| 5 | Belief/code, tactics, price, choice and character profiles | `characters.ts`, `planning.ts` | A testing arc; the active character included in the writing directive |
| 6 | An independent opposition line and the actors' knowledge | `opposition.ts`, `planning.ts` | The current response is built from what the agent actually knows |
| 7 | Resources, relationships and loss of safe exits | `storyWorld.ts`, `sceneGraph.ts` | Actual resource changes fold into the current state |
| 8 | Backward preparation from the resolution and current seating actions | `payoffs.ts`, `planning.ts` | Scenic setup and clue rethinking; the general edit can move a disclosure |
| 9 | Separate character knowledge and reader disclosure | `revelations.ts`, `runtime.ts` | POV/time-line distinction; a future fact is not given to the writer before acquisition |
| 10 | Reader reaction → authorial decision → changed execution | `readerAdaptation.ts`, `runtime.ts` | The decision is saved and participates in the next directive; past scenes are protected |
| 11 | Emotional contrasts, distance, time scale, rhythm | `pacing.ts`, `prose.ts` | The scene profile determines the execution mode; long plans are built in batches |
| 12 | Detailed, hybrid, exploratory methods; flexible composition | `form.ts`, `runtime.ts`, settings | Different permitted changes to the unwritten route; settings transfer from the UI verified |
| 13 | Individual speech and perception of present characters | `characters.ts`, `prose.ts` | Speech profiles and the specific POV optics are passed to the current writer |
| 14 | Contextual prose instead of universal micro-detailing | `pacing.ts`, `prose.ts` | Different instructions for overview, external plan, close and deep POV |
| 15 | One structural plan for the whole rebuild, then coordinated replacements | `revision.ts`, `editorial.ts` | Moving a repeated disclosure; an interrupted edit resumes; the whole revision applies atomically |
| 16 | Draft separate from structure, line, copyedit and proofreading | `craftOrchestrator.ts`, `editorial.ts` | Clichés are deferred to editorial tasks, not causing a rewrite of every draft scene |

These are confirmations that the mechanics are connected. By themselves they do not prove the literary effect on a real model's responses.

## Preservation and continuation

- Engine state, artifacts and operations are stored in the existing project files and exported with the book.
- An operation result is bound to the SHA-256 of its inputs, the operation recipe and its own revision.
- The result, its provenance record and the operation status are saved in one snapshot.
- The history of previous JSON artifacts is kept; restoration marks dependent work as stale.
- A response arriving after a change to the operation's inputs cannot overwrite the new state.
- What is actually shown is stored separately from the authorial plan; changes require exact quotes.
- Unknown events of an old book remain unknown. Possible repairs are separated from observations.
- A full structural revision is applied together with the authorial state through `commitRevision`.
- The already restored three-scenes-per-chapter mode remains the standard; the flexible mode is chosen explicitly.
- Human approval has not been added to generation.

## Long books

- Causal cards: at most six scenes in one response.
- Rhythm score: at most twelve scenes in a response.
- Structural editing: an overall strategy, then batches of target scenes; sources and dependencies are addressed by ID.
- Chapter summaries are bound to the exact prose version and contain verifiable quotes.
- For long text the final authorial context is built from these summaries; polishing receives the exact text of its chapter.
- Blind readers receive the real prose in order and their own reader memory, without the authorial dossier.
- Reader results are cached by the versions read; text changes make them stale.

## Checks performed along the way

- The full set at an intermediate state: 189 tests passed, types and build successful. After subsequent fixes the set will be run again.
- Additional scenarios: a detective physical clue, a thriller with lost exits, a code trial, a relationship story with the price of closening.
- Additional tests: long reader context, safe artifact restoration, stale-response protection, enum-reference separation in the schema.
- UI: `tests/fixtures/engine-workshop.html`; hybrid method, flexible composition and a given form verified. This page only builds the input; it does not run a model or open the user's project store.
- UI screenshot: `/tmp/bestbook-engine-settings.png`.

## Real end-to-end run

Folder: `runs/bestbook-engine-live`. A separate `MemoryProjectStore`; the user's book and its autosaves are not used as input.

Plot: an archivist investigates an altered tide log, the death of a union organizer and a planned demolition of the pumping station. A physical explanation of the death and an expensive choice for the heroine are required. Length: three chapters, target 3600 words.

Uses the configured local gateway `127.0.0.1:8080`, model `auto`. The initial automatic permission-check refusal was allowed after verifying the purpose and boundaries of the synthetic test; the run was agreed with the tool.

The real run already found and fixed:

1. The absence of a native JSON mode in the compatible transport for structured operations.
2. Ambiguity of reference fields: a description of an event instead of its ID.
3. A schema compiler error: a reusable primitive-type object spread an enum onto unrelated text fields. Fixed by independent descriptor copying; a test was added.
4. The need to save the result and its provenance record in one snapshot.

The stage damaged by this defect was restored from the saved history. The original model responses, requests and the pre-restoration snapshot are kept for analysis. Finished authorial decisions are not deleted for the sake of a clean test.

**The run continues now. A full new book has not yet been obtained and read. This is the mandatory unfinished part of the goal.**

## What is required before the goal is complete

- Carry the real run to full text and editing; analyze the causes of stops, fixing the engine rather than substituting the result by hand.
- Read the entire obtained text and assess real causality, disclosure preparation, the hero's choice, emotional effect and voice distinguishability.
- Verify the final code changes with the full test set, types and build.
- Audit the whole of `BESTBOOK_ENGINE_PLAN.md` against current files and results, including saves, export, resumption and long-context limits.
- Record the actual limitations. The goal cannot be declared done on the number of tests or the presence of modules alone.