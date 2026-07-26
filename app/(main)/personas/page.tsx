"use client";

import { useState } from "react";
import useSWR from "swr";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { PageHeader, EmptyState, ErrorState, PageLoader, SurfaceCard } from "@/components/common";
import { personaService } from "@/services";
import { getDifficultyColor, getErrorMessage } from "@/utils";

export default function PersonasPage() {
  const {
    data: personas,
    error,
    isLoading,
    mutate,
  } = useSWR("personas", () => personaService.getPersonas());
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDelete = async (personaId: string) => {
    setDeletingId(personaId);
    setDeleteError(null);
    try {
      await personaService.deletePersona(personaId);
      await mutate();
    } catch (err) {
      setDeleteError(getErrorMessage(err, "Couldn't delete this persona."));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Personas"
        subtitle="Manage the AI buyer personas used in your roleplays."
        action={
          <Button href="/personas/new" variant="contained" startIcon={<AddOutlinedIcon />}>
            New Persona
          </Button>
        }
      />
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
          icon={<GroupsOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />}
          title="No personas yet"
          description="Create a persona to start practicing roleplay calls."
        />
      ) : (
        <>
          {deleteError && (
            <ErrorState
              description={deleteError}
              action={
                <Button onClick={() => setDeleteError(null)} variant="outlined">
                  Dismiss
                </Button>
              }
            />
          )}
          <Grid container spacing={2}>
            {personas.map((persona) => (
              <Grid key={persona.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <SurfaceCard sx={{ height: "100%" }}>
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
                      {persona.customerPersonality} · {persona.companySize} · Budget{" "}
                      {persona.budget}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Button
                        href={`/roleplay/${persona.id}`}
                        variant="contained"
                        size="small"
                        sx={{ flexGrow: 1 }}
                      >
                        Start Roleplay
                      </Button>
                      <IconButton
                        href={`/personas/${persona.id}/edit`}
                        size="small"
                        aria-label="Edit persona"
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDelete(persona.id)}
                        disabled={deletingId === persona.id}
                        size="small"
                        aria-label="Delete persona"
                      >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>
                </SurfaceCard>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </>
  );
}
