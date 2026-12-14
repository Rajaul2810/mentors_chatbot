"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuSparkles,
} from "react-icons/lu";
import { wiCssVars } from "../lib/colors";
import { CATEGORY_NAV, LEVEL_NAV, TASK_NAV } from "../lib/nav-config";
import { filterQuestions } from "../lib/demo-questions";
import type { SidebarSelection, WritingQuestion } from "../lib/types";
import { PAGE_SIZE } from "../lib/types";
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
  const [activeQuestion, setActiveQuestion] = useState<WritingQuestion | null>(
    null,
  );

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
    <div
      className="flex h-[calc(100vh-4.25rem)] flex-col overflow-hidden bg-[var(--wi-bg)] text-[var(--wi-fg)]"
      style={wiCssVars as CSSProperties}
    >
      <div className="shrink-0 border-b border-[var(--wi-border)] bg-[linear-gradient(135deg,var(--wi-primary-soft)_0%,var(--wi-surface)_48%,var(--wi-accent-soft)_100%)]">
        <div className="flex w-full items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 text-sm font-medium text-[var(--wi-fg)] shadow-[var(--wi-shadow-sm)] transition hover:border-[var(--wi-primary)] hover:text-[var(--wi-primary)] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <LuPanelLeftOpen className="h-5 w-5 shrink-0" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              className="hidden h-10 items-center gap-2 rounded-xl border border-[var(--wi-border)] bg-[var(--wi-surface)] px-3 text-sm font-medium text-[var(--wi-fg)] shadow-[var(--wi-shadow-sm)] transition hover:border-[var(--wi-primary)] hover:bg-[var(--wi-primary-soft)] hover:text-[var(--wi-primary)] lg:inline-flex"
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
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--wi-primary)]">
                <LuSparkles className="h-3.5 w-3.5" />
                Practice studio
              </p>
              <p className="truncate text-sm text-[var(--wi-muted)]">
                General & IELTS writing paths in one place
              </p>
            </div>
          </div>
          {!activeQuestion && (
            <p className="hidden text-xs text-[var(--wi-muted)] sm:block">
              Demo prompts · demo feedback ready
            </p>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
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
            />
          )}
        </main>
      </div>
    </div>
  );
}
