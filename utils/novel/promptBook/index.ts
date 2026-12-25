import {planningBrief,prepareWritingStyle} from './style';
import type { StorySettings } from '../../../types';
import type { ProjectInput } from '../v2/types';
import type { ProjectStore } from '../v2/store';
import type { NovelLLM } from '../v2/llm';
import { parseObject } from '../v2/llm';

export interface BookBlueprint {
  title: string;
  overview: string;
  centralConflict: string;
  ending: string;
  additions: string[];
  characters: { id: string; name: string; motivation: string; voice: string; initialKnowledge?: string[] }[];
  facts: { id: string; description: string; introducedIn: number }[];
  chapters: {
    chapter: number; title: string; goal: string; conflict: string;
    startingSituation: string; outcome: string; handoff: string;
    dependsOn: number[]; reveals: string[];
  }[];
}
export interface ChapterBrief {
  chapter: number;
  dramaticTask: string;
  initialState: string;
  interests: string;
  causalRoute: string[];
  ending: string;
  freedom: string;
}
export interface ChapterPrompt {
  chapter: number; title: string; system: string; prompt: string;
  sourceRevision: number; edited?: boolean;
}
export interface PromptBook {
  version: 1;
  brief: { input: ProjectInput; settings: StorySettings };
  phase: 'blueprint' | 'prompts' | 'ready';
  revision: number;
  blueprint?: BookBlueprint;
  prompts: ChapterPrompt[];
  workspaceStage?: import('./editing').PromptWorkspaceStage;
  storyEdits?: import('./editing').StoryEditRevision[];
  style?: import('./style').WritingStyleProfile;
  story?: import('./actions').PromptStory;
  storyHistory?: import('./actions').PromptStory[];
  fixes?: import('./actions').PromptFix[];
  reviews?: import('./review').PromptReview[];
  updatedAt: string;
}
const BATCH = 4;
const object = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v: unknown): v is string => typeof v === 'string' && !!v.trim();
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(text);
const requireValid = (condition: unknown, reason: string) => { if (!condition) throw new Error(`Outline not saved: ${reason}`); };

