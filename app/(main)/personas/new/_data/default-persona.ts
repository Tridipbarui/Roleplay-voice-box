import type { PersonaConfigFormValues } from "@/components/personas";

export const DEFAULT_PERSONA_VALUES: PersonaConfigFormValues = {
  industry: "SaaS / Technology",
  customerPersonality: "Analytical",
  difficulty: "intermediate",
  companySize: "51–200 employees",
  decisionMakerRole: "VP of Sales",
  budget: "$25,000 – $100,000",
  painPoints: ["High operational costs", "Disconnected tools / data silos"],
  competitors: ["Salesforce", "HubSpot"],
  possibleObjections: ["Price is too high", "Need approval from other stakeholders"],
};
