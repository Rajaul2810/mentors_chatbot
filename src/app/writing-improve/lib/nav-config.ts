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
import {
  CATEGORY_ACTIVE_BAR,
  CATEGORY_ICON_WRAP,
  CATEGORY_LABELS,
  LEVEL_ACTIVE,
  LEVEL_LABELS,
  LEVEL_TILE,
  TASK_LABELS,
} from "./colors";

export interface CategoryNavItem {
  key: WiCategoryKey;
  label: string;
  description: string;
  icon: IconType;
  iconWrap: string;
  activeBar: string;
}

export interface LevelNavItem {
  key: WiLevelKey;
  label: string;
  icon: IconType;
  activeClass: string;
  tileClass: string;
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
    label: CATEGORY_LABELS.academic,
    description: "Essays, research & campus writing",
    icon: LuGraduationCap,
    iconWrap: CATEGORY_ICON_WRAP.academic,
    activeBar: CATEGORY_ACTIVE_BAR.academic,
  },
  {
    key: "business",
    label: CATEGORY_LABELS.business,
    description: "Email, memos & workplace prose",
    icon: LuBriefcase,
    iconWrap: CATEGORY_ICON_WRAP.business,
    activeBar: CATEGORY_ACTIVE_BAR.business,
  },
  {
    key: "medical",
    label: CATEGORY_LABELS.medical,
    description: "Clinical notes & patient writing",
    icon: LuHeartPulse,
    iconWrap: CATEGORY_ICON_WRAP.medical,
    activeBar: CATEGORY_ACTIVE_BAR.medical,
  },
  {
    key: "ielts",
    label: CATEGORY_LABELS.ielts,
    description: "Task 1 charts & Task 2 essays",
    icon: LuAward,
    iconWrap: CATEGORY_ICON_WRAP.ielts,
    activeBar: CATEGORY_ACTIVE_BAR.ielts,
  },
];

export const LEVEL_NAV: LevelNavItem[] = [
  {
    key: "beginner",
    label: LEVEL_LABELS.beginner,
    icon: LuSprout,
    activeClass: LEVEL_ACTIVE.beginner,
    tileClass: LEVEL_TILE.beginner,
  },
  {
    key: "intermediate",
    label: LEVEL_LABELS.intermediate,
    icon: LuTrendingUp,
    activeClass: LEVEL_ACTIVE.intermediate,
    tileClass: LEVEL_TILE.intermediate,
  },
  {
    key: "advanced",
    label: LEVEL_LABELS.advanced,
    icon: LuRocket,
    activeClass: LEVEL_ACTIVE.advanced,
    tileClass: LEVEL_TILE.advanced,
  },
];

export const TASK_NAV: TaskNavItem[] = [
  {
    key: "task1",
    label: TASK_LABELS.task1,
    description: "Graphs, maps & processes",
    icon: LuChartBar,
  },
  {
    key: "task2",
    label: TASK_LABELS.task2,
    description: "Opinion & discussion essays",
    icon: LuFileText,
  },
];
