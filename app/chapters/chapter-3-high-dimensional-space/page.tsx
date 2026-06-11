"use client";

import { useEffect, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import HighDimSpaceExplorer from "@/app/components/digit/HighDimSpaceExplorer";
import TSNEExplorer from "@/app/components/tsne/TSNEExplorer";
import { getTSNEData } from "@/app/services/tsneService";
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import { getPCAData } from "@/app/services/pcaService";
import { getChapterById } from "@/app/lib/constants";
import type { ScatterPoint } from "@/app/types";

const chapter = getChapterById(3)!;

export default function Chapter3Page() {
  const digits = useDigitStore((s) => s.digits);
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const [projection, setProjection] = useState<ScatterPoint[]>([]);
  const [tsneData, setTsneData] = useState<ScatterPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getPCAData(), getTSNEData()])
      .then(([pca, tsne]) => {
        setProjection(pca);
        setTsneData(tsne);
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
        <div className="space-y-10">
          <HighDimSpaceExplorer
            digits={digits}
            projection={projection}
            selectedId={selectedDigitId}
          />
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              t-SNE Preview (non-linear 2D projection)
            </h3>
            <TSNEExplorer data={tsneData} highlightId={selectedDigitId ?? undefined} />
          </div>
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Euclidean distance and feature spaces">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
