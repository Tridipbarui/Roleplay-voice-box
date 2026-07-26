"use client";

import { useRef, useState } from "react";

interface UseSpeechSynthesisResult {
  /** Speaks the given text aloud via the browser's SpeechSynthesis. */
  speak: (text: string) => void;
  isSpeaking: boolean;
}

/** Thin wrapper around the browser's SpeechSynthesis (Web Speech API) for
 * voicing the AI buyer's replies. Cancel-then-speak rather than queueing:
 * the live conversation only ever has one AI turn in flight at a time, so
 * queueing has no benefit, while cancel-then-speak protects against edge
 * cases (a dev-mode double-invoked effect, a reconnect replaying a
 * message) that would otherwise garble two utterances together.
 */
export function useSpeechSynthesis(): UseSpeechSynthesisResult {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const lastSpokenRef = useRef<string | null>(null);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    if (text === lastSpokenRef.current) return; // skip an identical consecutive call
    lastSpokenRef.current = text;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  return { speak, isSpeaking };
}
