"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";
import { getScoreTier } from "@/utils";
import { SurfaceCard } from "@/components/common";

interface OverallScoreGaugeProps {
  score: number;
  summary: string;
}

export default function OverallScoreGauge({ score, summary }: OverallScoreGaugeProps) {
  const theme = useTheme();
  const tier = getScoreTier(score, 100);
  const color = theme.palette[tier].main;
  const data = [{ name: "Score", value: score }];

  return (
    <SurfaceCard sx={{ height: "100%" }}>
      <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center", height: "100%" }}>
        <Typography variant="overline" color="text.secondary">
          Overall Score
        </Typography>
        <Box sx={{ position: "relative", width: 220, height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={data}
              innerRadius="75%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              barSize={16}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" fill={color} background cornerRadius={8} />
            </RadialBarChart>
          </ResponsiveContainer>
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              {score}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              out of 100
            </Typography>
          </Box>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
          {summary}
        </Typography>
      </Stack>
    </SurfaceCard>
  );
}
