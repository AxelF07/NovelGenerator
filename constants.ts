export const GEMINI_MODEL_NAME = 'gemini-3.6-flash';

/**
 * The languages a book can be written in. The codes match the dc:language metadata
 * used when publishing, so the writing language and the publication metadata agree.
 */
export const BOOK_LANGUAGES: { code: string; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'ru', name: 'Russian' },
  { code: 'de', name: 'German' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'uk', name: 'Ukrainian' },
];
export const MIN_CHAPTERS = 3;
export const MAX_CHAPTERS = 30;