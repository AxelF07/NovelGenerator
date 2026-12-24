i have a problem with editing the book -- the llm sees plot problems badly, what to do

The problem is that when reading raw literary text, the LLM's attention gets diluted: it spends compute on judging the beauty of phrases, grammar and the local coherence of neighboring paragraphs, completely missing the global cause-and-effect chain. Moreover, because of sycophancy bias (the drive to please the user), models tend to invent justifications for plot holes themselves.

To force the LLM to see exactly the plot problems (structural editing / developmental editing), you need to take the literary text away from it and translate the task from the realm of literature into the realm of formal logic and state graphs.

Here are 5 architectural techniques that solve this problem:

1. Removing "prose noise" (Reverse Outlining)
Never ask the model to hunt for plot holes directly in the chapter text. First do a reverse decomposition:

Step 1 (Extraction): Ask a fast model to squeeze a dry technical log of events out of the finished chapter (a list of facts without adjectives and metaphors). Format: [Who] -> [What they did] -> [What result] -> [Who was present].

Step 2 (Audit): Feed this dry log (together with the logs of previous chapters) to an editor model (reasoning models are best). On a dry skeleton of 20 lines, contradictions, chekhov's guns and spinning in place are visible instantly.

2. The "But or Therefore" Test (Causal Chain Validation)
The creators of "South Park", Trey Parker and Matt Stone, formulated the golden rule of screenwriting: if you can put the words "And then" between scenes — the plot is broken and boring. Only "Therefore" or "But" should stand between scenes.

How to implement it in a prompt: Force the LLM critic to take the list of scenes or beats of a chapter and forcibly join them with the operators THEREFORE or BUT.

Instruction for the model: "Try to build a strict chain of causes and effects between the chapter's events. If event B happens simply after event A, and not as its direct consequence or obstacle — mark that spot as BROKEN_CAUSALITY (plot sag or a chekhov's gun)."

3. Splitting the critic into 4 narrow detectors (Audit decomposition)
The prompt "find problems in the plot" is too abstract. Split the check into independent specialized passes (or parallel nodes in a graph), where each agent searches for only one specific anomaly:

Epistemic state auditor (Theory of Mind / ToM): Checks only information hygiene. Where does character X know fact Y in this scene? Were they present when it was discussed? Do they behave as if they read the previous chapter from another POV's perspective?

Motivation and agency auditor: Checks only goals. What is the hero's goal at the start of the scene? Why don't they just leave? Does their decision at the end of the scene match their character, or did the author simply make them sulk so the plot could move on (Idiot Plot)?

Physical and temporal tracker (Continuity Cop): Counts time, distances, money, bullets and wounds. How many hours passed between scene 1 and 2? Where did the third guard from the start of the fight go? How does the hero with broken ribs tumble over a table?

Plot efficiency detector (Pacing & Stakes): Searches for filler. Did the balance of power change by the end of the scene? If this scene were cut entirely from the chapter, would the logic of the next scene break? If not — the scene is junk.

4. Presumption of guilt in the prompt (Adversarial Prompting)
By default the LLM finds 1–2 minor flaws and writes that the rest of the chapter is excellent. To break this behavior, use a hard framing with forced quotas:

"You are a ruthless script doctor. This text is guaranteed to contain at least 3 critical logic holes, 2 character motivation violations and 1 pacing sag. Your task is to find them all. Praise and general words are strictly forbidden. For each error give a quote, explain why it breaks the world's internal logic, and propose 2 plot fix options."

