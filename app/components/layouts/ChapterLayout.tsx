import { ReactNode } from "react";
import { ChapterHero } from "./ChapterHero";
import { ChapterNavigation } from "./ChapterNavigation";
import { ChapterProgress } from "./ChapterProgress";

interface ChapterLayoutProps {
  chapter: number;
  title: string;
  description: string;
  children: ReactNode;
}

export function ChapterLayout({
  chapter,
  title,
  description,
  children,
}: ChapterLayoutProps) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <ChapterProgress currentChapter={chapter} />

      <ChapterHero
        chapter={chapter}
        title={title}
        description={description}
      />

      <section className="mt-10">{children}</section>

      <div className="mt-12">
        <ChapterNavigation currentChapter={chapter} />
      </div>
    </main>
  );
}