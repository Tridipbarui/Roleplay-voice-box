"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CallEndOutlinedIcon from "@mui/icons-material/CallEndOutlined";
import type { Persona, SessionStatus } from "@/types";
import { formatDuration, getErrorMessage } from "@/utils";
import { useRoleplaySocket, useSpeechRecognition, useSpeechSynthesis } from "@/hooks";
import { SurfaceCard } from "@/components/common";
import { roleplayService, transcriptService } from "@/services";
import {
  useConnectionStore,
  usePersonaStore,
  useSessionStore,
  useTranscriptStore,
  type ConnectionStatus,
} from "@/store";
import MicButton, { type MicButtonPhase } from "./MicButton";
import PersonaSummaryCard from "./PersonaSummaryCard";
import TranscriptPanel from "./TranscriptPanel";

const CALL_STATUS_LABEL: Record<SessionStatus, string> = {
  idle: "Not started",
  "in-progress": "In call",
  completed: "Call ended",
};

const CONNECTION_LABEL: Record<ConnectionStatus, string> = {
  connecting: "Connecting…",
  connected: "Connected",
  reconnecting: "Reconnecting…",
  disconnected: "Disconnected",
};

const CONNECTION_COLOR: Record<ConnectionStatus, string> = {
  connecting: "warning.main",
  connected: "success.main",
  reconnecting: "warning.main",
  disconnected: "text.disabled",
};

interface CallScreenProps {
  persona: Persona;
}

