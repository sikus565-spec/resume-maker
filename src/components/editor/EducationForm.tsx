'use client';

import React from 'react';
import { RepeatableItem } from '@/components/editor/RepeatableItem';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useResume } from '@/context/ResumeContext';
import { createId } from '@/lib/defaultState';
import type { EducationItem } from '@/types/resume';

export function EducationForm() {
  const { state, dispatch } = useResume();
  const items = state.education;

  const addEntry = () => {
    dispatch({ type: 'ADD_ITEM', section: 'education' });
  };

  const updateEntry = (id: string, patch: Partial<EducationItem>) => {
    dispatch({ type: 'UPDATE_ITEM', section: 'education', id, patch });
  };

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
        <p className="text-xs font-medium text-slate-700">No education entries yet</p>
        <p className="mt-1 text-xs text-slate-500">
          Add your university, bootcamp, or relevant coursework to boost ATS matching.
        </p>
        <Button variant="primary" size="sm" onClick={addEntry} className="mt-3">
          + Add your first education entry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <RepeatableItem
          key={item.id}
          title={item.institution || item.degree || `Education ${idx + 1}`}
          index={idx}
          total={items.length}
          onMoveUp={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'education',
              fromIndex: idx,
              toIndex: idx - 1,
            })
          }
          onMoveDown={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'education',
              fromIndex: idx,
              toIndex: idx + 1,
            })
          }
          onDuplicate={() =>
            dispatch({
              type: 'ADD_ITEM',
              section: 'education',
              item: { ...item, id: createId() },
              insertAfterId: item.id,
            })
          }
          onRemove={() =>
            dispatch({ type: 'REMOVE_ITEM', section: 'education', id: item.id })
          }
        >
          <Input
            label="Institution"
            required
            value={item.institution}
            onChange={(e) => updateEntry(item.id, { institution: e.target.value })}
            placeholder="University of Washington"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Degree"
              required
              value={item.degree}
              onChange={(e) => updateEntry(item.id, { degree: e.target.value })}
              placeholder="B.S."
            />
            <Input
              label="Field of Study"
              value={item.field}
              onChange={(e) => updateEntry(item.id, { field: e.target.value })}
              placeholder="Computer Science"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Input
              label="Start Date"
              value={item.startDate}
              onChange={(e) => updateEntry(item.id, { startDate: e.target.value })}
              placeholder="09/2023"
            />
            <Input
              label="End Date (or Expected)"
              value={item.endDate}
              onChange={(e) => updateEntry(item.id, { endDate: e.target.value })}
              placeholder="06/2027"
            />
            <Input
              label="Grade / GPA"
              value={item.grade}
              onChange={(e) => updateEntry(item.id, { grade: e.target.value })}
              placeholder="GPA 3.82 / 4.00"
            />
          </div>

          <Textarea
            label="Highlights & Coursework"
            rows={3}
            value={item.details}
            onChange={(e) => updateEntry(item.id, { details: e.target.value })}
            placeholder="One bullet per line (e.g., Relevant coursework: Data Structures, Databases)"
            hint="Each newline renders as a separate bullet in the preview."
          />
        </RepeatableItem>
      ))}

      <Button variant="secondary" size="sm" onClick={addEntry} className="w-full">
        + Add Education
      </Button>
    </div>
  );
}
