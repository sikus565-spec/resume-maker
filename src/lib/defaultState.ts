import type { ResumeSectionKey, ResumeState } from '@/types/resume';

export const DEFAULT_SECTION_ORDER: ResumeSectionKey[] = [
  'education',
  'skills',
  'projects',
  'experience',
];

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2, 11)}-${Date.now().toString(36)}`;
}

export function createEmptyResumeState(): ResumeState {
  return {
    version: 1,
    themeColor: 'indigo',
    profile: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      summary: '',
    },
    education: [],
    skills: [],
    projects: [],
    experience: [],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
  };
}

/**
 * Realistic sample resume for a fictional early-career software intern.
 * Loaded on first visit when localStorage has no saved resume.
 */
export const SAMPLE_RESUME_STATE: ResumeState = {
  version: 1,
  themeColor: 'indigo',
  profile: {
    fullName: 'Maya Lin',
    headline: 'Software Engineering Intern (Sample)',
    email: 'maya.lin@example.edu',
    phone: '+1 (555) 234-8910',
    location: 'Seattle, WA',
    website: 'github.com/mayalin-dev · linkedin.com/in/mayalin',
    summary:
      'Computer Science junior focused on accessible web applications and reliable TypeScript frontends. Built full-stack class projects serving 400+ students and reduced page load latency by 38% during a summer engineering internship.',
  },
  education: [
    {
      id: 'sample-edu-1',
      institution: 'University of Washington',
      degree: 'B.S.',
      field: 'Computer Science',
      startDate: '09/2023',
      endDate: '06/2027',
      grade: 'GPA 3.82 / 4.00',
      details:
        'Relevant coursework: Data Structures, Web Architecture, Database Systems, Human-Computer Interaction\nTeaching Assistant for Intro to Web Programming (CS 154)',
    },
  ],
  skills: [
    {
      id: 'sample-skill-1',
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML/CSS'],
    },
    {
      id: 'sample-skill-2',
      category: 'Frameworks & Tools',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Git', 'PostgreSQL'],
    },
  ],
  projects: [
    {
      id: 'sample-proj-1',
      name: 'CampusStudy Room Finder',
      tech: 'Next.js, TypeScript, Tailwind CSS, PostgreSQL',
      link: 'github.com/mayalin-dev/campus-study',
      startDate: '01/2026',
      endDate: '04/2026',
      bullets: [
        'Built a real-time room availability tracker used by 420+ students during finals week.',
        'Implemented keyboard-accessible filters and WCAG AA color contrast across all views.',
        'Reduced redundant API queries by 55% using client-side caching and debounced search.',
      ],
    },
    {
      id: 'sample-proj-2',
      name: 'Markdown Note Diff CLI',
      tech: 'Node.js, TypeScript',
      link: 'github.com/mayalin-dev/md-diff',
      startDate: '09/2025',
      endDate: '11/2025',
      bullets: [
        'Created a zero-dependency CLI tool comparing markdown headings and code blocks across study notes.',
        'Added unit test coverage for 25+ edge cases including nested lists and fenced code.',
      ],
    },
  ],
  experience: [
    {
      id: 'sample-exp-1',
      company: 'Northwind Civic Tech',
      role: 'Frontend Engineering Intern',
      location: 'Seattle, WA',
      startDate: '06/2025',
      endDate: '09/2025',
      current: false,
      bullets: [
        'Developed accessible permit lookup forms in React and TypeScript, cutting user drop-off by 22%.',
        'Collaborated with 2 designers and 4 engineers to ship responsive mobile layouts ahead of launch.',
        'Wrote Playwright smoke tests covering critical form validation and print export flows.',
      ],
    },
  ],
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
};
