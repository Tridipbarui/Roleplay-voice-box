"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseSpeechRecognitionOptions {
  /** Called once per finalized utterance (never for interim/partial
   * results) — see CallScreen, which forwards this straight to the
   * roleplay WebSocket as a rep_utterance message. */
  onFinalTranscript: (text: string) => void;
}

interface UseSpeechRecognitionResult {
  isListening: boolean;
  error: string | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionConstructor(): typeof SpeechRecognition | null {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null;
}

/** Thin wrapper around the browser's SpeechRecognition (Web Speech API) —
 * continuous, interim-results-enabled listening that reports only
 * finalized utterances to the caller. Not supported in every browser
 * (notably Firefox); start() surfaces that via `error` rather than
 * throwing, so CallScreen can show it the same way it shows any other
 * call-start failure.
 */
export function useSpeechRecognition({
  onFinalTranscript,
}: UseSpeechRecognitionOptions): UseSpeechRecognitionResult {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  // Tracks intent separately from isListening: SpeechRecognition auto-stops
  // after a silence gap even in continuous mode, and onend should only
  // restart it if the caller still wants to be listening.
  const shouldListenRef = useRef(false);

  // "Latest ref" pattern for onFinalTranscript: the recognition instance's
  // onresult handler is assigned once (inside getRecognition, built only
  // on first use) and can't call a value from an effect event, since it's
  // a plain DOM-style callback rather than an effect body — so it reads
  // this ref instead, kept current via the effect below.
  const onFinalTranscriptRef = useRef(onFinalTranscript);
  useEffect(() => {
    onFinalTranscriptRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const getRecognition = useCallback((): SpeechRecognition | null => {
    if (recognitionRef.current) return recognitionRef.current;

    const RecognitionCtor = getSpeechRecognitionConstructor();
    if (!RecognitionCtor) return null;

    const recognition = new RecognitionCtor();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (!result.isFinal) continue;
        const text = result[0]?.transcript.trim();
        if (text) onFinalTranscriptRef.current(text);
      }
    };

    recognition.onend = () => {
      if (shouldListenRef.current) {
        try {
          recognition.start();
        } catch {
          // Already starting (rapid onend/start race) — ignore.
        }
      } else {
        setIsListening(false);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "no-speech") return; // transient — onend restarts it
      shouldListenRef.current = false;
      setIsListening(false);
      setError(
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Microphone access was denied."
          : "Speech recognition failed.",
      );
    };

    recognitionRef.current = recognition;
    return recognition;
  }, []);

  // Stable identities (empty deps) so callers depending on start/stop in
  // an effect (see CallScreen's auto-pause effect) don't re-run on every
  // unrelated render.
  const start = useCallback(() => {
    const recognition = getRecognition();
    if (!recognition) {
      setError("Speech recognition isn't supported in this browser.");
      return;
    }
    setError(null);
    shouldListenRef.current = true;
    setIsListening(true);
    try {
      recognition.start();
    } catch {
      // Already running (e.g. a rapid double-click) — ignore.
    }
  }, [getRecognition]);

  const stop = useCallback(() => {
    shouldListenRef.current = false;
    setIsListening(false);
    recognitionRef.current?.stop();
  }, []);

  return { isListening, error, start, stop };
}
