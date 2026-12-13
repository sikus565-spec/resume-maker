'use client';

import React from 'react';
import { InlineEditable } from '@/components/preview/InlineEditable';
import { useResume } from '@/context/ResumeContext';
import type { SkillGroup } from '@/types/resume';

export interface SkillsBlockProps {
  groups: SkillGroup[];
}

export function SkillsBlock({ groups }: SkillsBlockProps) {
  const { dispatch } = useResume();

  return (
    <ul className="space-y-1 text-[9.5pt] leading-snug text-slate-800">
      {groups.map((group) => {
        const cleanSkills = group.items.map((skill) => skill.trim()).filter(Boolean);
        if (!group.category.trim() && cleanSkills.length === 0) return null;

        return (
          <li key={group.id}>
            <span className="font-semibold text-slate-900">
              <InlineEditable value={group.category || 'Skill category'} placeholder="Skill category"
                onSave={(category) => dispatch({
                  type: 'UPDATE_ITEM', section: 'skills', id: group.id, patch: { category },
                })} />
              {group.category.trim() ? ':' : ''}
            </span>{' '}
            <span className="text-slate-700">
              <InlineEditable value={cleanSkills.join(', ')} placeholder="Skills separated by commas"
                onSave={(value) => dispatch({
                  type: 'UPDATE_ITEM',
                  section: 'skills',
                  id: group.id,
                  patch: { items: value.split(',').map((skill) => skill.trim()).filter(Boolean) },
                })} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
