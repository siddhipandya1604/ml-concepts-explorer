import { BASE_PATH } from "@/app/lib/constants";

/**
 * Resolve a data path, prepending the GitHub Pages base path when configured.
 */
export function resolveDataPath(path: string): string {
  if (path.startsWith("http") || path.startsWith(BASE_PATH)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

export async function fetchJson<T>(path: string): Promise<T> {
  const url = resolveDataPath(path);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to load ${url} (${response.status})`);
  }

  return response.json() as Promise<T>;
}
