export type ScoreTier = "success" | "warning" | "error";

export function getScoreTier(value: number, maxValue: number): ScoreTier {
  const percentage = (value / maxValue) * 100;
  if (percentage >= 80) return "success";
  if (percentage >= 60) return "warning";
  return "error";
}
