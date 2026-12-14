import type { WiCategoryKey } from "./colors";

export type MistakePair = {
  wrong: string;
  correct: string;
  tip?: string;
};

export type CriterionScore = {
  key: string;
  label: string;
  labelBn?: string;
  score: number;
  maxScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
};

export type WritingFeedback = {
  category: WiCategoryKey;
  /** IELTS overall band; other categories use 0–100 style score */
  overallScore: number;
  overallLabel: string;
  summary: string;
  summaryBn?: string;
  criteria: CriterionScore[];
  wordMistakes: MistakePair[];
  sentenceMistakes: MistakePair[];
  topPriorities: string[];
  nextFocus: {
    title: string;
    action: string;
    practiceTip: string;
  };
  improvedVersion: string;
  motivation: string;
  /** IELTS-only higher band samples */
  bandSamples?: {
    targetBand: number;
    writing: string;
    whyHigher: string[];
  }[];
};
