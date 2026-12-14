"use client";

import React, { useEffect, useState } from "react";
import { FaHistory, FaChevronRight } from "react-icons/fa";
import { useSelector } from "react-redux";
import {
  CRITERION_LABELS,
  CRITERION_SHORT,
  CRITERION_KEYS,
  getWeakestCriterion,
  mapSubmissionToAssessment,
} from "./writingFeedback";

export { mapSubmissionToAssessment };

const hasText = (value) => {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
};

const WritingHistory = ({
  onOpenSubmission,
  embedded = false,
  refreshKey = 0,
}) => {
  const { user } = useSelector((state) => state.auth);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(embedded);

  const visibleItems = showAll || embedded ? items : items.slice(0, 2);
  const hasMore = !embedded && items.length > 2;

  const userPayload = () => ({
    mysqlUserId: Number(user?.id),
    name: `${user?.first_name ? user.first_name : ""} ${
      user?.last_name ? user.last_name : ""
    }`.trim(),
    email: user?.email,
    phone: user?.phone,
  });

  useEffect(() => {
    if (!user?.id) return;

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          "https://chatbotbackend.mentorslearning.com/api/writing/history",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...userPayload(),
              limit: 20,
            }),
          }
        );
        if (!res.ok) throw new Error("Failed to load history");
        const data = await res.json();
        if (!cancelled) {
          setItems(Array.isArray(data.submissions) ? data.submissions : []);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("Could not load previous submissions.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [user?.id, refreshKey]);

  const openItem = async (id) => {
    if (!user?.id) return;
    try {
      const res = await fetch(
        `https://chatbotbackend.mentorslearning.com/api/writing/history/${id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userPayload()),
        }
      );
      if (!res.ok) throw new Error("Failed to open submission");
      const data = await res.json();
      if (data.submission) {
        onOpenSubmission(mapSubmissionToAssessment(data.submission));
      }
    } catch (err) {
      console.error(err);
      setError("Could not open that submission.");
    }
  };

  if (!user) {
    return (
      <p className="tw-text-sm tw-text-gray-500">
        Please log in to see previous submissions.
      </p>
    );
  }

  const list = (
    <>
      {loading && (
        <p className="tw-text-sm tw-text-gray-500 tw-font-medium">
          Loading history…
        </p>
      )}
      {error && (
        <p className="tw-text-sm tw-text-red-600 tw-font-medium tw-mb-2">
          {error}
        </p>
      )}
      {!loading && !items.length && !error && (
        <p className="tw-text-sm tw-text-gray-500 tw-font-medium">
          No previous writing attempts yet. Submit a practice answer to see it
          here.
        </p>
      )}

      <div className="tw-space-y-2">
        {visibleItems.map((item) => {
          const score = item.score || {};
          const weakest = item.weakestCriterion || getWeakestCriterion(score);
          const dateLabel = item.submissionDate
            ? new Date(item.submissionDate).toLocaleDateString()
            : "";
          const nextAction = item.nextFocus?.action;
          const overall = Number(score.overallBandScore ?? 0);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item.id)}
              className="tw-w-full tw-text-left tw-flex tw-items-start tw-gap-3 tw-p-3 tw-rounded-xl tw-border tw-border-gray-200 tw-bg-white hover:tw-border-blue-400 tw-transition-colors tw-shadow-sm"
            >
              <div className="tw-min-w-0 tw-flex-1">
                <p className="tw-text-[14px] tw-font-semibold tw-text-gray-800 tw-truncate">
                  {item.topic || "Writing attempt"}
                </p>
                <p className="tw-text-[12px] tw-text-gray-500 tw-font-medium tw-mt-0.5">
                  {[
                    dateLabel,
                    item.taskType || null,
                    `Weak: ${CRITERION_LABELS[weakest] || weakest}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>

                <div className="tw-flex tw-flex-wrap tw-gap-1.5 tw-mt-2">
                  {CRITERION_KEYS.map((key) => {
                    const value = score[key];
                    if (value == null || value === "") return null;
                    return (
                      <span
                        key={key}
                        className={`tw-text-[11px] tw-font-semibold tw-px-2 tw-py-0.5 tw-rounded-md tw-border ${
                          key === weakest
                            ? "tw-bg-amber-50 tw-border-amber-200 tw-text-amber-800"
                            : "tw-bg-gray-50 tw-border-gray-200 tw-text-gray-600"
                        }`}
                      >
                        {CRITERION_SHORT[key]} {Number(value).toFixed(1)}
                      </span>
                    );
                  })}
                </div>

                {hasText(nextAction) && (
                  <p className="tw-text-[12px] tw-text-blue-700 tw-font-medium tw-mt-2 tw-line-clamp-2">
                    Next: {nextAction}
                  </p>
                )}
              </div>

              {overall > 0 && (
                <span className="tw-text-lg tw-font-bold tw-text-blue-700 tw-tabular-nums tw-shrink-0">
                  {overall.toFixed(1)}
                </span>
              )}
              <FaChevronRight className="tw-text-gray-400 tw-shrink-0 tw-mt-1" />
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="tw-mt-3 tw-w-full tw-text-center tw-text-[14px] tw-font-bold tw-text-blue-700 hover:tw-text-blue-900 tw-py-2 tw-rounded-xl tw-border tw-border-gray-200 tw-bg-white tw-transition-colors"
        >
          {showAll ? "Show less" : `See more (${items.length - 2})`}
        </button>
      )}
    </>
  );

  if (embedded) {
    return <div>{list}</div>;
  }

  return (
    <div className="tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-2xl tw-p-5 tw-shadow-sm tw-mb-6">
      <div className="tw-flex tw-items-center tw-gap-2 tw-mb-4">
        <FaHistory className="tw-text-blue-700 tw-text-xl" />
        <h2 className="tw-text-lg tw-font-bold tw-text-gray-800">
          Previous submissions
        </h2>
      </div>
      {list}
    </div>
  );
};

export default WritingHistory;
