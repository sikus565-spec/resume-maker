'use client';

import React from 'react';
import { clsx } from 'clsx';
import type { CompletenessReport } from '@/lib/completeness';

export interface CompletenessBadgeProps {
  report: CompletenessReport;
  compact?: boolean;
}

export function CompletenessBadge({ report, compact = false }: CompletenessBadgeProps) {
  const { percent, missing } = report;
  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  const toneClass =
    percent >= 85
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : percent >= 50
        ? 'text-amber-700 bg-amber-50 border-amber-200'
        : 'text-rose-700 bg-rose-50 border-rose-200';

  const strokeColor =
    percent >= 85 ? '#059669' : percent >= 50 ? '#d97706' : '#e11d48';

  const tooltip =
    missing.length === 0
      ? 'All core resume sections are complete!'
      : `Missing for 100%: ${missing.join(', ')}`;

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        toneClass
      )}
      title={tooltip}
      aria-label={`Resume completeness ${percent} percent. ${tooltip}`}
    >
      <svg className="h-5 w-5 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2.5"
        />
        <circle
          cx="12"
          cy="12"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="tabular-nums">{percent}%</span>
      {!compact ? <span className="hidden lg:inline">complete</span> : null}
    </div>
  );
}
