export const CRITERION_LABELS = {
  taskAchievement: "Task Achievement",
  coherenceAndCohesion: "Coherence & Cohesion",
  lexicalResource: "Lexical Resource",
  grammaticalRangeAndAccuracy: "Grammar Range",
};

export const CRITERION_SHORT = {
  taskAchievement: "TA",
  coherenceAndCohesion: "CC",
  lexicalResource: "LR",
  grammaticalRangeAndAccuracy: "GRA",
};

export const CRITERION_KEYS = [
  "taskAchievement",
  "coherenceAndCohesion",
  "lexicalResource",
  "grammaticalRangeAndAccuracy",
];

export function parseLegacyMistakePairs(raw) {
  if (!raw || typeof raw !== "string") return [];

  const pairs = [];
  const lineRegex = /❌\s*([^❌]+?)\s*❌\s*→\s*✅\s*([^✅]+?)\s*✅/g;
  let match;
  while ((match = lineRegex.exec(raw)) !== null) {
    const wrong = match[1].trim();
    const correct = match[2].trim();
    if (wrong && correct) pairs.push({ wrong, correct });
  }
  return pairs.slice(0, 8);
}

export function resolveMistakePairs(structured, legacy) {
  if (Array.isArray(structured) && structured.length > 0) {
    return structured
      .filter((p) => p?.wrong && p?.correct)
      .slice(0, 8);
  }
  return parseLegacyMistakePairs(legacy);
}

export function mapSubmissionToAssessment(submission) {
  if (!submission) return null;
  const score = submission.score || {};
  const detailed = submission.detailedFeedback || {};

  return {
    detailedFeedback: {
      taskAchievement:
        detailed.taskAchievement ||
        submission.taskAchievement || { score: score.taskAchievement },
      coherenceAndCohesion:
        detailed.coherenceAndCohesion ||
        submission.coherenceAndCohesion || {
          score: score.coherenceAndCohesion,
        },
      lexicalResource:
        detailed.lexicalResource ||
        submission.lexicalResource || { score: score.lexicalResource },
      grammaticalRangeAndAccuracy:
        detailed.grammaticalRangeAndAccuracy ||
        submission.grammaticalRangeAndAccuracy || {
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
    feedback: submission.feedback || "",
    AiSuggestions: submission.AiSuggestions || "",
    AiMotivation: submission.AiMotivation || "",
    AiGenerateWriting: submission.AiGenerateWriting || "0%",
    TotalVocabularyError: submission.TotalVocabularyError || "0",
    TotalSentenceError: submission.TotalSentenceError || "0",
    TotalGrammerError: submission.TotalGrammerError || "0",
    ReWriteImprovementVersion: submission.ReWriteImprovementVersion || "",
    ReWriteCorrectWords: submission.ReWriteCorrectWords || "",
    ReWriteCorrectSentences: submission.ReWriteCorrectSentences || "",
    wordMistakes: submission.wordMistakes || [],
    sentenceMistakes: submission.sentenceMistakes || [],
    topPriorities: submission.topPriorities || [],
    nextFocus: submission.nextFocus || undefined,
    bandSamples: Array.isArray(submission.bandSamples)
      ? submission.bandSamples
          .filter((s) => s && s.writing && Number(s.targetBand) > 0)
          .map((s) => ({
            targetBand: Number(s.targetBand),
            writing: String(s.writing),
            whyHigher: Array.isArray(s.whyHigher) ? s.whyHigher.map(String) : [],
          }))
      : [],
    topic: submission.topic || submission.question || "",
    content: submission.content || submission.answer || "",
    question: submission.question || submission.topic || "",
    answer: submission.answer || submission.content || "",
    topicRelevance: submission.topicRelevance || "on-topic",
    topicMismatchReason: submission.topicMismatchReason || "",
  };
}

export function getWeakestCriterion(score = {}) {
  const entries = CRITERION_KEYS.map((key) => [key, Number(score[key] ?? 0)]);
  entries.sort((a, b) => a[1] - b[1]);
  return entries[0]?.[0] || "taskAchievement";
}
