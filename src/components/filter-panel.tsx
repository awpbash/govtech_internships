"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  Check,
  Briefcase,
  GraduationCap,
  Clock,
  Building2,
  MapPin,
  Star,
  RotateCcw,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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

/* ─── Single filter pill ─── */

function FilterPill({
  label,
  icon: Icon,
  value,
  options,
  onChange,
  displayValue,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  displayValue?: (v: string) => string;
}) {
  const [open, setOpen] = useState(false);
  const isActive = !!value;
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll active item into view when popover opens
  useEffect(() => {
    if (open && value && listRef.current) {
      const active = listRef.current.querySelector("[data-active='true']");
      active?.scrollIntoView({ block: "nearest" });
    }
  }, [open, value]);

  const handleSelect = (opt: string) => {
    onChange(opt === value ? "" : opt);
    setOpen(false);
  };

  const display = value
    ? displayValue
      ? displayValue(value)
      : value.length > 18
      ? value.slice(0, 18) + "…"
      : value
    : label;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-all duration-150 outline-none ${
            isActive
              ? "border-indigo-200 bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100/40"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <Icon
            className={`h-3.5 w-3.5 shrink-0 ${
              isActive ? "text-indigo-500" : "text-slate-400"
            }`}
          />
          <span className="truncate max-w-[140px]">{display}</span>
          {isActive && (
            <span
              role="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              className="ml-0.5 -mr-0.5 rounded-full p-0.5 hover:bg-indigo-200/60 transition-colors"
            >
              <X className="h-2.5 w-2.5" />
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={6}
        className="w-56 p-1.5 rounded-xl shadow-xl shadow-slate-200/50 border-slate-200"
      >
        <div ref={listRef} className="max-h-64 overflow-y-auto overscroll-contain">
          {options.map((opt) => {
            const selected = opt === value;
            const displayText = displayValue ? displayValue(opt) : opt;
            return (
              <button
                key={opt}
                data-active={selected}
                onClick={() => handleSelect(opt)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] transition-colors ${
                  selected
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all ${
                    selected
                      ? "border-indigo-500 bg-indigo-500"
                      : "border-slate-300"
                  }`}
                >
                  {selected && <Check className="h-2.5 w-2.5 text-white" />}
                </span>
                <span className="truncate">{displayText}</span>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/* ─── Main filter panel ─── */

export function FilterPanel({
  filters,
  onFilterChange,
  onClear,
  hasMatchResults,
  options,
}: FilterPanelProps) {
  const activeCount = Object.entries(filters).filter(
    ([k, v]) => v !== "" && k !== "keyword"
  ).length;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 mr-1">
        Filters
      </span>

      <FilterPill
        label="Role"
        icon={Briefcase}
        value={filters.roleCategory}
        options={options.roleCategories}
        onChange={(v) => onFilterChange("roleCategory", v)}
      />
      <FilterPill
        label="Level"
        icon={GraduationCap}
        value={filters.internshipLevel}
        options={options.internshipLevels}
        onChange={(v) => onFilterChange("internshipLevel", v)}
      />
      <FilterPill
        label="Period"
        icon={Clock}
        value={filters.internshipPeriod}
        options={options.internshipPeriods}
        onChange={(v) => onFilterChange("internshipPeriod", v)}
      />
      <FilterPill
        label="Division"
        icon={Building2}
        value={filters.division}
        options={options.divisions}
        onChange={(v) => onFilterChange("division", v)}
      />
      <FilterPill
        label="Location"
        icon={MapPin}
        value={filters.workLocation}
        options={options.workLocations}
        onChange={(v) => onFilterChange("workLocation", v)}
      />
      {hasMatchResults && (
        <FilterPill
          label="Min Rating"
          icon={Star}
          value={filters.minScore}
          options={["5", "4", "3", "2"]}
          onChange={(v) => onFilterChange("minScore", v)}
          displayValue={(v) => SCORE_LABELS[parseInt(v, 10)] ?? v}
        />
      )}

      {activeCount > 0 && (
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      )}
    </div>
  );
}
