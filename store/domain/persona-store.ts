import { create } from "zustand";
import type { Persona } from "@/types";

/**
 * Holds the persona for whichever roleplay session is currently active, so
 * any component in the tree — not just the call screen that received it as
 * a route param — can read who the user is currently practicing against.
 */
interface PersonaState {
  persona: Persona | null;
  setPersona: (persona: Persona) => void;
  clearPersona: () => void;
}

export const usePersonaStore = create<PersonaState>()((set) => ({
  persona: null,
  setPersona: (persona) => set({ persona }),
  clearPersona: () => set({ persona: null }),
}));
