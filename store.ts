import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Curriculum } from './lib/types';

type Store = {
  persona: 'manager' | 'learner' | null;
  userName: string;
  curriculum: Curriculum | null;
  completedModules: Record<string, boolean>;
  quizScores: Record<number, number>;
  badges: string[];
  setPersona: (p: 'manager' | 'learner') => void;
  setUserName: (n: string) => void;
  setCurriculum: (c: Curriculum) => void;
  completeModule: (id: string) => void;
  setQuizScore: (day: number, score: number) => void;
  reset: () => void;
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      persona: null,
      userName: '',
      curriculum: null,
      completedModules: {},
      quizScores: {},
      badges: [],
      setPersona: (persona) => set({ persona }),
      setUserName: (userName) => set({ userName }),
      setCurriculum: (curriculum) => set({ curriculum }),
      completeModule: (id) =>
        set((s) => ({ completedModules: { ...s.completedModules, [id]: true } })),
      setQuizScore: (day, score) =>
        set((s) => {
          const badges = [...s.badges];
          if (score >= 70 && !badges.includes(`day-${day}`)) badges.push(`day-${day}`);
          return {
            quizScores: { ...s.quizScores, [day]: score },
            badges,
          };
        }),
      reset: () =>
        set({
          persona: null,
          userName: '',
          curriculum: null,
          completedModules: {},
          quizScores: {},
          badges: [],
        }),
    }),
    { name: 'syncly-demo' }
  )
);
