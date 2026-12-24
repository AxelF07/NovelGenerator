import React, { useState } from 'react';
import UserInput from './UserInput';
import { buildProjectInput } from '../utils/generationSettings';
import type { StorySettings } from '../types';
import type { ProjectInput } from '../utils/novel/v2/types';
import type { PromptBook } from '../utils/novel/promptBook';

interface PromptSetupStageProps {
  /** The open book; its brief pre-fills the form. */
  book: PromptBook;
  busy: boolean;
  /** Saves the new brief (bumps the revision, marks prompts outdated) and returns to the Prompts stage. */
  onApply: (input: ProjectInput, settings: StorySettings) => Promise<void>;
}

/** Human-readable diff between the saved setup and the edited one, used for the confirmation. */
function setupChanges(book: PromptBook, next: ProjectInput, settings: StorySettings): string[] {
  const changes: string[] = [];
  const oldInput = book.brief.input, oldSettings = book.brief.settings;
  if ((next.title || '') !== (oldInput.title || '')) changes.push(`Title: ${oldInput.title || '(none)'} → ${next.title || '(none)'}`);
  if (next.premise !== oldInput.premise) changes.push('Story premise rewritten.');
  if (next.genre !== oldInput.genre) changes.push(`Genre: ${oldInput.genre} → ${next.genre}`);
  if (next.chapter_count !== oldInput.chapter_count) changes.push(`Chapters: ${oldInput.chapter_count} → ${next.chapter_count}`);
  if (next.target_total_words !== oldInput.target_total_words) changes.push(`Words per chapter: ${Math.round(oldInput.target_total_words / oldInput.chapter_count)} → ${Math.round(next.target_total_words / next.chapter_count)}`);
  if ((settings.narrativeVoice || 'third-limited') !== (oldSettings.narrativeVoice || 'third-limited')) changes.push('Point of view changed.');
  if ((settings.tense || 'past') !== (oldSettings.tense || 'past')) changes.push('Grammatical tense changed.');
  if ((settings.language || 'en') !== (oldSettings.language || 'en')) changes.push('Writing language changed.');
  if ((settings.styleInstructions || '') !== (oldSettings.styleInstructions || '')) changes.push('Writing style instructions changed.');
  if ((settings.proseSamples || '') !== (oldSettings.proseSamples || '')) changes.push('Prose samples changed.');
  if (next.author_requirements !== oldInput.author_requirements) changes.push('Author requirements updated.');
  return changes;
}

/**
 * The 0. Setup stage: the creation form, re-opened for an existing book and pre-filled
 * from its saved brief. Applying a change bumps the project revision — the outline and
 * every chapter prompt are replanned and regenerated, manual prompt edits are replaced —
 * so the change is confirmed first, and a smaller chapter count cleans up the prompts
 * and written chapters beyond it.
 */
export function PromptSetupStage({ book, busy, onApply }: PromptSetupStageProps) {
  const input = book.brief.input, settings = book.brief.settings;
  const [bookTitle, setBookTitle] = useState(input.title || '');
  const [storyPremise, setStoryPremise] = useState(input.premise);
  const [numChapters, setNumChapters] = useState(input.chapter_count);
  const [genre, setGenre] = useState(input.genre);
  const [storySettings, setStorySettings] = useState<StorySettings>(settings);
  const [message, setMessage] = useState('');
  const apply = async () => {
    const nextSettings: StorySettings = { ...storySettings, genre };
    let next: ProjectInput;
    try { next = { ...buildProjectInput(storyPremise, numChapters, nextSettings, bookTitle.trim() || undefined), generation_mode: 'prompts' }; }
    catch (e) { setMessage(e instanceof Error ? e.message : String(e)); return; }
    const changes = setupChanges(book, next, nextSettings);
    if (!changes.length) { setMessage('Nothing changed — the current setup is kept.'); onApply(next, nextSettings); return; }
    const countNote = next.chapter_count !== input.chapter_count
      ? `The chapter count changes: prompts and written chapters beyond chapter ${input.chapter_count} are discarded.`
      : 'The outline is replanned and every chapter prompt is regenerated from the new setup; manual prompt edits are replaced.';
    const ok = typeof window !== 'undefined' && typeof window.confirm === 'function'
      ? window.confirm(`Apply the new setup?\n\n- ${changes.join('\n- ')}\n\n${countNote}\n\nA written draft stays in the project but becomes outdated until the story is regenerated.`)
      : true;
    if (!ok) { setMessage('Changes not applied.'); return; }
    try { await onApply(next, nextSettings); }
    catch (e) { setMessage(e instanceof Error ? e.message : String(e)); }
  };
  return (
    <section aria-label="Project setup" className="space-y-3 text-left">
      <div className="rounded border border-zinc-800 bg-zinc-900/40 p-3 text-xs text-zinc-400">
        This book's setup, pre-filled from its saved brief. Saving marks the current outline and prompts as outdated: they are replanned and regenerated from the new setup, and manual prompt edits are replaced. A written draft stays available until the story is regenerated.
      </div>
      {message && <p role="status" className="text-sm text-amber-200">{message}</p>}
      <div className="mx-auto w-full max-w-6xl">
        <UserInput
          planningOnly
          submitLabel="Save setup and mark prompts outdated"
          bookTitle={bookTitle} setBookTitle={setBookTitle}
          storyPremise={storyPremise} setStoryPremise={setStoryPremise}
          numChapters={numChapters} setNumChapters={setNumChapters}
          genre={genre} setGenre={setGenre}
          storySettings={storySettings} setStorySettings={setStorySettings}
          onSubmit={apply} isLoading={busy}
        />
      </div>
    </section>
  );
}