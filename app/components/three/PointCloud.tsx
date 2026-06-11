"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { DIGIT_COLORS } from "@/app/lib/constants";
import type { UniversePoint } from "@/app/types";

interface Props {
  points: UniversePoint[];
  highlightCluster?: number | null;
}

export default function PointCloud({ points, highlightCluster = null }: Props) {
  const { geometry, colors } = useMemo(() => {
    const positions = new Float32Array(points.length * 3);
    const colorArray = new Float32Array(points.length * 3);

    points.forEach((point, i) => {
      positions[i * 3] = point.x;
      positions[i * 3 + 1] = point.y;
      positions[i * 3 + 2] = point.z;

      const hex = DIGIT_COLORS[point.label % DIGIT_COLORS.length];
      const color = new THREE.Color(hex);
      const dimmed =
        highlightCluster !== null && point.cluster !== highlightCluster;
      colorArray[i * 3] = dimmed ? color.r * 0.3 : color.r;
      colorArray[i * 3 + 1] = dimmed ? color.g * 0.3 : color.g;
      colorArray[i * 3 + 2] = dimmed ? color.b * 0.3 : color.b;
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

    return { geometry: geo, colors: colorArray };
  }, [points, highlightCluster]);

  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.3} sizeAttenuation vertexColors />
    </points>
  );
}
