import { DATA_PATHS } from "@/app/lib/constants";
import { fetchJson } from "@/app/lib/fetcher";
import type { Digit } from "@/app/types";

export async function getDigits(): Promise<Digit[]> {
  return fetchJson<Digit[]>(DATA_PATHS.pixels);
}

export async function getDigitById(id: number): Promise<Digit | undefined> {
  const digits = await getDigits();
  return digits.find((digit) => digit.id === id);
}
