import type { ReactNode } from "react";
import Paper, { type PaperProps } from "@mui/material/Paper";

interface SurfaceCardProps extends Omit<PaperProps, "variant"> {
  children: ReactNode;
  /** Adds a subtle hover lift, for cards that are themselves clickable or contain a primary action. */
  interactive?: boolean;
}

export default function SurfaceCard({ children, interactive, sx, ...rest }: SurfaceCardProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
        borderRadius: 3,
        ...(interactive && {
          transition: "box-shadow 0.2s ease, transform 0.2s ease",
          "&:hover": { boxShadow: 4, transform: "translateY(-2px)" },
        }),
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Paper>
  );
}
