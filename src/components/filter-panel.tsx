"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  Briefcase,
  GraduationCap,
  Clock,
  Building2,
  MapPin,
  Star,
} from "lucide-react";
import type { FilterState } from "@/lib/types";
import { SCORE_LABELS } from "@/lib/constants";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  onClear: () => void;
  hasMatchResults: boolean;
  options: {
    roleCategories: string[];
    internshipLevels: string[];
    internshipPeriods: string[];
    divisions: string[];
    workLocations: string[];
  };
}

function FilterSelect({
  label,
  icon: Icon,
  value,
  options,
  onChange,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const isActive = !!value;

  return (
    <Select
      value={value || "__all__"}
      onValueChange={(v) => onChange(v === "__all__" ? "" : v)}
    >
      <SelectTrigger
        className={`w-full text-[13px] h-9 rounded-lg transition-all ${
          isActive
            ? "bg-indigo-50 border-indigo-200 text-indigo-700 font-medium ring-1 ring-indigo-100"
            : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50/50"
        }`}
      >
        <div className="flex items-center gap-1.5 truncate">
          <Icon
            className={`h-3.5 w-3.5 shrink-0 ${
              isActive ? "text-indigo-500" : "text-slate-400"
            }`}
          />
          <SelectValue placeholder={label} />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="__all__">All {label}</SelectItem>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function FilterPanel({
  filters,
  onFilterChange,
  onClear,
  hasMatchResults,
  options,
}: FilterPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const activeCount = Object.entries(filters).filter(
    ([k, v]) => v !== "" && k !== "keyword"
  ).length;

  const activeChips = Object.entries(filters)
    .filter(([k, v]) => v !== "" && k !== "keyword")
    .map(([k, v]) => ({
      key: k as keyof FilterState,
      label:
        k === "minScore"
          ? `${SCORE_LABELS[parseInt(v, 10)]}+`
          : v.length > 25
          ? v.slice(0, 25) + "..."
          : v,
    }));

  return (
    <div className="space-y-2.5">
      {/* Filter toggle bar */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[13px] font-medium transition-all ${
            expanded || activeCount > 0
              ? "bg-indigo-50 border-indigo-200 text-indigo-700"
              : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          {activeCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-bold text-white">
              {activeCount}
            </span>
          )}
          {expanded ? (
            <ChevronUp className="h-3 w-3 ml-0.5" />
          ) : (
            <ChevronDown className="h-3 w-3 ml-0.5" />
          )}
        </button>

        {/* Active filter chips (inline, always visible) */}
        {activeChips.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {activeChips.map(({ key, label }) => (
              <span
                key={key}
                className="animate-chip-in inline-flex items-center gap-1 rounded-full bg-indigo-50 border border-indigo-200 pl-2.5 pr-1 py-0.5 text-[12px] font-medium text-indigo-700"
              >
                {label}
                <button
                  onClick={() => onFilterChange(key, "")}
                  className="rounded-full p-0.5 hover:bg-indigo-200/60 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            {activeCount > 1 && (
              <button
                onClick={onClear}
                className="text-[12px] text-slate-400 hover:text-slate-600 transition-colors px-1"
              >
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Expandable filter grid */}
      {expanded && (
        <div className="animate-in slide-in-from-top-2 fade-in duration-200 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <FilterSelect
              label="Role"
              icon={Briefcase}
              value={filters.roleCategory}
              options={options.roleCategories}
              onChange={(v) => onFilterChange("roleCategory", v)}
            />
            <FilterSelect
              label="Level"
              icon={GraduationCap}
              value={filters.internshipLevel}
              options={options.internshipLevels}
              onChange={(v) => onFilterChange("internshipLevel", v)}
            />
            <FilterSelect
              label="Period"
              icon={Clock}
              value={filters.internshipPeriod}
              options={options.internshipPeriods}
              onChange={(v) => onFilterChange("internshipPeriod", v)}
            />
            <FilterSelect
              label="Division"
              icon={Building2}
              value={filters.division}
              options={options.divisions}
              onChange={(v) => onFilterChange("division", v)}
            />
            <FilterSelect
              label="Location"
              icon={MapPin}
              value={filters.workLocation}
              options={options.workLocations}
              onChange={(v) => onFilterChange("workLocation", v)}
            />
            {hasMatchResults && (
              <FilterSelect
                label="Min Rating"
                icon={Star}
                value={filters.minScore}
                options={["5", "4", "3", "2"]}
                onChange={(v) => onFilterChange("minScore", v)}
              />
            )}
          </div>
          {activeCount > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onClear();
                  setExpanded(false);
                }}
                className="text-slate-500 hover:text-slate-700 h-7 text-xs"
              >
                <X className="mr-1 h-3 w-3" /> Reset all filters
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
