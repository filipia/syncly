import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Curriculum, Source, Brief } from './lib/types';

type Store = {
  persona: 'manager' | 'learner' | null;
  userName: string;
  brief: Brief;
  sources: Source[];
  curriculum: Curriculum | null;
  published: boolean;
  currentDay: number;
  completedDays: number[];
  completedModules: Record<string, boolean>;
  quizScores: Record<number, number>;
  badges: number[];
  setPersona: (p: 'manager' | 'learner' | null) => void;
  setUserName: (n: string) => void;
  setBrief: (b: Partial<Brief>) => void;
  setSources: (s: Source[] | ((prev: Source[]) => Source[])) => void;
  setCurriculum: (c: Curriculum | null) => void;
  setPublished: (p: boolean) => void;
  setCurrentDay: (n: number) => void;
  completeModule: (id: string) => void;
  setQuizScore: (day: number, score: number) => void;
  reset: () => void;
};

const DEFAULT_BRIEF: Brief = {
  roleName: 'Account Executive',
  companyName: 'Acme',
  level: 'Mid-level',
  goals:
    'Ramp to full quota in 90 days. Confident running discovery and objection-handling in week one.',
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      persona: null,
      userName: 'Alex',
      brief: DEFAULT_BRIEF,
      sources: [],
      curriculum: null,
      published: false,
      currentDay: 1,
      completedDays: [],
      completedModules: {},
      quizScores: {},
      badges: [],
      setPersona: (persona) => set({ persona }),
      setUserName: (userName) => set({ userName }),
      setBrief: (patch) => set((s) => ({ brief: { ...s.brief, ...patch } })),
      setSources: (updater) =>
        set((s) => ({
          sources:
            typeof updater === 'function' ? (updater as (p: Source[]) => Source[])(s.sources) : updater,
        })),
      setCurriculum: (curriculum) => set({ curriculum }),
      setPublished: (published) => set({ published }),
      setCurrentDay: (currentDay) => set({ currentDay }),
      completeModule: (id) =>
        set((s) => ({ completedModules: { ...s.completedModules, [id]: true } })),
      setQuizScore: (day, score) =>
        set((s) => {
          const badges = [...s.badges];
          const completedDays = [...s.completedDays];
          let currentDay = s.currentDay;
          if (score >= 70) {
            if (!badges.includes(day)) badges.push(day);
            if (!completedDays.includes(day)) completedDays.push(day);
            currentDay = Math.max(currentDay, Math.min(5, day + 1));
          }
          return {
            quizScores: { ...s.quizScores, [day]: score },
            badges,
            completedDays,
            currentDay,
          };
        }),
      reset: () =>
        set({
          persona: null,
          userName: 'Alex',
          brief: DEFAULT_BRIEF,
          sources: [],
          curriculum: null,
          published: false,
          currentDay: 1,
          completedDays: [],
          completedModules: {},
          quizScores: {},
          badges: [],
        }),
    }),
    {
      name: 'syncly-demo',
      version: 2,
      migrate: () => ({
        persona: null,
        userName: 'Alex',
        brief: DEFAULT_BRIEF,
        sources: [],
        curriculum: null,
        published: false,
        currentDay: 1,
        completedDays: [],
        completedModules: {},
        quizScores: {},
        badges: [],
      }),
    }
  )
);
