'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { useDebouncedEffect } from '@/hooks/useDebouncedEffect';
import {
  SAMPLE_RESUME_STATE,
  createEmptyResumeState,
  createId,
} from '@/lib/defaultState';
import { loadState, saveState } from '@/lib/storage';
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

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export type ToastVariant = 'info' | 'success' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

export type SectionItemMap = {
  education: EducationItem;
  skills: SkillGroup;
  projects: ProjectItem;
  experience: ExperienceItem;
};

export type ResumeAction =
  | { type: 'SET_THEME'; payload: ThemeColor }
  | { type: 'UPDATE_PROFILE'; payload: Partial<Profile> }
  | {
      type: 'ADD_ITEM';
      section: 'education';
      item?: EducationItem;
      insertAfterId?: string;
    }
  | {
      type: 'ADD_ITEM';
      section: 'skills';
      item?: SkillGroup;
      insertAfterId?: string;
    }
  | {
      type: 'ADD_ITEM';
      section: 'projects';
      item?: ProjectItem;
      insertAfterId?: string;
    }
  | {
      type: 'ADD_ITEM';
      section: 'experience';
      item?: ExperienceItem;
      insertAfterId?: string;
    }
  | {
      type: 'UPDATE_ITEM';
      section: 'education';
      id: string;
      patch: Partial<EducationItem>;
    }
  | {
      type: 'UPDATE_ITEM';
      section: 'skills';
      id: string;
      patch: Partial<SkillGroup>;
    }
  | {
      type: 'UPDATE_ITEM';
      section: 'projects';
      id: string;
      patch: Partial<ProjectItem>;
    }
  | {
      type: 'UPDATE_ITEM';
      section: 'experience';
      id: string;
      patch: Partial<ExperienceItem>;
    }
  | { type: 'REMOVE_ITEM'; section: ResumeSectionKey; id: string }
  | {
      type: 'REORDER_ITEM';
      section: ResumeSectionKey;
      fromIndex: number;
      toIndex: number;
    }
  | { type: 'MOVE_SECTION'; section: ResumeSectionKey; direction: 'up' | 'down' }
  | { type: 'TOGGLE_SECTION'; section: ResumeSectionKey }
  | { type: 'HYDRATE'; payload: ResumeState }
  | { type: 'RESET'; payload?: ResumeState };

function createDefaultItem(section: 'education'): EducationItem;
function createDefaultItem(section: 'skills'): SkillGroup;
function createDefaultItem(section: 'projects'): ProjectItem;
function createDefaultItem(section: 'experience'): ExperienceItem;
function createDefaultItem(
  section: ResumeSectionKey
): EducationItem | SkillGroup | ProjectItem | ExperienceItem {
  switch (section) {
    case 'education':
      return {
        id: createId(),
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        grade: '',
        details: '',
      };
    case 'skills':
      return {
        id: createId(),
        category: '',
        items: [],
      };
    case 'projects':
      return {
        id: createId(),
        name: '',
        tech: '',
        link: '',
        startDate: '',
        endDate: '',
        bullets: [],
      };
    case 'experience':
      return {
        id: createId(),
        company: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        bullets: [],
      };
  }
}

function insertItem<T extends { id: string }>(
  list: T[],
  newItem: T,
  insertAfterId?: string
): T[] {
  if (!insertAfterId) {
    return [...list, newItem];
  }
  const idx = list.findIndex((item) => item.id === insertAfterId);
  if (idx === -1) {
    return [...list, newItem];
  }
  const next = [...list];
  next.splice(idx + 1, 0, newItem);
  return next;
}

function reorderList<T>(list: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= list.length ||
    toIndex >= list.length ||
    fromIndex === toIndex
  ) {
    return list;
  }
  const next = [...list];
  const [moved] = next.splice(fromIndex, 1);
  if (moved === undefined) return list;
  next.splice(toIndex, 0, moved);
  return next;
}

