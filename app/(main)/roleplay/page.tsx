"use client";

import useSWR from "swr";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import RecordVoiceOverOutlinedIcon from "@mui/icons-material/RecordVoiceOverOutlined";
import { PageHeader, EmptyState, ErrorState, PageLoader, SurfaceCard } from "@/components/common";
import { personaService } from "@/services";
import { getDifficultyColor, getErrorMessage } from "@/utils";

export default function StartRoleplayPage() {
  const {
    data: personas,
    error,
    isLoading,
    mutate,
  } = useSWR("personas", () => personaService.getPersonas());

  return (
    <>
      <PageHeader title="Start Roleplay" subtitle="Choose a persona to practice against." />
      {isLoading ? (
        <PageLoader label="Loading personas…" />
      ) : error ? (
        <ErrorState
          description={getErrorMessage(error, "Couldn't load personas.")}
          action={
            <Button onClick={() => mutate()} variant="contained">
              Retry
            </Button>
          }
        />
      ) : !personas || personas.length === 0 ? (
        <EmptyState
          icon={<RecordVoiceOverOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />}
          title="No personas yet"
          description="Create a persona first, then start a roleplay call against it."
          action={
            <Button href="/personas/new" variant="contained" sx={{ mt: 2 }}>
              New Persona
            </Button>
          }
        />
      ) : (
        <Grid container spacing={2}>
          {personas.map((persona) => (
            <Grid key={persona.id} size={{ xs: 12, sm: 6 }}>
              <SurfaceCard interactive sx={{ height: "100%" }}>
                <Stack spacing={1.5} sx={{ height: "100%" }}>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
                    <Chip label={persona.industry} size="small" variant="outlined" />
                    <Chip
                      label={persona.difficulty}
                      size="small"
                      color={getDifficultyColor(persona.difficulty)}
                    />
                  </Stack>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {persona.decisionMakerRole}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                    {persona.customerPersonality} buyer at a {persona.companySize} company. Budget{" "}
                    {persona.budget}.
                  </Typography>
                  <Button href={`/roleplay/${persona.id}`} variant="contained" sx={{ mt: 1 }}>
                    Start Call
                  </Button>
                </Stack>
              </SurfaceCard>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
}
