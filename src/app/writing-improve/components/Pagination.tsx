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
  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-xs text-slate-500">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="wi-btn-light h-9 w-9 p-0 text-slate-500 disabled:opacity-40"
        >
          <LuChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 text-sm transition ${
              p === page
                ? "bg-slate-900 text-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)]"
                : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900"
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
          className="wi-btn-light h-9 w-9 p-0 text-slate-500 disabled:opacity-40"
        >
          <LuChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
