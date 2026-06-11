"use client";

import { useEffect, useMemo, useState } from "react";
import { ChapterLayout } from "@/app/components/layouts/ChapterLayout";
import { DigitJourneyHeader } from "@/app/components/digit/DigitJourneyHeader";
import ClusterExplorer from "@/app/components/kmeans/ClusterExplorer";
import ClusterStats from "@/app/components/kmeans/ClusterStats";
import CentroidVisualizer from "@/app/components/kmeans/CentroidVisualizer";
import { Explainer } from "@/app/components/ui/Explainer";
import { LoadingState } from "@/app/components/ui/LoadingState";
import { ErrorState } from "@/app/components/ui/ErrorState";
import { useDigitStore } from "@/app/stores/digitStore";
import {
  getClusters,
  getCentroids,
  mergeClusterProjection,
} from "@/app/services/clusterService";
import { getPCAData } from "@/app/services/pcaService";
import { getChapterById } from "@/app/lib/constants";
import type { CentroidRecord, ClusterScatterPoint } from "@/app/types";

const chapter = getChapterById(5)!;

export default function Chapter5Page() {
  const selectedDigitId = useDigitStore((s) => s.selectedDigitId);
  const [clusterData, setClusterData] = useState<ClusterScatterPoint[]>([]);
  const [centroids, setCentroids] = useState<CentroidRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getPCAData(), getClusters(), getCentroids()])
      .then(([pca, clusters, centroidRecords]) => {
        setClusterData(mergeClusterProjection(pca, clusters));
        setCentroids(centroidRecords);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const counts = new Map<number, number>();
    clusterData.forEach((point) => {
      counts.set(point.cluster, (counts.get(point.cluster) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([cluster, count]) => ({ cluster, count }))
      .sort((a, b) => a.cluster - b.cluster);
  }, [clusterData]);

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
          <ClusterExplorer
            data={clusterData}
            highlightId={selectedDigitId}
          />
          <ClusterStats clusters={stats} />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {centroids.map((c) => (
              <CentroidVisualizer
                key={c.cluster}
                cluster={c.cluster}
                centroid={c.centroid}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <Explainer title="Unsupervised clustering">
          <p>{chapter.summary}</p>
        </Explainer>
      </div>
    </ChapterLayout>
  );
}
