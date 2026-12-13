import { SAMPLE_RESUME_STATE } from '@/lib/defaultState';
import { validateAndMigrateResume } from '@/lib/schema';
import type { ResumeState } from '@/types/resume';

export const STORAGE_KEY = 'resumeforge:v1';

export interface LoadStateResult {
  state: ResumeState;
  fromStorage: boolean;
  error?: string;
}

export interface SaveStateResult {
  ok: boolean;
  error?: string;
}

export function loadState(): LoadStateResult {
  if (typeof window === 'undefined') {
    return { state: SAMPLE_RESUME_STATE, fromStorage: false };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: SAMPLE_RESUME_STATE, fromStorage: false };
    }

    const parsed: unknown = JSON.parse(raw);
    const validated = validateAndMigrateResume(parsed);
    if (!validated.ok) {
      return {
        state: SAMPLE_RESUME_STATE,
        fromStorage: false,
        error: validated.error,
      };
    }

    return { state: validated.data, fromStorage: true };
  } catch {
    return {
      state: SAMPLE_RESUME_STATE,
      fromStorage: false,
      error: 'Saved resume data was unreadable; loaded sample resume instead.',
    };
  }
}

export function saveState(state: ResumeState): SaveStateResult {
  if (typeof window === 'undefined') {
    return { ok: true };
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error && err.name === 'QuotaExceededError'
        ? 'Browser storage quota exceeded. Export JSON to avoid losing changes.'
        : 'Could not autosave to browser storage. Export JSON to keep a backup.';
    return { ok: false, error: message };
  }
}
