'use client';

import React, { useMemo, useState } from 'react';
import { EducationForm } from '@/components/editor/EducationForm';
import { ExperienceForm } from '@/components/editor/ExperienceForm';
import { ProfileForm } from '@/components/editor/ProfileForm';
import { ProjectsForm } from '@/components/editor/ProjectsForm';
import { SectionAccordion } from '@/components/editor/SectionAccordion';
import { SkillsForm } from '@/components/editor/SkillsForm';
import { useResume } from '@/context/ResumeContext';
import { calculateCompleteness } from '@/lib/completeness';
import type { ResumeSectionKey } from '@/types/resume';

type AccordionKey = 'profile' | ResumeSectionKey;

const SECTION_META: Record<
  ResumeSectionKey,
  { title: string; getSubtitle: (count: number) => string }
> = {
  education: {
    title: 'Education',
    getSubtitle: (n) => (n === 1 ? '1 entry' : `${n} entries`),
  },
  skills: {
    title: 'Skills',
    getSubtitle: (n) => (n === 1 ? '1 group' : `${n} groups`),
  },
  projects: {
    title: 'Projects',
    getSubtitle: (n) => (n === 1 ? '1 project' : `${n} projects`),
  },
  experience: {
    title: 'Experience',
    getSubtitle: (n) => (n === 1 ? '1 role' : `${n} roles`),
  },
};

export function EditorPane() {
  const { state, dispatch } = useResume();
  const [openSections, setOpenSections] = useState<Record<AccordionKey, boolean>>({
    profile: true,
    education: false,
    skills: false,
    projects: false,
    experience: false,
  });

  const completeness = useMemo(() => calculateCompleteness(state), [state]);
  const statusBySection = useMemo(() => {
    const map = new Map(completeness.sections.map((s) => [s.key, s.status]));
    return map;
  }, [completeness]);

  const toggleOpen = (key: AccordionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSectionForm = (key: ResumeSectionKey) => {
    switch (key) {
      case 'education':
        return <EducationForm />;
      case 'skills':
        return <SkillsForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'experience':
        return <ExperienceForm />;
    }
  };

  return (
    <div className="space-y-3 p-4 pb-10">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Resume Content</h2>
          <p className="text-xs text-slate-500">
            Edit sections below or reorder them for the ATS preview.
          </p>
        </div>
      </div>

      <SectionAccordion
        title="Profile & Summary"
        subtitle={state.profile.fullName.trim() || 'Required details'}
        isOpen={openSections.profile}
        onToggleOpen={() => toggleOpen('profile')}
        status={statusBySection.get('profile') ?? 'empty'}
      >
        <ProfileForm />
      </SectionAccordion>

      {state.sectionOrder.map((sectionKey, idx) => {
        const meta = SECTION_META[sectionKey];
        const count = state[sectionKey].length;
        const isHidden = state.hiddenSections.includes(sectionKey);

        return (
          <SectionAccordion
            key={sectionKey}
            title={meta.title}
            subtitle={meta.getSubtitle(count)}
            isOpen={openSections[sectionKey]}
            onToggleOpen={() => toggleOpen(sectionKey)}
            status={statusBySection.get(sectionKey) ?? 'empty'}
            canReorder
            isFirst={idx === 0}
            isLast={idx === state.sectionOrder.length - 1}
            onMoveUp={() =>
              dispatch({ type: 'MOVE_SECTION', section: sectionKey, direction: 'up' })
            }
            onMoveDown={() =>
              dispatch({ type: 'MOVE_SECTION', section: sectionKey, direction: 'down' })
            }
            isHidden={isHidden}
            onToggleHidden={() =>
              dispatch({ type: 'TOGGLE_SECTION', section: sectionKey })
            }
          >
            {renderSectionForm(sectionKey)}
          </SectionAccordion>
        );
      })}
    </div>
  );
}
