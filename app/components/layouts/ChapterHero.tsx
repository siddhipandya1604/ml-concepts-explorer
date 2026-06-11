const CHAPTER_ICONS = ["🖼️", "🔢", "📐", "📉", "🔵", "🧠", "🔭", "🌌"];

interface ChapterHeroProps {
  chapter: number;
  title: string;
  description: string;
}

export function ChapterHero({
  chapter,
  title,
  description,
}: ChapterHeroProps) {
  const icon = CHAPTER_ICONS[chapter - 1] ?? "✦";
  return (
    <header className="mb-8">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-2xl leading-none">{icon}</span>
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
          Chapter {chapter}
        </span>
      </div>
      <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-3xl text-base text-slate-400 leading-relaxed">
        {description}
      </p>
    </header>
  );
}