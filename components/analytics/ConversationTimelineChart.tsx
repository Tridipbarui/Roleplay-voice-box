"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TimelinePoint } from "@/types";
import { SurfaceCard } from "@/components/common";

interface ConversationTimelineChartProps {
  timeline: TimelinePoint[];
}

export default function ConversationTimelineChart({ timeline }: ConversationTimelineChartProps) {
  const theme = useTheme();
  const data = timeline.map((point) => ({
    minute: `Min ${point.minute}`,
    "Sales Rep": point.repSeconds,
    Customer: point.customerSeconds,
  }));

  return (
    <SurfaceCard>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
        Conversation Timeline
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
        Talk time by speaker across the call, in seconds per minute.
      </Typography>
      <Box sx={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
            <XAxis dataKey="minute" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="Sales Rep"
              stackId="1"
              stroke={theme.palette.primary.main}
              fill={theme.palette.primary.main}
              fillOpacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="Customer"
              stackId="1"
              stroke={theme.palette.secondary.main}
              fill={theme.palette.secondary.main}
              fillOpacity={0.5}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </SurfaceCard>
  );
}
