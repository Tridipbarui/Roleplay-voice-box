"use client";

import ButtonBase from "@mui/material/ButtonBase";
import CircularProgress from "@mui/material/CircularProgress";
import { keyframes } from "@mui/material/styles";
import MicOutlinedIcon from "@mui/icons-material/MicOutlined";
import MicOffOutlinedIcon from "@mui/icons-material/MicOffOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";

export type MicButtonPhase = "idle" | "connecting" | "listening" | "muted" | "ended";

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.45); }
  70% { box-shadow: 0 0 0 28px rgba(79, 70, 229, 0); }
  100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
`;

interface MicButtonProps {
  phase: MicButtonPhase;
  onClick: () => void;
}

export default function MicButton({ phase, onClick }: MicButtonProps) {
  const isListening = phase === "listening";

  return (
    <ButtonBase
      onClick={onClick}
      disabled={phase === "connecting"}
      aria-label={
        phase === "idle" || phase === "ended"
          ? "Start call"
          : isListening
            ? "Mute microphone"
            : "Unmute microphone"
      }
      sx={{
        width: 140,
        height: 140,
        borderRadius: "50%",
        bgcolor: isListening ? "primary.main" : "action.selected",
        color: isListening ? "primary.contrastText" : "text.primary",
        transition: "background-color 0.2s ease",
        animation: isListening ? `${pulse} 1.8s ease-out infinite` : "none",
        "&:hover": { bgcolor: isListening ? "primary.dark" : "action.hover" },
      }}
    >
      {phase === "connecting" && <CircularProgress size={40} color="inherit" />}
      {phase === "listening" && <MicOutlinedIcon sx={{ fontSize: 56 }} />}
      {phase === "muted" && <MicOffOutlinedIcon sx={{ fontSize: 56 }} />}
      {phase === "idle" && <MicOutlinedIcon sx={{ fontSize: 56 }} />}
      {phase === "ended" && <ReplayOutlinedIcon sx={{ fontSize: 56 }} />}
    </ButtonBase>
  );
}
