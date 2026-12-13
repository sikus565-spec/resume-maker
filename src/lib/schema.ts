import { DEFAULT_SECTION_ORDER, createId } from '@/lib/defaultState';
import { VALID_THEMES } from '@/lib/theme';
import type {
  EducationItem,
  ExperienceItem,
  Profile,
  ProjectItem,
  ResumeSectionKey,
  ResumeState,
  SkillGroup,
  ThemeColor,
} from '@/types/resume';

export type ValidationResult =
  | { ok: true; data: ResumeState }
  | { ok: false; error: string };

const SECTION_KEYS = new Set<ResumeSectionKey>(DEFAULT_SECTION_ORDER);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function normalizeProfile(raw: unknown): Profile | null {
  if (!isRecord(raw)) return null;
  return {
    fullName: asString(raw.fullName),
    headline: asString(raw.headline),
    email: asString(raw.email),
    phone: asString(raw.phone),
    location: asString(raw.location),
    website: asString(raw.website),
    summary: asString(raw.summary),
  };
}

function normalizeEducation(raw: unknown): EducationItem[] | null {
  if (!Array.isArray(raw)) return null;
  const items: EducationItem[] = [];
  for (const entry of raw) {
    if (!isRecord(entry)) return null;
    items.push({
      id: asString(entry.id) || createId(),
      institution: asString(entry.institution),
      degree: asString(entry.degree),
      field: asString(entry.field),
      startDate: asString(entry.startDate),
      endDate: asString(entry.endDate),
      grade: asString(entry.grade),
      details: asString(entry.details),
    });
  }
  return items;
}

function normalizeSkills(raw: unknown): SkillGroup[] | null {
  if (!Array.isArray(raw)) return null;
  const items: SkillGroup[] = [];
  for (const entry of raw) {
    if (!isRecord(entry)) return null;
    items.push({
      id: asString(entry.id) || createId(),
      category: asString(entry.category),
      items: asStringArray(entry.items),
    });
  }
  return items;
}

function normalizeProjects(raw: unknown): ProjectItem[] | null {
  if (!Array.isArray(raw)) return null;
  const items: ProjectItem[] = [];
  for (const entry of raw) {
    if (!isRecord(entry)) return null;
    items.push({
      id: asString(entry.id) || createId(),
      name: asString(entry.name),
      tech: asString(entry.tech),
      link: asString(entry.link),
      startDate: asString(entry.startDate),
      endDate: asString(entry.endDate),
      bullets: asStringArray(entry.bullets),
    });
  }
  return items;
}

function normalizeExperience(raw: unknown): ExperienceItem[] | null {
  if (!Array.isArray(raw)) return null;
  const items: ExperienceItem[] = [];
  for (const entry of raw) {
    if (!isRecord(entry)) return null;
    items.push({
      id: asString(entry.id) || createId(),
      company: asString(entry.company),
      role: asString(entry.role),
      location: asString(entry.location),
      startDate: asString(entry.startDate),
      endDate: asString(entry.endDate),
      current: typeof entry.current === 'boolean' ? entry.current : false,
      bullets: asStringArray(entry.bullets),
    });
  }
  return items;
}

function normalizeSectionOrder(raw: unknown): ResumeSectionKey[] {
  const seen = new Set<ResumeSectionKey>();
  const ordered: ResumeSectionKey[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === 'string' && SECTION_KEYS.has(item as ResumeSectionKey)) {
        const key = item as ResumeSectionKey;
        if (!seen.has(key)) {
          seen.add(key);
          ordered.push(key);
        }
      }
    }
  }
  for (const key of DEFAULT_SECTION_ORDER) {
    if (!seen.has(key)) {
      ordered.push(key);
    }
  }
  return ordered;
}

export function validateAndMigrateResume(input: unknown): ValidationResult {
  if (!isRecord(input)) {
    return { ok: false, error: 'Invalid resume file: expected a JSON object.' };
  }

  if (input.version !== undefined && input.version !== 1) {
    return {
      ok: false,
      error: `Unsupported resume version (${String(input.version)}). Expected version 1.`,
    };
  }

  const profile = normalizeProfile(input.profile);
  if (!profile) {
    return { ok: false, error: 'Invalid resume file: missing or malformed "profile" object.' };
  }

  const education = normalizeEducation(input.education);
  if (!education) {
    return { ok: false, error: 'Invalid resume file: "education" must be an array.' };
  }

  const skills = normalizeSkills(input.skills);
  if (!skills) {
    return { ok: false, error: 'Invalid resume file: "skills" must be an array.' };
  }

  const projects = normalizeProjects(input.projects);
  if (!projects) {
    return { ok: false, error: 'Invalid resume file: "projects" must be an array.' };
  }

  const experience = normalizeExperience(input.experience);
  if (!experience) {
    return { ok: false, error: 'Invalid resume file: "experience" must be an array.' };
  }

  const rawTheme = asString(input.themeColor, 'indigo') as ThemeColor;
  const themeColor: ThemeColor = VALID_THEMES.has(rawTheme) ? rawTheme : 'indigo';

  const hiddenSections = asStringArray(input.hiddenSections).filter((key) =>
    SECTION_KEYS.has(key as ResumeSectionKey)
  );

  return {
    ok: true,
    data: {
      version: 1,
      themeColor,
      profile,
      education,
      skills,
      projects,
      experience,
      sectionOrder: normalizeSectionOrder(input.sectionOrder),
      hiddenSections: Array.from(new Set(hiddenSections)),
    },
  };
}
