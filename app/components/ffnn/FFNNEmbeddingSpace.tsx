"use client";

import InteractiveScatter from "@/app/components/viz/InteractiveScatter";
import type { EmbeddingRecord } from "@/app/types";

interface Props {
  data: EmbeddingRecord[];
  highlightId?: number | null;
}

export default function FFNNEmbeddingSpace({ data, highlightId }: Props) {
  return (
    <InteractiveScatter
      data={data}
      colorKey={(point) => point.label}
      highlightId={highlightId}
      tooltipLabel={(point) =>
        `Digit ${point.label} · ID ${point.id} · FFNN embedding (${point.x.toFixed(2)}, ${point.y.toFixed(2)})`
      }
      xAxisLabel="FFNN Embedding Dimension 1"
      yAxisLabel="FFNN Embedding Dimension 2"
    />
  );
}
