"use client";

import { useEffect, useMemo, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import CNNArchitecture from "@/app/components/cnn/CNNArchitecture";
import FeatureMapViewer from "@/app/components/cnn/FeatureMapViewer";
import FilterVisualizer from "@/app/components/cnn/FilterVisualizer";
import CNNEmbeddingSpace from "@/app/components/cnn/CNNEmbeddingSpace";
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import {
  getCNNEmbeddings,
  getCNNFeatureMaps,
  getCNNFilters,
} from "@/app/services/cnnService";
import { getChapterById } from "@/app/lib/constants";
import type {
  EmbeddingRecord,
  FeatureMapRecord,
  FilterData,
} from "@/app/types";

const chapter = getChapterById(7)!;

export default function Chapter7Page() {
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const [embeddings, setEmbeddings] = useState<EmbeddingRecord[]>([]);
  const [featureMaps, setFeatureMaps] = useState<FeatureMapRecord[]>([]);
  const [filters, setFilters] = useState<FilterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      getCNNEmbeddings(),
      getCNNFeatureMaps(),
      getCNNFilters(),
    ])
      .then(([emb, maps, filt]) => {
        setEmbeddings(emb);
        setFeatureMaps(maps);
        setFilters(filt);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectedRecord = useMemo(() => {
    if (selectedDigitId === null) return null;
    return featureMaps.find((m) => m.id === selectedDigitId) ?? null;
  }, [featureMaps, selectedDigitId]);

  return (
    <ChapterLayout
      chapter={chapter.id}
      title={chapter.title}
      description={chapter.description}
    >
      <DigitJourneyHeader />

      <div className="mb-8">
        <CNNArchitecture />
      </div>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <div className="space-y-8">
          {filters && (
            <div>
              <h3 className="mb-4 text-lg font-semibold">Learned Filters</h3>
              <FilterVisualizer filters={filters.conv1} />
            </div>
          )}
          {selectedRecord && (
            <div>
              <h3 className="mb-4 text-lg font-semibold">
                Feature Maps (selected digit)
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="glass-panel p-5">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Conv 1 (8 channels, 24×24)
                  </h4>
                  <FeatureMapViewer featureMaps={selectedRecord.conv1} />
                </div>
                <div className="glass-panel p-5">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Conv 2 (16 channels, 20×20)
                  </h4>
                  <FeatureMapViewer featureMaps={selectedRecord.conv2} />
                </div>
              </div>
            </div>
          )}
          <CNNEmbeddingSpace
            data={embeddings}
            highlightId={selectedDigitId}
          />
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Convolutions and spatial features">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
