"use client";

import { useEffect, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { keyframes } from "@mui/material/styles";
import type { TranscriptMessage } from "@/types";
import { formatDuration } from "@/utils";

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
`;

interface TranscriptPanelProps {
  /** Full message history so far. Safe to grow this array over time (e.g. append as new turns arrive from a live session) — new messages are keyed by `id` and the panel auto-scrolls to reveal them. */
  messages: TranscriptMessage[];
  personaName: string;
  /** Set while more turns are expected (e.g. mid-call). Shows a "Live" badge and a typing indicator, giving the component somewhere to render activity before a real message object exists. */
  isLive?: boolean;
}

function TypingIndicatorBubble({ label }: { label: string }) {
  return (
    <Stack
      direction="row"
      spacing={1}
      role="status"
      aria-label={`${label} is typing`}
      sx={{ alignItems: "flex-end" }}
    >
      <Avatar sx={{ width: 28, height: 28, fontSize: 13 }} aria-hidden="true">
        {label[0]}
      </Avatar>
      <Paper
        variant="outlined"
        aria-hidden="true"
        sx={{ px: 1.5, py: 1.25, borderRadius: 2, display: "flex", gap: 0.5 }}
      >
        {[0, 1, 2].map((dot) => (
          <Box
            key={dot}
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: "text.secondary",
              animation: `${bounce} 1.2s ease-in-out ${dot * 0.2}s infinite`,
            }}
          />
        ))}
      </Paper>
    </Stack>
  );
}

export default function TranscriptPanel({
  messages,
  personaName,
  isLive = false,
}: TranscriptPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages.length, isLive]);

  const isEmpty = messages.length === 0 && !isLive;

  return (
    <Paper
      variant="outlined"
      sx={{ borderRadius: 3, display: "flex", flexDirection: "column", height: "100%" }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          Transcript
        </Typography>
        {isLive && (
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box
              aria-hidden="true"
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "error.main",
                animation: `${bounce} 1.2s ease-in-out infinite`,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Live
            </Typography>
          </Stack>
        )}
      </Stack>
      <Box
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation transcript"
        sx={{ flexGrow: 1, overflowY: "auto", p: 2, minHeight: 280, maxHeight: 420 }}
      >
        {isEmpty ? (
          <Typography variant="body2" color="text.secondary">
            The conversation transcript will appear here once the call starts.
          </Typography>
        ) : (
          <Stack spacing={1.5}>
            {messages.map((message) => {
              const isRep = message.speaker === "rep";
              const senderLabel = isRep ? "Sales Rep" : personaName;

              return (
                <Stack
                  key={message.id}
                  spacing={0.5}
                  sx={{ alignItems: isRep ? "flex-end" : "flex-start" }}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ flexDirection: isRep ? "row-reverse" : "row", alignItems: "baseline" }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {senderLabel}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDuration(Math.round(message.timestampMs / 1000))}
                    </Typography>
                  </Stack>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ flexDirection: isRep ? "row-reverse" : "row", alignItems: "flex-end" }}
                  >
                    <Avatar sx={{ width: 28, height: 28, fontSize: 13 }}>
                      {isRep ? "R" : personaName[0]}
                    </Avatar>
                    <Paper
                      variant="outlined"
                      sx={{
                        px: 1.5,
                        py: 1,
                        borderRadius: 2,
                        maxWidth: "75%",
                        bgcolor: isRep ? "primary.main" : "background.default",
                        color: isRep ? "primary.contrastText" : "text.primary",
                      }}
                    >
                      <Typography variant="body2">{message.text}</Typography>
                    </Paper>
                  </Stack>
                </Stack>
              );
            })}
            {isLive && <TypingIndicatorBubble label={personaName} />}
          </Stack>
        )}
      </Box>
    </Paper>
  );
}
