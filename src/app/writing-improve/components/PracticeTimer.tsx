"use client";

import { LuClock3, LuPause, LuPlay, LuRotateCcw } from "react-icons/lu";

interface PracticeTimerProps {
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
  autoSubmit: boolean;
  onToggleAutoSubmit: (value: boolean) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  disabled?: boolean;
}

function formatTime(total: number) {
  const safe = Math.max(0, total);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function PracticeTimer({
  totalSeconds,
  remainingSeconds,
  running,
  autoSubmit,
  onToggleAutoSubmit,
  onStart,
  onPause,
  onReset,
  disabled,
}: PracticeTimerProps) {
  const progress =
    totalSeconds > 0
      ? Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100)
      : 0;
  const urgent = remainingSeconds > 0 && remainingSeconds <= 60;
  const ended = remainingSeconds <= 0 && totalSeconds > 0;

  return (
    <div className="rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface-muted)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              urgent || ended
                ? "bg-[var(--wi-danger-soft)] text-[var(--wi-danger)]"
                : "bg-[var(--wi-primary-soft)] text-[var(--wi-primary)]"
            }`}
          >
            <LuClock3 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--wi-muted)]">
              Optional timer
            </p>
            <p
              className={`font-mono text-lg font-semibold tabular-nums ${
                urgent || ended
                  ? "text-[var(--wi-danger)]"
                  : "text-[var(--wi-fg)]"
              }`}
            >
              {formatTime(remainingSeconds)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!running ? (
            <button
              type="button"
              disabled={disabled || ended}
              onClick={onStart}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--wi-primary)] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[var(--wi-primary-hover)] disabled:opacity-50"
            >
              <LuPlay className="h-3.5 w-3.5" />
              {remainingSeconds < totalSeconds && !ended ? "Resume" : "Start"}
            </button>
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={onPause}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 py-2 text-xs font-semibold text-[var(--wi-fg)] transition hover:border-[var(--wi-primary)] disabled:opacity-50"
            >
              <LuPause className="h-3.5 w-3.5" />
              Pause
            </button>
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs text-[var(--wi-muted)] transition hover:bg-[var(--wi-surface)] hover:text-[var(--wi-fg)] disabled:opacity-50"
            title="Reset timer"
          >
            <LuRotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[var(--wi-border-soft)]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            urgent || ended
              ? "bg-[var(--wi-danger)]"
              : "bg-[var(--wi-primary)]"
          }`}
          style={{ width: `${clampProgress(progress)}%` }}
        />
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onToggleAutoSubmit(!autoSubmit)}
        className="mt-3 flex w-full items-start gap-3 rounded-lg bg-[var(--wi-surface)] px-3 py-2.5 text-left disabled:opacity-50"
        aria-pressed={autoSubmit}
      >
        <span
          className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
            autoSubmit ? "bg-[var(--wi-primary)]" : "bg-[var(--wi-border)]"
          }`}
          aria-hidden
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${
              autoSubmit ? "left-4" : "left-0.5"
            }`}
          />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-[var(--wi-fg)]">
            Auto submit when time ends
            <span className="ml-1.5 text-[var(--wi-muted)]">
              ({autoSubmit ? "On" : "Off"})
            </span>
          </span>
          <span className="block text-[11px] text-[var(--wi-muted)]">
            On করলে টাইমার শেষে লেখা নিজেই জমা হবে। Off রাখলে শুধু সময় শেষের
            অ্যালার্ট দেখাবে।
          </span>
        </span>
      </button>

      {ended && (
        <p className="mt-2 text-[11px] font-medium text-[var(--wi-danger)]">
          Time is up
          {autoSubmit
            ? " — submitting your writing…"
            : ". You can still submit manually."}
        </p>
      )}
    </div>
  );
}

function clampProgress(n: number) {
  return Math.min(100, Math.max(0, n));
}
