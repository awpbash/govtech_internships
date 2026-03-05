export const ROLE_COLORS: Record<string, string> = {
  "Software Engineer": "bg-sky-50 text-sky-700 border border-sky-200",
  "Data Scientist": "bg-violet-50 text-violet-700 border border-violet-200",
  "System Engineer": "bg-amber-50 text-amber-700 border border-amber-200",
  "Business": "bg-teal-50 text-teal-700 border border-teal-200",
  "Data Engineer": "bg-indigo-50 text-indigo-700 border border-indigo-200",
  "Product Manager": "bg-rose-50 text-rose-700 border border-rose-200",
  "Designer (UX)": "bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200",
  "Cybersecurity Engineer": "bg-red-50 text-red-700 border border-red-200",
};

export const SCORE_CONFIG: Record<
  number,
  { bg: string; text: string; ring: string; label: string; barColor: string }
> = {
  5: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-500",
    label: "Excellent",
    barColor: "bg-emerald-500",
  },
  4: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    ring: "ring-emerald-400",
    label: "Strong",
    barColor: "bg-emerald-400",
  },
  3: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-400",
    label: "Moderate",
    barColor: "bg-amber-400",
  },
  2: {
    bg: "bg-orange-50",
    text: "text-orange-600",
    ring: "ring-orange-300",
    label: "Weak",
    barColor: "bg-orange-300",
  },
  1: {
    bg: "bg-slate-50",
    text: "text-slate-500",
    ring: "ring-slate-300",
    label: "Poor",
    barColor: "bg-slate-300",
  },
};

export const SCORE_LABELS: Record<number, string> = {
  5: "5 — Excellent",
  4: "4 — Strong",
  3: "3 — Moderate",
  2: "2 — Weak",
  1: "1 — Poor",
};

export const PAGE_SIZE = 12;
