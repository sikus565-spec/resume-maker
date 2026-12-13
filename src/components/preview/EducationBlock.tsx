'use client';

import React from 'react';
import { InlineEditable } from '@/components/preview/InlineEditable';
import { useResume } from '@/context/ResumeContext';
import type { EducationItem } from '@/types/resume';

export interface EducationBlockProps {
  items: EducationItem[];
}

export function EducationBlock({ items }: EducationBlockProps) {
  const { dispatch } = useResume();
  const update = (id: string, patch: Partial<EducationItem>) =>
    dispatch({ type: 'UPDATE_ITEM', section: 'education', id, patch });

  return (
    <>
      {items.map((item) => {
        const degreeLine = [item.degree.trim(), item.field.trim()].filter(Boolean).join(' in ');
        const dateLine = [item.startDate.trim(), item.endDate.trim()].filter(Boolean).join(' – ');
        const detailLines = item.details.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

        return (
          <article key={item.id} className="text-[9.5pt] leading-snug text-slate-800">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold text-slate-900">
                <InlineEditable value={item.institution || 'Institution'} placeholder="Institution"
                  onSave={(institution) => update(item.id, { institution })} />
              </h3>
              {dateLine ? (
                <span className="shrink-0 text-[9pt] text-slate-600">
                  <InlineEditable value={dateLine} placeholder="Education dates" onSave={(value) => {
                    const [startDate = '', endDate = ''] = value.split('–').map((part) => part.trim());
                    update(item.id, { startDate, endDate });
                  }} />
                </span>
              ) : null}
            </div>

            {degreeLine || item.grade.trim() ? (
              <div className="mt-0.5 flex items-baseline justify-between gap-4 text-[9pt] text-slate-700">
                <span>
                  <InlineEditable value={degreeLine || 'Degree / field'} placeholder="Degree and field"
                    onSave={(value) => {
                      const parts = value.split(' in ');
                      update(item.id, { degree: parts[0] ?? '', field: parts.slice(1).join(' in ') });
                    }} />
                </span>
                {item.grade.trim() ? (
                  <span className="shrink-0 font-medium text-slate-700">
                    <InlineEditable value={item.grade} placeholder="Grade or GPA"
                      onSave={(grade) => update(item.id, { grade })} />
                  </span>
                ) : null}
              </div>
            ) : null}

            {detailLines.length > 0 ? (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] text-slate-700">
                {detailLines.map((line, idx) => (
                  <li key={idx}>
                    <InlineEditable value={line} placeholder="Education highlight" multiline
                      onSave={(next) => {
                        const nextLines = [...detailLines];
                        nextLines[idx] = next;
                        update(item.id, { details: nextLines.join('\n') });
                      }} />
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        );
      })}
    </>
  );
}
