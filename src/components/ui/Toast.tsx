'use client';

import React, { useEffect } from 'react';
import { clsx } from 'clsx';
import type { ToastMessage } from '@/context/ResumeContext';

export interface ToastViewportProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDismiss(toast.id);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const styleMap = {
    info: 'border-slate-200 bg-white text-slate-900',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-950',
    error: 'border-rose-200 bg-rose-50 text-rose-950',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(
        'pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start justify-between gap-3 rounded-lg border p-3 shadow-lg',
        styleMap[toast.variant]
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold">{toast.title}</p>
        {toast.description ? (
          <p className="mt-0.5 text-xs opacity-90">{toast.description}</p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded p-0.5 text-xs opacity-60 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        ✕
      </button>
    </div>
  );
}

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
