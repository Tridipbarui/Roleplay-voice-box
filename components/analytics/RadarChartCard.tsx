"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { PerformanceMetric } from "@/types";
import { SurfaceCard } from "@/components/common";

interface RadarChartCardProps {
  metrics: PerformanceMetric[];
}

export default function RadarChartCard({ metrics }: RadarChartCardProps) {
  const theme = useTheme();
  const data = metrics.map((metric) => ({ label: metric.label, value: metric.value }));

  return (
    <SurfaceCard sx={{ height: "100%" }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
        Skill Radar
      </Typography>
      <Box sx={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="75%">
            <PolarGrid stroke={theme.palette.divider} />
            <PolarAngleAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Score"
              dataKey="value"
              stroke={theme.palette.primary.main}
              fill={theme.palette.primary.main}
              fillOpacity={0.35}
            />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </Box>
    </SurfaceCard>
  );
}
