import { create } from "zustand";

export type WizardAnswers = Record<string, string | number>;

interface WizardState {
  step: number;
  answers: WizardAnswers;
  setStep: (step: number) => void;
  setAnswer: (key: string, value: string | number) => void;
  reset: () => void;
}

const initialState = { step: 0, answers: {} };

export const useWizardStore = create<WizardState>((set) => ({
  ...initialState,
  setStep: (step) => set({ step }),
  setAnswer: (key, value) =>
    set((s) => ({ answers: { ...s.answers, [key]: value } })),
  reset: () => set(initialState),
}));

// 简单匹配逻辑：根据空间、精力等标签推荐
export function getMatchResult(answers: WizardAnswers): { species: string; name: string; tips: string } {
  const space = (answers.space as number) ?? 2;
  const energy = (answers.energy as number) ?? 2;
  const time = (answers.time as number) ?? 2;
  if (space <= 1 && time <= 1) {
    return { species: "猫", name: "猫咪", tips: "适合小空间、时间有限的家庭。建议先做接驾准备与体检。" };
  }
  if (energy >= 3 && space >= 3) {
    return { species: "狗", name: "狗狗", tips: "适合有大空间、能保证运动量的家庭。前 100 天请重视社会化与疫苗。" };
  }
  return { species: "猫或小型犬", name: "毛孩子", tips: "可根据接驾准备与养育指南，再决定具体品种。" };
}
