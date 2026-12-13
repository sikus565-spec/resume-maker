'use client';

import React from 'react';
import { BulletTextarea } from '@/components/editor/BulletTextarea';
import { RepeatableItem } from '@/components/editor/RepeatableItem';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useResume } from '@/context/ResumeContext';
import { createId } from '@/lib/defaultState';
import type { ProjectItem } from '@/types/resume';

export function ProjectsForm() {
  const { state, dispatch } = useResume();
  const items = state.projects;

  const addEntry = () => {
    dispatch({ type: 'ADD_ITEM', section: 'projects' });
  };

  const updateEntry = (id: string, patch: Partial<ProjectItem>) => {
    dispatch({ type: 'UPDATE_ITEM', section: 'projects', id, patch });
  };

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
        <p className="text-xs font-medium text-slate-700">No projects added yet</p>
        <p className="mt-1 text-xs text-slate-500">
          Showcase capstone, hackathon, or personal projects with action-oriented bullet points.
        </p>
        <Button variant="primary" size="sm" onClick={addEntry} className="mt-3">
          + Add your first project
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <RepeatableItem
          key={item.id}
          title={item.name || `Project ${idx + 1}`}
          index={idx}
          total={items.length}
          onMoveUp={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'projects',
              fromIndex: idx,
              toIndex: idx - 1,
            })
          }
          onMoveDown={() =>
            dispatch({
              type: 'REORDER_ITEM',
              section: 'projects',
              fromIndex: idx,
              toIndex: idx + 1,
            })
          }
          onDuplicate={() =>
            dispatch({
              type: 'ADD_ITEM',
              section: 'projects',
              item: { ...item, id: createId(), bullets: [...item.bullets] },
              insertAfterId: item.id,
            })
          }
          onRemove={() =>
            dispatch({ type: 'REMOVE_ITEM', section: 'projects', id: item.id })
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Project Name"
              required
              value={item.name}
              onChange={(e) => updateEntry(item.id, { name: e.target.value })}
              placeholder="CampusStudy Room Finder"
            />
            <Input
              label="Tech Stack"
              value={item.tech}
              onChange={(e) => updateEntry(item.id, { tech: e.target.value })}
              placeholder="Next.js, TypeScript, Tailwind CSS"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Input
              label="Link / Repo"
              value={item.link}
              onChange={(e) => updateEntry(item.id, { link: e.target.value })}
              placeholder="github.com/you/project"
            />
            <Input
              label="Start Date"
              value={item.startDate}
              onChange={(e) => updateEntry(item.id, { startDate: e.target.value })}
              placeholder="01/2026"
            />
            <Input
              label="End Date"
              value={item.endDate}
              onChange={(e) => updateEntry(item.id, { endDate: e.target.value })}
              placeholder="04/2026"
            />
          </div>

          <BulletTextarea
            label="Impact Bullets"
            bullets={item.bullets}
            onChange={(bullets) => updateEntry(item.id, { bullets })}
            placeholder="Built a real-time room tracker used by 420+ students..."
          />
        </RepeatableItem>
      ))}

      <Button variant="secondary" size="sm" onClick={addEntry} className="w-full">
        + Add Project
      </Button>
    </div>
  );
}
