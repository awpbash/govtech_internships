"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [local, setLocal] = useState(value);
  const [focused, setFocused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  const handleChange = (v: string) => {
    setLocal(v);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(v), 250);
  };

  return (
    <div className="relative">
      <Search
        className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-150 ${
          focused ? "text-indigo-500" : "text-slate-400"
        }`}
      />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search by title, description, skills..."
        value={local}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full rounded-xl border bg-white pl-10 pr-9 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 transition-all duration-150 outline-none ${
          focused
            ? "border-indigo-300 ring-2 ring-indigo-500/10"
            : "border-slate-200 hover:border-slate-300"
        }`}
      />
      {local && (
        <button
          onClick={() => {
            handleChange("");
            inputRef.current?.focus();
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
