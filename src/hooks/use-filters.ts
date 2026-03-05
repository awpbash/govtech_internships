"use client";

import { useState, useMemo, useCallback } from "react";
import type { InternshipPosition, FilterState, MatchResult } from "@/lib/types";

const INITIAL_FILTERS: FilterState = {
  roleCategory: "",
  internshipLevel: "",
  internshipPeriod: "",
  division: "",
  workLocation: "",
  keyword: "",
  minScore: "",
};

export function useFilters(
  positions: InternshipPosition[],
  matchResults: MatchResult[] | null
) {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const updateFilter = useCallback(
    (key: keyof FilterState, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const filtered = useMemo(() => {
    let result = positions;

    if (filters.roleCategory) {
      result = result.filter((p) => p.roleCategory === filters.roleCategory);
    }
    if (filters.internshipLevel) {
      result = result.filter((p) =>
        p.internshipLevel
          .toLowerCase()
          .includes(filters.internshipLevel.toLowerCase())
      );
    }
    if (filters.internshipPeriod) {
      result = result.filter((p) => p.internshipPeriod === filters.internshipPeriod);
    }
    if (filters.division) {
      result = result.filter((p) => p.division === filters.division);
    }
    if (filters.workLocation) {
      result = result.filter((p) => p.workLocation === filters.workLocation);
    }
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      result = result.filter(
        (p) =>
          p.projectTitle.toLowerCase().includes(kw) ||
          p.projectDescription.toLowerCase().includes(kw) ||
          p.prerequisites.toLowerCase().includes(kw) ||
          p.role.toLowerCase().includes(kw)
      );
    }

    // Filter and sort by match score if available
    if (matchResults && matchResults.length > 0) {
      const scoreMap = new Map(matchResults.map((m) => [m.positionId, m]));

      if (filters.minScore) {
        const min = parseInt(filters.minScore, 10);
        result = result.filter((p) => (scoreMap.get(p.id)?.score ?? 0) >= min);
      }

      result = [...result].sort((a, b) => {
        const sa = scoreMap.get(a.id)?.score ?? 0;
        const sb = scoreMap.get(b.id)?.score ?? 0;
        return sb - sa;
      });
    }

    return result;
  }, [positions, filters, matchResults]);

  return { filters, updateFilter, clearFilters, filtered };
}
