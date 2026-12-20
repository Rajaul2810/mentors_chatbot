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

function clampProgress(n: number) {
  return Math.min(100, Math.max(0, n));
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
    <div className="rounded-2xl border border-white/80 bg-white/70 p-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              urgent || ended
                ? "bg-rose-50 text-rose-600"
                : "wi-tile wi-tile-academic"
            }`}
          >
            <LuClock3 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Optional timer
            </p>
            <p
              className={`font-mono text-lg font-semibold tabular-nums ${
                urgent || ended ? "text-rose-600" : "text-slate-900"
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
              className="wi-btn-dark h-9 px-3 text-xs disabled:opacity-50"
            >
              <LuPlay className="h-3.5 w-3.5" />
              {remainingSeconds < totalSeconds && !ended ? "Resume" : "Start"}
            </button>
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={onPause}
              className="wi-btn-light h-9 px-3 text-xs disabled:opacity-50"
            >
              <LuPause className="h-3.5 w-3.5" />
              Pause
            </button>
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs text-slate-500 transition hover:bg-white hover:text-slate-900 disabled:opacity-50"
            title="Reset timer"
          >
            <LuRotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-900/[0.06]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            urgent || ended ? "bg-rose-500" : "bg-gradient-to-r from-teal-400 to-sky-600"
          }`}
          style={{ width: `${clampProgress(progress)}%` }}
        />
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onToggleAutoSubmit(!autoSubmit)}
        className="mt-3 flex w-full items-start gap-3 rounded-xl bg-white/80 px-3 py-2.5 text-left disabled:opacity-50"
        aria-pressed={autoSubmit}
      >
        <span
          className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
            autoSubmit ? "bg-teal-600" : "bg-slate-300"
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
          <span className="block text-xs font-semibold text-slate-900">
            Auto submit when time ends
            <span className="ml-1.5 text-slate-500">
              ({autoSubmit ? "On" : "Off"})
            </span>
          </span>
          <span className="block text-[11px] text-slate-500">
            On করলে টাইমার শেষে লেখা নিজেই জমা হবে। Off রাখলে শুধু সময় শেষের
            অ্যালার্ট দেখাবে।
          </span>
        </span>
      </button>

      {ended && (
        <p className="mt-2 text-[11px] font-medium text-rose-600">
          Time is up
          {autoSubmit
            ? " — submitting your writing…"
            : ". You can still submit manually."}
        </p>
      )}
    </div>
  );
}
