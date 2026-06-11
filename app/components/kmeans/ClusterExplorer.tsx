"use client";

import { useMemo } from "react";
import InteractiveScatter from "@/app/components/viz/InteractiveScatter";
import { useClusterStore } from "@/app/stores/clusterStore";
import type { ClusterScatterPoint } from "@/app/types";

interface Props {
  data: ClusterScatterPoint[];
  highlightId?: number | null;
}

const CLUSTER_COLORS = [
  "#3b82f6",
  "#ef4444",
  "#22c55e",
  "#f59e0b",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
];

export default function ClusterExplorer({ data, highlightId }: Props) {
  const selectedCluster = useClusterStore((s) => s.selectedCluster);
  const setSelectedCluster = useClusterStore((s) => s.setSelectedCluster);

  const filtered = useMemo(() => {
    if (selectedCluster === null) return data;
    return data.filter((point) => point.cluster === selectedCluster);
  }, [data, selectedCluster]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCluster(null)}
          className={`rounded-lg border px-3 py-1 text-sm ${
            selectedCluster === null
              ? "border-blue-500 bg-blue-500/20"
              : "border-slate-700"
          }`}
        >
          All clusters
        </button>
        {CLUSTER_COLORS.map((color, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setSelectedCluster(index)}
            className={`rounded-lg border px-3 py-1 text-sm ${
              selectedCluster === index
                ? "border-blue-500 bg-blue-500/20"
                : "border-slate-700"
            }`}
            style={{ borderLeftColor: color, borderLeftWidth: 4 }}
          >
            Cluster {index}
          </button>
        ))}
      </div>

      <InteractiveScatter
        data={filtered}
        colorKey={(point) => point.cluster}
        colorScale={CLUSTER_COLORS}
        highlightId={highlightId}
        tooltipLabel={(point) =>
          `Cluster ${point.cluster} · Digit ${point.label} · ID ${point.id}`
        }
        xAxisLabel="PC1 (First Principal Component)"
        yAxisLabel="PC2 (Second Principal Component)"
      />
    </div>
  );
}
