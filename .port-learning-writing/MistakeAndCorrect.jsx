import React from "react";
import { FaArrowRight } from "react-icons/fa";

const MistakeAndCorrect = ({
  title,
  mistakes = [],
  corrections = [],
  pairs = [],
}) => {
  const resolvedPairs =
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
    <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 tw-shadow-sm tw-space-y-4">
      <h2 className="tw-text-lg tw-font-bold tw-text-gray-800">{title}</h2>
      <div className="tw-flex tw-flex-wrap tw-gap-3 tw-text-[12px] tw-font-semibold">
        <span className="tw-text-red-700 tw-bg-red-50 tw-border tw-border-red-100 tw-px-2 tw-py-1 tw-rounded-md">
          Mistake
        </span>
        <span className="tw-text-green-700 tw-bg-green-50 tw-border tw-border-green-100 tw-px-2 tw-py-1 tw-rounded-md">
          Correct
        </span>
      </div>
      <div className="tw-space-y-2">
        {resolvedPairs.map((item, index) => (
          <div
            key={`${item.wrong}-${index}`}
            className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-items-center tw-gap-2 tw-bg-gray-50 tw-border tw-border-gray-200 tw-rounded-xl tw-p-3"
          >
            <span className="tw-text-[14px] tw-text-red-700 tw-font-medium tw-flex-1">
              {item.wrong}
            </span>
            <FaArrowRight className="tw-text-gray-400 tw-shrink-0 tw-hidden sm:tw-block" />
            <span className="tw-text-[14px] tw-text-green-700 tw-font-semibold tw-flex-1">
              {item.correct}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MistakeAndCorrect;
