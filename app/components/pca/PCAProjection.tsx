"use client";

import InteractiveScatter from "@/app/components/viz/InteractiveScatter";
import type { ScatterPoint } from "@/app/types";

interface Props {
  data: ScatterPoint[];
  highlightId?: number | null;
  onPointClick?: (point: ScatterPoint) => void;
}

export default function PCAProjection({
  data,
  highlightId = null,
  onPointClick,
}: Props) {
  return (
    <InteractiveScatter
      data={data}
      colorKey={(point) => point.label}
      highlightId={highlightId}
      onClick={onPointClick}
      tooltipLabel={(point) =>
        `Digit ${point.label} · ID ${point.id} · PCA (${point.x.toFixed(2)}, ${point.y.toFixed(2)})`
      }
      xAxisLabel="PC1 (First Principal Component)"
      yAxisLabel="PC2 (Second Principal Component)"
    />
  );
}
