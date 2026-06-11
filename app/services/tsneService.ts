import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type { ScatterPoint } from "@/app/types";

export async function getTSNEData(): Promise<ScatterPoint[]> {
  return fetchJson<ScatterPoint[]>(DATA_PATHS.tsneCoordinates);
}
