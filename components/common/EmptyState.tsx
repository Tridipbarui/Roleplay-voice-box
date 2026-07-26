import type { ReactNode } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SurfaceCard from "./SurfaceCard";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <SurfaceCard
      sx={{
        p: 6,
        borderStyle: "dashed",
        textAlign: "center",
        "@keyframes fadeIn": {
          from: { opacity: 0, transform: "translateY(4px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        animation: "fadeIn 0.3s ease-out",
      }}
    >
      <Stack spacing={1} sx={{ alignItems: "center" }}>
        {icon}
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
            {description}
          </Typography>
        )}
        {action}
      </Stack>
    </SurfaceCard>
  );
}
