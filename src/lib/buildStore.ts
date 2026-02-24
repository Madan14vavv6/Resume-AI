"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface StepData {
  completed: boolean;
  artifactUrl?: string;
  proofInputs: Record<string, string>;
}

export interface BuildState {
  currentStep: number;
  steps: Record<number, StepData>;
  lovableLink: string;
  githubLink: string;
  deployLink: string;
  
  // Actions
  setCurrentStep: (step: number) => void;
  completeStep: (step: number, artifactUrl?: string) => void;
  setStepProof: (step: number, proofId: string, value: string) => void;
  canAccessStep: (step: number) => boolean;
  setLovableLink: (url: string) => void;
  setGithubLink: (url: string) => void;
  setDeployLink: (url: string) => void;
  reset: () => void;
}

const initialSteps: Record<number, StepData> = {
  1: { completed: false, proofInputs: {} },
  2: { completed: false, proofInputs: {} },
  3: { completed: false, proofInputs: {} },
  4: { completed: false, proofInputs: {} },
  5: { completed: false, proofInputs: {} },
  6: { completed: false, proofInputs: {} },
  7: { completed: false, proofInputs: {} },
  8: { completed: false, proofInputs: {} },
};

export const useBuildStore = create<BuildState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      steps: initialSteps,
      lovableLink: "",
      githubLink: "",
      deployLink: "",

      setCurrentStep: (step) => {
        if (get().canAccessStep(step)) {
          set({ currentStep: step });
        }
      },

      completeStep: (step, artifactUrl) => {
        set((state) => ({
          steps: {
            ...state.steps,
            [step]: {
              ...state.steps[step],
              completed: true,
              artifactUrl,
            },
          },
        }));
      },

      setStepProof: (step, proofId, value) => {
        set((state) => ({
          steps: {
            ...state.steps,
            [step]: {
              ...state.steps[step],
              proofInputs: {
                ...state.steps[step].proofInputs,
                [proofId]: value,
              },
            },
          },
        }));
      },

      canAccessStep: (step) => {
        const { steps } = get();
        // Step 1 is always accessible
        if (step === 1) return true;
        // Other steps require previous step to be completed
        return steps[step - 1]?.completed === true;
      },

      setLovableLink: (url) => set({ lovableLink: url }),
      setGithubLink: (url) => set({ githubLink: url }),
      setDeployLink: (url) => set({ deployLink: url }),

      reset: () => {
        set({
          currentStep: 1,
          steps: initialSteps,
          lovableLink: "",
          githubLink: "",
          deployLink: "",
        });
      },
    }),
    {
      name: "kodnest-build-storage",
    }
  )
);
