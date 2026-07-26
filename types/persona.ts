export interface Persona {
  id: string;
  industry: string;
  customerPersonality: string;
  difficulty: string;
  companySize: string;
  decisionMakerRole: string;
  budget: string;
  painPoints: string[];
  competitors: string[];
  possibleObjections: string[];
  createdAt: string;
}

export type CreatePersonaInput = Omit<Persona, "id" | "createdAt">;
export type UpdatePersonaInput = Partial<CreatePersonaInput>;
