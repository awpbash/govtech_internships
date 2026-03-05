"use client";

import { useState } from "react";
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  ClipboardList,
  FileCheck,
  Code,
  Users,
  PartyPopper,
} from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Explore & Apply via Careers@Gov",
    description:
      "Explore the available roles above, then submit your application via Careers@Gov (mandatory for all applicants).",
    link: "https://sggovterp.wd102.myworkdayjobs.com/PublicServiceCareers/job/Singapore/GovTech-2026-Internship-Programme_JR-10000047549",
    linkLabel: "Apply on Careers@Gov",
  },
  {
    icon: FileCheck,
    title: "Submit Project Preference Form",
    description:
      "After applying, indicate your preferred project(s) by submitting this form (mandatory for all applicants).",
    link: "https://go.gov.sg/govtech2026internships",
    linkLabel: "Submit Preference Form",
  },
  {
    icon: Code,
    title: "Technical Assessment",
    description:
      "Depending on the role, you may be invited to complete an online tech assessment, take-home assignment, or technical interview.",
  },
  {
    icon: Users,
    title: "Interview",
    description:
      "Meet our recruiters, hiring managers and potential teammates through a virtual or in-person interview.",
  },
  {
    icon: PartyPopper,
    title: "Offer & Onboarding",
    description:
      "Successful applicants will be extended an internship offer and guided on next steps. Get ready to be a #GovTechIntern!",
  },
];

export function ApplyBanner() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden ring-1 ring-indigo-200/60 bg-indigo-50/50">
      {/* Collapsed bar */}
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
            <ExternalLink className="h-4 w-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800">
              Ready to apply?
              <span className="ml-2 text-[12px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                Deadline: 31 Mar 2026
              </span>
            </p>
            <p className="text-[12px] text-slate-500 mt-0.5 truncate">
              You must submit via both Careers@Gov and the Project Preference
              Form.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://www.tech.gov.sg/careers/students-and-graduates/internships/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-600 hover:border-slate-300 hover:text-slate-800 transition-colors"
          >
            Learn more
            <ExternalLink className="h-3 w-3" />
          </a>
          <button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
          >
            How to Apply
            {expanded ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded steps */}
      {expanded && (
        <div className="animate-in slide-in-from-top-2 fade-in duration-200 border-t border-indigo-100 px-5 pb-5 pt-4">
          <div className="flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3 mb-5 text-[12px] text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
            <p>
              Applicants who are unable to commit for a{" "}
              <strong>minimum period of 3 months</strong> or have{" "}
              <strong>already graduated</strong> from university are not eligible
              for the internship programme.
            </p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[18px] top-6 bottom-6 w-px bg-indigo-200" />

            <div className="space-y-5">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="relative flex items-start gap-4">
                    <div
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                        i < 2
                          ? "border-indigo-300 bg-indigo-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          i < 2 ? "text-indigo-600" : "text-slate-400"
                        }`}
                      />
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-[13px] font-semibold text-slate-800">
                        <span className="text-slate-400 mr-1.5">
                          {i + 1}.
                        </span>
                        {step.title}
                      </p>
                      <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">
                        {step.description}
                      </p>
                      {step.link && (
                        <a
                          href={step.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                          {step.linkLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
