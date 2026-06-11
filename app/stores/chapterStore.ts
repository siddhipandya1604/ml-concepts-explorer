import { create } from "zustand";

interface ChapterState {
  currentChapter: number;
  setCurrentChapter: (chapter: number) => void;
}

export const useChapterStore = create<ChapterState>(
  (set) => ({
    currentChapter: 1,

    setCurrentChapter: (chapter) =>
      set({
        currentChapter: chapter
      })
  })
);