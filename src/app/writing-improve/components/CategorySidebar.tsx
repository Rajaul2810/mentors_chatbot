"use client";

import { useState } from "react";
import { LuChevronDown, LuPanelLeftClose, LuX } from "react-icons/lu";
import type { WiCategoryKey, WiLevelKey, WiTaskKey } from "../lib/colors";
import { CATEGORY_NAV, LEVEL_NAV, TASK_NAV } from "../lib/nav-config";
import type { SidebarSelection } from "../lib/types";

interface CategorySidebarProps {
  selection: SidebarSelection;
  onSelect: (next: SidebarSelection) => void;
  desktopOpen: boolean;
  onCloseDesktop: () => void;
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
      <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/70 px-4 py-4">
        <div className="min-w-0">
          <p className="text-lg font-semibold tracking-tight text-slate-900">
            Writing Improve
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Pick a track, then a level
          </p>
        </div>
        {mode === "mobile" ? (
          <button
            type="button"
            className="wi-btn-light h-9 w-9 p-0 text-slate-500"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <LuX className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            className="wi-btn-light h-8 gap-1.5 px-2.5 text-xs text-slate-500"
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
            <div key={cat.key} className="rounded-2xl">
              <button
                type="button"
                onClick={() =>
                  setExpanded((prev) => (prev === cat.key ? null : cat.key))
                }
                className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition${
                  isActiveCat
                    ? " bg-white/80 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,118,110,0.14)] ring-1 ring-white"
                    : ""
                }`}
              >
                <span
                  className={`wi-tile-pop h-9 w-9 rounded-xl ${cat.iconWrap}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900">
                    {cat.label}
                  </span>
                  <span className="block truncate text-[11px] text-slate-500">
                    {cat.description}
                  </span>
                </span>
                <LuChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition duration-300 ${
                    isOpen
                      ? "rotate-180 text-teal-600"
                      : "group-hover:text-teal-600"
                  }`}
                />
              </button>

              {isOpen && (
                <div className="mt-1 space-y-1 pb-2 pl-3 pr-1">
                  {LEVEL_NAV.map((lvl) => {
                    const LvlIcon = lvl.icon;
                    const levelSelected =
                      selection.category === cat.key &&
                      selection.level === lvl.key;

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
                          className={`group flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                            levelSelected
                              ? "bg-white/90 font-semibold text-slate-900 shadow-sm "
                              : "text-slate-500"
                          }`}
                        >
                          <span
                            className={`wi-tile-pop h-6 w-6 rounded-lg ${
                              levelSelected
                                ? lvl.tileClass
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            <LvlIcon className="h-3 w-3" />
                          </span>
                          {lvl.label}
                        </button>

                        {cat.key === "ielts" &&
                          selection.category === "ielts" &&
                          selection.level === lvl.key && (
                            <div className="ml-2 mt-1 space-y-0.5 border-l border-teal-100 pl-2">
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
                                    className={`group flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-xs transition ${
                                      taskActive
                                        ? "bg-teal-50 font-semibold text-teal-700 ring-1 ring-teal-100"
                                        : "text-slate-500"
                                    }`}
                                  >
                                    <TaskIcon className="h-3.5 w-3.5 transition duration-300 group-hover:scale-110 group-hover:text-teal-600" />
                                    <span>
                                      <span className="block">
                                        {task.label}
                                      </span>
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
      <aside
        className={`hidden h-full shrink-0 overflow-hidden border-white/70 transition-[width] duration-300 ease-in-out lg:block ${
          desktopOpen ? "w-72 border-r" : "w-0 border-r-0"
        }`}
        aria-hidden={!desktopOpen}
      >
        <div className="wi-glass flex h-full w-72 flex-col overflow-hidden rounded-none">
          {sidebarBody("desktop")}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" aria-hidden={false}>
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-label="Close overlay"
          />
          <aside className="wi-glass-strong absolute inset-y-0 left-0 w-[min(20rem,88vw)] translate-x-0 shadow-[0_30px_80px_-30px_rgba(15,78,74,0.28)]">
            {sidebarBody("mobile")}
          </aside>
        </div>
      )}
    </>
  );
}
