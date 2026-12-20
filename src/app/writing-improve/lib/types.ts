import type { WiCategoryKey, WiLevelKey, WiTaskKey } from "./colors";

export type PromptType = "text" | "image";

export interface WritingQuestion {
  id: string;
  category: WiCategoryKey;
  level: WiLevelKey;
  /** IELTS only */
  task?: WiTaskKey;
  title: string;
  prompt: string;
  promptType: PromptType;
  /** Chart / diagram / figure URL when promptType is image */
  imageUrl?: string;
  wordTarget: number;
  estimatedMinutes: number;
  tags: string[];
}

export interface SidebarSelection {
  category: WiCategoryKey;
  level: WiLevelKey;
  task: WiTaskKey | null;
}

export type PromptViewMode = "grid" | "list";

export const PAGE_SIZE = 5;

export const VIEW_MODE_STORAGE_KEY = "wi-prompt-view";
