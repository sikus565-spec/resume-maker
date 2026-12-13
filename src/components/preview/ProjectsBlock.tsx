'use client';

import React from 'react';
import { InlineEditable } from '@/components/preview/InlineEditable';
import { useResume } from '@/context/ResumeContext';
import type { ProjectItem } from '@/types/resume';

export interface ProjectsBlockProps {
  items: ProjectItem[];
}

export function ProjectsBlock({ items }: ProjectsBlockProps) {
  const { dispatch } = useResume();
  const update = (id: string, patch: Partial<ProjectItem>) =>
    dispatch({ type: 'UPDATE_ITEM', section: 'projects', id, patch });

  return (
    <>
      {items.map((item) => {
        const dateLine = [item.startDate.trim(), item.endDate.trim()].filter(Boolean).join(' – ');
        const bullets = item.bullets.map((bullet) => bullet.trim()).filter(Boolean);

        return (
          <article key={item.id} className="text-[9.5pt] leading-snug text-slate-800">
            <div className="flex items-baseline justify-between gap-4">
              <div className="min-w-0">
                <h3 className="inline font-semibold text-slate-900">
                  <InlineEditable value={item.name || 'Untitled Project'} placeholder="Project name"
                    onSave={(name) => update(item.id, { name })} />
                </h3>
                {item.tech.trim() ? (
                  <span className="text-[9pt] text-slate-600">
                    {' '}| <InlineEditable value={item.tech} placeholder="Project technologies"
                      onSave={(tech) => update(item.id, { tech })} />
                  </span>
                ) : null}
              </div>
              {dateLine ? (
                <span className="shrink-0 text-[9pt] text-slate-600">
                  <InlineEditable value={dateLine} placeholder="Project dates" onSave={(value) => {
                    const [startDate = '', endDate = ''] = value.split('–').map((part) => part.trim());
                    update(item.id, { startDate, endDate });
                  }} />
                </span>
              ) : null}
            </div>

            {item.link.trim() ? (
              <p className="mt-0.5 text-[8.5pt] text-slate-600">
                <InlineEditable value={item.link} placeholder="Project link"
                  onSave={(link) => update(item.id, { link })} />
              </p>
            ) : null}

            {bullets.length > 0 ? (
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9pt] text-slate-700">
                {bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <InlineEditable value={bullet} placeholder="Project achievement" multiline
                      onSave={(next) => {
                        const nextBullets = [...bullets];
                        nextBullets[idx] = next;
                        update(item.id, { bullets: nextBullets });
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
