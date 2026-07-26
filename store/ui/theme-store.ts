import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ColorMode = "light" | "dark";

interface ThemeState {
  mode: ColorMode;
  toggleColorMode: () => void;
  setColorMode: (mode: ColorMode) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "light",
      toggleColorMode: () => set((state) => ({ mode: state.mode === "light" ? "dark" : "light" })),
      setColorMode: (mode) => set({ mode }),
    }),
    { name: "color-mode" },
  ),
);
