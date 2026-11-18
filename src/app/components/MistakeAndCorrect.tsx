import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { MistakePair } from "../lib/writingFeedback";

type Props = {
  title: string;
  mistakes?: string[];
  corrections?: string[];
  pairs?: MistakePair[];
};

const MistakeAndCorrect = ({
  title,
  mistakes = [],
  corrections = [],
  pairs = [],
}: Props) => {
  const resolvedPairs: MistakePair[] =
    pairs.length > 0
      ? pairs
      : mistakes
          .map((item, index) => ({
            wrong: item,
            correct: corrections[index] || "",
          }))
          .filter((p) => p.wrong && p.correct);

  if (!resolvedPairs.length) return null;

  return (
    <div className="bg-surface border-2 border-border rounded-2xl p-5 shadow-[var(--shadow-sm)] space-y-4">
      <h2 className="text-lg font-bold text-foreground">{title}</h2>
      <div className="flex flex-wrap gap-3 text-[12px] font-semibold">
        <span className="text-red-700 bg-red-50 border border-red-100 px-2 py-1 rounded-md">
          Mistake
        </span>
        <span className="text-live bg-live-soft border border-live/20 px-2 py-1 rounded-md">
          Correct
        </span>
      </div>
      <div className="space-y-2">
        {resolvedPairs.map((item, index) => (
          <div
            key={`${item.wrong}-${index}`}
            className="flex flex-col sm:flex-row sm:items-center gap-2 bg-background border border-border rounded-xl p-3"
          >
            <span className="text-[14px] text-red-700 font-medium flex-1">
              {item.wrong}
            </span>
            <LuArrowRight className="text-muted shrink-0 hidden sm:block" />
            <span className="text-[14px] text-live font-semibold flex-1">
              {item.correct}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MistakeAndCorrect;
