"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuSparkles,
} from "react-icons/lu";
import { CATEGORY_NAV, LEVEL_NAV, TASK_NAV } from "../lib/nav-config";
import { filterQuestions } from "../lib/demo-questions";
import type {
  PromptViewMode,
  SidebarSelection,
  WritingQuestion,
} from "../lib/types";
import { PAGE_SIZE, VIEW_MODE_STORAGE_KEY } from "../lib/types";
import CategorySidebar from "./CategorySidebar";
import QuestionList from "./QuestionList";
import PracticeView from "./PracticeView";

const INITIAL: SidebarSelection = {
  category: "academic",
  level: "beginner",
  task: null,
};

export default function WritingImproveApp() {
  const [selection, setSelection] = useState<SidebarSelection>(INITIAL);
  const [page, setPage] = useState(1);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [viewMode, setViewMode] = useState<PromptViewMode>("grid");
  const [activeQuestion, setActiveQuestion] = useState<WritingQuestion | null>(
    null,
  );

  useEffect(() => {
    const saved = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    if (saved === "grid" || saved === "list") {
      setViewMode(saved);
    }
  }, []);

  const handleViewModeChange = (mode: PromptViewMode) => {
    setViewMode(mode);
    window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
  };

  const questions = useMemo(
    () =>
      filterQuestions({
        category: selection.category,
        level: selection.level,
        task: selection.task,
      }),
    [selection],
  );

  const heading = useMemo(() => {
    const cat = CATEGORY_NAV.find((c) => c.key === selection.category)?.label;
    const lvl = LEVEL_NAV.find((l) => l.key === selection.level)?.label;
    if (selection.category === "ielts" && selection.task) {
      const task = TASK_NAV.find((t) => t.key === selection.task)?.label;
      return `${cat} · ${lvl} · ${task}`;
    }
    return `${cat} · ${lvl}`;
  }, [selection]);

  const subheading = useMemo(() => {
    if (selection.category === "ielts") {
      return selection.task === "task1"
        ? "Describe charts, maps, or processes with clear overview and comparisons."
        : "Plan and write a structured essay with a clear position and supporting ideas.";
    }
    const map = {
      academic: "Build academic paragraphs, summaries, and analytical prose.",
      business: "Practice workplace emails, memos, and executive writing.",
      medical: "Strengthen clinical communication and patient-facing writing.",
    } as const;
    return map[selection.category];
  }, [selection]);

  const handleSelect = (next: SidebarSelection) => {
    setSelection(next);
    setPage(1);
    setActiveQuestion(null);
  };

  const toggleDesktopSidebar = () =>
    setDesktopSidebarOpen((open) => !open);

  return (
    <div className="wi-studio relative flex h-[calc(100dvh-4.25rem)] flex-col overflow-hidden text-slate-900">
      <div className="relative shrink-0 border-b border-slate-200 bg-white">
        <div className="flex w-full items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              className="wi-btn-light h-10 px-3 text-sm lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <LuPanelLeftOpen className="h-5 w-5 shrink-0" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              className="wi-btn-light hidden h-10 px-3 text-sm lg:inline-flex"
              onClick={toggleDesktopSidebar}
              aria-label={
                desktopSidebarOpen ? "Close sidebar" : "Open sidebar"
              }
              aria-expanded={desktopSidebarOpen}
              title={desktopSidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              {desktopSidebarOpen ? (
                <LuPanelLeftClose className="h-5 w-5 shrink-0" />
              ) : (
                <LuPanelLeftOpen className="h-5 w-5 shrink-0" />
              )}
              <span>{desktopSidebarOpen ? "Hide menu" : "Show menu"}</span>
            </button>

            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-700">
                <LuSparkles className="h-3.5 w-3.5" />
                Practice studio
              </p>
              <p className="truncate text-sm text-slate-500">
                General & IELTS writing paths in one place
              </p>
            </div>
          </div>
          {!activeQuestion && (
            <p className="hidden text-xs text-slate-500 sm:block">
              Demo prompts · demo feedback ready
            </p>
          )}
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <CategorySidebar
          selection={selection}
          onSelect={handleSelect}
          desktopOpen={desktopSidebarOpen}
          onCloseDesktop={() => setDesktopSidebarOpen(false)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {activeQuestion ? (
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-4 lg:py-6">
              <PracticeView
                question={activeQuestion}
                onBack={() => setActiveQuestion(null)}
              />
            </div>
          ) : (
            <QuestionList
              questions={questions}
              page={page}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
              onSelect={setActiveQuestion}
              heading={heading}
              subheading={subheading}
              viewMode={viewMode}
              onViewModeChange={handleViewModeChange}
            />
          )}
        </main>
      </div>
    </div>
  );
}
