'use client';

import React from 'react';
import type { ExperienceItem } from '@/types/resume';

export interface ExperienceBlockProps {
  items: ExperienceItem[];
}

export function ExperienceBlock({ items }: ExperienceBlockProps) {
  return (
    <>
      {items.map((item) => {
        const endLabel = item.current ? 'Present' : item.endDate.trim();
        const dateLine = [item.startDate.trim(), endLabel].filter(Boolean).join(' – ');
        const bullets = item.bullets.map((b) => b.trim()).filter(Boolean);

        return (
          <article key={item.id} className="text-[9.5pt] leading-snug text-slate-800">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold text-slate-900">
                {item.role.trim() || 'Role'}
                {item.company.trim() ? (
                  <span className="font-normal text-slate-700"> — {item.company.trim()}</span>
                ) : null}
              </h3>
              {dateLine ? (
                <span className="shrink-0 text-[9pt] text-slate-600">{dateLine}</span>
              ) : null}
            </div>

            {item.location.trim() ? (
              <p className="mt-0.5 text-[8.5pt] text-slate-600">{item.location.trim()}</p>
            ) : null}

            {bullets.length > 0 ? (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] text-slate-700">
                {bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </article>
        );
      })}
    </>
  );
}