export function validateBlueprint(raw: unknown, count: number): asserts raw is BookBlueprint {
  requireValid(object(raw), 'expected an outline object.');
  const p = raw as BookBlueprint;
  for (const key of ['title', 'overview', 'centralConflict', 'ending'] as const) requireValid(text(p[key]), `missing field ${key}.`);
  requireValid(strings(p.additions), 'model additions must be a separate list.');
  requireValid(Array.isArray(p.characters) && p.characters.length > 0, 'no characters provided.');
  const people = new Set<string>();
  for (const c of p.characters) {
    requireValid(object(c) && ['id','name','motivation','voice'].every(k => text((c as any)[k])), 'incomplete character profile.');
    requireValid(c.initialKnowledge === undefined || strings(c.initialKnowledge), 'initial character knowledge must be a list.');
    requireValid(!people.has(c.id), 'duplicate character ID.'); people.add(c.id);
  }
  requireValid(Array.isArray(p.facts), 'missing revelation list.');
  const facts = new Map<string, number>();
  for (const f of p.facts) {
    requireValid(object(f) && text(f.id) && text(f.description) && Number.isInteger(f.introducedIn) && f.introducedIn >= 1 && f.introducedIn <= count, 'invalid revelation chapter.');
    requireValid(!facts.has(f.id), 'duplicate fact ID.'); facts.set(f.id, f.introducedIn);
  }
  requireValid(Array.isArray(p.chapters) && p.chapters.length === count, `expected ${count} chapters.`);
  p.chapters.forEach((c, i) => {
    requireValid(object(c) && c.chapter === i + 1, 'chapters must be sequential with no gaps or duplicates.');
    for (const k of ['title','goal','conflict','startingSituation','outcome','handoff']) requireValid(text((c as any)[k]), `incomplete chapter ${i + 1}: ${k}.`);
    requireValid(Array.isArray(c.dependsOn) && new Set(c.dependsOn).size === c.dependsOn.length && c.dependsOn.every(n => Number.isInteger(n) && n >= 1 && n < c.chapter), `chapter ${i + 1} references future events.`);
    requireValid(strings(c.reveals) && new Set(c.reveals).size === c.reveals.length && c.reveals.every(id => facts.get(id) === c.chapter), `invalid revelations in chapter ${i + 1}.`);
  });
  for (const [id, chapter] of facts) requireValid(p.chapters[chapter - 1].reveals.includes(id), `fact ${id} is not assigned to its chapter.`);
}
export function validateBriefs(raw: unknown, chapters: number[]): asserts raw is ChapterBrief[] {
  requireValid(Array.isArray(raw) && raw.length === chapters.length, 'the model returned an incomplete batch.');
  (raw as ChapterBrief[]).forEach((b, i) => {
    requireValid(object(b) && b.chapter === chapters[i], 'incorrect prompt order.');
    for (const k of ['dramaticTask','initialState','interests','ending','freedom']) requireValid(text((b as any)[k]), `incomplete brief for chapter ${b.chapter}.`);
    requireValid(strings(b.causalRoute) && b.causalRoute.length >= 2, `missing causal route for chapter ${b.chapter}.`);
  });
}
const PLANNER = 'You are the book planner. Create a coherent authorial conception, not prose and not an editorial report. The author\'s explicit requirements are binding. Mark your own additions separately. Write the content in the language of the original brief. Return only the JSON of the requested structure.';
export function blueprintRequest(state: PromptBook): string {
  return `Design the whole book from the complete authorial brief below. Lose no field of the form. Keep the author's title when one is given. Work out real motives for joint actions, resistance, changes of tactic, preparation and consequences. Each chapter changes the situation and makes the next one necessary. Do not repeat one choice in several chapters. Separate what is revealed to the reader from what a character learns. A character remembers their own deliberate actions, signatures and agreements from before the book began; do not invent artificial amnesia for the sake of a secret. Give each character's initialKnowledge. Characters receive new information through actions; future discoveries are not their starting knowledge. Do not impose three scenes, traumas or prop lists unless the story needs them.\nAUTHORIAL BRIEF (unchangeable source data):\n${JSON.stringify(planningBrief(state))}\nReturn {"title":"title","overview":"coherent conception","centralConflict":"conflict","ending":"resolution","additions":["only your own substantial additions"],"characters":[{"id":"P1","name":"name","motivation":"goal and price","voice":"speech traits","initialKnowledge":["what the character already knows before the book begins"]}],"facts":[{"id":"F1","description":"important revealed information","introducedIn":1}],"chapters":[{"chapter":1,"title":"title","goal":"the hero's task","conflict":"resistance","startingSituation":"opening situation","outcome":"what has changed irreversibly","handoff":"why the next chapter is needed; for the last one, the closure","dependsOn":[],"reveals":["F1"]}]}\nExactly ${state.brief.input.chapter_count} chapters in order. dependsOn — only numbers of preceding chapters. Assign each fact to exactly the chapter in which it is revealed. Empty lists are allowed; unfilled substantive fields are not.`;
}
export function chapterRequest(state: PromptBook, chapters: number[]): string {
  return `Write the writer's assignments for chapters ${chapters.join(', ')} from one coherent plan of the WHOLE book. Do not write prose. Keep the events, dependencies and reveal moments of the plan. The situation and knowledge at the start of a chapter follow from the results of previous chapters; for now this is a planned state, not a proven fact from future prose. Each assignment has one dramatic change of its own; do not replay the resolutions of preceding chapters. Set a causal route, a clash of interests, a failing tactic and a choice, leaving the lines, rhythm and concrete embodiment to the writer. Fix props and their limits only when they affect the action. Future discoveries must not pass for what the heroes already know. Knowledge of one's own past actions from initialKnowledge is not a new discovery; do not turn it into amnesia. Distinguish explicitly between information given to the reader and discoveries of the heroes.\nORIGINAL BRIEF:\n${JSON.stringify(planningBrief(state))}\nWHOLE PLAN, revision ${state.revision}:\n${JSON.stringify(state.blueprint)}\nALREADY WRITTEN ASSIGNMENTS OF THIS REVISION:\n${JSON.stringify(state.prompts.filter(p => p.sourceRevision === state.revision).slice(-2).map(p => ({chapter:p.chapter,prompt:p.prompt})))}\nReturn {"chapters":[{"chapter":${chapters[0]},"dramaticTask":"the hero's task and change","initialState":"place, time, participants, important limits and available knowledge","interests":"who wants what and why it depends on others","causalRoute":["event with cause and consequence","next event"],"ending":"concrete last action; how the next chapter continues without an extra epilogue","freedom":"what the writer invents alone"}]}. Return only chapters ${chapters.join(', ')} in the given order. Each assignment must be complete, with no 'see previous chapter' in place of content.`;
}
export function renderChapterPrompt(state: PromptBook, brief: ChapterBrief): ChapterPrompt {
  const input = state.brief.input, plan = state.blueprint!;
  const card = plan.chapters[brief.chapter - 1];
  const system = `You write one complete chapter of the book. Follow the authorial brief: ${input.author_requirements}. Genre: ${input.genre}. Language: the language of the authorial conception. The plan and the requirements are the author's knowledge; characters receive new information through shown events and remember their own past actions. Return only the literary text, without analysis or report.`;
  const prompt = `Write chapter ${card.chapter} «${card.title}» of the book «${plan.title}» in one pass, approximately ${Math.round(input.target_total_words / input.chapter_count)} words.\n\nAUTHOR'S ORIGINAL REQUIREMENTS\n${JSON.stringify(planningBrief(state))}\n\nDRAMATIC TASK\n${brief.dramaticTask}\n\nOPENING SITUATION\n${brief.initialState}\n\nINTERESTS AND RESISTANCE\n${brief.interests}\n\nCAUSAL ROUTE\n${brief.causalRoute.map(s => `— ${s}`).join('\n')}\n\nREVELATIONS FOR THE READER IN THIS CHAPTER (what is new for the hero is learned through action; the hero's own past actions are already remembered)\n${plan.facts.filter(f => f.introducedIn === card.chapter).map(f => f.description).join('\n') || 'No separate mandatory revelations are assigned.'}\n\nENDING\n${brief.ending}\n\nWRITER'S FREEDOM\n${brief.freedom}\nDevelop resistance and decisions, not a re-explanation of what is already understood.\n\nCONTINUITY\n${card.chapter === 1 ? 'Beginning of the book. There is no previous prose.' : 'Before writing, the actual text or the current state after the previous chapter must be added here. If it differs from the planned opening, do not rewrite the past and do not pass an unfulfilled event off as fact.'}\nPlanned result of the chapter: ${card.outcome}\nLink to the continuation: ${card.handoff}`;
  return { chapter:card.chapter, title:card.title, system, prompt, sourceRevision:state.revision };
}
/** Replace the project's setup from the 0. Setup stage. Any change bumps the revision, so the
 * outline and every chapter prompt become outdated and are regenerated from the new brief;
 * manual prompt edits are replaced. A smaller chapter count also drops the prompts and the
 * written chapters beyond it, so stage 2. Story stays consistent with the new count. */
