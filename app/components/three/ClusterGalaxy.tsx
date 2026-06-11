"use client";

import type { ClusterCenter } from "@/app/types";

interface Cluster {
  cluster: number;
  x: number;
  y: number;
  z: number;
}

interface Props {
  clusters: Cluster[] | ClusterCenter[];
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

export default function ClusterGalaxy({ clusters }: Props) {
  return (
    <>
      {clusters.map((cluster) => (
        <mesh
          key={cluster.cluster}
          position={[cluster.x, cluster.y, cluster.z]}
        >
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshStandardMaterial
            color={CLUSTER_COLORS[cluster.cluster % CLUSTER_COLORS.length]}
            emissive={CLUSTER_COLORS[cluster.cluster % CLUSTER_COLORS.length]}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </>
  );
}
