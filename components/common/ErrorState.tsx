import type { ReactNode } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ErrorOutlinedIcon from "@mui/icons-material/ErrorOutlined";
import SurfaceCard from "./SurfaceCard";

interface ErrorStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

export default function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  action,
}: ErrorStateProps) {
  return (
    <SurfaceCard
      role="alert"
      sx={{
        p: 6,
        textAlign: "center",
        "@keyframes fadeIn": {
          from: { opacity: 0, transform: "translateY(4px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        animation: "fadeIn 0.3s ease-out",
      }}
    >
      <Stack spacing={1.5} sx={{ alignItems: "center" }}>
        <ErrorOutlinedIcon sx={{ fontSize: 40 }} color="error" />
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
          {description}
        </Typography>
        {action}
      </Stack>
    </SurfaceCard>
  );
}
