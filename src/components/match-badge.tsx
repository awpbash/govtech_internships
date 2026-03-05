"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SCORE_CONFIG } from "@/lib/constants";

interface MatchBadgeProps {
  score: number;
  reasoning: string;
  size?: "sm" | "md";
}

export function MatchBadge({ score, reasoning, size = "sm" }: MatchBadgeProps) {
  const config = SCORE_CONFIG[score] ?? SCORE_CONFIG[1];

  if (size === "md") {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={`inline-flex items-center gap-2.5 rounded-lg px-3 py-1.5 ${config.bg} ring-1 ring-inset ${config.ring}`}
          >
            <span className={`text-lg font-bold tabular-nums ${config.text}`}>
              {score}
            </span>
            <div className="flex flex-col gap-1">
              <span
                className={`text-[11px] font-semibold leading-none ${config.text}`}
              >
                {config.label}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`h-1 w-3 rounded-full ${
                      i <= score ? config.barColor : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p className="text-sm">{reasoning}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 ${config.bg} ring-1 ring-inset ${config.ring}`}
        >
          <span
            className={`text-sm font-bold leading-none tabular-nums ${config.text}`}
          >
            {score}
          </span>
          <div className="flex gap-[3px]">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1 w-1.5 rounded-full ${
                  i <= score ? config.barColor : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <p className="text-sm font-medium">{config.label} Match</p>
        <p className="text-xs text-muted-foreground mt-0.5">{reasoning}</p>
      </TooltipContent>
    </Tooltip>
  );
}
