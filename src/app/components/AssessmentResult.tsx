"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  LuTrophy,
  LuLightbulb,
  LuTarget,
  LuChevronDown,
  LuBookOpen,
} from "react-icons/lu";
import MistakeAndCorrect from "./MistakeAndCorrect";
import {
  AssessmentData,
  CRITERION_LABELS,
  CriterionKey,
  getWeakestCriterion,
  resolveMistakePairs,
} from "../lib/writingFeedback";

const criteriaOrder: CriterionKey[] = [
  "taskAchievement",
  "coherenceAndCohesion",
  "lexicalResource",
  "grammaticalRangeAndAccuracy",
];

const AssessmentResult: React.FC<{ data: AssessmentData }> = ({ data }) => {
  const [showImproved, setShowImproved] = useState(true);
  const [openCriterion, setOpenCriterion] = useState<CriterionKey | null>(
    "taskAchievement"
  );
  const bandSamples = data.bandSamples || [];
  const [activeBand, setActiveBand] = useState<number | null>(
    bandSamples[0]?.targetBand ?? null
  );

  useEffect(() => {
    if (!bandSamples.length) {
      setActiveBand(null);
      return;
    }
    const stillValid = bandSamples.some((s) => s.targetBand === activeBand);
    if (!stillValid) setActiveBand(bandSamples[0].targetBand);
  }, [bandSamples, activeBand]);

  const activeSample =
    bandSamples.find((s) => s.targetBand === activeBand) || bandSamples[0];

  const getScoreColor = (score: number | undefined): string => {
    if (!score) return "text-muted";
    if (score >= 7) return "text-live";
    if (score >= 5.5) return "text-accent";
    return "text-red-600";
  };

  const wordPairs = useMemo(
    () => resolveMistakePairs(data.wordMistakes, data.ReWriteCorrectWords),
    [data.wordMistakes, data.ReWriteCorrectWords]
  );

  const sentencePairs = useMemo(
    () =>
      resolveMistakePairs(data.sentenceMistakes, data.ReWriteCorrectSentences),
    [data.sentenceMistakes, data.ReWriteCorrectSentences]
  );

  const weakest = getWeakestCriterion(data.score);
  const nextFocus = data.nextFocus || {
    criterion: weakest,
    action: `Focus on ${CRITERION_LABELS[weakest]} in your next rewrite.`,
    practiceTip: "Rewrite one paragraph targeting only this criterion.",
  };

  const priorities =
    data.topPriorities && data.topPriorities.length
      ? data.topPriorities.slice(0, 3)
      : [
          "Check you answered every part of the question.",
          "Link ideas clearly between sentences.",
          "Fix the top grammar and vocabulary mistakes below.",
        ];

  const aiPercent = Number(String(data.AiGenerateWriting || "0").replace("%", ""));
  const aiFlagged = Number.isFinite(aiPercent) && aiPercent > 10;
  const questionText = data.question || data.topic || "";
  const answerText = data.answer || data.content || "";
  const topicRelevance = data.topicRelevance || "on-topic";
  const isOffTopic = topicRelevance === "off-topic";
  const isPartialTopic = topicRelevance === "partially-related";

  return (
    <div className="space-y-5">
      {(isOffTopic || isPartialTopic) && (
        <div
          className={`border-2 rounded-2xl p-4 ${
            isOffTopic
              ? "bg-red-50 border-red-200 text-red-800"
              : "bg-amber-50 border-amber-200 text-amber-900"
          }`}
        >
          <p className="text-sm font-bold">
            {isOffTopic
              ? "Off-topic answer — Task Achievement capped"
              : "Partially related to the question"}
          </p>
          <p className="text-sm mt-1 font-medium">
            {data.topicMismatchReason ||
              (questionText
                ? `Your writing did not fully match the question: "${questionText}".`
                : "Your writing did not fully match the asked question.")}
          </p>
        </div>
      )}

      {/* Overall + criteria */}
      <div className="bg-surface border-2 border-border rounded-2xl p-5 sm:p-6 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-soft rounded-xl">
              <LuTrophy className="text-2xl text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Overall predicted band
              </h2>
              <p className="text-sm text-muted font-medium">
                Based on four IELTS writing criteria
              </p>
            </div>
          </div>
          <div
            className={`text-5xl font-bold tabular-nums ${getScoreColor(
              data.score?.overallBandScore
            )} bg-background border-2 border-border px-5 py-3 rounded-xl`}
          >
            {data.score?.overallBandScore?.toFixed?.(1) ??
              data.score?.overallBandScore ??
              "N/A"}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {criteriaOrder.map((key) => {
            const value = data.score?.[key] ?? 0;
            const width = `${Math.max(8, (value / 9) * 100)}%`;
            return (
              <div
                key={key}
                className="bg-background border border-border rounded-xl p-3"
              >
                <div className="flex items-center justify-between mb-2 gap-2">
                  <span className="text-[12px] sm:text-[13px] font-semibold text-foreground">
                    {CRITERION_LABELS[key]}
                  </span>
                  <span
                    className={`text-sm font-bold tabular-nums ${getScoreColor(
                      value
                    )}`}
                  >
                    {Number(value).toFixed(1)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface border border-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next focus + priorities */}
      <div className="bg-primary-soft border-2 border-primary/20 rounded-2xl p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
            <LuTarget className="text-lg" />
          </div>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wide text-primary mb-1">
              Next focus
            </p>
            <h3 className="text-base font-bold text-foreground mb-1">
              {CRITERION_LABELS[
                (nextFocus.criterion as CriterionKey) in CRITERION_LABELS
                  ? (nextFocus.criterion as CriterionKey)
                  : weakest
              ]}
            </h3>
            <p className="text-[14px] text-foreground font-medium">
              {nextFocus.action}
            </p>
            {nextFocus.practiceTip && (
              <p className="text-[13px] text-muted mt-1 font-medium">
                Practice: {nextFocus.practiceTip}
              </p>
            )}
          </div>
        </div>
        <div>
          <p className="text-[12px] font-bold uppercase tracking-wide text-primary mb-2">
            Top priorities
          </p>
          <ul className="space-y-1.5">
            {priorities.map((tip, i) => (
              <li
                key={i}
                className="text-[14px] text-foreground font-medium flex gap-2"
              >
                <span className="text-primary font-bold">{i + 1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mistakes */}
      <MistakeAndCorrect title="Word mistakes" pairs={wordPairs} />
      <MistakeAndCorrect title="Sentence mistakes" pairs={sentencePairs} />

      {/* Side by side */}
      <div className="bg-surface border-2 border-border rounded-2xl p-5 shadow-[var(--shadow-sm)]">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <LuBookOpen className="text-primary text-xl" />
            <h3 className="text-lg font-bold text-foreground">
              Your answer vs improved version
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowImproved((v) => !v)}
            className="text-[13px] font-bold text-primary"
          >
            {showImproved ? "Hide improved" : "Show improved"}
          </button>
        </div>
        <div
          className={`grid gap-4 ${
            showImproved ? "lg:grid-cols-2" : "grid-cols-1"
          }`}
        >
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wide text-muted mb-2">
              Your answer
            </p>
            <div className="bg-background border border-border rounded-xl p-4 text-[14px] text-foreground whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {answerText || "—"}
            </div>
          </div>
          {showImproved && (
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wide text-muted mb-2">
                Improved version
              </p>
              <div className="bg-writing-soft/40 border border-writing/20 rounded-xl p-4 text-[14px] text-foreground whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
                {data.ReWriteImprovementVersion || "No improved version available."}
              </div>
            </div>
          )}
        </div>
        {questionText && (
          <p className="text-[13px] text-muted mt-4 font-medium">
            Question: <span className="text-foreground">{questionText}</span>
          </p>
        )}
      </div>

      {/* Higher full-band samples (7 / 8 / 9 ladder) */}
      {bandSamples.length > 0 && (
        <div className="bg-surface border-2 border-border rounded-2xl p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-foreground">
              Higher band samples
            </h3>
            <p className="text-[13px] text-muted font-medium mt-1">
              Your predicted band is{" "}
              <strong className="text-foreground">
                {Number(data.score?.overallBandScore ?? 0).toFixed(1)}
              </strong>
              . Compare full-band model answers above yours.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {bandSamples.map((sample) => (
              <button
                key={sample.targetBand}
                type="button"
                onClick={() => setActiveBand(sample.targetBand)}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-colors ${
                  (activeSample?.targetBand ?? activeBand) === sample.targetBand
                    ? "bg-primary text-white border-primary"
                    : "bg-background text-foreground border-border hover:border-primary/40"
                }`}
              >
                Band {sample.targetBand}
              </button>
            ))}
          </div>
          {activeSample && (
            <div className="space-y-3">
              {!!activeSample.whyHigher?.length && (
                <ul className="list-disc pl-4 text-[13px] text-muted space-y-1">
                  {activeSample.whyHigher.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
              <div className="bg-background border border-border rounded-xl p-4 text-[14px] text-foreground whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                {activeSample.writing}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Criterion accordion */}
      <div className="bg-surface border-2 border-border rounded-2xl p-5 shadow-[var(--shadow-sm)] space-y-2">
        <h3 className="text-lg font-bold text-foreground mb-3">
          Criterion feedback
        </h3>
        {criteriaOrder.map((key) => {
          const detail = data.detailedFeedback?.[key] || {};
          const open = openCriterion === key;
          return (
            <div
              key={key}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenCriterion(open ? null : key)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-background text-left"
              >
                <span className="font-semibold text-foreground text-[14px]">
                  {CRITERION_LABELS[key]}
                </span>
                <span className="flex items-center gap-2">
                  <span
                    className={`font-bold tabular-nums ${getScoreColor(
                      data.score?.[key]
                    )}`}
                  >
                    {Number(data.score?.[key] ?? 0).toFixed(1)}
                  </span>
                  <LuChevronDown
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </span>
              </button>
              {open && (
                <div className="px-4 py-3 space-y-3 border-t border-border">
                  {!!detail.strengths?.length && (
                    <div>
                      <p className="text-[12px] font-bold text-live mb-1">
                        Strengths
                      </p>
                      <ul className="list-disc pl-4 text-[13px] text-foreground space-y-1">
                        {detail.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!detail.weaknesses?.length && (
                    <div>
                      <p className="text-[12px] font-bold text-accent mb-1">
                        Weaknesses
                      </p>
                      <ul className="list-disc pl-4 text-[13px] text-foreground space-y-1">
                        {detail.weaknesses.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!detail.suggestions?.length && (
                    <div>
                      <p className="text-[12px] font-bold text-primary mb-1">
                        Suggestions
                      </p>
                      <ul className="list-disc pl-4 text-[13px] text-foreground space-y-1">
                        {detail.suggestions.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!detail.strengths?.length &&
                    !detail.weaknesses?.length &&
                    !detail.suggestions?.length && (
                      <p className="text-[13px] text-muted">
                        Detailed notes were not available for this criterion.
                      </p>
                    )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Suggestions / motivation / stats */}
      {(data.feedback || data.AiSuggestions || data.AiMotivation) && (
        <div className="grid md:grid-cols-2 gap-4">
          {(data.feedback || data.AiSuggestions) && (
            <div className="bg-surface border-2 border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <LuLightbulb className="text-primary text-xl" />
                <h3 className="font-bold text-foreground">Suggestions</h3>
              </div>
              {data.feedback && (
                <p className="text-[14px] text-foreground whitespace-pre-wrap mb-3 leading-relaxed">
                  {data.feedback}
                </p>
              )}
              {data.AiSuggestions && (
                <p className="text-[14px] text-muted whitespace-pre-wrap leading-relaxed">
                  {data.AiSuggestions}
                </p>
              )}
            </div>
          )}
          {data.AiMotivation && (
            <div className="bg-surface border-2 border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <LuLightbulb className="text-accent text-xl" />
                <h3 className="font-bold text-foreground">Motivation</h3>
              </div>
              <p className="text-[14px] text-foreground whitespace-pre-wrap leading-relaxed">
                {data.AiMotivation}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Vocab errors", value: data.TotalVocabularyError },
          { label: "Sentence errors", value: data.TotalSentenceError },
          { label: "Grammar errors", value: data.TotalGrammerError },
          {
            label: "AI writing",
            value: aiFlagged ? `Yes (${data.AiGenerateWriting})` : "No",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-background border border-border rounded-xl p-3"
          >
            <p className="text-[12px] font-semibold text-muted mb-1">
              {item.label}
            </p>
            <p className="text-lg font-bold text-foreground">{item.value || "0"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssessmentResult;
