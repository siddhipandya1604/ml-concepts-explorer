"use client";

import Link from "next/link";
import { RandomDigitSelector } from "@/app/components/digit/RandomDigitSelector";
import { useDigitStore } from "@/app/stores/digitStore";

export function DigitJourneyHeader() {
  const selectedDigit = useDigitStore((s) => s.getSelectedDigit());

  return (
    <div className="mb-8 glass-panel flex flex-wrap items-center justify-between gap-4 px-5 py-4">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="group flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          <span>All chapters</span>
        </Link>

        <div className="h-4 w-px bg-white/10" />

        {selectedDigit ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Following digit</span>
            <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-sm font-bold text-blue-400">
              {selectedDigit.label}
            </span>
            <span className="text-xs text-slate-600">ID {selectedDigit.id}</span>
          </div>
        ) : (
          <p className="text-xs text-amber-400/80 font-medium">
            ↗ Click "Get Random Digit" to begin your journey
          </p>
        )}
      </div>

      <RandomDigitSelector />
    </div>
  );
}
