import { z } from "zod";

export const INDUSTRIES = [
  "SaaS / Technology",
  "Financial Services",
  "Healthcare",
  "Manufacturing",
  "Retail & E-commerce",
  "Education",
  "Real Estate",
] as const;

export const CUSTOMER_PERSONALITIES = [
  "Analytical",
  "Amiable",
  "Driver",
  "Expressive",
  "Skeptical",
] as const;

export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;

export const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const COMPANY_SIZES = [
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–1,000 employees",
  "1,000+ employees",
] as const;

export const DECISION_MAKER_ROLES = [
  "CEO / Founder",
  "CFO",
  "VP of Sales",
  "VP of Marketing",
  "IT Director",
  "Procurement Manager",
] as const;

export const BUDGETS = [
  "Under $5,000",
  "$5,000 – $25,000",
  "$25,000 – $100,000",
  "$100,000 – $500,000",
  "$500,000+",
] as const;

export const PAIN_POINTS = [
  "High operational costs",
  "Manual, time-consuming processes",
  "Poor visibility into performance",
  "Difficulty scaling the team",
  "Compliance and security risk",
  "Disconnected tools / data silos",
] as const;

export const COMPETITOR_SUGGESTIONS = [
  "Salesforce",
  "HubSpot",
  "Pipedrive",
  "Zoho CRM",
  "Microsoft Dynamics",
] as const;

export const OBJECTIONS = [
  "Price is too high",
  "Happy with current vendor",
  "Not the right time",
  "Need approval from other stakeholders",
  "Concerned about implementation effort",
  "Not convinced of ROI",
] as const;

export const personaConfigSchema = z.object({
  industry: z.enum(INDUSTRIES),
  customerPersonality: z.enum(CUSTOMER_PERSONALITIES),
  difficulty: z.enum(DIFFICULTIES),
  companySize: z.enum(COMPANY_SIZES),
  decisionMakerRole: z.enum(DECISION_MAKER_ROLES),
  budget: z.enum(BUDGETS),
  painPoints: z.array(z.string()).min(1, "Select at least one pain point"),
  competitors: z.array(z.string()).min(1, "Add at least one competitor"),
  possibleObjections: z.array(z.string()).min(1, "Select at least one objection"),
});

export type PersonaConfigFormValues = z.infer<typeof personaConfigSchema>;
