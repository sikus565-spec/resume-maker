'use client';

import React, { forwardRef } from 'react';
import { EducationBlock } from '@/components/preview/EducationBlock';
import { ExperienceBlock } from '@/components/preview/ExperienceBlock';
import { ProjectsBlock } from '@/components/preview/ProjectsBlock';
import { ResumeHeader } from '@/components/preview/ResumeHeader';
import { ResumeSection } from '@/components/preview/ResumeSection';
import { SkillsBlock } from '@/components/preview/SkillsBlock';
import { getThemeCssVars } from '@/lib/theme';
import type { ResumeSectionKey, ResumeState } from '@/types/resume';

export interface A4PaperProps {
  state: ResumeState;
  isOverflowing?: boolean;
}

const SECTION_TITLES: Record<ResumeSectionKey, string> = {
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  experience: 'Experience',
};

export const A4Paper = forwardRef<HTMLDivElement, A4PaperProps>(
  ({ state, isOverflowing = false }, ref) => {
    const hiddenSet = new Set(state.hiddenSections);

    const hasAnyProfile = Object.values(state.profile).some((val) => val.trim().length > 0);
    const hasVisibleSections = state.sectionOrder.some((key) => {
      if (hiddenSet.has(key)) return false;
      return state[key].length > 0;
    });

    const renderSectionContent = (key: ResumeSectionKey) => {
      switch (key) {
        case 'education':
          return state.education.length > 0 ? (
            <EducationBlock items={state.education} />
          ) : null;
        case 'skills':
          return state.skills.length > 0 ? <SkillsBlock groups={state.skills} /> : null;
        case 'projects':
          return state.projects.length > 0 ? <ProjectsBlock items={state.projects} /> : null;
        case 'experience':
          return state.experience.length > 0 ? (
            <ExperienceBlock items={state.experience} />
          ) : null;
      }
    };

    return (
      <div
        ref={ref}
        id="resume-print-root"
        data-theme={state.themeColor}
        style={getThemeCssVars(state.themeColor)}
        className="a4-page relative shadow-lg ring-1 ring-slate-200"
      >
        <ResumeHeader profile={state.profile} />

        {state.sectionOrder.map((sectionKey) => {
          if (hiddenSet.has(sectionKey)) return null;
          const content = renderSectionContent(sectionKey);
          if (!content) return null;
          return (
            <ResumeSection key={sectionKey} title={SECTION_TITLES[sectionKey]}>
              {content}
            </ResumeSection>
          );
        })}

        {!hasAnyProfile && !hasVisibleSections ? (
          <p className="no-print mt-12 text-center text-xs text-slate-400">
            Start typing in the editor on the left or click &ldquo;Load Sample&rdquo; to preview a complete resume.
          </p>
        ) : null}

        {isOverflowing ? (
          <div
            role="status"
            className="no-print pointer-events-none absolute bottom-3 right-3 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800 shadow-sm"
          >
            Content exceeds one page
          </div>
        ) : null}
      </div>
    );
  }
);

A4Paper.displayName = 'A4Paper';
