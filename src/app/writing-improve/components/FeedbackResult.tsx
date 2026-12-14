"use client";

import { useState } from "react";
import {
  LuChevronDown,
  LuLightbulb,
  LuRefreshCw,
  LuSparkles,
  LuTarget,
  LuTrophy,
} from "react-icons/lu";
import type { WritingFeedback } from "../lib/feedback-types";
import MistakeList from "./MistakeList";

interface FeedbackResultProps {
  feedback: WritingFeedback;
  onTryAgain: () => void;
  onBackToList: () => void;
}

function scoreColor(score: number, max: number) {
  const ratio = score / max;
  if (ratio >= 0.78) return "text-[var(--wi-success)]";
  if (ratio >= 0.55) return "text-[var(--wi-lvl-intermediate)]";
  return "text-[var(--wi-danger)]";
}

function barColor(score: number, max: number) {
  const ratio = score / max;
  if (ratio >= 0.78) return "bg-[var(--wi-success)]";
  if (ratio >= 0.55) return "bg-[var(--wi-lvl-intermediate)]";
  return "bg-[var(--wi-danger)]";
}

export default function FeedbackResult({
  feedback,
  onTryAgain,
  onBackToList,
}: FeedbackResultProps) {
  const [openKey, setOpenKey] = useState<string | null>(
    feedback.criteria[0]?.key ?? null,
  );
  const [activeBand, setActiveBand] = useState(
    feedback.bandSamples?.[0]?.targetBand ?? null,
  );
  const activeSample =
    feedback.bandSamples?.find((s) => s.targetBand === activeBand) ??
    feedback.bandSamples?.[0];

  const isIelts = feedback.category === "ielts";

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 animate-fade-up">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBackToList}
          className="rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 py-2 text-sm text-[var(--wi-muted)] transition hover:border-[var(--wi-primary)] hover:text-[var(--wi-primary)]"
        >
          Back to list
        </button>
        <button
          type="button"
          onClick={onTryAgain}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--wi-primary)] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[var(--wi-primary-hover)]"
        >
          <LuRefreshCw className="h-4 w-4" />
          Try again
        </button>
      </div>

      {/* Overall */}
      <section className="overflow-hidden rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] shadow-[var(--wi-shadow-sm)]">
        <div className="bg-[linear-gradient(135deg,var(--wi-primary-soft),var(--wi-surface),var(--wi-accent-soft))] px-5 py-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--wi-primary)]">
                <LuTrophy className="h-3.5 w-3.5" />
                {isIelts ? "IELTS band result" : "Writing feedback"}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl text-[var(--wi-fg)] sm:text-3xl">
                {feedback.overallLabel}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--wi-muted)]">
                {feedback.summary}
              </p>
              {feedback.summaryBn && (
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--wi-fg)]/80">
                  {feedback.summaryBn}
                </p>
              )}
            </div>
            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] shadow-[var(--wi-shadow-sm)]">
              <span
                className={`text-2xl font-bold ${scoreColor(
                  feedback.overallScore,
                  isIelts ? 9 : 100,
                )}`}
              >
                {isIelts
                  ? feedback.overallScore.toFixed(1)
                  : feedback.overallScore}
              </span>
              <span className="text-[10px] uppercase tracking-wide text-[var(--wi-muted)]">
                {isIelts ? "Band" : "Score"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Priorities */}
      <section className="rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--wi-fg)]">
          <LuTarget className="h-4 w-4 text-[var(--wi-primary)]" />
          Fix these first
        </h3>
        <p className="mt-0.5 text-xs text-[var(--wi-muted)]">
          আগে এগুলো ঠিক করুন — সবচেয়ে দ্রুত উন্নতি হবে
        </p>
        <ol className="mt-3 space-y-2">
          {feedback.topPriorities.map((item, i) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl bg-[var(--wi-surface-muted)] px-3 py-2.5 text-sm text-[var(--wi-fg)]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--wi-primary)] text-xs font-bold text-white">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      {/* Criteria */}
      <section className="space-y-2">
        <h3 className="px-1 text-base font-semibold text-[var(--wi-fg)]">
          Detailed scores
        </h3>
        <p className="px-1 text-xs text-[var(--wi-muted)]">
          প্রতিটি অংশে কী ভালো হয়েছে ও কী উন্নতি করতে হবে
        </p>
        {feedback.criteria.map((c) => {
          const open = openKey === c.key;
          const pct = Math.round((c.score / c.maxScore) * 100);
          return (
            <div
              key={c.key}
              className="overflow-hidden rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] shadow-[var(--wi-shadow-sm)]"
            >
              <button
                type="button"
                onClick={() => setOpenKey(open ? null : c.key)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-[var(--wi-fg)]">
                      {c.label}
                    </span>
                    {c.labelBn && (
                      <span className="text-xs text-[var(--wi-muted)]">
                        {c.labelBn}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--wi-border-soft)]">
                    <div
                      className={`h-full rounded-full transition-all ${barColor(c.score, c.maxScore)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <span
                  className={`text-lg font-bold tabular-nums ${scoreColor(c.score, c.maxScore)}`}
                >
                  {isIelts ? c.score.toFixed(1) : c.score}
                  <span className="text-xs font-medium text-[var(--wi-muted)]">
                    /{c.maxScore}
                  </span>
                </span>
                <LuChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--wi-muted)] transition ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <div className="grid gap-3 border-t border-[var(--wi-border-soft)] px-4 py-4 sm:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--wi-success)]">
                      Strengths
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[var(--wi-fg)]">
                      {c.strengths.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--wi-danger)]">
                      Weaknesses
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[var(--wi-fg)]">
                      {c.weaknesses.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--wi-primary)]">
                      How to improve
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[var(--wi-fg)]">
                      {c.suggestions.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <MistakeList
        title="Word mistakes"
        titleBn="শব্দের ভুল — সহজে ঠিক করুন"
        pairs={feedback.wordMistakes}
      />
      <MistakeList
        title="Sentence mistakes"
        titleBn="বাক্যের ভুল — প্যাটার্ন মনে রাখুন"
        pairs={feedback.sentenceMistakes}
      />

      {/* Next focus */}
      <section className="rounded-2xl border border-[var(--wi-primary)]/25 bg-[var(--wi-primary-soft)] p-4 sm:p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--wi-primary)]">
          <LuLightbulb className="h-4 w-4" />
          {feedback.nextFocus.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[var(--wi-fg)]">
          {feedback.nextFocus.action}
        </p>
        <p className="mt-1 text-sm text-[var(--wi-muted)]">
          {feedback.nextFocus.practiceTip}
        </p>
      </section>

      {/* Improved version */}
      <section className="rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--wi-fg)]">
          <LuSparkles className="h-4 w-4 text-[var(--wi-accent)]" />
          Improved sample
        </h3>
        <p className="mt-0.5 text-xs text-[var(--wi-muted)]">
          Demo model rewrite — ধারণা নিন, কপি মুখস্থ করবেন না
        </p>
        <p className="mt-3 rounded-xl bg-[var(--wi-surface-muted)] p-4 text-sm leading-relaxed text-[var(--wi-fg)]">
          {feedback.improvedVersion}
        </p>
      </section>

      {/* IELTS band samples */}
      {isIelts && feedback.bandSamples && feedback.bandSamples.length > 0 && (
        <section className="rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
          <h3 className="text-base font-semibold text-[var(--wi-fg)]">
            Higher band samples
          </h3>
          <p className="mt-0.5 text-xs text-[var(--wi-muted)]">
            এক ব্যান্ড উপরে কেমন লেখা হয় — পার্থক্য দেখুন
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {feedback.bandSamples.map((sample) => (
              <button
                key={sample.targetBand}
                type="button"
                onClick={() => setActiveBand(sample.targetBand)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeBand === sample.targetBand
                    ? "bg-[var(--wi-cat-ielts)] text-white"
                    : "border border-[var(--wi-border)] text-[var(--wi-muted)] hover:border-[var(--wi-cat-ielts)] hover:text-[var(--wi-cat-ielts)]"
                }`}
              >
                Band {sample.targetBand}
              </button>
            ))}
          </div>
          {activeSample && (
            <div className="mt-3 space-y-3">
              <p className="rounded-xl bg-[var(--wi-surface-muted)] p-4 text-sm leading-relaxed text-[var(--wi-fg)]">
                {activeSample.writing}
              </p>
              <ul className="space-y-1 text-sm text-[var(--wi-muted)]">
                {activeSample.whyHigher.map((why) => (
                  <li key={why}>• {why}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <p className="rounded-xl border border-[var(--wi-accent)]/20 bg-[var(--wi-accent-soft)] px-4 py-3 text-sm text-[var(--wi-fg)]">
        {feedback.motivation}
      </p>
      <p className="text-center text-[11px] text-[var(--wi-muted)]">
        Demo feedback for practice — live AI scoring will connect later.
      </p>
    </div>
  );
}
