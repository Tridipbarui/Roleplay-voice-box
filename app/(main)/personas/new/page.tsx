"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/common";
import { PersonaConfigForm, type PersonaConfigFormValues } from "@/components/personas";
import { personaService } from "@/services";
import { DEFAULT_PERSONA_VALUES } from "./_data/default-persona";

export default function PersonaConfigurationPage() {
  const router = useRouter();

  const handleSubmit = async (values: PersonaConfigFormValues) => {
    await personaService.createPersona(values);
    router.push("/personas");
  };

  return (
    <>
      <PageHeader
        title="Persona Configuration"
        subtitle="Define the AI buyer persona your reps will practice against."
      />
      <PersonaConfigForm
        defaultValues={DEFAULT_PERSONA_VALUES}
        onSubmit={handleSubmit}
        submitLabel="Create Persona"
        submittingLabel="Creating…"
      />
    </>
  );
}
