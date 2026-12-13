'use client';

import React from 'react';

export interface ResumeSectionProps {
  title: string;
  children: React.ReactNode;
}

export function ResumeSection({ title, children }: ResumeSectionProps) {
  return (
    <section className="mb-3.5 last:mb-0">
      <h2
        className="mb-2 border-b-[1.5px] pb-0.5 text-[10pt] font-bold uppercase tracking-wider"
        style={{
          color: 'var(--accent)',
          borderColor: 'var(--accent)',
        }}
      >
        {title}
      </h2>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}
