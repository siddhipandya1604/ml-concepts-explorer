"use client";

import { useEffect, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import PCAAnimator from "@/app/components/pca/PCAAnimator";
import PCAProjection from "@/app/components/pca/PCAProjection";
import PCAReconstructionPanel from "@/app/components/pca/PCAReconstructionPanel";
import VarianceChart from "@/app/components/pca/VarianceChart";
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import {
  getPCAData,
  getPCAVariance,
  getPCAComponents,
  getPCAMean,
} from "@/app/services/pcaService";
import { getChapterById } from "@/app/lib/constants";
import type { PCAVariance, ScatterPoint } from "@/app/types";

const chapter = getChapterById(4)!;

export default function Chapter4Page() {
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const selectedDigit = useDigitStore((s) => s.getSelectedDigit());
  const [coordinates, setCoordinates] = useState<ScatterPoint[]>([]);
  const [variance, setVariance] = useState<PCAVariance | null>(null);
  const [components, setComponents] = useState<number[][] | null>(null);
  const [mean, setMean] = useState<number[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getPCAData(), getPCAVariance(), getPCAComponents(), getPCAMean()])
      .then(([coords, varData, comps, pcaMean]) => {
        setCoordinates(coords);
        setVariance(varData);
        setComponents(comps);
        setMean(pcaMean);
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

      <div className="mb-8">
        <PCAAnimator />
      </div>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <div className="space-y-8">
          {/* Reconstruction panel — shown only when a digit is selected and components are loaded */}
          {selectedDigit && components && mean ? (
            <PCAReconstructionPanel
              digit={selectedDigit}
              components={components}
              mean={mean}
            />
          ) : (
            <div className="glass-panel border-l-4 border-l-amber-500 bg-amber-500/5 p-5">
              <p className="text-sm font-medium text-amber-400">
                Select a digit above to enable the interactive reconstruction panel
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Use the "Get Random Digit" button to choose a digit and then drag the
                slider below to watch PCA decompress it from fewer dimensions.
              </p>
            </div>
          )}

          <PCAProjection data={coordinates} highlightId={selectedDigitId} />

          {variance && (
            <VarianceChart
              variance={variance.explained_variance_ratio}
              cumulative={variance.cumulative_variance_ratio}
            />
          )}
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Principal components and variance">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
