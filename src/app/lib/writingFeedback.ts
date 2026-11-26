export type MistakePair = { wrong: string; correct: string };

export type CriterionKey =
  | "taskAchievement"
  | "coherenceAndCohesion"
  | "lexicalResource"
  | "grammaticalRangeAndAccuracy";

export type CriterionFeedback = {
  score?: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
};

export type NextFocus = {
  criterion?: CriterionKey | string;
  action?: string;
  practiceTip?: string;
};

export type BandSample = {
  targetBand: number;
  writing: string;
  whyHigher?: string[];
};

export type AssessmentData = {
  detailedFeedback: {
    taskAchievement: CriterionFeedback;
    coherenceAndCohesion: CriterionFeedback;
    lexicalResource: CriterionFeedback;
    grammaticalRangeAndAccuracy: CriterionFeedback;
  };
  score: {
    overallBandScore: number;
    taskAchievement: number;
    coherenceAndCohesion: number;
    lexicalResource: number;
    grammaticalRangeAndAccuracy: number;
  };
  feedback: string;
  AiSuggestions: string;
  AiMotivation: string;
  AiGenerateWriting: string;
  TotalVocabularyError: string;
  TotalSentenceError: string;
  TotalGrammerError: string;
  ReWriteImprovementVersion: string;
  ReWriteCorrectWords: string;
  ReWriteCorrectSentences: string;
  wordMistakes?: MistakePair[];
  sentenceMistakes?: MistakePair[];
  topPriorities?: string[];
  nextFocus?: NextFocus;
  bandSamples?: BandSample[];
  topic: string;
  content: string;
  question?: string;
  answer?: string;
  topicRelevance?: "on-topic" | "partially-related" | "off-topic" | string;
  topicMismatchReason?: string;
};

export const CRITERION_LABELS: Record<CriterionKey, string> = {
  taskAchievement: "Task Achievement",
  coherenceAndCohesion: "Coherence & Cohesion",
  lexicalResource: "Lexical Resource",
  grammaticalRangeAndAccuracy: "Grammar Range",
};

export function parseLegacyMistakePairs(raw?: string): MistakePair[] {
  if (!raw || typeof raw !== "string") return [];

  const pairs: MistakePair[] = [];
  const lineRegex =
    /❌\s*([^❌]+?)\s*❌\s*→\s*✅\s*([^✅]+?)\s*✅/g;
  let match: RegExpExecArray | null;
  while ((match = lineRegex.exec(raw)) !== null) {
    const wrong = match[1].trim();
    const correct = match[2].trim();
    if (wrong && correct) pairs.push({ wrong, correct });
  }
  return pairs.slice(0, 8);
}

export function resolveMistakePairs(
  structured?: MistakePair[],
  legacy?: string
): MistakePair[] {
  if (Array.isArray(structured) && structured.length > 0) {
    return structured
      .filter((p) => p?.wrong && p?.correct)
      .slice(0, 8);
  }
  return parseLegacyMistakePairs(legacy);
}

export type WritingSubmissionPayload = {
  score?: Partial<AssessmentData["score"]> | null;
  detailedFeedback?: Partial<AssessmentData["detailedFeedback"]> | null;
  feedback?: string | null;
  AiSuggestions?: string | null;
  AiMotivation?: string | null;
  AiGenerateWriting?: string | null;
  TotalVocabularyError?: string | null;
  TotalSentenceError?: string | null;
  TotalGrammerError?: string | null;
  ReWriteImprovementVersion?: string | null;
  ReWriteCorrectWords?: string | null;
  ReWriteCorrectSentences?: string | null;
  wordMistakes?: MistakePair[] | null;
  sentenceMistakes?: MistakePair[] | null;
  topPriorities?: string[] | null;
  nextFocus?: NextFocus | null;
  bandSamples?: BandSample[] | null;
  topic?: string | null;
  content?: string | null;
  question?: string | null;
  answer?: string | null;
  topicRelevance?: AssessmentData["topicRelevance"] | null;
  topicMismatchReason?: string | null;
};

export function mapSubmissionToAssessment(
  submission: WritingSubmissionPayload
): AssessmentData {
  const score = submission?.score || {};
  const detailed = submission?.detailedFeedback || {};

  return {
    detailedFeedback: {
      taskAchievement: detailed.taskAchievement || { score: score.taskAchievement },
      coherenceAndCohesion:
        detailed.coherenceAndCohesion || { score: score.coherenceAndCohesion },
      lexicalResource: detailed.lexicalResource || { score: score.lexicalResource },
      grammaticalRangeAndAccuracy:
        detailed.grammaticalRangeAndAccuracy || {
          score: score.grammaticalRangeAndAccuracy,
        },
    },
    score: {
      overallBandScore: Number(score.overallBandScore ?? 0),
      taskAchievement: Number(score.taskAchievement ?? 0),
      coherenceAndCohesion: Number(score.coherenceAndCohesion ?? 0),
      lexicalResource: Number(score.lexicalResource ?? 0),
      grammaticalRangeAndAccuracy: Number(
        score.grammaticalRangeAndAccuracy ?? 0
      ),
    },
    feedback: submission?.feedback || "",
    AiSuggestions: submission?.AiSuggestions || "",
    AiMotivation: submission?.AiMotivation || "",
    AiGenerateWriting: submission?.AiGenerateWriting || "0%",
    TotalVocabularyError: submission?.TotalVocabularyError || "0",
    TotalSentenceError: submission?.TotalSentenceError || "0",
    TotalGrammerError: submission?.TotalGrammerError || "0",
    ReWriteImprovementVersion: submission?.ReWriteImprovementVersion || "",
    ReWriteCorrectWords: submission?.ReWriteCorrectWords || "",
    ReWriteCorrectSentences: submission?.ReWriteCorrectSentences || "",
    wordMistakes: submission?.wordMistakes || [],
    sentenceMistakes: submission?.sentenceMistakes || [],
    topPriorities: submission?.topPriorities || [],
    nextFocus: submission?.nextFocus || undefined,
    bandSamples: Array.isArray(submission?.bandSamples)
      ? submission.bandSamples
          .filter((s) => s && s.writing && Number(s.targetBand) > 0)
          .map((s) => ({
            targetBand: Number(s.targetBand),
            writing: String(s.writing),
            whyHigher: Array.isArray(s.whyHigher) ? s.whyHigher.map(String) : [],
          }))
      : [],
    topic: submission?.topic || submission?.question || "",
    content: submission?.content || submission?.answer || "",
    question: submission?.question || submission?.topic || "",
    answer: submission?.answer || submission?.content || "",
    topicRelevance: submission?.topicRelevance || "on-topic",
    topicMismatchReason: submission?.topicMismatchReason || "",
  };
}

export function getWeakestCriterion(score: AssessmentData["score"]): CriterionKey {
  const entries: [CriterionKey, number][] = [
    ["taskAchievement", score.taskAchievement],
    ["coherenceAndCohesion", score.coherenceAndCohesion],
    ["lexicalResource", score.lexicalResource],
    ["grammaticalRangeAndAccuracy", score.grammaticalRangeAndAccuracy],
  ];
  entries.sort((a, b) => a[1] - b[1]);
  return entries[0][0];
}
