import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type { PCAVariance, ScatterPoint } from "@/app/types";

export async function getPCAData(): Promise<ScatterPoint[]> {
  return fetchJson<ScatterPoint[]>(DATA_PATHS.pcaCoordinates);
}

export async function getPCAVariance(): Promise<PCAVariance> {
  return fetchJson<PCAVariance>(DATA_PATHS.pcaVariance);
}

/** PCA component eigenvectors: shape [n_components][784] */
export async function getPCAComponents(): Promise<number[][]> {
  return fetchJson<number[][]>(DATA_PATHS.pcaComponents);
}

/** PCA mean pixel vector: shape [784] */
export async function getPCAMean(): Promise<number[]> {
  return fetchJson<number[]>(DATA_PATHS.pcaMean);
}
