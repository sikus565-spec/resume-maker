'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { A4Paper } from '@/components/preview/A4Paper';
import { useResume } from '@/context/ResumeContext';

export interface PreviewPaneProps {
  scrollContainerRef?: React.RefObject<HTMLDivElement>;
}

const FALLBACK_A4_WIDTH = 794;
const FALLBACK_A4_HEIGHT = 1123;

export function PreviewPane({ scrollContainerRef }: PreviewPaneProps) {
  const { state } = useResume();
  const internalScrollRef = useRef<HTMLDivElement>(null);
  const containerRef = scrollContainerRef ?? internalScrollRef;
  const paperRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(0.75);
  const [paperSize, setPaperSize] = useState({
    width: FALLBACK_A4_WIDTH,
    height: FALLBACK_A4_HEIGHT,
  });
  const [isOverflowing, setIsOverflowing] = useState(false);

  const recalculateLayout = useCallback(() => {
    const container = containerRef.current;
    const paper = paperRef.current;
    if (!container || !paper) return;

    const measuredWidth = paper.offsetWidth || FALLBACK_A4_WIDTH;
    const measuredHeight = paper.offsetHeight || FALLBACK_A4_HEIGHT;
    const horizontalPadding = 32;
    const availableWidth = Math.max(240, container.clientWidth - horizontalPadding);
    const nextScale = Math.min(1, Math.max(0.25, availableWidth / measuredWidth));

    setPaperSize((prev) =>
      prev.width === measuredWidth && prev.height === measuredHeight
        ? prev
        : { width: measuredWidth, height: measuredHeight }
    );
    setScale(nextScale);
    setIsOverflowing(paper.scrollHeight > paper.clientHeight + 2);
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      recalculateLayout();
      return;
    }

    const observer = new ResizeObserver(() => {
      recalculateLayout();
    });
    observer.observe(container);
    if (paperRef.current) {
      observer.observe(paperRef.current);
    }
    recalculateLayout();

    return () => observer.disconnect();
  }, [containerRef, recalculateLayout]);

  useLayoutEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    setIsOverflowing(paper.scrollHeight > paper.clientHeight + 2);
  }, [state]);

  const scaledWidth = Math.round(paperSize.width * scale);
  const scaledHeight = Math.round(paperSize.height * scale);

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full flex-col items-center overflow-auto bg-slate-200/75 p-4 print:block print:overflow-visible print:bg-white print:p-0"
      aria-label="Live A4 resume preview"
    >
      <div className="no-print mb-2 flex w-full max-w-[794px] items-center justify-between text-xs text-slate-500">
        <span>A4 Live Preview (210 × 297 mm)</span>
        <span className="tabular-nums">{Math.round(scale * 100)}% zoom</span>
      </div>

      <div
        className="relative shrink-0 print:h-auto print:w-auto"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        <div
          className="origin-top-left print:transform-none"
          style={{
            transform: `scale(${scale})`,
            width: `${paperSize.width}px`,
          }}
        >
          <A4Paper ref={paperRef} state={state} isOverflowing={isOverflowing} />
        </div>
      </div>
    </div>
  );
}
