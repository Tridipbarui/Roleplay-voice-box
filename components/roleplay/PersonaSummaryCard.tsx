import Avatar from "@mui/material/Avatar";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Persona } from "@/types";
import { getDifficultyColor } from "@/utils";
import { SurfaceCard } from "@/components/common";

interface PersonaSummaryCardProps {
  persona: Persona;
}

export default function PersonaSummaryCard({ persona }: PersonaSummaryCardProps) {
  const initials = persona.decisionMakerRole
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <SurfaceCard>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { sm: "center" } }}
      >
        <Avatar sx={{ width: 56, height: 56, bgcolor: "primary.main" }}>{initials}</Avatar>
        <Stack spacing={0.5} sx={{ flexGrow: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {persona.decisionMakerRole}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {persona.customerPersonality} · {persona.companySize}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
          <Chip label={persona.industry} size="small" variant="outlined" />
          <Chip
            label={persona.difficulty}
            size="small"
            color={getDifficultyColor(persona.difficulty)}
          />
        </Stack>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Budget {persona.budget} · Pain points: {persona.painPoints.join(", ")}
      </Typography>
    </SurfaceCard>
  );
}
