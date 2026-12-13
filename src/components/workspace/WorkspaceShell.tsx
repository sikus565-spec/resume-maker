'use client';

import React, { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { ToastViewport } from '@/components/ui/Toast';
import { EditorPane } from '@/components/workspace/EditorPane';
import { PreviewPane } from '@/components/workspace/PreviewPane';
import { Toolbar } from '@/components/workspace/Toolbar';
import { useResume } from '@/context/ResumeContext';
import { useIsMobile } from '@/hooks/useIsMobile';
import { exportResumeJson } from '@/lib/exportImport';
import { triggerResumePrint } from '@/lib/print';

type MobileTab = 'edit' | 'preview';

function WorkspaceSkeleton() {
  return (
    <div className="flex h-screen flex-col bg-slate-50" aria-busy="true" aria-label="Loading ResumeForge">
      <div className="h-12 border-b border-slate-200 bg-white px-4 flex items-center justify-between">
        <div className="h-5 w-32 animate-pulse rounded bg-slate-200" />
        <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
      </div>
      <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
        <div className="space-y-3 border-r border-slate-200 bg-white p-4">
          <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-44 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
        </div>
        <div className="hidden items-center justify-center bg-slate-200/60 p-6 md:flex">
          <div className="h-[520px] w-[368px] animate-pulse rounded bg-white shadow" />
        </div>
      </div>
    </div>
  );
}

export function WorkspaceShell() {
  const { state, hydrated, toasts, dismissToast, showToast, clearToasts } = useResume();
  const isMobile = useIsMobile();
  const [mobileTab, setMobileTab] = useState<MobileTab>('edit');
  const previewScrollRef = useRef<HTMLDivElement>(null);

  // Global keyboard shortcuts: Ctrl/Cmd + P (Print) and Ctrl/Cmd + S (Export JSON)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;

      const key = e.key.toLowerCase();
      if (key === 'p') {
        e.preventDefault();
        triggerResumePrint({
          previewContainer: previewScrollRef.current,
          onBeforePrint: clearToasts,
        });
      } else if (key === 's') {
        e.preventDefault();
        const filename = exportResumeJson(state);
        showToast({
          title: 'JSON exported',
          description: `Downloaded ${filename}`,
          variant: 'success',
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state, clearToasts, showToast]);

  if (!hydrated) {
    return <WorkspaceSkeleton />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50 print:block print:h-auto print:overflow-visible print:bg-white">
      <Toolbar previewScrollRef={previewScrollRef} />

      {isMobile ? (
        <div
          role="tablist"
          aria-label="Workspace view"
          className="no-print grid grid-cols-2 border-b border-slate-200 bg-white"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'edit'}
            onClick={() => setMobileTab('edit')}
            className={clsx(
              'py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500',
              mobileTab === 'edit'
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-slate-600 hover:text-slate-900'
            )}
          >
            Edit
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'preview'}
            onClick={() => setMobileTab('preview')}
            className={clsx(
              'py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500',
              mobileTab === 'preview'
                ? 'border-b-2 border-indigo-600 text-indigo-600'
                : 'text-slate-600 hover:text-slate-900'
            )}
          >
            Preview
          </button>
        </div>
      ) : null}

      <main className="relative flex min-h-0 flex-1 overflow-hidden print:block print:overflow-visible">
        {/* Left pane: Structured form editor */}
        <div
          className={clsx(
            'no-print h-full overflow-y-auto border-r border-slate-200 bg-slate-50/50',
            isMobile
              ? mobileTab === 'edit'
                ? 'w-full'
                : 'hidden'
              : 'w-1/2 max-w-[680px] min-w-[380px]'
          )}
        >
          <EditorPane />
        </div>

        {/* Right pane: Live A4 preview (kept off-screen instead of display:none on mobile edit tab so print always works) */}
        <div
          className={clsx(
            'h-full flex-1 overflow-hidden print:block print:overflow-visible',
            isMobile && mobileTab !== 'preview'
              ? 'pointer-events-none fixed -left-[9999px] top-0 w-screen opacity-0 print:static print:w-auto print:opacity-100 print:pointer-events-auto'
              : 'block'
          )}
        >
          <PreviewPane scrollContainerRef={previewScrollRef} />
        </div>
      </main>

      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
