"use client";

import { useMemo, useState } from "react";
import TSNEScatter from "@/app/components/tsne/TSNEScatter";
import type { ScatterPoint } from "@/app/types";

interface Props {
  data: ScatterPoint[];
  highlightId?: number | null;
}

const MIN_SAMPLE = 100;

export default function TSNEExplorer({ data, highlightId }: Props) {
  const [sampleSize, setSampleSize] = useState(
    Math.min(data.length, 2000)
  );

  const sampled = useMemo(
    () => data.slice(0, sampleSize),
    [data, sampleSize]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label className="text-sm text-slate-400">
          Sample size: {sampleSize} / {data.length}
        </label>
        <input
          type="range"
          min={MIN_SAMPLE}
          max={data.length}
          value={sampleSize}
          onChange={(e) => setSampleSize(Number(e.target.value))}
          className="flex-1"
        />
      </div>

      <TSNEScatter data={sampled} highlightId={highlightId} />
    </div>
  );
}
