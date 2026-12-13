import { validateAndMigrateResume } from '@/lib/schema';
import type { ResumeState } from '@/types/resume';

function slugifyName(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'untitled';
}

function formatYyyyMmDd(date: Date = new Date()): string {
  const yyyy = String(date.getFullYear());
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

export function buildExportFilename(fullName: string): string {
  return `resumeforge-${slugifyName(fullName)}-${formatYyyyMmDd()}.json`;
}

export function exportResumeJson(state: ResumeState): string {
  const filename = buildExportFilename(state.profile.fullName);
  const json = JSON.stringify(state, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

  return filename;
}

export type ImportResult =
  | { ok: true; data: ResumeState }
  | { ok: false; error: string };

export function importResumeJson(file: File): Promise<ImportResult> {
  return new Promise((resolve) => {
    if (file.size > 2 * 1024 * 1024) {
      resolve({ ok: false, error: 'File is too large (max 2 MB).' });
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const text = typeof reader.result === 'string' ? reader.result : '';
        if (!text.trim()) {
          resolve({ ok: false, error: 'Selected file is empty.' });
          return;
        }
        const parsed: unknown = JSON.parse(text);
        const validated = validateAndMigrateResume(parsed);
        resolve(validated);
      } catch {
        resolve({ ok: false, error: 'Malformed JSON file. Please select a valid ResumeForge export.' });
      }
    };

    reader.onerror = () => {
      resolve({ ok: false, error: 'Could not read the selected file.' });
    };

    reader.readAsText(file);
  });
}