export function resumeReducer(state: ResumeState, action: ResumeAction): ResumeState {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, themeColor: action.payload };

    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: { ...state.profile, ...action.payload },
      };

    case 'ADD_ITEM': {
      switch (action.section) {
        case 'education': {
          const item = action.item ?? createDefaultItem('education');
          return {
            ...state,
            education: insertItem(state.education, item, action.insertAfterId),
          };
        }
        case 'skills': {
          const item = action.item ?? createDefaultItem('skills');
          return {
            ...state,
            skills: insertItem(state.skills, item, action.insertAfterId),
          };
        }
        case 'projects': {
          const item = action.item ?? createDefaultItem('projects');
          return {
            ...state,
            projects: insertItem(state.projects, item, action.insertAfterId),
          };
        }
        case 'experience': {
          const item = action.item ?? createDefaultItem('experience');
          return {
            ...state,
            experience: insertItem(state.experience, item, action.insertAfterId),
          };
        }
      }
    }

    case 'UPDATE_ITEM': {
      switch (action.section) {
        case 'education':
          return {
            ...state,
            education: state.education.map((item) =>
              item.id === action.id ? { ...item, ...action.patch } : item
            ),
          };
        case 'skills':
          return {
            ...state,
            skills: state.skills.map((item) =>
              item.id === action.id ? { ...item, ...action.patch } : item
            ),
          };
        case 'projects':
          return {
            ...state,
            projects: state.projects.map((item) =>
              item.id === action.id ? { ...item, ...action.patch } : item
            ),
          };
        case 'experience':
          return {
            ...state,
            experience: state.experience.map((item) =>
              item.id === action.id ? { ...item, ...action.patch } : item
            ),
          };
      }
    }

    case 'REMOVE_ITEM': {
      switch (action.section) {
        case 'education':
          return {
            ...state,
            education: state.education.filter((item) => item.id !== action.id),
          };
        case 'skills':
          return {
            ...state,
            skills: state.skills.filter((item) => item.id !== action.id),
          };
        case 'projects':
          return {
            ...state,
            projects: state.projects.filter((item) => item.id !== action.id),
          };
        case 'experience':
          return {
            ...state,
            experience: state.experience.filter((item) => item.id !== action.id),
          };
      }
    }

    case 'REORDER_ITEM': {
      switch (action.section) {
        case 'education':
          return {
            ...state,
            education: reorderList(state.education, action.fromIndex, action.toIndex),
          };
        case 'skills':
          return {
            ...state,
            skills: reorderList(state.skills, action.fromIndex, action.toIndex),
          };
        case 'projects':
          return {
            ...state,
            projects: reorderList(state.projects, action.fromIndex, action.toIndex),
          };
        case 'experience':
          return {
            ...state,
            experience: reorderList(state.experience, action.fromIndex, action.toIndex),
          };
      }
    }

    case 'MOVE_SECTION': {
      const idx = state.sectionOrder.indexOf(action.section);
      if (idx === -1) return state;
      const targetIdx = action.direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= state.sectionOrder.length) return state;
      return {
        ...state,
        sectionOrder: reorderList(state.sectionOrder, idx, targetIdx),
      };
    }

    case 'TOGGLE_SECTION': {
      const isHidden = state.hiddenSections.includes(action.section);
      return {
        ...state,
        hiddenSections: isHidden
          ? state.hiddenSections.filter((s) => s !== action.section)
          : [...state.hiddenSections, action.section],
      };
    }

    case 'HYDRATE':
      return action.payload;

    case 'RESET':
      return action.payload ?? createEmptyResumeState();
  }
}

interface ResumeContextValue {
  state: ResumeState;
  dispatch: React.Dispatch<ResumeAction>;
  hydrated: boolean;
  saveStatus: SaveStatus;
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [state, rawDispatch] = useReducer(resumeReducer, SAMPLE_RESUME_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const skipNextSaveRef = useRef(true);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const showToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = createId();
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
  }, []);

  // Hydrate from localStorage on client mount to prevent SSR/CSR mismatch
  useEffect(() => {
    const loaded = loadState();
    skipNextSaveRef.current = true;
    rawDispatch({ type: 'HYDRATE', payload: loaded.state });
    setHydrated(true);
    setSaveStatus(loaded.fromStorage ? 'saved' : 'idle');

    if (loaded.error) {
      showToast({
        title: 'Storage notice',
        description: loaded.error,
        variant: 'error',
      });
    }
  }, [showToast]);

  const dispatch = useCallback((action: ResumeAction) => {
    setSaveStatus((prev) => (prev === 'idle' ? 'saving' : 'saving'));
    rawDispatch(action);
  }, []);

  useDebouncedEffect(
    () => {
      if (!hydrated) return;
      if (skipNextSaveRef.current) {
        skipNextSaveRef.current = false;
        return;
      }

      const result = saveState(state);
      if (result.ok) {
        setSaveStatus('saved');
      } else {
        setSaveStatus('error');
        showToast({
          title: 'Autosave failed',
          description: result.error,
          variant: 'error',
        });
      }
    },
    [state, hydrated, showToast],
    500
  );

  const value = useMemo<ResumeContextValue>(
    () => ({
      state,
      dispatch,
      hydrated,
      saveStatus,
      toasts,
      showToast,
      dismissToast,
      clearToasts,
    }),
    [state, dispatch, hydrated, saveStatus, toasts, showToast, dismissToast, clearToasts]
  );

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return ctx;
}
