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
import {
  CATEGORY_CHIP,
  CATEGORY_LABELS,
  LEVEL_CHIP,
  LEVEL_LABELS,
  TASK_CHIP,
  TASK_LABELS,
} from "../lib/colors";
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
  }, [remainingSeconds, autoSubmit, feedback, isSubmitting, handleSubmit]);

  useEffect(() => {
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
          className="wi-btn-light h-10 px-3 text-sm text-slate-600"
        >
          <LuArrowLeft className="h-4 w-4" />
          Back to list
        </button>
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${CATEGORY_CHIP[question.category]}`}
          >
            {CATEGORY_LABELS[question.category]}
          </span>
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${LEVEL_CHIP[question.level]}`}
          >
            {LEVEL_LABELS[question.level]}
          </span>
          {question.task && (
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${TASK_CHIP}`}
            >
              {TASK_LABELS[question.task]}
            </span>
          )}
        </div>
      </div>

      <div className="grid flex-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <section className="wi-glass flex flex-col gap-4 rounded-[24px] p-4 sm:p-5">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {question.title}
            </h1>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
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

          <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-white/80">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-700">
              Prompt
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              {question.prompt}
            </p>
          </div>

          {question.promptType === "image" && question.imageUrl && (
            <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/60">
              <div className="flex items-center gap-2 border-b border-white/70 px-3 py-2 text-xs text-slate-500">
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
                  className="rounded-full border border-white bg-white/70 px-2.5 py-0.5 text-[11px] text-slate-500"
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

        <section className="wi-glass flex min-h-[28rem] flex-col rounded-[24px] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900">
              Your writing
            </h2>
            <button
              type="button"
              onClick={() => setDraft("")}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate-500 transition hover:bg-white/80 hover:text-slate-900 disabled:opacity-50"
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
            className="min-h-[18rem] flex-1 resize-y rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-300 focus:bg-white focus:ring-4 focus:ring-teal-100 disabled:opacity-70"
          />

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                {words} / {question.wordTarget} words
              </span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-900/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-400 via-teal-600 to-sky-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {error && (
              <p className="rounded-lg border border-danger/20 bg-danger-soft px-3 py-2 text-xs text-danger">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={isSubmitting}
              className="wi-btn-dark h-12 w-full text-sm disabled:opacity-60"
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
              className="wi-btn-light h-11 w-full text-sm text-teal-700 disabled:opacity-60"
            >
              View demo feedback
            </button>
            <p className="flex items-start gap-1.5 text-[11px] text-slate-500">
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
