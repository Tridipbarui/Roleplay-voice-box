import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import { SurfaceCard } from "@/components/common";

export type InsightTone = "positive" | "negative" | "suggestion";

interface InsightListProps {
  title: string;
  tone: InsightTone;
  items: string[];
}

const TONE_META = {
  positive: { Icon: CheckCircleOutlineIcon, color: "success.main" },
  negative: { Icon: ErrorOutlineIcon, color: "error.main" },
  suggestion: { Icon: LightbulbOutlinedIcon, color: "info.main" },
} as const;

export default function InsightList({ title, tone, items }: InsightListProps) {
  const { Icon, color } = TONE_META[tone];

  return (
    <SurfaceCard sx={{ height: "100%" }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
      <Stack spacing={1.5}>
        {items.map((item) => (
          <Stack key={item} direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
            <Icon sx={{ fontSize: 20, color, mt: "2px" }} />
            <Typography variant="body2">{item}</Typography>
          </Stack>
        ))}
      </Stack>
    </SurfaceCard>
  );
}
