"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { PerformanceMetric } from "@/types";
import { getScoreTier } from "@/utils";
import { SurfaceCard } from "@/components/common";

interface ScoreBreakdownChartProps {
  metrics: PerformanceMetric[];
}

export default function ScoreBreakdownChart({ metrics }: ScoreBreakdownChartProps) {
  const theme = useTheme();

  return (
    <SurfaceCard>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
        Score Breakdown
      </Typography>
      <Box sx={{ height: Math.max(260, metrics.length * 48) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={metrics} layout="vertical" margin={{ left: 24 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.palette.divider}
              horizontal={false}
            />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="label" width={140} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={18}>
              {metrics.map((metric) => (
                <Cell
                  key={metric.label}
                  fill={theme.palette[getScoreTier(metric.value, metric.maxValue)].main}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </SurfaceCard>
  );
}
