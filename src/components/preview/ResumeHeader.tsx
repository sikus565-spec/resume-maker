'use client';

import React from 'react';
import { InlineEditable } from '@/components/preview/InlineEditable';
import { useResume } from '@/context/ResumeContext';
import type { Profile } from '@/types/resume';

export interface ResumeHeaderProps {
  profile: Profile;
}

export function ResumeHeader({ profile }: ResumeHeaderProps) {
  const { dispatch } = useResume();
  const update = (patch: Partial<Profile>) =>
    dispatch({ type: 'UPDATE_PROFILE', payload: patch });

  const contactFields: Array<{ key: 'email' | 'phone' | 'location' | 'website'; value: string }> = [
    { key: 'email', value: profile.email },
    { key: 'phone', value: profile.phone },
    { key: 'location', value: profile.location },
    { key: 'website', value: profile.website },
  ];
  const visibleContacts = contactFields.filter((field) => field.value.trim());

  return (
    <header className="mb-4">
      <h1 className="text-[22pt] font-bold leading-tight tracking-tight" style={{ color: 'var(--accent)' }}>
        <InlineEditable value={profile.fullName || 'Your Name'} placeholder="Full name"
          onSave={(fullName) => update({ fullName })} />
      </h1>

      {profile.headline.trim() ? (
        <p className="mt-0.5 text-[10.5pt] font-medium text-slate-700">
          <InlineEditable value={profile.headline} placeholder="Professional headline"
            onSave={(headline) => update({ headline })} />
        </p>
      ) : null}

      {visibleContacts.length > 0 ? (
        <p className="mt-1.5 text-[9pt] leading-snug text-slate-600">
          {visibleContacts.map((field, index) => (
            <React.Fragment key={field.key}>
              {index > 0 ? ' · ' : null}
              <InlineEditable value={field.value} placeholder={field.key}
                onSave={(value) => update({ [field.key]: value })} />
            </React.Fragment>
          ))}
        </p>
      ) : null}

      {profile.summary.trim() ? (
        <p className="mt-2.5 text-[9.5pt] leading-relaxed text-slate-800">
          <InlineEditable value={profile.summary} placeholder="Professional summary" multiline
            onSave={(summary) => update({ summary })} />
        </p>
      ) : null}
    </header>
  );
}
