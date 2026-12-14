"use client";

import React, { useEffect, useState } from "react";
import { LuChevronRight, LuHistory } from "react-icons/lu";
import {
  AssessmentData,
  CRITERION_LABELS,
  CriterionKey,
  mapSubmissionToAssessment,
} from "../lib/writingFeedback";

type HistoryItem = {
  id: string;
  topic: string;
  taskType: string;
  submissionDate: string;
  score: {
    overallBandScore: number;
    taskAchievement: number;
    coherenceAndCohesion: number;
    lexicalResource: number;
    grammaticalRangeAndAccuracy: number;
  };
  weakestCriterion?: CriterionKey;
  nextFocus?: { criterion?: string; action?: string };
};

type UserInfo = {
  name: string;
  email: string;
  phone: string;
};

type Props = {
  userInfo: UserInfo | null;
  onOpenSubmission: (data: AssessmentData) => void;
  /** When true, show the full list without a nested card chrome (tab layout). */
  embedded?: boolean;
};

const WritingHistory: React.FC<Props> = ({
  userInfo,
  onOpenSubmission,
  embedded = false,
}) => {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(embedded);

  const visibleItems = showAll || embedded ? items : items.slice(0, 2);
  const hasMore = !embedded && items.length > 2;

  useEffect(() => {
    if (!userInfo) return;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing/history`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              mysqlUserId: Number(userInfo.phone),
              name: userInfo.name,
              email: userInfo.email,
              phone: userInfo.phone,
              limit: 10,
            }),
          },
        );
        if (!res.ok) throw new Error("Failed to load history");
        const data = await res.json();
        setItems(Array.isArray(data.submissions) ? data.submissions : []);
      } catch (err) {
        console.error(err);
        setError("Could not load previous submissions.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [userInfo]);

  const openItem = async (id: string) => {
    if (!userInfo) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing/history/${id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mysqlUserId: Number(userInfo.phone),
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone,
          }),
        },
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

  if (!userInfo) {
    return (
      <p className="text-sm text-muted">
        Enter your details to see previous submissions.
      </p>
    );
  }

  const list = (
    <>
      {loading && (
        <p className="text-sm text-muted font-medium">Loading history…</p>
      )}
      {error && (
        <p className="text-sm text-red-600 font-medium mb-2">{error}</p>
      )}
      {!loading && !items.length && !error && (
        <p className="text-sm text-muted font-medium">
          No previous writing attempts yet. Submit a practice answer to see it
          here.
        </p>
      )}

      <div className="space-y-2">
        {visibleItems.map((item) => {
          const weakest =
            (item.weakestCriterion as CriterionKey) || "taskAchievement";
          const dateLabel = item.submissionDate
            ? new Date(item.submissionDate).toLocaleDateString()
            : "";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item.id)}
              className="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-foreground truncate">
                  {item.topic || "Writing attempt"}
                </p>
                <p className="text-[12px] text-muted font-medium">
                  {dateLabel}
                  {item.taskType ? ` · ${item.taskType}` : ""}
                  {" · Weak: "}
                  {CRITERION_LABELS[weakest] || weakest}
                </p>
              </div>
              <span className="text-lg font-bold text-primary tabular-nums">
                {Number(item.score?.overallBandScore ?? 0).toFixed(1)}
              </span>
              <LuChevronRight className="text-muted shrink-0" />
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 w-full text-center text-[14px] font-bold text-primary hover:text-primary-hover py-2 rounded-xl border border-border bg-background transition-colors"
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
    <div className="bg-surface border-2 border-border rounded-2xl p-5 shadow-[var(--shadow-sm)] mb-6">
      <div className="flex items-center gap-2 mb-4">
        <LuHistory className="text-primary text-xl" />
        <h2 className="text-lg font-bold text-foreground">
          Previous submissions
        </h2>
      </div>
      {list}
    </div>
  );
};

export default WritingHistory;
