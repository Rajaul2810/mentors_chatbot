"use client";

import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return (
      <div className="flex h-9 items-center justify-between gap-3">
        <p className="text-xs text-[var(--wi-muted)]">All prompts on this page</p>
      </div>
    );
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs text-[var(--wi-muted)]">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--wi-border)] bg-[var(--wi-surface)] text-[var(--wi-muted)] transition enabled:hover:border-[var(--wi-primary)] enabled:hover:text-[var(--wi-primary)] disabled:opacity-40"
        >
          <LuChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2.5 text-sm transition ${
              p === page
                ? "bg-[var(--wi-primary)] text-white shadow-[var(--wi-shadow-sm)]"
                : "border border-[var(--wi-border)] bg-[var(--wi-bg)] text-[var(--wi-muted)] hover:border-[var(--wi-primary)] hover:text-[var(--wi-primary)]"
            }`}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--wi-border)] bg-[var(--wi-surface)] text-[var(--wi-muted)] transition enabled:hover:border-[var(--wi-primary)] enabled:hover:text-[var(--wi-primary)] disabled:opacity-40"
        >
          <LuChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
