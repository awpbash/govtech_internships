"use client";

interface HeroProps {
  totalCount: number;
  filteredCount: number;
}

export function Hero({ totalCount, filteredCount }: HeroProps) {
  return (
    <div className="noise-bg relative overflow-hidden bg-indigo-950">
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="inline-block mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-indigo-400/60 border border-indigo-400/20 rounded-full px-2.5 py-0.5">
          Not a GovTech product
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          GovTech Internships
          <span className="text-indigo-300"> 2026</span>
        </h1>
        <p className="mt-3 text-[15px] text-indigo-200/70 max-w-lg">
          Explore{" "}
          <span className="font-semibold text-white/90">{totalCount}</span>{" "}
          internship positions across 8 role categories.
          Upload your resume to discover your best matches.
        </p>
        <p className="mt-4 text-[12px] text-indigo-400/50">
          Built by{" "}
          <a
            href="https://awpbash.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400/70 hover:text-indigo-300 transition-colors underline underline-offset-2 decoration-indigo-400/30"
          >
            awpbash
          </a>
        </p>
        {filteredCount !== totalCount && (
          <div className="mt-3 animate-chip-in">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium text-sky-200 backdrop-blur-md border border-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              {filteredCount} of {totalCount} shown
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
