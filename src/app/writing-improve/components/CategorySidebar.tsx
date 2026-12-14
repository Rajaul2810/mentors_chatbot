"use client";

import { useState } from "react";
import {
  LuChevronDown,
  LuPanelLeftClose,
  LuX,
} from "react-icons/lu";
import type { WiCategoryKey, WiLevelKey, WiTaskKey } from "../lib/colors";
import type { SidebarSelection } from "../lib/types";
import { CATEGORY_NAV, LEVEL_NAV, TASK_NAV } from "../lib/nav-config";

interface CategorySidebarProps {
  selection: SidebarSelection;
  onSelect: (next: SidebarSelection) => void;
  /** Desktop: sidebar expanded */
  desktopOpen: boolean;
  onCloseDesktop: () => void;
  /** Mobile/tablet drawer */
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function CategorySidebar({
  selection,
  onSelect,
  desktopOpen,
  onCloseDesktop,
  mobileOpen,
  onCloseMobile,
}: CategorySidebarProps) {
  const [expanded, setExpanded] = useState<WiCategoryKey | null>(
    selection.category,
  );

  const pick = (
    category: WiCategoryKey,
    level: WiLevelKey,
    task: WiTaskKey | null,
  ) => {
    onSelect({ category, level, task });
    onCloseMobile();
  };

  const sidebarBody = (mode: "desktop" | "mobile") => (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--wi-border-soft)] px-4 py-4">
        <div className="min-w-0">
          <p className="font-[family-name:var(--font-fraunces)] text-lg text-[var(--wi-fg)]">
            Writing Improve
          </p>
          <p className="mt-0.5 text-xs text-[var(--wi-muted)]">
            Pick a track, then a level
          </p>
        </div>
        {mode === "mobile" ? (
          <button
            type="button"
            className="rounded-lg p-1.5 text-[var(--wi-muted)] transition hover:bg-[var(--wi-surface-muted)] hover:text-[var(--wi-fg)]"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <LuX className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--wi-border)] bg-[var(--wi-surface-muted)] px-2 py-1.5 text-xs font-medium text-[var(--wi-muted)] transition hover:border-[var(--wi-primary)] hover:bg-[var(--wi-primary-soft)] hover:text-[var(--wi-primary)]"
            onClick={onCloseDesktop}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <LuPanelLeftClose className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        )}
      </div>

      <nav
        className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-2 py-3"
        aria-label="Writing categories"
      >
        {CATEGORY_NAV.map((cat) => {
          const Icon = cat.icon;
          const isOpen = expanded === cat.key;
          const isActiveCat = selection.category === cat.key;

          return (
            <div key={cat.key} className="rounded-xl">
              <button
                type="button"
                onClick={() =>
                  setExpanded((prev) => (prev === cat.key ? null : cat.key))
                }
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                  isActiveCat
                    ? "bg-[var(--wi-surface-muted)]"
                    : "hover:bg-[var(--wi-surface-muted)]/70"
                }`}
                style={
                  isActiveCat
                    ? { boxShadow: `inset 3px 0 0 ${cat.colorVar}` }
                    : undefined
                }
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: cat.softVar, color: cat.colorVar }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--wi-fg)]">
                    {cat.label}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--wi-muted)]">
                    {cat.description}
                  </span>
                </span>
                <LuChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--wi-muted)] transition ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="mt-1 space-y-1 pb-2 pl-3 pr-1">
                  {LEVEL_NAV.map((lvl) => {
                    const LvlIcon = lvl.icon;
                    const levelActive =
                      selection.category === cat.key &&
                      selection.level === lvl.key &&
                      (cat.key !== "ielts" || selection.task !== null);

                    return (
                      <div key={lvl.key}>
                        <button
                          type="button"
                          onClick={() => {
                            if (cat.key === "ielts") {
                              pick(cat.key, lvl.key, selection.task ?? "task1");
                            } else {
                              pick(cat.key, lvl.key, null);
                            }
                          }}
                          className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                            levelActive && cat.key !== "ielts"
                              ? "font-semibold"
                              : "text-[var(--wi-muted)] hover:text-[var(--wi-fg)]"
                          }`}
                          style={
                            levelActive && cat.key !== "ielts"
                              ? {
                                  background: lvl.softVar,
                                  color: lvl.colorVar,
                                }
                              : selection.category === cat.key &&
                                  selection.level === lvl.key
                                ? {
                                    background: lvl.softVar,
                                    color: lvl.colorVar,
                                  }
                                : undefined
                          }
                        >
                          <LvlIcon className="h-3.5 w-3.5 shrink-0" />
                          {lvl.label}
                        </button>

                        {cat.key === "ielts" &&
                          selection.category === "ielts" &&
                          selection.level === lvl.key && (
                            <div className="ml-2 mt-1 space-y-0.5 border-l border-[var(--wi-border-soft)] pl-2">
                              {TASK_NAV.map((task) => {
                                const TaskIcon = task.icon;
                                const taskActive = selection.task === task.key;
                                return (
                                  <button
                                    key={task.key}
                                    type="button"
                                    onClick={() =>
                                      pick("ielts", lvl.key, task.key)
                                    }
                                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                                      taskActive
                                        ? "bg-[var(--wi-cat-ielts-soft)] font-semibold text-[var(--wi-cat-ielts)]"
                                        : "text-[var(--wi-muted)] hover:bg-[var(--wi-surface-muted)] hover:text-[var(--wi-fg)]"
                                    }`}
                                  >
                                    <TaskIcon className="h-3.5 w-3.5" />
                                    <span>
                                      <span className="block">{task.label}</span>
                                      <span className="block text-[10px] font-normal opacity-80">
                                        {task.description}
                                      </span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop / laptop — fixed panel height; nav scrolls inside */}
      <aside
        className={`hidden h-full shrink-0 overflow-hidden border-[var(--wi-border)] bg-[var(--wi-surface)] transition-[width] duration-300 ease-in-out lg:block ${
          desktopOpen ? "w-72 border-r" : "w-0 border-r-0"
        }`}
        aria-hidden={!desktopOpen}
      >
        <div className="flex h-full w-72 flex-col overflow-hidden">
          {sidebarBody("desktop")}
        </div>
      </aside>

      {/* Mobile / tablet drawer — mount only when open so it never covers feedback */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" aria-hidden={false}>
          <button
            type="button"
            className="absolute inset-0 bg-[var(--wi-fg)]/40"
            onClick={onCloseMobile}
            aria-label="Close overlay"
          />
          <aside className="absolute inset-y-0 left-0 w-[min(20rem,88vw)] translate-x-0 bg-[var(--wi-surface)] shadow-[var(--wi-shadow-md)]">
            {sidebarBody("mobile")}
          </aside>
        </div>
      )}
    </>
  );
}
