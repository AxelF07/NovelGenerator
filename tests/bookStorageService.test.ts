import { describe, expect, it, afterEach } from 'vitest';
import { mkdir, mkdtemp, readdir, readFile, rm, stat, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  bookFileName,
  bookFolderName,
  formatStamp,
  saveBookFile,
  saveProjectSnapshotToStorage,
  findLatestProjectSnapshot,
  listBooks,
  listRecoveryCopies,
  renameOldFile,
} from '../services/bookStorageService';

const snapshot = (title: string, premise = 'Путешественник во времени спасает мир.') => ({
  version: 1,
  exportedAt: new Date().toISOString(),
  files: {
    input: { title, premise, chapter_count: 2 },
    manuscript: [
      { chapter: 1, text: 'The first chapter began.' },
      { chapter: 2, text: 'The second chapter ended.' },
    ],
    final_report: { status: 'CLEAN' },
    author_draft: { promptPlanning: { blueprint: { title, overview: 'Book plan' } } },
  },
});

describe('bookStorageService', () => {
  let base: string | null = null;
  afterEach(async () => { if (base) await rm(base, { recursive: true, force: true }); base = null; });

  it('leaves the book untouched when it is saved back unchanged', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-books-'));
    const first = await saveProjectSnapshotToStorage(snapshot('Quiet House'), { customBase: base });
    const old = new Date(2026, 0, 1);
    await utimes(first.mainBackupPath, old, old);
    await saveProjectSnapshotToStorage({ ...snapshot('Quiet House'), exportedAt: new Date(Date.now() + 60_000).toISOString() }, { customBase: base });
    expect((await stat(first.mainBackupPath)).mtimeMs).toBe(old.getTime());
    expect((await listBooks(base))[0].updatedAt).toBe(old.getTime());
    const changed = snapshot('Quiet House');
    changed.files.manuscript[0].text = 'The first chapter rewritten.';
    await saveProjectSnapshotToStorage(changed, { customBase: base });
    expect((await stat(first.mainBackupPath)).mtimeMs).toBeGreaterThan(old.getTime());
  });

  it('names folders and files the way a person reads them', () => {
    expect(bookFolderName('Война и Мир: Том 1')).toBe('Война и Мир - Том 1');
    expect(bookFolderName('Shadows / Part 2?')).toBe('Shadows - Part 2');
    expect(bookFolderName('???')).toBe('Untitled');
    expect(bookFolderName('')).toBe('Untitled');
    const at = new Date(2026, 9, 17, 14, 49).getTime();
    expect(formatStamp(new Date(at))).toBe('2026-10-17 14.49');
    expect(bookFileName('draft', 'md', at)).toBe('draft 2026-10-17 14.49.md');
    expect(bookFileName('book plan', 'json', false)).toBe('book plan.json');
  });

  it('saves a file into its kind of subfolder and never replaces another of the same name', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    const first = await saveBookFile({ title: 'Chronicles of Solitude', category: 'manuscripts', label: 'book', content: '# One', ext: 'md', stamp: false, customBase: base });
    const second = await saveBookFile({ title: 'Chronicles of Solitude', category: 'manuscripts', label: 'book', content: '# Two', ext: 'md', stamp: false, customBase: base });
    expect(first.fullPath).toBe(path.join(base, 'Chronicles of Solitude', 'manuscripts', 'book.md'));
    expect(second.fileName).toBe('book (2).md');
    expect(await readFile(first.fullPath, 'utf8')).toBe('# One');
    expect(first.relativePath).toBe(path.join(path.basename(base), 'Chronicles of Solitude', 'manuscripts', 'book.md'));
  });

  it('puts the number of a second save before the extension, not inside the time', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    const at = new Date(2026, 9, 17, 15, 55).getTime();
    const save = (ext: string) => saveBookFile({ title: 'The Thursday Room', category: 'covers', label: 'cover eBook 1600x2560', content: 'x', ext, stamp: at, customBase: base! });
    await save('jpg');
    expect((await save('jpg')).fileName).toBe('cover eBook 1600x2560 2026-10-17 15.55 (2).jpg');
    expect((await save('jpg')).fileName).toBe('cover eBook 1600x2560 2026-10-17 15.55 (3).jpg');
    await save('project.json');
    expect((await save('project.json')).fileName).toBe('cover eBook 1600x2560 2026-10-17 15.55 (2).project.json');
  });

  it('replaces a file of the same name when asked, for files kept in step with one thing', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    const save = (content: string) => saveBookFile({ title: 'Island', category: 'covers', label: 'master 2026-10-17 15.40.07', content, ext: 'png', stamp: false, replace: true, customBase: base! });
    await save('first');
    const second = await save('enhanced');
    expect(await readdir(path.join(base, 'Island', 'covers'))).toEqual(['master 2026-10-17 15.40.07.png']);
    expect(await readFile(second.fullPath, 'utf8')).toBe('enhanced');
  });

  it('autosaves the project and its text into the book folder, and finds it again', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    await saveProjectSnapshotToStorage(snapshot('Timekeeper'), { customBase: base });
    const bookDir = path.join(base, 'Timekeeper');
    expect((await readdir(bookDir)).sort()).toEqual(['Timekeeper.md', 'Timekeeper.project.json', 'manuscripts', 'plan', 'reports']);
    expect(await readdir(path.join(bookDir, 'manuscripts'))).toEqual(['chapter 01.md', 'chapter 02.md']);
    expect(await readFile(path.join(bookDir, 'Timekeeper.md'), 'utf8')).toContain('## Chapter 2\n\nThe second chapter ended.');
    expect(await readdir(path.join(bookDir, 'reports'))).toEqual(['editorial report.json']);
    expect(await readdir(path.join(bookDir, 'plan'))).toEqual(['book plan.json']);
    expect((await findLatestProjectSnapshot(base))?.snapshot.files.input.title).toBe('Timekeeper');
  });

  it('writes the Prompt Book story with chapter titles when the manuscript is empty', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    const book = { version: 1, exportedAt: new Date().toISOString(), files: { input: null, manuscript: [], author_draft: { title: 'The Thursday Room', promptPlanning: { story: { chapters: [{ chapter: 1, title: 'No Names', text: 'Room 412 held the heat.' }] } } } } };
    await saveProjectSnapshotToStorage(book, { customBase: base });
    expect(await readdir(path.join(base, 'The Thursday Room', 'manuscripts'))).toEqual(['chapter 01 — No Names.md']);
    expect(await readFile(path.join(base, 'The Thursday Room', 'The Thursday Room.md'), 'utf8')).toContain('## Chapter 1: No Names');
  });

  it('keeps a copy before another book of the same title replaces the autosave', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    await saveProjectSnapshotToStorage(snapshot('Island', 'First version'), { customBase: base });
    await saveProjectSnapshotToStorage(snapshot('Island', 'First version'), { customBase: base });
    expect(await listRecoveryCopies(base)).toEqual([]);
    await saveProjectSnapshotToStorage(snapshot('Island', 'A wholly other book'), { customBase: base });
    const [copy] = await listRecoveryCopies(base);
    expect(path.basename(copy)).toMatch(/^before new book \d{4}-\d{2}-\d{2} \d{2}\.\d{2}\.project\.json$/);
    expect(JSON.parse(await readFile(copy, 'utf8')).files.input.premise).toBe('First version');
  });

  it('turns the earlier names into readable ones', () => {
    expect(renameOldFile('The_Thursday_Room_project_latest.project.json')).toBe('autosave before move.project.json');
    expect(renameOldFile('Master_и_Маргарита_manuscript_draft_2026-10-17_143005.epub')).toBe('draft 2026-10-17 14.30.epub');
    expect(renameOldFile('Book_chapter_03.md')).toBe('chapter 03.md');
    expect(renameOldFile('chapter 01 — No Names.md')).toBe('chapter 01 — No Names.md');
  });

  it('moves a book saved in the earlier layout into the new one', async () => {
    base = await mkdtemp(path.join(tmpdir(), 'novel-storage-'));
    await mkdir(path.join(base, 'The_Thursday_Room', 'manuscripts'), { recursive: true });
    await writeFile(path.join(base, 'The_Thursday_Room', 'manuscripts', 'The_Thursday_Room_manuscript_complete_print_2026-10-17_144958.md'), 'old');
    await mkdir(path.join(base, 'The_Thursday_Room', 'reports'));
    await saveBookFile({ title: 'The Thursday Room', category: 'covers', label: 'cover', content: 'x', ext: 'jpg', stamp: false, customBase: base });
    expect((await readdir(base))).toEqual(['The Thursday Room']);
    expect(await readdir(path.join(base, 'The Thursday Room', 'manuscripts'))).toEqual(['book for print 2026-10-17 14.49.md']);
    expect((await readdir(path.join(base, 'The Thursday Room'))).sort()).toEqual(['covers', 'manuscripts']);
  });
});
