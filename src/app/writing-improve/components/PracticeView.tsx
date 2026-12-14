"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  LuArrowLeft,
  LuClock3,
  LuImage,
  LuLoaderCircle,
  LuPaperclip,
  LuRotateCcw,
  LuSend,
  LuType,
} from "react-icons/lu";
import type { WritingQuestion } from "../lib/types";
import type { WritingFeedback } from "../lib/feedback-types";
import { wiColors } from "../lib/colors";
import { buildDemoFeedback } from "../lib/demo-feedback";
import PracticeTimer from "./PracticeTimer";
import FeedbackResult from "./FeedbackResult";

interface PracticeViewProps {
  question: WritingQuestion;
  onBack: () => void;
}

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export default function PracticeView({ question, onBack }: PracticeViewProps) {
  const totalSeconds = question.estimatedMinutes * 60;
  const [draft, setDraft] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [autoSubmit, setAutoSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [error, setError] = useState("");
  const submittedRef = useRef(false);

  const words = useMemo(() => countWords(draft), [draft]);
  const progress = Math.min(
    100,
    Math.round((words / question.wordTarget) * 100),
  );
  const cat = wiColors.category[question.category];
  const lvl = wiColors.level[question.level];

  const resetPractice = () => {
    setDraft("");
    setRemainingSeconds(totalSeconds);
    setTimerRunning(false);
    setFeedback(null);
    setError("");
    setIsSubmitting(false);
    submittedRef.current = false;
  };

  const handleSubmit = useCallback(
    async (options?: { allowEmptyDemo?: boolean }) => {
      if (submittedRef.current || isSubmitting) return;

      const text = draft.trim();
      if (!text && !options?.allowEmptyDemo) {
        setError("Please write something before submitting. আগে কিছু লিখুন।");
        return;
      }

      submittedRef.current = true;
      setIsSubmitting(true);
      setError("");
      setTimerRunning(false);

      try {
        await new Promise((r) => setTimeout(r, 500));
        const sampleFallback =
          "This is a short demo answer for practice feedback. Libraries help students study and find reliable information.";
        const result = buildDemoFeedback(question, text || sampleFallback);
        setFeedback(result);
      } catch {
        setError("Could not load demo feedback. Please try again.");
        submittedRef.current = false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [draft, isSubmitting, question],
  );

  useEffect(() => {
    if (!feedback) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
    const t = window.setTimeout(() => {
      document
        .getElementById("wi-feedback-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    return () => window.clearTimeout(t);
  }, [feedback]);

  useEffect(() => {
    if (!timerRunning) return;

    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (remainingSeconds !== 0) return;
    if (!autoSubmit) return;
    if (feedback || isSubmitting || submittedRef.current) return;
    void handleSubmit();
  }, [
    remainingSeconds,
    autoSubmit,
    feedback,
    isSubmitting,
    handleSubmit,
  ]);

  useEffect(() => {
    // Reset when question changes
    setDraft("");
    setRemainingSeconds(question.estimatedMinutes * 60);
    setTimerRunning(false);
    setFeedback(null);
    setError("");
    setIsSubmitting(false);
    submittedRef.current = false;
  }, [question.id, question.estimatedMinutes]);

  if (feedback) {
    return (
      <div id="wi-feedback-panel" className="scroll-mt-4">
        <FeedbackResult
          feedback={feedback}
          onTryAgain={resetPractice}
          onBackToList={onBack}
        />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 py-2 text-sm text-[var(--wi-muted)] transition hover:border-[var(--wi-primary)] hover:text-[var(--wi-primary)]"
        >
          <LuArrowLeft className="h-4 w-4" />
          Back to list
        </button>
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
            style={{ background: cat.soft, color: cat.main }}
          >
            {cat.label}
          </span>
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
            style={{ background: lvl.soft, color: lvl.main }}
          >
            {lvl.label}
          </span>
          {question.task && (
            <span className="rounded-md bg-[var(--wi-primary-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--wi-primary)]">
              {wiColors.task[question.task].label}
            </span>
          )}
        </div>
      </div>

      <div className="grid flex-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <section className="flex flex-col gap-4 rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
          <div>
            <h1 className="font-[family-name:var(--font-fraunces)] text-xl text-[var(--wi-fg)] sm:text-2xl">
              {question.title}
            </h1>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--wi-muted)]">
              <span className="inline-flex items-center gap-1">
                <LuType className="h-3.5 w-3.5" />
                Target ~{question.wordTarget} words
              </span>
              <span className="inline-flex items-center gap-1">
                <LuClock3 className="h-3.5 w-3.5" />
                ~{question.estimatedMinutes} minutes
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--wi-surface-muted)] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--wi-muted)]">
              Prompt
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--wi-fg)]">
              {question.prompt}
            </p>
          </div>

          {question.promptType === "image" && question.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-[var(--wi-border-soft)] bg-[var(--wi-surface-muted)]">
              <div className="flex items-center gap-2 border-b border-[var(--wi-border-soft)] px-3 py-2 text-xs text-[var(--wi-muted)]">
                <LuImage className="h-3.5 w-3.5" />
                Visual stimulus
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={question.imageUrl}
                  alt={`Visual for ${question.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  unoptimized
                />
              </div>
            </div>
          )}

          {question.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {question.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--wi-border-soft)] px-2.5 py-0.5 text-[11px] text-[var(--wi-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <PracticeTimer
            totalSeconds={totalSeconds}
            remainingSeconds={remainingSeconds}
            running={timerRunning}
            autoSubmit={autoSubmit}
            onToggleAutoSubmit={setAutoSubmit}
            onStart={() => {
              if (remainingSeconds <= 0) setRemainingSeconds(totalSeconds);
              setTimerRunning(true);
            }}
            onPause={() => setTimerRunning(false)}
            onReset={() => {
              setTimerRunning(false);
              setRemainingSeconds(totalSeconds);
            }}
            disabled={isSubmitting}
          />
        </section>

        <section className="flex min-h-[28rem] flex-col rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--wi-fg)]">
              Your writing
            </h2>
            <button
              type="button"
              onClick={() => setDraft("")}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-[var(--wi-muted)] transition hover:bg-[var(--wi-surface-muted)] hover:text-[var(--wi-fg)] disabled:opacity-50"
            >
              <LuRotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>

          <textarea
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) setError("");
            }}
            disabled={isSubmitting}
            placeholder="এখানে লেখা শুরু করুন… Start writing here. Focus on clarity, structure, and the prompt."
            className="min-h-[18rem] flex-1 resize-y rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface-muted)] px-4 py-3 text-sm leading-relaxed text-[var(--wi-fg)] outline-none transition placeholder:text-[var(--wi-muted)]/60 focus:border-[var(--wi-primary)] focus:bg-[var(--wi-surface)] focus:ring-2 focus:ring-[var(--wi-primary-soft)] disabled:opacity-70"
          />

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-[var(--wi-muted)]">
              <span>
                {words} / {question.wordTarget} words
              </span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[var(--wi-border-soft)]">
              <div
                className="h-full rounded-full bg-[var(--wi-primary)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {error && (
              <p className="rounded-lg border border-[var(--wi-danger)]/20 bg-[var(--wi-danger-soft)] px-3 py-2 text-xs text-[var(--wi-danger)]">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--wi-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--wi-primary-hover)] disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <LuLoaderCircle className="h-4 w-4 animate-spin" />
                  Checking your writing…
                </>
              ) : (
                <>
                  <LuSend className="h-4 w-4" />
                  Submit for feedback
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleSubmit({ allowEmptyDemo: true })}
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface)] px-4 py-2.5 text-sm font-medium text-[var(--wi-primary)] transition hover:border-[var(--wi-primary)] hover:bg-[var(--wi-primary-soft)] disabled:opacity-60"
            >
              View demo feedback
            </button>
            <p className="flex items-start gap-1.5 text-[11px] text-[var(--wi-muted)]">
              <LuPaperclip className="mt-0.5 h-3 w-3 shrink-0" />
              Write & submit, or tap View demo feedback to preview the result
              UI instantly.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
