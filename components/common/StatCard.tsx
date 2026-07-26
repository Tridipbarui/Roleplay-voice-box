import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";
import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";
import SurfaceCard from "./SurfaceCard";

export type StatTrend = "up" | "down" | "neutral";

export interface StatCardProps {
  label: string;
  value: string;
  caption?: string;
  icon: ReactNode;
  trend?: StatTrend;
}

export default function StatCard({ label, value, caption, icon, trend }: StatCardProps) {
  const trendColor = trend === "up" ? "success.main" : trend === "down" ? "error.main" : undefined;
  const TrendIcon =
    trend === "up" ? ArrowUpwardOutlinedIcon : trend === "down" ? ArrowDownwardOutlinedIcon : null;

  return (
    <SurfaceCard sx={{ height: "100%" }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Box
          aria-hidden="true"
          sx={{
            display: "flex",
            p: 1,
            borderRadius: 2,
            bgcolor: "action.hover",
            color: "primary.main",
          }}
        >
          {icon}
        </Box>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={0.5} sx={{ alignItems: "baseline", mt: 1.5 }}>
        {TrendIcon && <TrendIcon sx={{ fontSize: 18, color: trendColor }} />}
        <Typography variant="h4" sx={{ fontWeight: 600, color: trendColor }}>
          {value}
        </Typography>
      </Stack>

      {caption && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
          {caption}
        </Typography>
      )}
    </SurfaceCard>
  );
}
