export type ThemeColor = 'indigo' | 'teal' | 'rose' | 'slate' | 'amber' | 'emerald';

export interface Profile {
  fullName: string;
  headline: string;        // e.g. "Frontend Developer Intern"
  email: string;
  phone: string;
  location: string;
  website: string;         // portfolio / LinkedIn / GitHub
  summary: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;       // "MM/YYYY" style free text
  endDate: string;
  grade: string;           // GPA / percentage (optional)
  details: string;         // bullets as newline-separated
}

export interface SkillGroup {
  id: string;
  category: string;        // e.g. "Languages", "Tools"
  items: string[];         // chip list
}

export interface ProjectItem {
  id: string;
  name: string;
  tech: string;            // comma-separated
  link: string;
  startDate: string;
  endDate: string;
  bullets: string[];       // newline-split
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export type ResumeSectionKey = 'education' | 'skills' | 'projects' | 'experience';

export interface ResumeState {
  version: 1;
  themeColor: ThemeColor;
  profile: Profile;
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  sectionOrder: Array<'education' | 'skills' | 'projects' | 'experience'>;
  hiddenSections: string[];
}
