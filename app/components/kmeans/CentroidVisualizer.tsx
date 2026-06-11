"use client";

import { MNIST_IMAGE_SIZE } from "@/app/lib/constants";

const CLUSTER_COLORS = [
  "#3b82f6","#ef4444","#22c55e","#f59e0b","#a855f7",
  "#ec4899","#14b8a6","#f97316","#6366f1","#84cc16",
];

interface Props {
  centroid: number[];
  cluster: number;
}

export default function CentroidVisualizer({ centroid, cluster }: Props) {
  const pixels = centroid.slice(0, MNIST_IMAGE_SIZE * MNIST_IMAGE_SIZE);
  const color = CLUSTER_COLORS[cluster % CLUSTER_COLORS.length];

  return (
    <div
      className="glass-panel p-3 flex flex-col items-center gap-2"
      style={{ borderTopColor: color, borderTopWidth: 2 }}
    >
      <div
        className="grid gap-[1px] rounded"
        style={{
          gridTemplateColumns: `repeat(${MNIST_IMAGE_SIZE}, minmax(0, 1fr))`,
          width: "100%",
          maxWidth: 120,
        }}
      >
        {pixels.map((value, index) => {
          const intensity = Math.max(0, Math.min(255, Math.round(value)));
          return (
            <div
              key={index}
              className="aspect-square"
              style={{ backgroundColor: `rgb(${intensity},${intensity},${intensity})` }}
            />
          );
        })}
      </div>
      <span
        className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
        style={{ color, backgroundColor: `${color}18` }}
      >
        Cluster {cluster}
      </span>
    </div>
  );
}
