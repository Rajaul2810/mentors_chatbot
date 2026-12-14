"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  FaTrophy,
  FaLightbulb,
  FaBullseye,
  FaChevronDown,
  FaBookOpen,
} from "react-icons/fa";
import MistakeAndCorrect from "./MistakeAndCorrect";
import {
  CRITERION_LABELS,
  CRITERION_KEYS,
  getWeakestCriterion,
  resolveMistakePairs,
} from "./writingFeedback";

const AssessmentResult = ({ data }) => {
  const [showImproved, setShowImproved] = useState(true);
  const [openCriterion, setOpenCriterion] = useState("taskAchievement");
  const bandSamples = data?.bandSamples || [];
  const [activeBand, setActiveBand] = useState(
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

  const getScoreColor = (score) => {
    if (!score) return "tw-text-gray-500";
    if (score >= 7) return "tw-text-green-600";
    if (score >= 5.5) return "tw-text-amber-600";
    return "tw-text-red-600";
  };

  const wordPairs = useMemo(
    () => resolveMistakePairs(data?.wordMistakes, data?.ReWriteCorrectWords),
    [data?.wordMistakes, data?.ReWriteCorrectWords]
  );

  const sentencePairs = useMemo(
    () =>
      resolveMistakePairs(
        data?.sentenceMistakes,
        data?.ReWriteCorrectSentences
      ),
    [data?.sentenceMistakes, data?.ReWriteCorrectSentences]
  );

  if (!data) return null;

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

  const focusKey =
    nextFocus.criterion && CRITERION_LABELS[nextFocus.criterion]
      ? nextFocus.criterion
      : weakest;

  const aiPercent = Number(
    String(data.AiGenerateWriting || "0").replace("%", "")
  );
  const aiFlagged = Number.isFinite(aiPercent) && aiPercent > 10;
  const questionText = data.question || data.topic || "";
  const answerText = data.answer || data.content || "";
  const topicRelevance = data.topicRelevance || "on-topic";
  const isOffTopic = topicRelevance === "off-topic";
  const isPartialTopic = topicRelevance === "partially-related";

  return (
    <div className="tw-space-y-5">
      {(isOffTopic || isPartialTopic) && (
        <div
          className={`tw-border-2 tw-rounded-2xl tw-p-4 ${
            isOffTopic
              ? "tw-bg-red-50 tw-border-red-200 tw-text-red-800"
              : "tw-bg-amber-50 tw-border-amber-200 tw-text-amber-900"
          }`}
        >
          <p className="tw-text-sm tw-font-bold">
            {isOffTopic
              ? "Off-topic answer — Task Achievement capped"
              : "Partially related to the question"}
          </p>
          <p className="tw-text-sm tw-mt-1 tw-font-medium">
            {data.topicMismatchReason ||
              (questionText
                ? `Your writing did not fully match the question: "${questionText}".`
                : "Your writing did not fully match the asked question.")}
          </p>
        </div>
      )}

      <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 sm:tw-p-6 tw-shadow-sm">
        <div className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-items-center sm:tw-justify-between tw-gap-4 tw-mb-6">
          <div className="tw-flex tw-items-center tw-gap-3">
            <div className="tw-p-3 tw-bg-blue-50 tw-rounded-xl">
              <FaTrophy className="tw-text-2xl tw-text-blue-700" />
            </div>
            <div>
              <h2 className="tw-text-xl tw-font-bold tw-text-gray-800">
                Overall predicted band
              </h2>
              <p className="tw-text-sm tw-text-gray-500 tw-font-medium">
                Based on four IELTS writing criteria
              </p>
            </div>
          </div>
          <div
            className={`tw-text-5xl tw-font-bold tw-tabular-nums ${getScoreColor(
              data.score?.overallBandScore
            )} tw-bg-gray-50 tw-border-2 tw-border-gray-200 tw-px-5 tw-py-3 tw-rounded-xl`}
          >
            {typeof data.score?.overallBandScore === "number"
              ? data.score.overallBandScore.toFixed(1)
              : data.score?.overallBandScore ?? "N/A"}
          </div>
        </div>

        <div className="tw-grid tw-grid-cols-2 tw-gap-3">
          {CRITERION_KEYS.map((key) => {
            const value = data.score?.[key] ?? 0;
            const width = `${Math.max(8, (value / 9) * 100)}%`;
            return (
              <div
                key={key}
                className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-3"
              >
                <div className="tw-flex tw-items-center tw-justify-between tw-mb-2 tw-gap-2">
                  <span className="tw-text-[12px] sm:tw-text-[13px] tw-font-semibold tw-text-gray-800">
                    {CRITERION_LABELS[key]}
                  </span>
                  <span
                    className={`tw-text-sm tw-font-bold tw-tabular-nums ${getScoreColor(
                      value
                    )}`}
                  >
                    {Number(value).toFixed(1)}
                  </span>
                </div>
                <div className="tw-h-2 tw-rounded-full tw-bg-white tw-border tw-border-gray-200 tw-overflow-hidden">
                  <div
                    className="tw-h-full tw-rounded-full tw-bg-blue-700"
                    style={{ width }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="tw-bg-blue-50 tw-border-2 tw-border-blue-100 tw-rounded-2xl tw-p-5">
        <div className="tw-flex tw-items-start tw-gap-3 tw-mb-4">
          <div className="tw-w-10 tw-h-10 tw-rounded-xl tw-bg-blue-700 tw-text-white tw-flex tw-items-center tw-justify-center tw-shrink-0">
            <FaBullseye className="tw-text-lg" />
          </div>
          <div>
            <p className="tw-text-[12px] tw-font-bold tw-uppercase tw-tracking-wide tw-text-blue-700 tw-mb-1">
              Next focus
            </p>
            <h3 className="tw-text-base tw-font-bold tw-text-gray-800 tw-mb-1">
              {CRITERION_LABELS[focusKey]}
            </h3>
            <p className="tw-text-[14px] tw-text-gray-800 tw-font-medium">
              {nextFocus.action}
            </p>
            {nextFocus.practiceTip && (
              <p className="tw-text-[13px] tw-text-gray-500 tw-mt-1 tw-font-medium">
                Practice: {nextFocus.practiceTip}
              </p>
            )}
          </div>
        </div>
        <div>
          <p className="tw-text-[12px] tw-font-bold tw-uppercase tw-tracking-wide tw-text-blue-700 tw-mb-2">
            Top priorities
          </p>
          <ul className="tw-space-y-1.5">
            {priorities.map((tip, i) => (
              <li
                key={i}
                className="tw-text-[14px] tw-text-gray-800 tw-font-medium tw-flex tw-gap-2"
              >
                <span className="tw-text-blue-700 tw-font-bold">{i + 1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <MistakeAndCorrect title="Word mistakes" pairs={wordPairs} />
      <MistakeAndCorrect title="Sentence mistakes" pairs={sentencePairs} />

      <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 tw-shadow-sm">
        <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-mb-4">
          <div className="tw-flex tw-items-center tw-gap-2">
            <FaBookOpen className="tw-text-blue-700 tw-text-xl" />
            <h3 className="tw-text-lg tw-font-bold tw-text-gray-800">
              Your answer vs improved version
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowImproved((v) => !v)}
            className="tw-text-[13px] tw-font-bold tw-text-blue-700"
          >
            {showImproved ? "Hide improved" : "Show improved"}
          </button>
        </div>
        <div
          className={`tw-grid tw-gap-4 ${
            showImproved ? "lg:tw-grid-cols-2" : "tw-grid-cols-1"
          }`}
        >
          <div>
            <p className="tw-text-[12px] tw-font-bold tw-uppercase tw-tracking-wide tw-text-gray-500 tw-mb-2">
              Your answer
            </p>
            <div className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-4 tw-text-[14px] tw-text-gray-800 tw-whitespace-pre-wrap tw-leading-relaxed tw-max-h-80 tw-overflow-y-auto">
              {answerText || "—"}
            </div>
          </div>
          {showImproved && (
            <div>
              <p className="tw-text-[12px] tw-font-bold tw-uppercase tw-tracking-wide tw-text-gray-500 tw-mb-2">
                Improved version
              </p>
              <div className="tw-bg-emerald-50 tw-border tw-border-emerald-100 tw-rounded-xl tw-p-4 tw-text-[14px] tw-text-gray-800 tw-whitespace-pre-wrap tw-leading-relaxed tw-max-h-80 tw-overflow-y-auto">
                {data.ReWriteImprovementVersion ||
                  "No improved version available."}
              </div>
            </div>
          )}
        </div>
        {questionText && (
          <p className="tw-text-[13px] tw-text-gray-500 tw-mt-4 tw-font-medium">
            Question:{" "}
            <span className="tw-text-gray-800">{questionText}</span>
          </p>
        )}
      </div>

      {bandSamples.length > 0 && (
        <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 tw-shadow-sm">
          <div className="tw-mb-4">
            <h3 className="tw-text-lg tw-font-bold tw-text-gray-800">
              Higher band samples
            </h3>
            <p className="tw-text-[13px] tw-text-gray-500 tw-font-medium tw-mt-1">
              Your predicted band is{" "}
              <strong className="tw-text-gray-800">
                {Number(data.score?.overallBandScore ?? 0).toFixed(1)}
              </strong>
              . Compare full-band model answers above yours.
            </p>
          </div>
          <div className="tw-flex tw-flex-wrap tw-gap-2 tw-mb-4">
            {bandSamples.map((sample) => (
              <button
                key={sample.targetBand}
                type="button"
                onClick={() => setActiveBand(sample.targetBand)}
                className={`tw-px-3.5 tw-py-2 tw-rounded-xl tw-text-sm tw-font-bold tw-border tw-transition-colors ${
                  (activeSample?.targetBand ?? activeBand) === sample.targetBand
                    ? "tw-bg-blue-700 tw-text-white tw-border-blue-700"
                    : "tw-bg-gray-50 tw-text-gray-800 tw-border-gray-200 hover:tw-border-blue-400"
                }`}
              >
                Band {sample.targetBand}
              </button>
            ))}
          </div>
          {activeSample && (
            <div className="tw-space-y-3">
              {!!activeSample.whyHigher?.length && (
                <ul className="tw-list-disc tw-pl-4 tw-text-[13px] tw-text-gray-500 tw-space-y-1">
                  {activeSample.whyHigher.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
              <div className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-4 tw-text-[14px] tw-text-gray-800 tw-whitespace-pre-wrap tw-leading-relaxed tw-max-h-96 tw-overflow-y-auto">
                {activeSample.writing}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 tw-shadow-sm tw-space-y-2">
        <h3 className="tw-text-lg tw-font-bold tw-text-gray-800 tw-mb-3">
          Criterion feedback
        </h3>
        {CRITERION_KEYS.map((key) => {
          const detail = data.detailedFeedback?.[key] || {};
          const open = openCriterion === key;
          return (
            <div
              key={key}
              className="tw-border tw-border-gray-200 tw-rounded-xl tw-overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenCriterion(open ? null : key)}
                className="tw-w-full tw-flex tw-items-center tw-justify-between tw-gap-3 tw-px-4 tw-py-3 tw-bg-gray-50 tw-text-left"
              >
                <span className="tw-font-semibold tw-text-gray-800 tw-text-[14px]">
                  {CRITERION_LABELS[key]}
                </span>
                <span className="tw-flex tw-items-center tw-gap-2">
                  <span
                    className={`tw-font-bold tw-tabular-nums ${getScoreColor(
                      data.score?.[key]
                    )}`}
                  >
                    {Number(data.score?.[key] ?? 0).toFixed(1)}
                  </span>
                  <FaChevronDown
                    className={`tw-transition-transform ${
                      open ? "tw-rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              {open && (
                <div className="tw-px-4 tw-py-3 tw-space-y-3 tw-border-t tw-border-gray-200 tw-bg-white">
                  {!!detail.strengths?.length && (
                    <div>
                      <p className="tw-text-[12px] tw-font-bold tw-text-green-600 tw-mb-1">
                        Strengths
                      </p>
                      <ul className="tw-list-disc tw-pl-4 tw-text-[13px] tw-text-gray-800 tw-space-y-1">
                        {detail.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!detail.weaknesses?.length && (
                    <div>
                      <p className="tw-text-[12px] tw-font-bold tw-text-amber-600 tw-mb-1">
                        Weaknesses
                      </p>
                      <ul className="tw-list-disc tw-pl-4 tw-text-[13px] tw-text-gray-800 tw-space-y-1">
                        {detail.weaknesses.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!detail.suggestions?.length && (
                    <div>
                      <p className="tw-text-[12px] tw-font-bold tw-text-blue-700 tw-mb-1">
                        Suggestions
                      </p>
                      <ul className="tw-list-disc tw-pl-4 tw-text-[13px] tw-text-gray-800 tw-space-y-1">
                        {detail.suggestions.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!detail.strengths?.length &&
                    !detail.weaknesses?.length &&
                    !detail.suggestions?.length && (
                      <p className="tw-text-[13px] tw-text-gray-500">
                        Detailed notes were not available for this criterion.
                      </p>
                    )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {(data.feedback || data.AiSuggestions || data.AiMotivation) && (
        <div className="tw-grid md:tw-grid-cols-2 tw-gap-4">
          {(data.feedback || data.AiSuggestions) && (
            <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5">
              <div className="tw-flex tw-items-center tw-gap-2 tw-mb-3">
                <FaLightbulb className="tw-text-blue-700 tw-text-xl" />
                <h3 className="tw-font-bold tw-text-gray-800">Suggestions</h3>
              </div>
              {data.feedback && (
                <p className="tw-text-[14px] tw-text-gray-800 tw-whitespace-pre-wrap tw-mb-3 tw-leading-relaxed">
                  {data.feedback}
                </p>
              )}
              {data.AiSuggestions && (
                <p className="tw-text-[14px] tw-text-gray-500 tw-whitespace-pre-wrap tw-leading-relaxed">
                  {data.AiSuggestions}
                </p>
              )}
            </div>
          )}
          {data.AiMotivation && (
            <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5">
              <div className="tw-flex tw-items-center tw-gap-2 tw-mb-3">
                <FaLightbulb className="tw-text-amber-600 tw-text-xl" />
                <h3 className="tw-font-bold tw-text-gray-800">Motivation</h3>
              </div>
              <p className="tw-text-[14px] tw-text-gray-800 tw-whitespace-pre-wrap tw-leading-relaxed">
                {data.AiMotivation}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-4 tw-gap-3">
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
            className="tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-3"
          >
            <p className="tw-text-[12px] tw-font-semibold tw-text-gray-500 tw-mb-1">
              {item.label}
            </p>
            <p className="tw-text-lg tw-font-bold tw-text-gray-800">
              {item.value || "0"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssessmentResult;
