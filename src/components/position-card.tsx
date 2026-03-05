"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Building2, ArrowUpRight } from "lucide-react";
import { ROLE_COLORS } from "@/lib/constants";
import { MatchBadge } from "./match-badge";
import type { InternshipPosition, MatchResult } from "@/lib/types";

interface PositionCardProps {
  position: InternshipPosition;
  match?: MatchResult;
  onClick: () => void;
}

export function PositionCard({ position, match, onClick }: PositionCardProps) {
  const roleColor =
    ROLE_COLORS[position.roleCategory] ?? "bg-slate-50 text-slate-600 border border-slate-200";

  return (
    <Card
      className="group relative cursor-pointer overflow-hidden bg-white transition-all duration-200 hover:shadow-xl hover:shadow-indigo-100/40 hover:-translate-y-1 border-slate-200/80"
      onClick={onClick}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <Badge
            variant="secondary"
            className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${roleColor}`}
          >
            {position.roleCategory}
          </Badge>
          {match && (
            <MatchBadge score={match.score} reasoning={match.reasoning} />
          )}
        </div>
        <h3 className="mt-2 text-[15px] font-semibold leading-snug text-slate-900 line-clamp-2 group-hover:text-indigo-700 transition-colors">
          {position.projectTitle}
          <ArrowUpRight className="inline ml-1 h-3.5 w-3.5 text-slate-300 group-hover:text-indigo-400 transition-colors" />
        </h3>
      </CardHeader>
      <CardContent className="space-y-2.5 pt-0">
        <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{position.division}</span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {position.internshipPeriod}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {position.workLocation.split(",")[0] || "TBC"}
          </span>
        </div>
        <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed">
          {position.projectDescription}
        </p>
        {match && match.matchedSkills.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {match.matchedSkills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/15"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
