'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export interface RepeatableItemProps {
  title: string;
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  children: React.ReactNode;
}

export function RepeatableItem({
  title,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onRemove,
  children,
}: RepeatableItemProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
        <span className="truncate text-xs font-semibold text-slate-700">
          {title || `Entry ${index + 1}`}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onMoveUp}
            disabled={index === 0}
            aria-label={`Move ${title || `entry ${index + 1}`} up`}
            title="Move up"
            className="px-1.5 py-1"
          >
            ↑
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onMoveDown}
            disabled={index === total - 1}
            aria-label={`Move ${title || `entry ${index + 1}`} down`}
            title="Move down"
            className="px-1.5 py-1"
          >
            ↓
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDuplicate}
            aria-label={`Duplicate ${title || `entry ${index + 1}`}`}
            title="Duplicate"
            className="px-2 py-1"
          >
            Copy
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onRemove}
            aria-label={`Remove ${title || `entry ${index + 1}`}`}
            title="Remove"
            className="px-2 py-1"
          >
            Delete
          </Button>
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
