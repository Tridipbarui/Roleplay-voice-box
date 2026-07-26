"use client";

import { useParams, useRouter } from "next/navigation";
import useSWR from "swr";
import Button from "@mui/material/Button";
import { PageHeader, ErrorState, PageLoader } from "@/components/common";
import { PersonaConfigForm, type PersonaConfigFormValues } from "@/components/personas";
import { personaService } from "@/services";
import { getErrorMessage } from "@/utils";

export default function EditPersonaPage() {
  const router = useRouter();
  const { personaId } = useParams<{ personaId: string }>();

  const {
    data: persona,
    error,
    isLoading,
    mutate,
  } = useSWR(["persona", personaId], () => personaService.getPersonaById(personaId));

  const handleSubmit = async (values: PersonaConfigFormValues) => {
    await personaService.updatePersona(personaId, values);
    router.push("/personas");
  };

  return (
    <>
      <PageHeader title="Edit Persona" subtitle="Update this AI buyer persona's configuration." />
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
        <PersonaConfigForm
          key={persona.id}
          defaultValues={
            {
              industry: persona.industry,
              customerPersonality: persona.customerPersonality,
              difficulty: persona.difficulty,
              companySize: persona.companySize,
              decisionMakerRole: persona.decisionMakerRole,
              budget: persona.budget,
              painPoints: persona.painPoints,
              competitors: persona.competitors,
              possibleObjections: persona.possibleObjections,
            } as PersonaConfigFormValues
          }
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
          submittingLabel="Saving…"
        />
      ) : null}
    </>
  );
}
