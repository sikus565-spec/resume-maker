import type { ResumeState } from '@/types/resume';

export type CompletenessSectionKey =
  | 'profile'
  | 'education'
  | 'skills'
  | 'projects'
  | 'experience';

export type SectionStatus = 'complete' | 'partial' | 'empty';

export interface SectionCompleteness {
  key: CompletenessSectionKey;
  label: string;
  score: number;
  maxScore: number;
  status: SectionStatus;
}

export interface CompletenessReport {
  percent: number;
  sections: SectionCompleteness[];
  missing: string[];
}

function hasText(value: string): boolean {
  return value.trim().length > 0;
}

function deriveStatus(score: number, maxScore: number, hasAnyContent: boolean): SectionStatus {
  if (score >= maxScore) return 'complete';
  if (score > 0 || hasAnyContent) return 'partial';
  return 'empty';
}

export function calculateCompleteness(state: ResumeState): CompletenessReport {
  const missing: string[] = [];

  // 1. Profile (30 pts: name 8, email 6, phone 5, location 3, summary 8)
  let profileScore = 0;
  if (hasText(state.profile.fullName)) profileScore += 8;
  else missing.push('Full name');

  if (hasText(state.profile.email)) profileScore += 6;
  else missing.push('Email address');

  if (hasText(state.profile.phone)) profileScore += 5;
  else missing.push('Phone number');

  if (hasText(state.profile.location)) profileScore += 3;
  else missing.push('Location');

  if (hasText(state.profile.summary)) profileScore += 8;
  else missing.push('Professional summary');

  const profileHasAny =
    profileScore > 0 || hasText(state.profile.headline) || hasText(state.profile.website);

  // 2. Education (20 pts: >=1 item with institution + degree + dates)
  const hasCompleteEducation = state.education.some(
    (edu) =>
      hasText(edu.institution) &&
      hasText(edu.degree) &&
      (hasText(edu.startDate) || hasText(edu.endDate))
  );
  const educationScore = hasCompleteEducation ? 20 : 0;
  if (!hasCompleteEducation) {
    missing.push('Education entry (institution, degree, and dates)');
  }

  // 3. Skills (15 pts: >=1 group with >=3 chips)
  const hasCompleteSkills = state.skills.some(
    (group) => group.items.filter((chip) => hasText(chip)).length >= 3
  );
  const skillsScore = hasCompleteSkills ? 15 : 0;
  if (!hasCompleteSkills) {
    missing.push('Skills group with at least 3 skills');
  }

  // 4. Projects (20 pts: >=1 project with name + >=1 bullet)
  const hasCompleteProject = state.projects.some(
    (proj) => hasText(proj.name) && proj.bullets.some((bullet) => hasText(bullet))
  );
  const projectsScore = hasCompleteProject ? 20 : 0;
  if (!hasCompleteProject) {
    missing.push('Project with name and at least 1 bullet');
  }

  // 5. Experience (15 pts: >=1 role with company + role + dates)
  const hasCompleteExperience = state.experience.some(
    (exp) =>
      hasText(exp.company) &&
      hasText(exp.role) &&
      hasText(exp.startDate) &&
      (exp.current || hasText(exp.endDate))
  );
  const experienceScore = hasCompleteExperience ? 15 : 0;
  if (!hasCompleteExperience) {
    missing.push('Experience entry (company, role, and dates)');
  }

  const sections: SectionCompleteness[] = [
    {
      key: 'profile',
      label: 'Profile',
      score: profileScore,
      maxScore: 30,
      status: deriveStatus(profileScore, 30, profileHasAny),
    },
    {
      key: 'education',
      label: 'Education',
      score: educationScore,
      maxScore: 20,
      status: deriveStatus(educationScore, 20, state.education.length > 0),
    },
    {
      key: 'skills',
      label: 'Skills',
      score: skillsScore,
      maxScore: 15,
      status: deriveStatus(skillsScore, 15, state.skills.length > 0),
    },
    {
      key: 'projects',
      label: 'Projects',
      score: projectsScore,
      maxScore: 20,
      status: deriveStatus(projectsScore, 20, state.projects.length > 0),
    },
    {
      key: 'experience',
      label: 'Experience',
      score: experienceScore,
      maxScore: 15,
      status: deriveStatus(experienceScore, 15, state.experience.length > 0),
    },
  ];

  const percent = sections.reduce((sum, section) => sum + section.score, 0);

  return { percent, sections, missing };
}
