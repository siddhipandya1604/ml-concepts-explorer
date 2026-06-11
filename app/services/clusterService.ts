import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type {
  CentroidRecord,
  ClusterRecord,
  ClusterScatterPoint,
  ScatterPoint,
} from "@/app/types";

export async function getClusters(): Promise<ClusterRecord[]> {
  return fetchJson<ClusterRecord[]>(DATA_PATHS.kmeansClusters);
}

export async function getCentroids(): Promise<CentroidRecord[]> {
  return fetchJson<CentroidRecord[]>(DATA_PATHS.kmeansCentroids);
}

/** Merge PCA coordinates with KMeans cluster assignments. */
export function mergeClusterProjection(
  coordinates: ScatterPoint[],
  clusters: ClusterRecord[]
): ClusterScatterPoint[] {
  const clusterById = new Map(
    clusters.map((record) => [record.id, record.cluster])
  );

  return coordinates.map((point) => ({
    ...point,
    cluster: clusterById.get(point.id) ?? 0,
  }));
}
