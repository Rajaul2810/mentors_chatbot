"use client";

import {
  LuClock3,
  LuImage,
  LuPenLine,
  LuText,
  LuType,
} from "react-icons/lu";
import type { WritingQuestion } from "../lib/types";
import { wiColors } from "../lib/colors";
import Pagination from "./Pagination";

interface QuestionListProps {
  questions: WritingQuestion[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onSelect: (question: WritingQuestion) => void;
  heading: string;
  subheading: string;
}

function wordCountLabel(n: number) {
  return `~${n} words`;
}

export default function QuestionList({
  questions,
  page,
  pageSize,
  onPageChange,
  onSelect,
  heading,
  subheading,
}: QuestionListProps) {
  const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = questions.slice(start, start + pageSize);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-4 lg:py-6">
        <header className="mb-5 space-y-1">
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl text-[var(--wi-fg)] sm:text-[1.65rem]">
            {heading}
          </h1>
          <p className="text-sm text-[var(--wi-muted)]">{subheading}</p>
          <p className="pt-1 text-xs text-[var(--wi-muted)]">
            {questions.length} prompt{questions.length === 1 ? "" : "s"} available
          </p>
        </header>

        {pageItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--wi-border)] bg-[var(--wi-surface)] px-6 py-16 text-center">
            <LuPenLine className="mb-3 h-8 w-8 text-[var(--wi-muted)]" />
            <p className="text-sm font-medium text-[var(--wi-fg)]">
              No prompts in this section yet
            </p>
            <p className="mt-1 max-w-sm text-xs text-[var(--wi-muted)]">
              Try another level or category from the sidebar.
            </p>
          </div>
        ) : (
          <ul className="grid gap-3">
            {pageItems.map((q, index) => {
              const cat = wiColors.category[q.category];
              const lvl = wiColors.level[q.level];
              return (
                <li
                  key={q.id}
                  className="group animate-fade-up rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] transition hover:border-[var(--wi-primary)]/40 hover:shadow-[var(--wi-shadow-md)]"
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-2">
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
                        {q.task && (
                          <span className="rounded-md bg-[var(--wi-primary-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--wi-primary)]">
                            {wiColors.task[q.task].label}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-md bg-[var(--wi-surface-muted)] px-2 py-0.5 text-[10px] font-medium text-[var(--wi-muted)]">
                          {q.promptType === "image" ? (
                            <LuImage className="h-3 w-3" />
                          ) : (
                            <LuText className="h-3 w-3" />
                          )}
                          {q.promptType === "image"
                            ? "Image prompt"
                            : "Text prompt"}
                        </span>
                      </div>
                      <h2 className="text-base font-semibold text-[var(--wi-fg)] group-hover:text-[var(--wi-primary)]">
                        {q.title}
                      </h2>
                      <p className="line-clamp-2 text-sm leading-relaxed text-[var(--wi-muted)]">
                        {q.prompt}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--wi-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <LuType className="h-3.5 w-3.5" />
                          {wordCountLabel(q.wordTarget)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <LuClock3 className="h-3.5 w-3.5" />
                          {q.estimatedMinutes} min
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelect(q)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--wi-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--wi-primary-hover)] sm:self-center"
                    >
                      <LuPenLine className="h-4 w-4" />
                      Practice
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="shrink-0 border-t border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 py-3 sm:px-4">
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      </div>
    </div>
  );
}
