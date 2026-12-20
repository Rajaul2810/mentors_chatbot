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
    <section className="wi-glass rounded-[24px] p-4 sm:p-5">
      <div className="mb-3">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {titleBn && <p className="text-xs text-muted">{titleBn}</p>}
      </div>
      <div className="mb-3 flex flex-wrap gap-2 text-[11px] font-semibold">
        <span className="rounded-md border border-danger/20 bg-danger-soft px-2 py-0.5 text-danger">
          Mistake
        </span>
        <span className="rounded-md border border-success/20 bg-success-soft px-2 py-0.5 text-success">
          Correct
        </span>
      </div>
      <ul className="space-y-2">
        {pairs.map((item, index) => (
          <li
            key={`${item.wrong}-${index}`}
            className="rounded-xl border border-white/80 bg-white/70 p-3"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="flex-1 text-sm font-medium text-danger">
                {item.wrong}
              </span>
              <LuArrowRight className="hidden h-4 w-4 shrink-0 text-muted sm:block" />
              <span className="flex-1 text-sm font-semibold text-success">
                {item.correct}
              </span>
            </div>
            {item.tip && (
              <p className="mt-2 text-[11px] text-muted">Tip: {item.tip}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
