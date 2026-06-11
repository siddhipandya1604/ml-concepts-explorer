"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import CNNEmbeddingSpace from "@/app/components/cnn/CNNEmbeddingSpace";

const EmbeddingUniverse = dynamic(
  () => import("@/app/components/three/EmbeddingUniverse"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[600px] items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
        <p className="text-slate-400">Loading 3D universe…</p>
      </div>
    ),
  }
);
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import { getEmbeddingUniverse } from "@/app/services/embeddingService";
import { getCNNEmbeddings } from "@/app/services/cnnService";
import { getChapterById } from "@/app/lib/constants";
import type { EmbeddingRecord, UniversePoint } from "@/app/types";

const chapter = getChapterById(8)!;

export default function Chapter8Page() {
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const [universe, setUniverse] = useState<UniversePoint[]>([]);
  const [embeddings, setEmbeddings] = useState<EmbeddingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getEmbeddingUniverse(), getCNNEmbeddings()])
      .then(([uni, emb]) => {
        setUniverse(uni);
        setEmbeddings(emb);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ChapterLayout
      chapter={chapter.id}
      title={chapter.title}
      description={chapter.description}
    >
      <DigitJourneyHeader />

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <div className="space-y-8">
          <EmbeddingUniverse points={universe} />
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              2D Embedding Projection
            </h3>
            <CNNEmbeddingSpace
              data={embeddings}
              highlightId={selectedDigitId}
            />
          </div>
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Semantic similarity and representation learning">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
