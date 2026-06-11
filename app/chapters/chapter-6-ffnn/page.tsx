"use client";

import { useEffect, useMemo, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import FFNNArchitecture from "@/app/components/ffnn/FFNNArchitecture";
import LayerAnimation from "@/app/components/ffnn/LayerAnimation";
import FFNNEmbeddingSpace from "@/app/components/ffnn/FFNNEmbeddingSpace";
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import {
  getFFNNEmbeddings,
  getFFNNActivations,
} from "@/app/services/ffnnService";
import { getChapterById } from "@/app/lib/constants";
import type { ActivationRecord, EmbeddingRecord } from "@/app/types";

const chapter = getChapterById(6)!;

export default function Chapter6Page() {
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const [embeddings, setEmbeddings] = useState<EmbeddingRecord[]>([]);
  const [activations, setActivations] = useState<ActivationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getFFNNEmbeddings(), getFFNNActivations()])
      .then(([emb, act]) => {
        setEmbeddings(emb);
        setActivations(act);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectedActivations = useMemo(
    () =>
      selectedDigitId !== null
        ? activations.find((a) => a.id === selectedDigitId) ?? null
        : null,
    [activations, selectedDigitId]
  );

  return (
    <ChapterLayout
      chapter={chapter.id}
      title={chapter.title}
      description={chapter.description}
    >
      <DigitJourneyHeader />

      <div className="mb-8">
        <FFNNArchitecture />
      </div>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <div className="space-y-8">
          <LayerAnimation activations={selectedActivations} />
          <FFNNEmbeddingSpace
            data={embeddings}
            highlightId={selectedDigitId}
          />
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Hidden layers and learned features">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
