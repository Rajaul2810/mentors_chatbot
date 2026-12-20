/**
 * Writing Improve labels + Tailwind theme class maps.
 * Colors live in globals.css @theme — use theme utilities in UI.
 */

export type WiCategoryKey = "academic" | "business" | "medical" | "ielts";
export type WiLevelKey = "beginner" | "intermediate" | "advanced";
export type WiTaskKey = "task1" | "task2";

export const CATEGORY_LABELS: Record<WiCategoryKey, string> = {
  academic: "Academic",
  business: "Business",
  medical: "Medical",
  ielts: "IELTS",
};

export const LEVEL_LABELS: Record<WiLevelKey, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const TASK_LABELS: Record<WiTaskKey, string> = {
  task1: "Task 1",
  task2: "Task 2",
};

/** Badge / chip classes from theme tokens */
export const CATEGORY_CHIP: Record<WiCategoryKey, string> = {
  academic: "bg-academic-soft text-academic",
  business: "bg-business-soft text-business",
  medical: "bg-medical-soft text-medical",
  ielts: "bg-ielts-soft text-ielts",
};

export const CATEGORY_ICON_WRAP: Record<WiCategoryKey, string> = {
  academic: "wi-tile wi-tile-academic",
  business: "wi-tile wi-tile-business",
  medical: "wi-tile wi-tile-medical",
  ielts: "wi-tile wi-tile-ielts",
};

export const LEVEL_TILE: Record<WiLevelKey, string> = {
  beginner: "wi-tile wi-tile-beginner",
  intermediate: "wi-tile wi-tile-intermediate",
  advanced: "wi-tile wi-tile-advanced",
};

export const CATEGORY_ACTIVE_BAR: Record<WiCategoryKey, string> = {
  academic: "border-l-[3px] border-academic",
  business: "border-l-[3px] border-business",
  medical: "border-l-[3px] border-medical",
  ielts: "border-l-[3px] border-ielts",
};

export const LEVEL_CHIP: Record<WiLevelKey, string> = {
  beginner: "bg-beginner-soft text-beginner",
  intermediate: "bg-intermediate-soft text-intermediate",
  advanced: "bg-advanced-soft text-advanced",
};

export const LEVEL_ACTIVE: Record<WiLevelKey, string> = {
  beginner: "bg-beginner-soft text-beginner font-semibold",
  intermediate: "bg-intermediate-soft text-intermediate font-semibold",
  advanced: "bg-advanced-soft text-advanced font-semibold",
};

export const TASK_CHIP = "bg-teal-50 text-teal-700";
