"use client";

import Link from "next/link";
import { getChapterById, getChapterRoute, TOTAL_CHAPTERS } from "@/app/lib/constants";

interface Props {
  currentChapter: number;
}

export function ChapterNavigation({ currentChapter }: Props) {
  const previous = currentChapter > 1 ? getChapterRoute(currentChapter - 1) : null;
  const next = currentChapter < TOTAL_CHAPTERS ? getChapterRoute(currentChapter + 1) : null;

  const prevChapter = previous ? getChapterById(currentChapter - 1) : null;
  const nextChapter = next ? getChapterById(currentChapter + 1) : null;

  return (
    <div className="flex items-center justify-between border-t border-white/5 pt-8">
      {previous && prevChapter ? (
        <Link
          href={previous}
          className="glass-panel glass-panel-hover group flex items-center gap-3 px-5 py-3 text-sm"
        >
          <span className="text-slate-500 group-hover:text-blue-400 transition-colors">←</span>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-600 font-bold">Previous</p>
            <p className="text-slate-300 font-medium group-hover:text-white transition-colors">
              Ch. {prevChapter.id} · {prevChapter.title}
            </p>
          </div>
        </Link>
      ) : (
        <Link
          href="/"
          className="glass-panel glass-panel-hover group flex items-center gap-3 px-5 py-3 text-sm"
        >
          <span className="text-slate-500 group-hover:text-blue-400 transition-colors">←</span>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-600 font-bold">Back</p>
            <p className="text-slate-300 font-medium group-hover:text-white transition-colors">All Chapters</p>
          </div>
        </Link>
      )}

      {next && nextChapter ? (
        <Link
          href={next}
          className="glass-panel glass-panel-hover group flex items-center gap-3 px-5 py-3 text-sm text-right"
        >
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-600 font-bold">Next</p>
            <p className="text-slate-300 font-medium group-hover:text-white transition-colors">
              Ch. {nextChapter.id} · {nextChapter.title}
            </p>
          </div>
          <span className="text-slate-500 group-hover:text-blue-400 transition-colors">→</span>
        </Link>
      ) : (
        <Link
          href="/"
          className="glass-panel glass-panel-hover group flex items-center gap-3 px-5 py-3 text-sm text-right"
        >
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-600 font-bold">Finished</p>
            <p className="text-slate-300 font-medium group-hover:text-white transition-colors">Back to All Chapters</p>
          </div>
          <span className="text-slate-500 group-hover:text-blue-400 transition-colors">→</span>
        </Link>
      )}
    </div>
  );
}
