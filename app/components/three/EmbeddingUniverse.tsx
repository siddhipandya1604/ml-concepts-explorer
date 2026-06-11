"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import PointCloud from "./PointCloud";
import ClusterGalaxy from "./ClusterGalaxy";
import { useClusterStore } from "@/app/stores/clusterStore";
import type { UniversePoint } from "@/app/types";

interface Props {
  points: UniversePoint[];
}

export default function EmbeddingUniverse({ points }: Props) {
  const selectedCluster = useClusterStore((s) => s.selectedCluster);

  const filteredPoints = useMemo(() => {
    if (selectedCluster === null) return points;
    return points.filter((p) => p.cluster === selectedCluster);
  }, [points, selectedCluster]);

  const clusters = useMemo(
    () => buildClusters(filteredPoints),
    [filteredPoints]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <ClusterButton cluster={null} label="All clusters" />
        {Array.from(new Set(points.map((p) => p.cluster)))
          .sort((a, b) => a - b)
          .map((cluster) => (
            <ClusterButton
              key={cluster}
              cluster={cluster}
              label={`Cluster ${cluster}`}
            />
          ))}
      </div>

      <div className="h-[600px] w-full rounded-xl border border-slate-800">
        <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Stars radius={80} depth={40} count={2000} factor={3} />
          <PointCloud
            points={filteredPoints}
            highlightCluster={selectedCluster}
          />
          <ClusterGalaxy clusters={clusters} />
          <OrbitControls enableZoom enablePan enableRotate />
        </Canvas>
      </div>
      <p className="text-sm text-slate-400">
        Drag to orbit · Scroll to zoom · Shift+drag to pan
      </p>
    </div>
  );
}

function ClusterButton({
  cluster,
  label,
}: {
  cluster: number | null;
  label: string;
}) {
  const selectedCluster = useClusterStore((s) => s.selectedCluster);
  const setSelectedCluster = useClusterStore((s) => s.setSelectedCluster);
  const isActive = selectedCluster === cluster;

  return (
    <button
      type="button"
      onClick={() => setSelectedCluster(cluster)}
      className={`rounded-lg border px-3 py-1 text-sm ${
        isActive ? "border-blue-500 bg-blue-500/20" : "border-slate-700"
      }`}
    >
      {label}
    </button>
  );
}

function buildClusters(points: UniversePoint[]) {
  const grouped = new Map<number, UniversePoint[]>();

  points.forEach((point) => {
    const list = grouped.get(point.cluster) ?? [];
    list.push(point);
    grouped.set(point.cluster, list);
  });

  return Array.from(grouped.entries()).map(([cluster, clusterPoints]) => ({
    cluster,
    x:
      clusterPoints.reduce((sum, p) => sum + p.x, 0) / clusterPoints.length,
    y:
      clusterPoints.reduce((sum, p) => sum + p.y, 0) / clusterPoints.length,
    z:
      clusterPoints.reduce((sum, p) => sum + p.z, 0) / clusterPoints.length,
  }));
}
