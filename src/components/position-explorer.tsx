"use client";

import { useState } from "react";
import { Hero } from "./hero";
import { ApplyBanner } from "./apply-banner";
import { SearchBar } from "./search-bar";
import { FilterPanel } from "./filter-panel";
import { PositionList } from "./position-list";
import { ResumeUpload } from "./resume-upload";
import { useFilters } from "@/hooks/use-filters";
import { PAGE_SIZE } from "@/lib/constants";
import type { InternshipPosition, MatchResponse, MatchResult } from "@/lib/types";

interface PositionExplorerProps {
  positions: InternshipPosition[];
  filterOptions: {
    roleCategories: string[];
    internshipLevels: string[];
    internshipPeriods: string[];
    divisions: string[];
    workLocations: string[];
  };
}

export function PositionExplorer({
  positions,
  filterOptions,
}: PositionExplorerProps) {
  const [matchResults, setMatchResults] = useState<MatchResult[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { filters, updateFilter, clearFilters, filtered } = useFilters(
    positions,
    matchResults
  );

  const handleMatchResults = (data: MatchResponse | null) => {
    setMatchResults(data?.matches ?? null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Hero totalCount={positions.length} filteredCount={filtered.length} />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-4">
        <ApplyBanner />

        <ResumeUpload
          positions={positions}
          onMatchResults={handleMatchResults}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          hasResults={!!matchResults}
        />

        {/* Unified toolbar: search + filters */}
        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <SearchBar
            value={filters.keyword}
            onChange={(v) => updateFilter("keyword", v)}
          />
          <FilterPanel
            filters={filters}
            onFilterChange={updateFilter}
            onClear={clearFilters}
            hasMatchResults={!!matchResults}
            options={filterOptions}
          />
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-[13px] text-slate-500">
            <span className="font-semibold text-slate-700">
              {filtered.length}
            </span>{" "}
            position{filtered.length !== 1 ? "s" : ""}
            {filtered.length !== positions.length && (
              <span className="text-slate-400"> of {positions.length}</span>
            )}
            {matchResults && (
              <span className="ml-2 inline-flex items-center gap-1 text-indigo-500 font-medium">
                <span className="h-1 w-1 rounded-full bg-indigo-400" />
                sorted by match
              </span>
            )}
          </p>
          {filtered.length > PAGE_SIZE && (
            <p className="text-[12px] text-slate-400">
              {Math.ceil(filtered.length / PAGE_SIZE)} pages
            </p>
          )}
        </div>

        <PositionList
          positions={filtered}
          matchResults={matchResults}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