export function reconfigurePromptBook(store: ProjectStore, input: ProjectInput, settings: StorySettings): PromptBook {
 const author = store.loadAuthor();
 const state = author?.promptPlanning;
 if (!state) throw new Error('Prompt project not found.');
 const countChanged = input.chapter_count !== state.brief.input.chapter_count;
 const changed = JSON.stringify(input) !== JSON.stringify(state.brief.input) || JSON.stringify(settings) !== JSON.stringify(state.brief.settings);
 if (!changed) { state.workspaceStage = 'prompts'; savePromptBook(store, state); return state; }
 store.saveInput(input);
 state.brief = { input: structuredClone(input), settings: structuredClone(settings) };
 state.revision++;
 // The outline was planned from the old brief; replan it together with every prompt.
 state.blueprint = undefined;
 state.phase = 'blueprint';
 if (countChanged) {
  state.prompts = state.prompts.filter(p => p.chapter <= input.chapter_count);
  if (state.story) state.story = { ...state.story, chapters: state.story.chapters.filter(c => c.chapter <= input.chapter_count) };
  state.storyEdits = undefined;
 }
 state.workspaceStage = 'prompts';
 savePromptBook(store, state);
 const draft = store.loadAuthor();
 if (draft) store.saveAuthor({ ...draft, input_key: JSON.stringify(state.brief) });
 return state;
}
export function initializePromptBook(input: ProjectInput, settings: StorySettings, store: ProjectStore): PromptBook {
  const state: PromptBook = {version:1, brief:{input:structuredClone(input),settings:structuredClone(settings)}, phase:'blueprint',revision:1,prompts:[],updatedAt:new Date().toISOString()};
  store.saveInput(input);
  store.saveAuthor({version:1,input_key:JSON.stringify(state.brief),clock:'',plan:'',chapters:[],waiting:'',noticed:[],completed:false,promptPlanning:state});
  return state;
}
export function savePromptBook(store: ProjectStore, state: PromptBook): void {
  const author = store.loadAuthor();
  if (!author?.promptPlanning) throw new Error('Prompt project not found.');
  state.updatedAt = new Date().toISOString();
  store.saveAuthor({...author,title:state.blueprint?.title,plan:state.blueprint?.overview || '',completed:state.phase==='ready',promptPlanning:state});
}
export function editBlueprint(store: ProjectStore, blueprint: BookBlueprint): PromptBook {
  const state = store.loadAuthor()?.promptPlanning;
  if (!state) throw new Error('Prompt project not found.');
  validateBlueprint(blueprint,state.brief.input.chapter_count);
  if (state.brief.input.title?.trim() && blueprint.title !== state.brief.input.title.trim()) throw new Error('The title is specified in project settings. Change it there.');
  state.blueprint = structuredClone(blueprint); state.revision++; state.phase='prompts';
  savePromptBook(store,state); return state;
}
export function editChapterPrompt(store: ProjectStore, chapter: number, system: string, prompt: string): PromptBook {
  const state = store.loadAuthor()?.promptPlanning;
  const at = state?.prompts.findIndex(p => p.chapter === chapter) ?? -1;
  if (!state || at < 0 || !text(system) || !text(prompt)) throw new Error('Empty or unknown prompt.');
  if (state.prompts[at].sourceRevision !== state.revision) throw new Error('Regenerate prompts from the current outline first.');
  state.prompts[at] = {...state.prompts[at],system,prompt,edited:true}; savePromptBook(store,state); return state;
}
export async function generatePromptBook(store: ProjectStore, llm: NovelLLM, active: () => void = () => {}): Promise<PromptBook> {
  let state = await prepareWritingStyle(store,llm,active);
  if (!state) throw new Error('Prompt project not found.');
  const persist = () => {active(); savePromptBook(store,state!);};
  active();
  if (!state.blueprint) {
    store.log('prompt-blueprint','Planning the whole book');
    const raw = await llm(blueprintRequest(state),PLANNER,{stage:'prompt-blueprint',route:'writer',temperature:0.5,json:true,maxTokens:Math.min(32000,4000+state.brief.input.chapter_count*500),deliberate:true});
    active(); const plan = parseObject(raw);
    validateBlueprint(plan,state.brief.input.chapter_count);
    if (state.brief.input.title?.trim()) plan.title = state.brief.input.title.trim();
    state.blueprint = plan; state.phase='prompts'; persist(); store.checkpoint('Book plan saved');
  } else validateBlueprint(state.blueprint,state.brief.input.chapter_count);
  const pending = state.blueprint.chapters.filter(c => !state!.prompts.some(p => p.chapter===c.chapter && p.sourceRevision===state!.revision));
  for (let i=0;i<pending.length;i+=BATCH) {
    const chapters = pending.slice(i,i+BATCH).map(c => c.chapter);
    store.log('prompt-chapters',`Chapter prompts ${chapters.join(', ')}`);
    const raw = await llm(chapterRequest(state,chapters),PLANNER,{stage:'prompt-chapters',route:'writer',temperature:0.5,json:true,maxTokens:20000,deliberate:true});
    active(); const briefs = parseObject(raw).chapters; validateBriefs(briefs,chapters);
    const prompts = briefs.map(b => renderChapterPrompt(state!,b));
    state.prompts = [...state.prompts.filter(p => !chapters.includes(p.chapter)),...prompts].sort((a,b)=>a.chapter-b.chapter);
    persist(); store.checkpoint(`Chapter prompts ${chapters.join(', ')} saved`);
  }
  state.phase='ready'; persist(); store.log('prompt-ready',`${state.prompts.length} prompts ready. No prose generated.`);
  return state;
}
