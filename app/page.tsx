import Link from "next/link";
import { CHAPTERS } from "@/app/lib/constants";

const PIPELINE_LABELS = [
  { icon: "🖼️", step: "Pixels" },
  { icon: "🔢", step: "Vector" },
  { icon: "📐", step: "784D Space" },
  { icon: "📉", step: "PCA" },
  { icon: "🔵", step: "KMeans" },
  { icon: "🧠", step: "FFNN" },
  { icon: "🔭", step: "CNN" },
  { icon: "🌌", step: "Embeddings" },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      {/* Hero */}
      <div className="mb-16 text-center">
        <div className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
            Interactive Visual Journey
          </span>
        </div>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
          Machine Learning
          <span className="block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Concepts Explorer
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-400 leading-relaxed">
          Follow a single MNIST handwritten digit through the entire machine learning
          pipeline — from raw pixels to high-dimensional vectors, PCA compression,
          unsupervised clustering, neural networks, and semantic embedding space.
        </p>
        <p className="mt-3 text-sm font-medium text-slate-500">
          Visual storytelling engine ·{" "}
          <span className="text-slate-400">Not a digit classifier</span>
        </p>
      </div>

      {/* Pipeline Flow Diagram */}
      <div className="mb-16">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
          The Journey — pick any chapter to begin
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {PIPELINE_LABELS.map((p, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-xl">{p.icon}</span>
                <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">{p.step}</span>
                <span className="text-[9px] text-slate-600">Ch. {i + 1}</span>
              </div>
              {i < PIPELINE_LABELS.length - 1 && (
                <span className="text-slate-700 mx-0.5 text-sm">›</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chapter Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {CHAPTERS.map((chapter) => (
          <Link
            key={chapter.slug}
            href={`/chapters/${chapter.slug}`}
            className="glass-panel glass-panel-hover group relative overflow-hidden p-6 block"
          >
            {/* Subtle accent gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 opacity-0 transition-opacity duration-300 group-hover:from-blue-600/5 group-hover:to-purple-600/5 group-hover:opacity-100 rounded-xl" />

            <div className="relative">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 font-mono text-xs font-bold text-blue-400">
                  Chapter {chapter.id}
                </span>
                <span className="text-xl opacity-60 group-hover:opacity-100 transition-opacity">
                  {PIPELINE_LABELS[chapter.id - 1]?.icon}
                </span>
              </div>
              <h2 className="font-heading text-lg font-semibold text-slate-100 leading-snug group-hover:text-white transition-colors">
                {chapter.title}
              </h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                {chapter.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Explore</span>
                <span>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer hint */}
<p className="mt-12 text-center text-xs text-slate-600">
  This interactive experience is based on{" "}
  <a
    href="https://medium.com/@tejas_15198/what-does-a-computer-see-a6822138b0a1"
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
  >
    "What Does a Computer See?"
  </a>
  {" "}by Tejas.
</p>
    </main>
  );
}
