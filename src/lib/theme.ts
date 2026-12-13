import type { CSSProperties } from 'react';
import type { ThemeColor } from '@/types/resume';

export interface ThemeMeta {
  id: ThemeColor;
  label: string;
  accent: string;
  soft: string;
  ink: string;
}

export const THEME_OPTIONS: ThemeMeta[] = [
  { id: 'indigo', label: 'Indigo', accent: '#4f46e5', soft: '#eef2ff', ink: '#3730a3' },
  { id: 'teal', label: 'Teal', accent: '#0d9488', soft: '#f0fdfa', ink: '#115e59' },
  { id: 'rose', label: 'Rose', accent: '#e11d48', soft: '#fff1f2', ink: '#9f1239' },
  { id: 'slate', label: 'Slate', accent: '#334155', soft: '#f1f5f9', ink: '#1e293b' },
  { id: 'amber', label: 'Amber', accent: '#b45309', soft: '#fffbeb', ink: '#78350f' },
  { id: 'emerald', label: 'Emerald', accent: '#059669', soft: '#ecfdf5', ink: '#065f46' },
];

export const VALID_THEMES = new Set<ThemeColor>(THEME_OPTIONS.map((t) => t.id));

export function getThemeMeta(color: ThemeColor): ThemeMeta {
  return THEME_OPTIONS.find((item) => item.id === color) ?? THEME_OPTIONS[0]!;
}

export function getThemeCssVars(color: ThemeColor): CSSProperties {
  const meta = getThemeMeta(color);
  return {
    ['--accent' as string]: meta.accent,
    ['--accent-soft' as string]: meta.soft,
    ['--accent-ink' as string]: meta.ink,
  };
}
