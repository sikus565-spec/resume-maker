'use client';

import React, { useEffect, useId, useState } from 'react';
import { clsx } from 'clsx';

export interface BulletTextareaProps {
  label: string;
  bullets: string[];
  onChange: (bullets: string[]) => void;
  placeholder?: string;
  hint?: string;
  rows?: number;
}

function parseBullets(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function BulletTextarea({
  label,
  bullets,
  onChange,
  placeholder = 'One achievement per line…',
  hint = 'Press Enter for a new bullet. Empty lines are ignored.',
  rows = 4,
}: BulletTextareaProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const [draft, setDraft] = useState(() => bullets.join('\n'));

  // Sync draft if external state changes (e.g., import, reset, reorder)
  useEffect(() => {
    const parsedDraft = parseBullets(draft);
    const matches =
      parsedDraft.length === bullets.length &&
      parsedDraft.every((item, idx) => item === bullets[idx]);
    if (!matches) {
      setDraft(bullets.join('\n'));
    }
  }, [bullets, draft]);

  const activeCount = parseBullets(draft).length;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const nextText = e.target.value;
    setDraft(nextText);
    onChange(parseBullets(nextText));
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
        <span className="text-[11px] tabular-nums text-slate-500">
          {activeCount} {activeCount === 1 ? 'bullet' : 'bullets'}
        </span>
      </div>
      <textarea
        id={id}
        rows={rows}
        value={draft}
        onChange={handleChange}
        placeholder={placeholder}
        aria-describedby={hintId}
        className={clsx(
          'w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900',
          'placeholder:text-slate-400 transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-indigo-500'
        )}
      />
      <p id={hintId} className="text-[11px] text-slate-500">
        {hint}
      </p>
    </div>
  );
}
