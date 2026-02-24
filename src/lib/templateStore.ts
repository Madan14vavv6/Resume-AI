"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TemplateType = "classic" | "modern" | "minimal";

export type ColorTheme = "teal" | "navy" | "burgundy" | "forest" | "charcoal";

export const colorThemes: Record<ColorTheme, { name: string; hsl: string; hex: string }> = {
  teal: { name: "Teal", hsl: "hsl(168, 60%, 40%)", hex: "#28a382" },
  navy: { name: "Navy", hsl: "hsl(220, 60%, 35%)", hex: "#234a8c" },
  burgundy: { name: "Burgundy", hsl: "hsl(345, 60%, 35%)", hex: "#8c2345" },
  forest: { name: "Forest", hsl: "hsl(150, 50%, 30%)", hex: "#26734d" },
  charcoal: { name: "Charcoal", hsl: "hsl(0, 0%, 25%)", hex: "#404040" },
};

interface TemplateStore {
  template: TemplateType;
  colorTheme: ColorTheme;
  setTemplate: (template: TemplateType) => void;
  setColorTheme: (color: ColorTheme) => void;
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set) => ({
      template: "classic",
      colorTheme: "teal",
      setTemplate: (template) => set({ template }),
      setColorTheme: (colorTheme) => set({ colorTheme }),
    }),
    {
      name: "templateSettings",
    }
  )
);