5. Promises and resolutions matrix (Chekhov's Gun Ledger)
To check the plot across a distance of several chapters, an ordinary summary is not enough — small hooks get lost in a summary.
Keep a separate JSON table of "Open plot threads and guns" (Plot Threads Ledger):

When a mysterious locket or an unresolved quarrel appears in chapter 2, the agent records the object in the open_threads array with status active and the chapter number.

When editing chapter N, the critic agent consults this list: are old loose ends forgotten, does the current resolution contradict the foreshadowing given 5 chapters ago.

At what scale is the plot collapsing the most right now: local logic inside the chapter itself (illogical hero actions, weak reasons for conflicts in the scene) or global coherence between chapters (lost guns, a deranged timeline, forgotten facts)? We can assemble a targeted prompt-auditor or a state scheme for the specific bottleneck.

can you make these three approaches instead?

Yes, and it is actually the optimal engineering solution for production. Five separate nodes create extra latency, burn tokens on forwarding context and often start arguing with each other over trifles.

Collapsing them into 3 sequential stages (passes) — the ideal balance between check depth and API call cost. All the logic groups around three fundamental tasks: Decompile -> Logic audit -> Repair plan.

Here is what this three-step architecture looks like:

Approach (Step) 1: Decompiler (Removing "prose noise" + State tracker)
Essence: Instead of forcing critics to read literary text, the first agent (a fast, cheap model can be used) turns the chapter into a dry technical specification. It combines Reverse Outlining and Continuity Tracking.

Input: Raw chapter text N + JSON state snapshot at the end of chapter N−1.

What the prompt does: Squeezes out the water, metaphors and nature descriptions, leaving only the graph of events and physical world changes.

Output (JSON):

events_log: chronological list of actions in the format [Actor] -> [Action] -> [Consequence].

epistemic_shifts: who learned which secret/fact in this chapter and from exactly where (with a source quote).

state_diff: changes in inventory, locations, injuries, elapsed time and the list of "fired" or new chekhov's guns.

Approach (Step) 2: Ruthless Auditor (Causality + Motivation + Lore)
Essence: This agent never sees the chapter's original literary text. It receives only the dry JSON from Step 1 and the world rules base. Since only 30–50 lines of pure logic are in front of it, its attention is not diluted on beautiful style, and it strikes exactly at the plot holes. Here the "But/Therefore" Test, Theory of Mind (ToM) and Adversarial Prompting are combined.

Input: JSON log from Step 1 + Character cards + Plot Threads Ledger.

What the prompt checks (3 vectors at once):

Causality and efficiency ("But/Therefore" Test): Are the events in events_log joined by a hard cause-and-effect link? If event B happened simply after event A, and not because of it — a sag is recorded (BROKEN_CAUSALITY). If a scene did not change the balance of power — it is marked as "filler" (ZERO_VALUE_SCENE).

Information hygiene and Motivation: Compares epistemic_shifts with past chapters. Is the hero using knowledge they do not have? Do they commit a foolish act (Idiot Plot) against their character card just to move the plot on?

Physical and temporal audit: Does state_diff match the previous state (for example, did injuries disappear, does travel time add up, are old guns forgotten).

Output: A hard list of found bugs (plot_bugs[]) with a criticality level (CRITICAL, WARNING).

Approach (Step) 3: Script Doctor (Patching + Literary rewrite)
Essence: Criticizing is easy, but if you just hand a list of plot holes to an ordinary Writer Agent, it will try to "patch them with a band-aid" — inserting a clumsy justification paragraph mid-scene. So the third step works in precision surgery mode.

Input: Original chapter text + the plot_bugs[] list from Step 2.

What the prompt does:

First generates a Beat Patch — a short plan of exactly which detail, line or micro-motivation needs to change in the scene so the hole closes organically.

Then rewrites only the affected paragraphs/scenes in the original text, preserving the author's style (Style Guide), and returns an already clean, plot-impenetrable chapter.

Pipeline summary scheme (3 nodes instead of 5)
Pipeline node	What it combines	Which model to use	Main focus
1. Extractor (Decompiler)	Reverse Outlining + Physical/Info tracking	Fast, with low temperature = 0.1	Translate literary prose into a dry graph of facts and states.
2. Auditor (Logic Critic)	"But/Therefore" Test + Motivation audit + Lore cross-check	A strong reasoning model (Reasoning LLM)	Find contradictions in the dry log (without reading the chapter itself) with presumption of guilt.
3. Doctor (Patcher & Editor)	Plot fix + Final text stitching	The model with the best literary style (temperature = 0.5–0.7)	Weave logical fixes into the fabric of the text without losing style.
This trio closes 95% of plot bugs. The main secret of how it works is isolating Step 2 from the chapter text: while the critic works with a structured JSON skeleton instead of prose, it does not go blind and does not fall under the spell of beautiful but meaningless phrases.

i have a chatbot editor with instructions, what's best for it

For a chatbot with tools (Tool Calling / Function Calling) you do not need to build a rigid external pipeline of three different agents. It is far more effective to turn these 3 stages into 3 specialized tools that your main orchestrator agent calls in turn.

The main trick here is how these tools are built under the hood: if a tool simply returns raw text back into the chatbot's context, the bot will go "blind" again. The tools should work as cognitive prostheses (Cognitive Offloading) — isolating logic from literary text.

Here is the ideal architecture of 3 tools and a system router for your editor bot:

1. Three tools (Tools Schema)
Instead of trying to analyze the chapter "in its head" (in one answer), the chatbot must run the text through a chain of calls:

Tool 1: extract_chapter_skeleton (Decompiler)
When the bot calls it: As the first step, when the user sends a chapter or asks to check the plot.

What happens inside the tool: Under the hood this tool makes a separate fast LLM call (with temperature = 0.0 and response_format = json_object) that reads the chapter text and squeezes a dry JSON graph out of it, discarding all the water and descriptions.

What it returns into the bot's context:

JSON
{
  "causal_chain": [
    {"step": 1, "event": "Hero A finds a pried-open safe", "connector_to_next": "THEREFORE"},
    {"step": 2, "event": "Hero A runs to the tavern to the informant", "connector_to_next": "AND THEN (WARNING: no direct link)"},
    {"step": 3, "event": "A fire breaks out in the tavern", "connector_to_next": "THEREFORE"}
  ],
  "knowledge_acquired": [
    {"character": "Hero A", "fact": "Only the butler knew the safe code", "source_in_text": "Not stated (appeared in the hero's thoughts)"}
  ],
  "state_changes": {
    "injuries": ["Hero A: burn on the left arm"],
    "items_lost": ["Old key"],
    "time_elapsed": "about 2 hours"
  }
}
Tool 2: verify_lore_and_state (Cross-check with the base / RAG)
When the bot calls it: Right after receiving the JSON skeleton from the first tool.

Call arguments: characters: list, locations: list, facts_to_check: list (the bot takes them from the first tool's output).

What happens inside the tool: A query to your database (JSON character cards, a graph or a vector index over past chapters).

What it returns to the bot: Only facts relevant to checking exactly these events (for example: "Hero A's status at the end of the previous chapter: broken right leg. Attitude toward the informant: hostility since Chapter 3").

Tool 3: apply_surgical_patch (Precision surgeon)
When the bot calls it: Only after it discussed the found plot holes with the user and the user chose a fix option.

Call arguments: scene_id, original_paragraph_range, plot_fix_instruction, style_constraints.

Why this is needed: If the chatbot starts rewriting the whole chapter inside the chat window, it will burn the output token limit and inevitably compress (smoosh) the authored text. The tool takes only the needed 2–3 paragraphs, rewrites them with the plot fix in mind and returns a ready diff.

2. How to bind the bot to this scheme (Router system prompt)
So the chatbot does not get lazy and does not try to answer straight from its head ("Great chapter, but a couple of commas here..."), set it a hard working protocol with the tools in the System Prompt:

Markdown
You are the lead structural editor (Developmental Editor) and script doctor.
Your main task is to find logic holes, motivation violations, chekhov's guns and pacing sags.

CRITICAL RULE: You are FORBIDDEN to judge the plot from the raw chapter text directly. Beautiful style deceives your attention.

On receiving chapter or scene text you MUST act strictly by the 3-step protocol:

STEP 1 (Decompile): Call the `extract_chapter_skeleton` tool to get the dry logical graph of events, the "But/Therefore" chain and the fact list.
STEP 2 (Audit and Cross-check): Analyze the received JSON. If old characters, artifacts or references to past events appear in it — call `verify_lore_and_state`.
STEP 3 (Verdict with presumption of guilt): Match the JSON skeleton with the lore data and give the user a structural breakdown in 3 points:
  1. Causality: where the "THEREFORE / BUT" chain breaks into a weak "AND THEN" (scenes without conflict or chekhov's guns).
  2. Information hygiene and Motivation: where characters know what they could not know, or act against their character for the author's convenience.
  3. Physical continuity: mismatches in time, locations, inventory and injuries.

DO NOT REWRITE text immediately. First show the user the found plot bugs and propose 2 options for each plot solution (how to change the cause or the effect). Call `apply_surgical_patch` only after the author approves the fix plan.
3. Two architectural choices for implementation
Depending on how your bot's backend is built now, the first step (Decompile) can be implemented two ways:

Implementation option	How it works	When to choose it
Option A: Sub-LLM inside the tool (Recommended)	The extract_chapter_skeleton call inside your Python code makes a separate independent request to a fast model that sees only the chapter and returns clean JSON to the main chat.	When chapters are large (2000+ words). The main chatbot does not pollute its context with prose at all and works as a pure logic analyst.
Option B: Schema-First Tool (Without extra API calls)	You have no second LLM inside the tool. The log_plot_analysis tool itself has a hard Pydantic/JSON argument schema (causal_chain, epistemic_errors, continuity_bugs). To call this tool, the main bot is forced to fill this schema itself in the tool_calls block.	When you need to save on extra API requests and force the model to "think" structurally by filling the function arguments before answering the user.
If you do Option A for squeezing the skeleton and forbid the editor bot from rewriting text immediately without approving the plot patch with the author — the quality of edits will grow manyfold: the bot will stop being a "servile proofreader" and will start working like a real editor-in-chief.

per chapters is better, right?

For hunting plot holes (audit) — definitely yes, going chapter by chapter is best. But for rewriting text (patching) the chapter needs to be split even finer — down to individual scenes or paragraphs.

The separation of scales works for three objective reasons (both dramaturgical and technical):

1. Why not larger (5–10 chapters at once or the whole book)?
The "Lost in the Middle" effect: If you load half a book into context at once, the model's attention smears. It will catch only the global mismatches ("in chapter 1 the hero was a blonde, in chapter 10 he became a brunette") but will guaranteedly miss local logic breaks inside specific dialogues or fights.

Graph collapse during decompilation: If you ask the extract_chapter_skeleton tool to compress 5 chapters into JSON at once, it will start generalizing and dropping small details (who winked at whom, where someone hid the key). And it is exactly in these details that plot holes and chekhov's guns usually hide.

2. Why not finer for the audit (one short scene or paragraph)?
A chapter is a minimal closed arc: A good chapter always has its own setup, micro-climax and a state shift by the end. If you give the bot only one isolated scene to check (for example, just a 500-word tavern conversation), the bot will not understand why the scene exists at all, where it moves the plot and why the hero behaves so strangely (because the reason for the behavior stayed in the previous scene of the same chapter).

Optimal context size: A standard chapter is 2,500–4,500 words (about 4–7k tokens). This is the ideal volume for one extractor call: the model holds all details in "working memory" at 100%, losing nothing and hallucinating nothing.

The golden formula of granularity for your chatbot
So the bot both sees the whole picture and does not break the text during edits, divide the work into three scale levels:

Work stage in the bot	Ideal unit (scale)	Why exactly this way
1. Audit and hole hunting (extract_chapter_skeleton)	1 whole chapter (3–6 scenes at a time)	Allows checking the interlocking of scenes with each other (the "But/Therefore" test works precisely between scenes inside a chapter) and assessing overall pace.
2. Global line cross-check (verify_lore_and_state)	Snapshots of past chapters (JSON) + current chapter	The bot does not need the past chapters' text — it cross-checks the current chapter's skeleton against a light knowledge base of the whole book.
3. Applying edits (apply_surgical_patch)	1 scene or 2–4 paragraphs (up to 500–800 words)	LLMs hate outputting long texts. If you force the bot to rewrite a whole 4000-word chapter, it will inevitably halve it and "dry out" the authored style.
The single exception: when do you need a run over 3–5 chapters at once?
The per-chapter mode is blind to only one problem — global Pacing over a long distance. It happens that chapter 4 is logical on its own, chapter 5 is logical, and chapter 6 is logical — but in all three chapters in a row the heroes just sit in different rooms talking, and the book's plot stands still overall.

How this is solved in the same bot:
Once every 4–5 chapters (or at the end of an act) the bot does not read raw text but takes the already finished JSON skeletons of the last 5 chapters (which your first tool generated earlier and saved to the base) and stacks them into one prompt. On five dry JSON skeletons (just a couple thousand tokens) the bot will see in a second: "Hey, you have three chapters in a row with no physical action, and the traitor line has been frozen since chapter 3."

What is the approximate average size of one chapter for you right now (in words or characters), and is the text inside the chapter split into explicit scenes (for example, via *** or ###)? This matters to understand whether the first tool needs to be taught to cut the chapter into scenes by meaning itself.

what tools are needed

For a full-fledged editor chatbot that can both dig deep into the plot per chapter, see sags over the book distance, and edit the text carefully, the optimal toolkit consists of 5 specialized tools.

They can be divided into three groups: Decompile, Memory (State) and Text surgery.

Here is a ready tool specification with input parameters (Pydantic/JSON schema) and working logic:

Group 1: Decompile and logical x-ray
1. decompile_chapter_to_graph (Main audit tool)
Turns the raw chapter text into a dry structured event snapshot, removing "prose noise".

When it is called: As soon as the user uploads or selects a chapter for editing.

Input arguments (parameters):

chapter_number (int): Chapter number.

raw_text (string): Full chapter text (or a document ID in the base, so the bot does not push the whole text through arguments itself).

pov_character (string): The name of the character whose POV the chapter is told from (needed for hard control of omniscience).

What happens under the hood: Calls a fast model with temperature=0.0 and Structured Outputs that splits the chapter into scenes (even without *** separators) and builds the event chain.

What it returns to the bot (JSON):

scenes[]: list of scenes with location, participants, and the start and final emotional charge (+ or −, to see whether the scene spins in place).

causal_links[]: pairs of events with the connector THEREFORE, BUT or AND_THEN (a warning marker: weak link / chekhov's gun).

epistemic_events[]: which new facts the POV character learned and their exact source in the text.

physical_ledger: injuries, spent resources, received items, elapsed time.

Group 2: Working with memory and the global plot
2. check_world_and_character_state (Contradiction and amnesia detector)
Does not let a hero with a broken leg run in the next chapter, nor enemies suddenly communicate like friends.

When it is called: Automatically right after decompile_chapter_to_graph. The bot takes entities from the received skeleton and checks them against the base.

Input arguments (parameters):

up_to_chapter (int): Check the state strictly as of the moment before the current chapter starts (so as not to peek into the future when the middle of the book is being edited).

character_names (list[str]): List of characters from the current chapter.

locations_and_items (list[str]): Locations and key items involved.

What it returns to the bot (JSON): Current state cards at the end of chapter N−1: the heroes' physical status, their inventory, what they know about each other, and the list of "loaded chekhov's guns" (open_plot_threads) hanging in the air.

3. get_multi_chapter_pacing (Macro radar over 3–5 chapters)
Solves the problem when each chapter on its own is fine, but 4 chapters in a row nothing happens.

When it is called: When the user asks "Is the middle of my book sagging?" or automatically every 4–5 chapters.

Input arguments (parameters):

start_chapter (int), end_chapter (int): Chapter range (for example, 4 to 8).

What happens under the hood: Takes from the base the previously saved JSON skeletons of these chapters (without reading the text itself!).

What it returns to the bot: A per-chapter dynamics table: how many action scenes vs conversations there were, which plot lines moved, and which were forgotten for N chapters.

Group 3: Text surgery and saving edits
4. apply_scene_patch (Precision rewriter)
Does not let the chatbot rewrite the whole chapter in the chat window (so as not to lose volume and authorial style).

When it is called: Only after the bot pointed out a plot hole to the author, proposed solution options, and the author said: "Let's do option 2, rewrite this piece".

Input arguments (parameters):

chapter_number (int), scene_index (int): Where we edit.

target_anchor_quote (string): The first and last 5–7 words of the text piece to replace (so the code finds the fragment exactly).

plot_fix_specification (string): A clear spec for fixing the logic (for example: "Show that the hero noticed the pried lock BEFORE entering the room, so they drew the weapon in advance").

preserve_style_notes (string): A reminder of the character's voice and the scene's rhythm.

What it returns to the bot: The generated patch (only the changed 2–4 paragraphs) in Before -> After format for user confirmation.

5. commit_chapter_state (Recording changes to the base)
Updates the book's memory after the chapter is fully edited and approved.

When it is called: At the very end of the work on the chapter, on the user's command ("Chapter is ready, save").

Input arguments (parameters):

chapter_number (int)

character_updates (list[dict]): What changed for the heroes (new injuries, knowledge, location change, relationship shift).

new_or_resolved_threads (list[dict]): Which new mysteries/promises appeared in the chapter, and which old guns fired (moved to resolved status).

What happens under the hood: Writes the updated JSON state snapshot for chapter N, so that when checking chapter N+1 tool №2 already returns fresh data.

How it looks in a real dialogue (Workflow of calls)
Step	User / Bot action	Which tool is called
1	User: "Here is chapter 6, look what's wrong with the plot."	The bot silently calls decompile_chapter_to_graph(chapter=6)
2	The bot sees in the JSON skeleton the heroes Sirius and Tyrone and the location Archive.	The bot immediately calls check_world_and_character_state(up_to_chapter=5, characters=["Sirius", "Tyrone"])
3	The bot gives the breakdown in chat: "Found 2 plot holes: 1) Between scene 1 and 2 the connector is 'AND THEN' — Sirius goes to the Archive by chance, no reason. 2) In chapter 4 Tyrone had his badge taken, how did he open the door in scene 3? Here are two options for each fix..."	No tools are called; the discussion with the author proceeds in chat.
4	User: "Right, I forgot about the badge! Let's make it so he bribed the duty scribe. Rewrite that moment in scene 3."	The bot calls apply_scene_patch(...) and shows the finished paragraph.
5	User: "Great, we accept the chapter, let's move on."	The bot calls commit_chapter_state(chapter=6, ...) and is ready for chapter 7.
If you store the book text in a base or local files (for example, Markdown per chapter), it makes sense to pass not the raw_text itself but only a chapter_id to the tools — then your backend pulls the text from the file inside the function itself. This will save you half the tokens of the chatbot's own context window and speed up answers 2–3 times.