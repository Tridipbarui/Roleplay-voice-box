const DIFFICULTY_COLORS: Record<string, "success" | "warning" | "error"> = {
  beginner: "success",
  intermediate: "warning",
  advanced: "error",
};

export function getDifficultyColor(difficulty: string): "success" | "warning" | "error" {
  return DIFFICULTY_COLORS[difficulty] ?? "warning";
}
