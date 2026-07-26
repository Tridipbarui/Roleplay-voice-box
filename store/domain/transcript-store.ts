import { create } from "zustand";
import type { TranscriptMessage } from "@/types";

interface TranscriptState {
  messages: TranscriptMessage[];
  addMessage: (message: TranscriptMessage) => void;
  setMessages: (messages: TranscriptMessage[]) => void;
  clearMessages: () => void;
}

export const useTranscriptStore = create<TranscriptState>()((set) => ({
  messages: [],
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messages) => set({ messages }),
  clearMessages: () => set({ messages: [] }),
}));
