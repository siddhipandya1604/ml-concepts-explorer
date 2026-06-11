"use client";

import InteractiveScatter from "@/app/components/viz/InteractiveScatter";
import type { EmbeddingRecord } from "@/app/types";

interface Props {
  data: EmbeddingRecord[];
  highlightId?: number | null;
}

export default function CNNEmbeddingSpace({ data, highlightId }: Props) {
  return (
    <InteractiveScatter
      data={data}
      colorKey={(point) => point.label}
      highlightId={highlightId}
      tooltipLabel={(point) =>
        `Digit ${point.label} · ID ${point.id} · CNN embedding (${point.x.toFixed(2)}, ${point.y.toFixed(2)})`
      }
      xAxisLabel="CNN Embedding Dimension 1"
      yAxisLabel="CNN Embedding Dimension 2"
    />
  );
}
