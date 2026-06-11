"use client";

import Link from "next/link";
import { TOTAL_CHAPTERS, getChapterRoute } from "@/app/lib/constants";

interface Props {
  currentChapter: number;
}

const CHAPTER_ICONS = ["🖼️", "🔢", "📐", "📉", "🔵", "🧠", "🔭", "🌌"];

export function ChapterProgress({ currentChapter }: Props) {
  const percentage = (currentChapter / TOTAL_CHAPTERS) * 100;

  return (
    <div className="mb-10">
      {/* Mini icon nav */}
      <div className="mb-4 flex items-center gap-1 overflow-x-auto pb-1">
        {Array.from({ length: TOTAL_CHAPTERS }, (_, i) => {
          const n = i + 1;
          const isCurrent = n === currentChapter;
          const isPast = n < currentChapter;
          return (
            <Link
              key={n}
              href={getChapterRoute(n)}
              title={`Chapter ${n}`}
              className={`flex shrink-0 flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-center transition-all
                ${isCurrent
                  ? "bg-blue-500/20 border border-blue-500/40 scale-105"
                  : isPast
                  ? "opacity-70 hover:opacity-100 hover:bg-white/5"
                  : "opacity-30 hover:opacity-60 hover:bg-white/5"
                }`}
            >
              <span className="text-sm leading-none">{CHAPTER_ICONS[i]}</span>
              <span
                className={`font-mono text-[9px] font-bold ${
                  isCurrent ? "text-blue-400" : isPast ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {n}
              </span>
            </Link>
          );
        })}

        {/* Fill connector line */}
        <div className="mx-2 h-px flex-1 bg-slate-800" />
        <span className="shrink-0 rounded bg-slate-800/80 px-2 py-0.5 font-mono text-xs text-slate-500">
          {Math.round(percentage)}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 overflow-hidden rounded-full bg-slate-800/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
