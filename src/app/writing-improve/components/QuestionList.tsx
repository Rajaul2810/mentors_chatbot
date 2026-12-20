"use client";

import {
  LuArrowRight,
  LuClock3,
  LuImage,
  LuLayoutGrid,
  LuList,
  LuPenLine,
  LuText,
  LuType,
} from "react-icons/lu";
import {
  CATEGORY_CHIP,
  CATEGORY_ICON_WRAP,
  CATEGORY_LABELS,
  LEVEL_CHIP,
  LEVEL_LABELS,
  TASK_CHIP,
  TASK_LABELS,
} from "../lib/colors";
import { CATEGORY_NAV } from "../lib/nav-config";
import type { PromptViewMode, WritingQuestion } from "../lib/types";
import Pagination from "./Pagination";

interface QuestionListProps {
  questions: WritingQuestion[];
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onSelect: (question: WritingQuestion) => void;
  heading: string;
  subheading: string;
  viewMode: PromptViewMode;
  onViewModeChange: (mode: PromptViewMode) => void;
}

function wordCountLabel(n: number) {
  return `~${n} words`;
}

function PromptMeta({ question }: { question: WritingQuestion }) {
  return (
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
      <span className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200/70">
        {question.promptType === "image" ? (
          <LuImage className="h-3 w-3" />
        ) : (
          <LuText className="h-3 w-3" />
        )}
        {question.promptType === "image" ? "Image prompt" : "Text prompt"}
      </span>
    </div>
  );
}

function PromptStats({ question }: { question: WritingQuestion }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
      <span className="inline-flex items-center gap-1">
        <LuType className="h-3.5 w-3.5" />
        {wordCountLabel(question.wordTarget)}
      </span>
      <span className="inline-flex items-center gap-1">
        <LuClock3 className="h-3.5 w-3.5" />
        {question.estimatedMinutes} min
      </span>
    </div>
  );
}

export default function QuestionList({
  questions,
  page,
  pageSize,
  onPageChange,
  onSelect,
  heading,
  subheading,
  viewMode,
  onViewModeChange,
}: QuestionListProps) {
  const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = questions.slice(start, start + pageSize);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-5 lg:py-6">
        <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-700">
              Prompt library
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900 sm:text-[1.75rem]">
              {heading}
            </h1>
            <p className="text-sm text-slate-500">{subheading}</p>
            <p className="pt-1 text-xs text-slate-500">
              {questions.length} prompt{questions.length === 1 ? "" : "s"}{" "}
              available
            </p>
          </div>

          <div
            className="wi-glass inline-flex h-11 items-center rounded-2xl p-1"
            role="group"
            aria-label="Prompt layout"
          >
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition ${
                viewMode === "grid"
                  ? "bg-slate-900 text-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)]"
                  : "text-slate-500 hover:bg-white/80 hover:text-slate-900"
              }`}
            >
              <LuLayoutGrid className="h-4 w-4" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition ${
                viewMode === "list"
                  ? "bg-slate-900 text-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)]"
                  : "text-slate-500 hover:bg-white/80 hover:text-slate-900"
              }`}
            >
              <LuList className="h-4 w-4" />
              List
            </button>
          </div>
        </header>

        {pageItems.length === 0 ? (
          <div className=" flex flex-col items-center justify-center rounded-xs px-6 py-16 text-center">
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200/70">
              <LuPenLine className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-slate-900">
              No prompts in this section yet
            </p>
            <p className="mt-1 max-w-sm text-xs text-slate-500">
              Try another level or category from the sidebar.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((q, index) => {
              const CatIcon =
                CATEGORY_NAV.find((c) => c.key === q.category)?.icon ??
                LuPenLine;
              return (
                <li
                  key={q.id}
                  className="wi-glass wi-glass-hover group flex flex-col rounded-m p-5"
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`h-11 w-11 rounded-2xl ${CATEGORY_ICON_WRAP[q.category]}`}
                    >
                      <CatIcon className="h-5 w-5" />
                    </span>
                    <PromptMeta question={q} />
                  </div>
                  <h2 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
                    {q.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">
                    {q.prompt}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/70 pt-4">
                    <PromptStats question={q} />
                    <button
                      type="button"
                      onClick={() => onSelect(q)}
                      className="wi-btn-dark h-10 px-3.5 text-xs"
                    >
                      Practice
                      <LuArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="grid gap-2.5">
            {pageItems.map((q, index) => {
              const CatIcon =
                CATEGORY_NAV.find((c) => c.key === q.category)?.icon ??
                LuPenLine;
              return (
                <li
                  key={q.id}
                  className="group  relative overflow-hidden rounded-xs border border-slate-200 bg-white px-3 py-3 transition duration-300 hover:bg-slate-50 sm:px-4 sm:py-3.5"
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <span
                        className={`mt-0.5 h-10 w-10 rounded-xl ${CATEGORY_ICON_WRAP[q.category]}`}
                      >
                        <CatIcon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <PromptMeta question={q} />
                        <h2 className="text-[15px] font-semibold text-slate-900">
                          {q.title}
                        </h2>
                        <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">
                          {q.prompt}
                        </p>
                        <PromptStats question={q} />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelect(q)}
                      className="wi-btn-dark h-10 shrink-0 px-4 text-sm sm:self-center"
                    >
                      Practice
                      <LuArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-3 py-3 sm:px-4">
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      </div>
    </div>
  );
}
