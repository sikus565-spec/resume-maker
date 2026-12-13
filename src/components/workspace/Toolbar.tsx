'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ColorSwatchPicker } from '@/components/ui/ColorSwatchPicker';
import { CompletenessBadge } from '@/components/ui/CompletenessBadge';
import { useResume } from '@/context/ResumeContext';
import { calculateCompleteness } from '@/lib/completeness';
import { SAMPLE_RESUME_STATE } from '@/lib/defaultState';
import { exportResumeJson, importResumeJson } from '@/lib/exportImport';
import { triggerResumePrint } from '@/lib/print';

export interface ToolbarProps {
  previewScrollRef: React.RefObject<HTMLDivElement>;
}

export function Toolbar({ previewScrollRef }: ToolbarProps) {
  const { state, dispatch, saveStatus, showToast, clearToasts } = useResume();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const completeness = useMemo(() => calculateCompleteness(state), [state]);

  const handleExport = () => {
    const filename = exportResumeJson(state);
    showToast({
      title: 'JSON exported',
      description: `Downloaded ${filename}`,
      variant: 'success',
    });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const result = await importResumeJson(file);
    if (result.ok) {
      dispatch({ type: 'HYDRATE', payload: result.data });
      showToast({
        title: 'Resume imported',
        description: `Loaded data from ${file.name}`,
        variant: 'success',
      });
    } else {
      showToast({
        title: 'Import failed',
        description: result.error,
        variant: 'error',
      });
    }
  };

  const handlePrint = () => {
    triggerResumePrint({
      previewContainer: previewScrollRef.current,
      onBeforePrint: clearToasts,
    });
  };

  const handleConfirmReset = () => {
    dispatch({ type: 'RESET' });
    setConfirmResetOpen(false);
    showToast({
      title: 'Resume cleared',
      description: 'Started a blank resume.',
      variant: 'info',
    });
  };

  const handleLoadSample = () => {
    dispatch({ type: 'HYDRATE', payload: SAMPLE_RESUME_STATE });
    showToast({
      title: 'Sample resume loaded',
      description: 'Loaded fictional intern sample data.',
      variant: 'info',
    });
  };

  const statusText =
    saveStatus === 'saving'
      ? 'Saving…'
      : saveStatus === 'saved'
        ? 'Saved'
        : saveStatus === 'error'
          ? 'Save error'
          : 'Ready';

  return (
    <>
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          {/* Left: Brand & save status */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-xs font-bold text-white"
              >
                RF
              </span>
              <div>
                <h1 className="text-sm font-bold leading-none text-slate-900">
                  ResumeForge
                </h1>
                <p className="mt-0.5 hidden text-[11px] leading-none text-slate-500 sm:block">
                  ATS Live CV Builder
                </p>
              </div>
            </div>

            <span
              className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block"
              aria-live="polite"
            >
              {statusText}
            </span>
          </div>

          {/* Center: Theme & Completeness */}
          <div className="flex items-center gap-3">
            <ColorSwatchPicker
              value={state.themeColor}
              onChange={(color) => dispatch({ type: 'SET_THEME', payload: color })}
              compact
            />
            <CompletenessBadge report={completeness} />
          </div>

          {/* Right: Actions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Import resume JSON file"
            />

            <Button
              variant="secondary"
              size="sm"
              onClick={handleExport}
              aria-label="Export JSON"
              title="Export JSON (Ctrl/Cmd + S)"
            >
              <span aria-hidden="true">↓</span>
              <span className="hidden md:inline">Export JSON</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleImportClick}
              aria-label="Import JSON"
              title="Import JSON"
            >
              <span aria-hidden="true">↑</span>
              <span className="hidden md:inline">Import JSON</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleLoadSample}
              aria-label="Load Sample"
              title="Load sample intern resume"
            >
              <span aria-hidden="true">★</span>
              <span className="hidden lg:inline">Load Sample</span>
            </Button>

            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmResetOpen(true)}
              aria-label="Reset resume"
              title="Clear all fields"
            >
              <span aria-hidden="true">↺</span>
              <span className="hidden lg:inline">Reset</span>
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={handlePrint}
              aria-label="Print or Save PDF"
              title="Print / Save PDF (Ctrl/Cmd + P)"
            >
              <span aria-hidden="true">⎙</span>
              <span className="hidden sm:inline">Print / Save PDF</span>
            </Button>
          </div>
        </div>
      </header>

      {confirmResetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          aria-describedby="reset-dialog-desc"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <h2 id="reset-dialog-title" className="text-sm font-semibold text-slate-900">
              Reset resume to blank?
            </h2>
            <p id="reset-dialog-desc" className="mt-1.5 text-xs text-slate-600">
              This will clear your current profile, education, skills, projects, and experience. Export JSON first if you want a backup.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmResetOpen(false)}
              >
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleConfirmReset}>
                Yes, Reset
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
