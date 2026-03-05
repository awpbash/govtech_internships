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
    <div
      className={`group relative flex items-center rounded-xl border bg-white transition-all duration-200 ${
        focused
          ? "border-indigo-300 shadow-lg shadow-indigo-100/50 ring-2 ring-indigo-100"
          : "border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md hover:shadow-slate-100/50"
      }`}
    >
      <Search
        className={`ml-4 h-[18px] w-[18px] shrink-0 transition-colors ${
          focused ? "text-indigo-500" : "text-slate-400"
        }`}
      />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search positions by title, description, skills..."
        value={local}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent px-3 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
      />
      {local && (
        <button
          onClick={() => {
            handleChange("");
            inputRef.current?.focus();
          }}
          className="mr-3 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
