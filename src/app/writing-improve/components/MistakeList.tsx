"use client";

import { LuArrowRight } from "react-icons/lu";
import type { MistakePair } from "../lib/feedback-types";

interface MistakeListProps {
  title: string;
  titleBn?: string;
  pairs: MistakePair[];
}

export default function MistakeList({ title, titleBn, pairs }: MistakeListProps) {
  if (!pairs.length) return null;

  return (
    <section className="rounded-2xl border border-[var(--wi-border)] bg-[var(--wi-surface)] p-4 shadow-[var(--wi-shadow-sm)] sm:p-5">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-[var(--wi-fg)]">{title}</h3>
        {titleBn && (
          <p className="text-xs text-[var(--wi-muted)]">{titleBn}</p>
        )}
      </div>
      <div className="mb-3 flex flex-wrap gap-2 text-[11px] font-semibold">
        <span className="rounded-md border border-[var(--wi-danger)]/20 bg-[var(--wi-danger-soft)] px-2 py-0.5 text-[var(--wi-danger)]">
          Mistake
        </span>
        <span className="rounded-md border border-[var(--wi-success)]/20 bg-[var(--wi-success-soft)] px-2 py-0.5 text-[var(--wi-success)]">
          Correct
        </span>
      </div>
      <ul className="space-y-2">
        {pairs.map((item, index) => (
          <li
            key={`${item.wrong}-${index}`}
            className="rounded-xl border border-[var(--wi-border-soft)] bg-[var(--wi-surface-muted)] p-3"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="flex-1 text-sm font-medium text-[var(--wi-danger)]">
                {item.wrong}
              </span>
              <LuArrowRight className="hidden h-4 w-4 shrink-0 text-[var(--wi-muted)] sm:block" />
              <span className="flex-1 text-sm font-semibold text-[var(--wi-success)]">
                {item.correct}
              </span>
            </div>
            {item.tip && (
              <p className="mt-2 text-[11px] text-[var(--wi-muted)]">
                Tip: {item.tip}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
