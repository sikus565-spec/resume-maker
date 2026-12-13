'use client';

import React from 'react';
import { clsx } from 'clsx';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useResume } from '@/context/ResumeContext';

const SUMMARY_TARGET = 400;

export function ProfileForm() {
  const { state, dispatch } = useResume();
  const { profile } = state;

  const update = (patch: Partial<typeof profile>) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: patch });
  };

  const summaryLength = profile.summary.length;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Full Name"
          required
          value={profile.fullName}
          onChange={(e) => update({ fullName: e.target.value })}
          placeholder="e.g., Maya Lin"
        />
        <Input
          label="Headline / Target Role"
          value={profile.headline}
          onChange={(e) => update({ headline: e.target.value })}
          placeholder="e.g., Frontend Developer Intern"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Email"
          type="email"
          required
          value={profile.email}
          onChange={(e) => update({ email: e.target.value })}
          placeholder="you@example.edu"
        />
        <Input
          label="Phone"
          type="tel"
          required
          value={profile.phone}
          onChange={(e) => update({ phone: e.target.value })}
          placeholder="+1 (555) 234-8910"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Location"
          required
          value={profile.location}
          onChange={(e) => update({ location: e.target.value })}
          placeholder="Seattle, WA"
        />
        <Input
          label="Website / Links"
          value={profile.website}
          onChange={(e) => update({ website: e.target.value })}
          placeholder="github.com/handle · linkedin.com/in/handle"
        />
      </div>

      <Textarea
        label="Summary"
        rows={4}
        value={profile.summary}
        onChange={(e) => update({ summary: e.target.value })}
        placeholder="2–3 concise sentences highlighting your academic focus, stack, and measurable impact."
        hint="Aim for 250–400 characters so your resume stays comfortably on one A4 page."
        rightLabel={
          <span
            className={clsx(
              'tabular-nums',
              summaryLength > SUMMARY_TARGET ? 'font-medium text-amber-600' : 'text-slate-500'
            )}
          >
            {summaryLength}/{SUMMARY_TARGET}
          </span>
        }
      />
    </div>
  );
}
