import type { IconType } from "react-icons";
import {
  LuBriefcase,
  LuGraduationCap,
  LuHeartPulse,
  LuAward,
  LuSprout,
  LuTrendingUp,
  LuRocket,
  LuChartBar,
  LuFileText,
} from "react-icons/lu";
import type { WiCategoryKey, WiLevelKey, WiTaskKey } from "./colors";
import { wiColors } from "./colors";

export interface CategoryNavItem {
  key: WiCategoryKey;
  label: string;
  description: string;
  icon: IconType;
  colorVar: string;
  softVar: string;
}

export interface LevelNavItem {
  key: WiLevelKey;
  label: string;
  icon: IconType;
  colorVar: string;
  softVar: string;
}

export interface TaskNavItem {
  key: WiTaskKey;
  label: string;
  description: string;
  icon: IconType;
}

export const CATEGORY_NAV: CategoryNavItem[] = [
  {
    key: "academic",
    label: wiColors.category.academic.label,
    description: "Essays, research & campus writing",
    icon: LuGraduationCap,
    colorVar: "var(--wi-cat-academic)",
    softVar: "var(--wi-cat-academic-soft)",
  },
  {
    key: "business",
    label: wiColors.category.business.label,
    description: "Email, memos & workplace prose",
    icon: LuBriefcase,
    colorVar: "var(--wi-cat-business)",
    softVar: "var(--wi-cat-business-soft)",
  },
  {
    key: "medical",
    label: wiColors.category.medical.label,
    description: "Clinical notes & patient writing",
    icon: LuHeartPulse,
    colorVar: "var(--wi-cat-medical)",
    softVar: "var(--wi-cat-medical-soft)",
  },
  {
    key: "ielts",
    label: wiColors.category.ielts.label,
    description: "Task 1 charts & Task 2 essays",
    icon: LuAward,
    colorVar: "var(--wi-cat-ielts)",
    softVar: "var(--wi-cat-ielts-soft)",
  },
];

export const LEVEL_NAV: LevelNavItem[] = [
  {
    key: "beginner",
    label: wiColors.level.beginner.label,
    icon: LuSprout,
    colorVar: "var(--wi-lvl-beginner)",
    softVar: "var(--wi-lvl-beginner-soft)",
  },
  {
    key: "intermediate",
    label: wiColors.level.intermediate.label,
    icon: LuTrendingUp,
    colorVar: "var(--wi-lvl-intermediate)",
    softVar: "var(--wi-lvl-intermediate-soft)",
  },
  {
    key: "advanced",
    label: wiColors.level.advanced.label,
    icon: LuRocket,
    colorVar: "var(--wi-lvl-advanced)",
    softVar: "var(--wi-lvl-advanced-soft)",
  },
];

export const TASK_NAV: TaskNavItem[] = [
  {
    key: "task1",
    label: wiColors.task.task1.label,
    description: "Graphs, maps & processes",
    icon: LuChartBar,
  },
  {
    key: "task2",
    label: wiColors.task.task2.label,
    description: "Opinion & discussion essays",
    icon: LuFileText,
  },
];
