import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type { ClusterCenter, UniversePoint } from "@/app/types";

export async function getEmbeddingUniverse(): Promise<UniversePoint[]> {
  return fetchJson<UniversePoint[]>(DATA_PATHS.embeddingUniverse);
}

export async function getClusterCenters(): Promise<ClusterCenter[]> {
  return fetchJson<ClusterCenter[]>(DATA_PATHS.clusterCenters);
}
