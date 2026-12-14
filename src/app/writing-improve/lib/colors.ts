/**
 * Central color tokens for Writing Improve.
 * Keep UI components on these keys — do not hardcode hex in JSX.
 */
export const wiColors = {
  background: "#eef2f7",
  foreground: "#0b1f33",
  muted: "#3d5a73",
  surface: "#ffffff",
  surfaceMuted: "#f5f8fc",
  border: "#c5d0dc",
  borderSoft: "#e2e8f0",
  primary: "#154f9c",
  primaryHover: "#113f7c",
  primarySoft: "#dbe8f8",
  accent: "#0f766e",
  accentSoft: "#ccfbf1",
  danger: "#b91c1c",
  dangerSoft: "#fee2e2",
  success: "#065f46",
  successSoft: "#a7f3d0",
  shadowSm: "0 1px 3px rgba(11, 31, 51, 0.07)",
  shadowMd: "0 10px 28px rgba(11, 31, 51, 0.1)",

  category: {
    academic: { main: "#154f9c", soft: "#dbe8f8", label: "Academic" },
    business: { main: "#9a3412", soft: "#ffedd5", label: "Business" },
    medical: { main: "#0f766e", soft: "#ccfbf1", label: "Medical" },
    ielts: { main: "#7c3aed", soft: "#ede9fe", label: "IELTS" },
  },

  level: {
    beginner: { main: "#0369a1", soft: "#e0f2fe", label: "Beginner" },
    intermediate: { main: "#b45309", soft: "#fef3c7", label: "Intermediate" },
    advanced: { main: "#9f1239", soft: "#ffe4e6", label: "Advanced" },
  },

  task: {
    task1: { main: "#154f9c", soft: "#dbe8f8", label: "Task 1" },
    task2: { main: "#0f766e", soft: "#ccfbf1", label: "Task 2" },
  },
} as const;

export type WiCategoryKey = keyof typeof wiColors.category;
export type WiLevelKey = keyof typeof wiColors.level;
export type WiTaskKey = keyof typeof wiColors.task;

/** CSS custom properties injected once on the Writing Improve shell */
export const wiCssVars: Record<string, string> = {
  "--wi-bg": wiColors.background,
  "--wi-fg": wiColors.foreground,
  "--wi-muted": wiColors.muted,
  "--wi-surface": wiColors.surface,
  "--wi-surface-muted": wiColors.surfaceMuted,
  "--wi-border": wiColors.border,
  "--wi-border-soft": wiColors.borderSoft,
  "--wi-primary": wiColors.primary,
  "--wi-primary-hover": wiColors.primaryHover,
  "--wi-primary-soft": wiColors.primarySoft,
  "--wi-accent": wiColors.accent,
  "--wi-accent-soft": wiColors.accentSoft,
  "--wi-danger": wiColors.danger,
  "--wi-danger-soft": wiColors.dangerSoft,
  "--wi-success": wiColors.success,
  "--wi-success-soft": wiColors.successSoft,
  "--wi-shadow-sm": wiColors.shadowSm,
  "--wi-shadow-md": wiColors.shadowMd,
  "--wi-cat-academic": wiColors.category.academic.main,
  "--wi-cat-academic-soft": wiColors.category.academic.soft,
  "--wi-cat-business": wiColors.category.business.main,
  "--wi-cat-business-soft": wiColors.category.business.soft,
  "--wi-cat-medical": wiColors.category.medical.main,
  "--wi-cat-medical-soft": wiColors.category.medical.soft,
  "--wi-cat-ielts": wiColors.category.ielts.main,
  "--wi-cat-ielts-soft": wiColors.category.ielts.soft,
  "--wi-lvl-beginner": wiColors.level.beginner.main,
  "--wi-lvl-beginner-soft": wiColors.level.beginner.soft,
  "--wi-lvl-intermediate": wiColors.level.intermediate.main,
  "--wi-lvl-intermediate-soft": wiColors.level.intermediate.soft,
  "--wi-lvl-advanced": wiColors.level.advanced.main,
  "--wi-lvl-advanced-soft": wiColors.level.advanced.soft,
};
