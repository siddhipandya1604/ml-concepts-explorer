import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type { ActivationRecord, EmbeddingRecord } from "@/app/types";

export async function getFFNNEmbeddings(): Promise<EmbeddingRecord[]> {
  return fetchJson<EmbeddingRecord[]>(DATA_PATHS.ffnnEmbeddings);
}

export async function getFFNNActivations(): Promise<ActivationRecord[]> {
  return fetchJson<ActivationRecord[]>(DATA_PATHS.ffnnActivations);
}
