import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type {
  EmbeddingRecord,
  FeatureMapRecord,
  FilterData,
} from "@/app/types";

export async function getCNNEmbeddings(): Promise<EmbeddingRecord[]> {
  return fetchJson<EmbeddingRecord[]>(DATA_PATHS.cnnEmbeddings);
}

export async function getCNNFeatureMaps(): Promise<FeatureMapRecord[]> {
  return fetchJson<FeatureMapRecord[]>(DATA_PATHS.cnnFeatureMaps);
}

export async function getCNNFilters(): Promise<FilterData> {
  return fetchJson<FilterData>(DATA_PATHS.cnnFilters);
}
