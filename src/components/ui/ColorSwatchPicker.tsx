'use client';

import React from 'react';
import { clsx } from 'clsx';
import { THEME_OPTIONS } from '@/lib/theme';
import type { ThemeColor } from '@/types/resume';

export interface ColorSwatchPickerProps {
  value: ThemeColor;
  onChange: (color: ThemeColor) => void;
  compact?: boolean;
}

export function ColorSwatchPicker({ value, onChange, compact = false }: ColorSwatchPickerProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Resume accent color"
      className="flex items-center gap-1.5"
    >
      {THEME_OPTIONS.map((theme) => {
        const selected = theme.id === value;
        return (
          <button
            key={theme.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${theme.label} theme`}
            title={`${theme.label} accent`}
            onClick={() => onChange(theme.id)}
            className={clsx(
              'relative rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
              compact ? 'h-5 w-5' : 'h-6 w-6',
              selected ? 'scale-110 ring-2 ring-slate-900 ring-offset-1' : 'hover:scale-105 opacity-85 hover:opacity-100'
            )}
            style={{ backgroundColor: theme.accent }}
          />
        );
      })}
    </div>
  );
}
