'use client';

import React, { useId } from 'react';
import { BulletTextarea } from '@/components/editor/BulletTextarea';
import { RepeatableItem } from '@/components/editor/RepeatableItem';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useResume } from '@/context/ResumeContext';
import { createId } from '@/lib/defaultState';
import type { ExperienceItem } from '@/types/resume';

function ExperienceCard({
  item,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onRemove,
  onUpdate,
}: {
  item: ExperienceItem;
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  onUpdate: (patch: Partial<ExperienceItem>) => void;
}) {
  const currentCheckboxId = useId();

  return (
    <RepeatableItem
      title={item.role && item.company ? `${item.role} @ ${item.company}` : item.company || item.role || `Experience ${index + 1}`}
      index={index}
      total={total}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
      onDuplicate={onDuplicate}
      onRemove={onRemove}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Company / Organization"
          required
          value={item.company}
          onChange={(e) => onUpdate({ company: e.target.value })}
          placeholder="Northwind Civic Tech"
        />
        <Input
          label="Role / Title"
          required
          value={item.role}
          onChange={(e) => onUpdate({ role: e.target.value })}
          placeholder="Frontend Engineering Intern"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          label="Location"
          value={item.location}
          onChange={(e) => onUpdate({ location: e.target.value })}
          placeholder="Seattle, WA"
        />
        <Input
          label="Start Date"
          required
          value={item.startDate}
          onChange={(e) => onUpdate({ startDate: e.target.value })}
          placeholder="06/2025"
        />
        <Input
          label="End Date"
          value={item.current ? 'Present' : item.endDate}
          disabled={item.current}
          onChange={(e) => onUpdate({ endDate: e.target.value })}
          placeholder="09/2025"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id={currentCheckboxId}
          type="checkbox"
          checked={item.current}
          onChange={(e) => onUpdate({ current: e.target.checked })}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        />
        <label htmlFor={currentCheckboxId} className="text-xs font-medium text-slate-700">
          I currently work here
        </label>
      </div>

      <BulletTextarea
        label="Key Contributions"
        bullets={item.bullets}
        onChange={(bullets) => onUpdate({ bullets })}
        placeholder="Developed accessible permit lookup forms in React and TypeScript..."
      />
    </RepeatableItem>
  );
}

export function ExperienceForm() {
  const { state, dispatch } = useResume();
  const items = state.experience;

  const addEntry = () => {
    dispatch({ type: 'ADD_ITEM', section: 'experience' });
  };

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
        <p className="text-xs font-medium text-slate-700">No experience entries yet</p>
        <p className="mt-1 text-xs text-slate-500">
          Include internships, part-time roles, research assistantships, or campus leadership.
        </p>
        <Button variant="primary" size="sm" onClick={addEntry} className="mt-3">
          + Add your first experience entry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <ExperienceCard
          key={item.id}
          item={item}
          index={idx}
          total={items.length}
          onMoveUp={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'experience',
              fromIndex: idx,
              toIndex: idx - 1,
            })
          }
          onMoveDown={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'experience',
              fromIndex: idx,
              toIndex: idx + 1,
            })
          }
          onDuplicate={() =>
            dispatch({
              type: 'ADD_ITEM',
              section: 'experience',
              item: { ...item, id: createId(), bullets: [...item.bullets] },
              insertAfterId: item.id,
            })
          }
          onRemove={() =>
            dispatch({ type: 'REMOVE_ITEM', section: 'experience', id: item.id })
          }
          onUpdate={(patch) =>
            dispatch({ type: 'UPDATE_ITEM', section: 'experience', id: item.id, patch })
          }
        />
      ))}

      <Button variant="secondary" size="sm" onClick={addEntry} className="w-full">
        + Add Experience
      </Button>
    </div>
  );
}