export default function CallScreen({ persona }: CallScreenProps) {
  const status = useSessionStore((state) => state.status);
  const elapsedSeconds = useSessionStore((state) => state.elapsedSeconds);
  const startSession = useSessionStore((state) => state.startSession);
  const endSession = useSessionStore((state) => state.endSession);
  const resetSession = useSessionStore((state) => state.resetSession);
  const tick = useSessionStore((state) => state.tick);

  const connectionStatus = useConnectionStore((state) => state.status);
  const setConnectionStatus = useConnectionStore((state) => state.setStatus);

  const messages = useTranscriptStore((state) => state.messages);
  const addMessage = useTranscriptStore((state) => state.addMessage);
  const clearMessages = useTranscriptStore((state) => state.clearMessages);

  const setPersona = usePersonaStore((state) => state.setPersona);

  const { speak, isSpeaking } = useSpeechSynthesis();

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isConnectingCall, setIsConnectingCall] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const endedRef = useRef(false);
  const sessionIdRef = useRef<string | null>(null);
  useEffect(() => {
    sessionIdRef.current = sessionId;
  }, [sessionId]);

  // Stores are global singletons rather than component-local state, so
  // they still need syncing here even though the parent remounts this
  // component (via a `key={persona.id}`) whenever the persona changes —
  // that remount already gives every other piece of state here (sessionId,
  // startError, isStreaming, the refs) a fresh value for free.
  useEffect(() => {
    setPersona(persona);
    resetSession();
    clearMessages();
  }, [persona, setPersona, resetSession, clearMessages]);

  useEffect(() => {
    if (status !== "in-progress") return;
    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [status, tick]);

  const handleEndCall = useCallback(
    (endedSessionId: string | null) => {
      if (endedSessionId && !endedRef.current) {
        endedRef.current = true;
        roleplayService.endSession(endedSessionId).catch(() => {
          // Best-effort: the call is ending client-side regardless.
        });
      }
      setSessionId(null);
      setIsStreaming(false);
      endSession();
    },
    [endSession],
  );

  const { connectionStatus: socketConnectionStatus, send } = useRoleplaySocket({
    sessionId,
    onMessage: (message) => {
      switch (message.type) {
        case "connection_status":
          setConnectionStatus(message.status);
          break;
        case "message_delta":
          setIsStreaming(true);
          break;
        case "transcript_message": {
          setIsStreaming(false);
          const transcriptMessage = {
            id: `${message.speaker}-${message.timestamp_ms}`,
            speaker: message.speaker,
            text: message.text,
            timestampMs: message.timestamp_ms,
          };
          addMessage(transcriptMessage);
          if (message.speaker === "ai-buyer") {
            speak(message.text);
          }
          if (sessionId) {
            transcriptService
              .appendMessage(sessionId, {
                speaker: transcriptMessage.speaker,
                text: transcriptMessage.text,
                timestampMs: transcriptMessage.timestampMs,
              })
              .catch(() => {
                // Best-effort persistence — the live transcript already
                // rendered from the socket regardless of whether this
                // write succeeds.
              });
          }
          break;
        }
        case "session_update":
          if (message.state.stage === "ended") {
            handleEndCall(sessionId);
          }
          break;
        case "error":
          setStartError(message.message);
          break;
      }
    },
  });

  const {
    isListening,
    start,
    stop,
    error: speechRecognitionError,
  } = useSpeechRecognition({
    onFinalTranscript: (text) => send({ type: "rep_utterance", text }),
  });

  useEffect(() => {
    setConnectionStatus(socketConnectionStatus);
  }, [socketConnectionStatus, setConnectionStatus]);

  // Single source of truth for actually starting/stopping recognition:
  // paused while muted-by-user, and auto-paused while the AI is composing
  // or speaking so its own voice doesn't get picked back up as rep input.
  // Reuses the existing "muted" MicButtonPhase for both cases — isListening
  // (derived below) doesn't need to know which reason applied.
  useEffect(() => {
    if (status !== "in-progress" || isMutedByUser) {
      stop();
      return;
    }
    if (isStreaming || isSpeaking) {
      stop();
    } else {
      start();
    }
  }, [status, isMutedByUser, isStreaming, isSpeaking, start, stop]);

  useEffect(() => {
    return () => {
      // Unmounting mid-call (navigating away) should still end the
      // session server-side rather than leaving it stuck in-progress.
      // Reads the ref (not the `sessionId` state closed over at mount
      // time) so this sees the session that's actually active when the
      // component unmounts.
      const activeSessionId = sessionIdRef.current;
      if (activeSessionId && !endedRef.current) {
        endedRef.current = true;
        roleplayService.endSession(activeSessionId).catch(() => {});
      }
    };
  }, []);

  const displayedError = startError ?? speechRecognitionError;

  const micPhase: MicButtonPhase =
    isConnectingCall || connectionStatus === "connecting"
      ? "connecting"
      : status === "completed"
        ? "ended"
        : status === "in-progress"
          ? isListening
            ? "listening"
            : "muted"
          : "idle";

  const micCaption: string =
    micPhase === "idle"
      ? "Tap to start the call"
      : micPhase === "connecting"
        ? "Connecting…"
        : micPhase === "listening"
          ? "Listening…"
          : micPhase === "muted"
            ? "Microphone muted"
            : "Tap to start a new call";

  const handleMicClick = async () => {
    if (isConnectingCall || connectionStatus === "connecting") return;

    if (status === "idle" || status === "completed") {
      setStartError(null);
      clearMessages();
      endedRef.current = false;
      setIsMutedByUser(false);
      setIsConnectingCall(true);
      try {
        const session = await roleplayService.startSession(persona.id);
        setSessionId(session.id);
        startSession(session.id);
      } catch (error) {
        setStartError(getErrorMessage(error, "Couldn't start the call. Please try again."));
      } finally {
        setIsConnectingCall(false);
      }
      return;
    }

    setIsMutedByUser((current) => !current);
  };

  return (
    <Stack spacing={3}>
      <PersonaSummaryCard persona={persona} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <SurfaceCard sx={{ height: "100%" }}>
            <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: CONNECTION_COLOR[connectionStatus],
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  {CONNECTION_LABEL[connectionStatus]}
                </Typography>
              </Stack>

              <Typography variant="overline" color="text.secondary">
                {CALL_STATUS_LABEL[status]}
              </Typography>

              <Typography variant="h3" sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
                {formatDuration(elapsedSeconds)}
              </Typography>

              <Box sx={{ py: 2 }}>
                <MicButton phase={micPhase} onClick={handleMicClick} />
              </Box>

              <Typography variant="body2" color="text.secondary">
                {micCaption}
              </Typography>

              {displayedError && (
                <Alert severity="error" sx={{ width: "100%" }}>
                  {displayedError}
                </Alert>
              )}

              <Button
                variant="contained"
                color="error"
                startIcon={<CallEndOutlinedIcon />}
                onClick={() => handleEndCall(sessionId)}
                disabled={status !== "in-progress"}
                sx={{ mt: 1 }}
              >
                End Call
              </Button>
            </Stack>
          </SurfaceCard>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <TranscriptPanel
            messages={messages}
            personaName={persona.decisionMakerRole}
            isLive={status === "in-progress" && isStreaming}
          />
        </Grid>
      </Grid>
    </Stack>
  );
}
