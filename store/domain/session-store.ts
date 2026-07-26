import { create } from "zustand";
import type { SessionStatus } from "@/types";

interface SessionState {
  sessionId: string | null;
  status: SessionStatus;
  elapsedSeconds: number;
  startSession: (sessionId: string) => void;
  endSession: () => void;
  resetSession: () => void;
  tick: () => void;
}

export const useSessionStore = create<SessionState>()((set) => ({
  sessionId: null,
  status: "idle",
  elapsedSeconds: 0,
  startSession: (sessionId) => set({ sessionId, status: "in-progress", elapsedSeconds: 0 }),
  endSession: () => set({ status: "completed" }),
  resetSession: () => set({ sessionId: null, status: "idle", elapsedSeconds: 0 }),
  tick: () => set((state) => ({ elapsedSeconds: state.elapsedSeconds + 1 })),
}));
