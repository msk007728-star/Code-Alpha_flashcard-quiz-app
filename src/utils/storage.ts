import { createSampleFlashcards } from '../data/sampleFlashcards';
import type { Flashcard, ThemeMode } from '../types/flashcard';

const FLASHCARDS_STORAGE_KEY = 'codealpha_flashcards_v1';
const THEME_STORAGE_KEY = 'codealpha_theme_v1';

export function generateFlashcardId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `card-${crypto.randomUUID()}`;
  }
  return `card-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface RawFlashcardCandidate {
  id?: unknown;
  question?: unknown;
  answer?: unknown;
  topic?: unknown;
  studied?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

function isValidFlashcardInput(item: unknown): item is RawFlashcardCandidate {
  if (typeof item !== 'object' || item === null) {
    return false;
  }
  const record = item as RawFlashcardCandidate;
  return (
    typeof record.question === 'string' &&
    record.question.trim().length > 0 &&
    typeof record.answer === 'string' &&
    record.answer.trim().length > 0
  );
}

function sanitizeFlashcardRecord(record: RawFlashcardCandidate, fallbackId?: string): Flashcard {
  const now = new Date().toISOString();
  const id =
    typeof record.id === 'string' && record.id.trim().length > 0
      ? record.id.trim()
      : (fallbackId ?? generateFlashcardId());
  const topic =
    typeof record.topic === 'string' && record.topic.trim().length > 0
      ? record.topic.trim()
      : 'General';

  return {
    id,
    question: (record.question as string).trim(),
    answer: (record.answer as string).trim(),
    topic,
    studied: typeof record.studied === 'boolean' ? record.studied : false,
    createdAt: typeof record.createdAt === 'string' ? record.createdAt : now,
    updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : now,
  };
}

export function loadFlashcardsFromStorage(): Flashcard[] {
  try {
    const raw = window.localStorage.getItem(FLASHCARDS_STORAGE_KEY);
    if (raw === null) {
      const defaults = createSampleFlashcards();
      saveFlashcardsToStorage(defaults);
      return defaults;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const defaults = createSampleFlashcards();
      saveFlashcardsToStorage(defaults);
      return defaults;
    }

    const sanitized: Flashcard[] = parsed
      .filter((item): item is RawFlashcardCandidate => {
        if (!isValidFlashcardInput(item)) {
          return false;
        }
        return typeof item.id === 'string' && item.id.trim().length > 0;
      })
      .map((item) => sanitizeFlashcardRecord(item));

    const seenIds = new Set<string>();
    return sanitized.filter((card) => {
      if (seenIds.has(card.id)) {
        return false;
      }
      seenIds.add(card.id);
      return true;
    });
  } catch {
    const defaults = createSampleFlashcards();
    saveFlashcardsToStorage(defaults);
    return defaults;
  }
}

export function parseImportedFlashcards(rawJson: string): Flashcard[] {
  const parsed: unknown = JSON.parse(rawJson);
  if (!Array.isArray(parsed)) {
    throw new Error('Imported file must contain a JSON array of flashcards.');
  }

  const validRecords = parsed.filter(isValidFlashcardInput);
  if (validRecords.length === 0) {
    throw new Error('No valid flashcards with non-empty question and answer were found.');
  }

  return validRecords.map((item) => sanitizeFlashcardRecord(item, generateFlashcardId()));
}

export function saveFlashcardsToStorage(cards: Flashcard[]): boolean {
  try {
    window.localStorage.setItem(FLASHCARDS_STORAGE_KEY, JSON.stringify(cards));
    return true;
  } catch {
    return false;
  }
}

export function loadThemeFromStorage(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveThemeToStorage(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors in restricted contexts
  }
}
