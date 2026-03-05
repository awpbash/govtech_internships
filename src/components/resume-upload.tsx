"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { InternshipPosition, MatchResponse } from "@/lib/types";

interface ResumeUploadProps {
  positions: InternshipPosition[];
  onMatchResults: (results: MatchResponse | null) => void;
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
  hasResults: boolean;
}

export function ResumeUpload({
  positions,
  onMatchResults,
  isLoading,
  setIsLoading,
  hasResults,
}: ResumeUploadProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(
    async (file: File) => {
      if (file.type !== "application/pdf") {
        toast.error("Please upload a PDF file");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be under 5MB");
        return;
      }

      setFileName(file.name);
      setIsLoading(true);

      try {
        const formData = new FormData();
        formData.append("resume", file);
        formData.append("positions", JSON.stringify(positions));

        const res = await fetch("/api/match-resume", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Failed to process resume");
        }

        const data: MatchResponse = await res.json();
        onMatchResults(data);
        toast.success(`Matched against ${data.matches.length} positions!`);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to process resume"
        );
        setFileName(null);
      } finally {
        setIsLoading(false);
      }
    },
    [positions, onMatchResults, setIsLoading]
  );

  const handleClear = () => {
    setFileName(null);
    onMatchResults(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${
        isDragOver
          ? "ring-2 ring-indigo-400 shadow-lg shadow-indigo-100/50"
          : hasResults
          ? "ring-1 ring-emerald-200"
          : "ring-1 ring-slate-200 hover:ring-slate-300"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
      }}
    >
      {/* Background */}
      <div
        className={`absolute inset-0 ${
          isDragOver
            ? "bg-indigo-50"
            : hasResults
            ? "bg-emerald-50/60"
            : "bg-white"
        }`}
      />

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processFile(file);
        }}
      />

      <div className="relative p-6">
        {isLoading ? (
          <div className="flex flex-col items-center gap-3 py-2">
            <div className="relative">
              <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
              </div>
              <div className="absolute -inset-1 rounded-full border-2 border-indigo-200 border-t-indigo-500 animate-spin" style={{ animationDuration: "3s" }} />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700">
                AI is analyzing your resume...
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Matching against {positions.length} positions — about 15-30s
              </p>
            </div>
          </div>
        ) : hasResults ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-800">
                  Resume matched!
                </p>
                <p className="text-[12px] text-emerald-600/70 flex items-center gap-1.5">
                  <FileText className="h-3 w-3" />
                  {fileName}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="text-slate-400 hover:text-slate-600 h-8 rounded-lg"
            >
              <X className="h-3.5 w-3.5 mr-1" /> Clear
            </Button>
          </div>
        ) : (
          <div
            className="flex items-center gap-5 cursor-pointer"
            onClick={() => inputRef.current?.click()}
          >
            <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Upload className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800">
                Upload your resume for AI matching
              </p>
              <p className="text-[12px] text-slate-400 mt-0.5">
                Drop a PDF here or{" "}
                <span className="text-indigo-500 font-medium">
                  click to browse
                </span>{" "}
                — max 5MB
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-400">
              <Sparkles className="h-3 w-3" />
              Gemini AI
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
