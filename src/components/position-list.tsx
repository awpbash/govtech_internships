"use client";

import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PositionCard } from "./position-card";
import { PositionDetailDialog } from "./position-detail-dialog";
import { PAGE_SIZE } from "@/lib/constants";
import type { InternshipPosition, MatchResult } from "@/lib/types";

interface PositionListProps {
  positions: InternshipPosition[];
  matchResults: MatchResult[] | null;
  isLoading: boolean;
}

export function PositionList({
  positions,
  matchResults,
  isLoading,
}: PositionListProps) {
  const [selected, setSelected] = useState<InternshipPosition | null>(null);
  const [page, setPage] = useState(0);

  useEffect(() => {
    setPage(0);
  }, [positions]);

  const totalPages = Math.max(1, Math.ceil(positions.length / PAGE_SIZE));
  const pagePositions = positions.slice(
    page * PAGE_SIZE,
    (page + 1) * PAGE_SIZE
  );

  const scoreMap = matchResults
    ? new Map(matchResults.map((m) => [m.positionId, m]))
    : null;

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: PAGE_SIZE }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-3"
          >
            <Skeleton className="h-5 w-20 rounded-md" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }

  if (positions.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
          <span className="text-2xl">O</span>
        </div>
        <p className="text-base font-medium text-slate-500">
          No positions found
        </p>
        <p className="text-sm text-slate-400 mt-1">
          Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pagePositions.map((pos) => (
          <PositionCard
            key={pos.id}
            position={pos}
            match={scoreMap?.get(pos.id)}
            onClick={() => setSelected(pos)}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1 pt-2">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-all hover:bg-white hover:shadow-sm disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const show =
              i === 0 ||
              i === totalPages - 1 ||
              Math.abs(i - page) <= 1;
            const showEllipsis =
              !show &&
              (i === 1 || i === totalPages - 2) &&
              Math.abs(i - page) === 2;

            if (!show && !showEllipsis) return null;
            if (showEllipsis) {
              return (
                <span
                  key={i}
                  className="w-9 text-center text-[13px] text-slate-300"
                >
                  ...
                </span>
              );
            }

            return (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`h-9 w-9 rounded-lg text-[13px] font-medium transition-all ${
                  i === page
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                    : "text-slate-500 hover:bg-white hover:shadow-sm hover:text-slate-800"
                }`}
              >
                {i + 1}
              </button>
            );
          })}

          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-all hover:bg-white hover:shadow-sm disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <PositionDetailDialog
        position={selected}
        match={selected ? scoreMap?.get(selected.id) : undefined}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
