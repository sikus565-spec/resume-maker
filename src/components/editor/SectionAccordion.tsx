'use client';

import React, { useId } from 'react';
import { clsx } from 'clsx';
import type { SectionStatus } from '@/lib/completeness';

export interface SectionAccordionProps {
  title: string;
  subtitle?: string;
  isOpen: boolean;
  onToggleOpen: () => void;
  status: SectionStatus;
  canReorder?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isHidden?: boolean;
  onToggleHidden?: () => void;
  children: React.ReactNode;
}

const STATUS_DOT: Record<SectionStatus, { color: string; label: string }> = {
  complete: { color: 'bg-emerald-500', label: 'Complete' },
  partial: { color: 'bg-amber-500', label: 'In progress' },
  empty: { color: 'bg-rose-500', label: 'Incomplete' },
};

export function SectionAccordion({
  title,
  subtitle,
  isOpen,
  onToggleOpen,
  status,
  canReorder = false,
  isFirst = false,
  isLast = false,
  onMoveUp,
  onMoveDown,
  isHidden = false,
  onToggleHidden,
  children,
}: SectionAccordionProps) {
  const panelId = useId();
  const headerId = useId();
  const dot = STATUS_DOT[status];

  return (
    <section
      aria-labelledby={headerId}
      className={clsx(
        'rounded-xl border bg-white shadow-sm transition-colors',
        isHidden ? 'border-slate-200/80 opacity-80' : 'border-slate-200'
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <button
          id={headerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggleOpen}
          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md px-1 py-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span
            className={clsx('h-2.5 w-2.5 shrink-0 rounded-full', dot.color)}
            title={`Section status: ${dot.label}`}
            aria-label={`Section status: ${dot.label}`}
          />
          <span className="truncate text-sm font-semibold text-slate-900">{title}</span>
          {subtitle ? (
            <span className="truncate text-xs text-slate-500">{subtitle}</span>
          ) : null}
          {isHidden ? (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600">
              Hidden
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className={clsx(
              'ml-auto text-xs text-slate-400 transition-transform',
              isOpen ? 'rotate-180' : ''
            )}
          >
            ▾
          </span>
        </button>

        {canReorder ? (
          <div className="flex shrink-0 items-center gap-1 border-l border-slate-200 pl-2">
            <button
              type="button"
              onClick={onMoveUp}
              disabled={isFirst}
              aria-label={`Move ${title} section up`}
              title="Move section up"
              className="rounded px-1.5 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              ↑
            </button>
            <button
              type="button"
              onClick={onMoveDown}
              disabled={isLast}
              aria-label={`Move ${title} section down`}
              title="Move section down"
              className="rounded px-1.5 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              ↓
            </button>
            <button
              type="button"
              onClick={onToggleHidden}
              aria-pressed={isHidden}
              aria-label={isHidden ? `Show ${title} in preview` : `Hide ${title} from preview`}
              title={isHidden ? 'Show in preview' : 'Hide from preview'}
              className={clsx(
                'rounded px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                isHidden
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              {isHidden ? 'Show' : 'Hide'}
            </button>
          </div>
        ) : null}
      </div>

      {isOpen ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="border-t border-slate-100 px-3.5 py-3.5"
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}
