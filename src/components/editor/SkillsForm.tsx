'use client';

import React, { useId, useState } from 'react';
import { RepeatableItem } from '@/components/editor/RepeatableItem';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useResume } from '@/context/ResumeContext';
import { createId } from '@/lib/defaultState';
import type { SkillGroup } from '@/types/resume';

function SkillGroupEditor({
  group,
  onChange,
}: {
  group: SkillGroup;
  onChange: (patch: Partial<SkillGroup>) => void;
}) {
  const [chipDraft, setChipDraft] = useState('');
  const chipInputId = useId();
  const hintId = `${chipInputId}-hint`;

  const commitChips = (raw: string) => {
    const candidates = raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (candidates.length === 0) return;

    const existingLower = new Set(group.items.map((item) => item.toLowerCase()));
    const additions = candidates.filter((item) => {
      const lower = item.toLowerCase();
      if (existingLower.has(lower)) return false;
      existingLower.add(lower);
      return true;
    });

    if (additions.length > 0) {
      onChange({ items: [...group.items, ...additions] });
    }
    setChipDraft('');
  };

  const removeChip = (indexToRemove: number) => {
    onChange({
      items: group.items.filter((_, idx) => idx !== indexToRemove),
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (chipDraft.trim()) {
        commitChips(chipDraft);
      }
      return;
    }

    if (e.key === 'Backspace' && chipDraft.length === 0 && group.items.length > 0) {
      e.preventDefault();
      removeChip(group.items.length - 1);
    }
  };

  const handleDraftChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.includes(',')) {
      commitChips(val);
    } else {
      setChipDraft(val);
    }
  };

  return (
    <div className="space-y-3">
      <Input
        label="Category"
        value={group.category}
        onChange={(e) => onChange({ category: e.target.value })}
        placeholder="e.g., Languages, Frameworks & Tools"
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor={chipInputId} className="text-xs font-medium text-slate-700">
          Skills ({group.items.length})
        </label>

        {group.items.length > 0 ? (
          <div className="flex flex-wrap gap-1.5" role="list" aria-label={`${group.category || 'Skill'} chips`}>
            {group.items.map((chip, idx) => (
              <span
                key={`${chip}-${idx}`}
                role="listitem"
                className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-800"
              >
                <span>{chip}</span>
                <button
                  type="button"
                  onClick={() => removeChip(idx)}
                  aria-label={`Remove skill ${chip}`}
                  className="ml-0.5 rounded-full px-1 text-slate-400 hover:bg-slate-100 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex gap-2">
          <input
            id={chipInputId}
            type="text"
            value={chipDraft}
            onChange={handleDraftChange}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (chipDraft.trim()) commitChips(chipDraft);
            }}
            aria-describedby={hintId}
            placeholder="Type a skill and press Enter or comma…"
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-indigo-500"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => commitChips(chipDraft)}
            disabled={!chipDraft.trim()}
          >
            Add
          </Button>
        </div>

        <p id={hintId} className="text-[11px] text-slate-500">
          Press Enter or comma to add a chip; Backspace removes the last chip when empty.
        </p>
      </div>
    </div>
  );
}

export function SkillsForm() {
  const { state, dispatch } = useResume();
  const groups = state.skills;

  const addGroup = () => {
    dispatch({ type: 'ADD_ITEM', section: 'skills' });
  };

  if (groups.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
        <p className="text-xs font-medium text-slate-700">No skill groups yet</p>
        <p className="mt-1 text-xs text-slate-500">
          Group your technical skills by Languages, Frameworks, or Tools for quick recruiter scanning.
        </p>
        <Button variant="primary" size="sm" onClick={addGroup} className="mt-3">
          + Add your first skill group
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {groups.map((group, idx) => (
        <RepeatableItem
          key={group.id}
          title={group.category || `Skill Group ${idx + 1}`}
          index={idx}
          total={groups.length}
          onMoveUp={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'skills',
              fromIndex: idx,
              toIndex: idx - 1,
            })
          }
          onMoveDown={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'skills',
              fromIndex: idx,
              toIndex: idx + 1,
            })
          }
          onDuplicate={() =>
            dispatch({
              type: 'ADD_ITEM',
              section: 'skills',
              item: { ...group, id: createId(), items: [...group.items] },
              insertAfterId: group.id,
            })
          }
          onRemove={() =>
            dispatch({ type: 'REMOVE_ITEM', section: 'skills', id: group.id })
          }
        >
          <SkillGroupEditor
            group={group}
            onChange={(patch) =>
              dispatch({ type: 'UPDATE_ITEM', section: 'skills', id: group.id, patch })
            }
          />
        </RepeatableItem>
      ))}

      <Button variant="secondary" size="sm" onClick={addGroup} className="w-full">
        + Add Skill Group
      </Button>
    </div>
  );
}
