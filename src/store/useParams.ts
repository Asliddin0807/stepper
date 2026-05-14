import { create } from 'zustand';

type FitnessState = {
  step: number;
  calories: number;
  setStep: (v: number) => void;
  setCalories: (v: number) => void;
};

export const useFitnessStore = create<FitnessState>(set => ({
  step: 0,
  speed: 0,
  calories: 0,
  setCalories: v => set({ calories: v }),

  setStep: v => set({ step: v }),
}));
