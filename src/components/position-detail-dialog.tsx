"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Clock, Building2, GraduationCap } from "lucide-react";
import { ROLE_COLORS } from "@/lib/constants";
import { MatchBadge } from "./match-badge";
import type { InternshipPosition, MatchResult } from "@/lib/types";

interface PositionDetailDialogProps {
  position: InternshipPosition | null;
  match?: MatchResult;
  onClose: () => void;
}

function Section({ title, content }: { title: string; content: string }) {
  if (!content) return null;
  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-800 mb-1.5">{title}</h4>
      <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
        {content}
      </p>
    </div>
  );
}

export function PositionDetailDialog({
  position,
  match,
  onClose,
}: PositionDetailDialogProps) {
  if (!position) return null;

  const roleColor =
    ROLE_COLORS[position.roleCategory] ?? "bg-slate-50 text-slate-600 border border-slate-200";

  return (
    <Dialog open={!!position} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-2 flex-wrap">
            <Badge
              variant="secondary"
              className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${roleColor}`}
            >
              {position.roleCategory}
            </Badge>
            {match && (
              <MatchBadge
                score={match.score}
                reasoning={match.reasoning}
                size="md"
              />
            )}
          </div>
          <DialogTitle className="text-xl leading-tight pt-1 text-slate-900">
            {position.projectTitle}
          </DialogTitle>
          <p className="text-sm text-slate-500">{position.role}</p>
        </DialogHeader>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-slate-400" />
            {position.division}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-slate-400" />
            {position.internshipPeriod}
          </span>
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4 text-slate-400" />
            {position.internshipLevel}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-slate-400" />
            {position.workLocation || "TBC"}
          </span>
        </div>

        {match && match.matchedSkills.length > 0 && (
          <>
            <Separator className="bg-slate-100" />
            <div className="rounded-lg bg-emerald-50/60 border border-emerald-100 p-4">
              <h4 className="text-sm font-semibold text-emerald-800 mb-2">
                Your Matching Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {match.matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="text-sm text-emerald-700/80 mt-2.5 italic">
                {match.reasoning}
              </p>
            </div>
          </>
        )}

        <Separator className="bg-slate-100" />

        <div className="space-y-5">
          <Section
            title="Project Description"
            content={position.projectDescription}
          />
          <Section
            title="Learning Outcomes"
            content={position.learningOutcomes}
          />
          <Section title="Prerequisites" content={position.prerequisites} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
