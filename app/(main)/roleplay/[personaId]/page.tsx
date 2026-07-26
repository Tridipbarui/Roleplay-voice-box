"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";
import Button from "@mui/material/Button";
import { PageHeader, ErrorState, PageLoader } from "@/components/common";
import { CallScreen } from "@/components/roleplay";
import { personaService } from "@/services";
import { getErrorMessage } from "@/utils";

export default function RoleplaySessionPage() {
  const { personaId } = useParams<{ personaId: string }>();

  const {
    data: persona,
    error,
    isLoading,
    mutate,
  } = useSWR(["persona", personaId], () => personaService.getPersonaById(personaId));

  return (
    <>
      <PageHeader title="Start Roleplay" subtitle={persona?.decisionMakerRole ?? "Loading…"} />
      {isLoading ? (
        <PageLoader label="Loading persona…" />
      ) : error ? (
        <ErrorState
          description={getErrorMessage(error, "Couldn't load this persona.")}
          action={
            <Button onClick={() => mutate()} variant="contained">
              Retry
            </Button>
          }
        />
      ) : persona ? (
        <CallScreen key={persona.id} persona={persona} />
      ) : null}
    </>
  );
}
