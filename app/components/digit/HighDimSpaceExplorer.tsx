"use client";

import { useMemo, useState } from "react";
import InteractiveScatter from "@/app/components/viz/InteractiveScatter";
import { euclideanDistance } from "@/app/lib/digitUtils";
import type { Digit, ScatterPoint } from "@/app/types";

interface Props {
  digits: Digit[];
  projection: ScatterPoint[];
  selectedId: number | null;
}

export default function HighDimSpaceExplorer({
  digits,
  projection,
  selectedId,
}: Props) {
  const [compareId, setCompareId] = useState<number | null>(null);

  const selectedDigit = useMemo(
    () => digits.find((d) => d.id === selectedId),
    [digits, selectedId]
  );

  const compareDigit = useMemo(
    () => digits.find((d) => d.id === compareId),
    [digits, compareId]
  );

  const distance = useMemo(() => {
    if (!selectedDigit || !compareDigit) return null;
    return euclideanDistance(
      selectedDigit.pixels,
      compareDigit.pixels
    );
  }, [selectedDigit, compareDigit]);

  return (
    <div className="space-y-6">
      <InteractiveScatter
        data={projection}
        colorKey={(point) => point.label}
        highlightId={selectedId}
        onClick={(point) => setCompareId(point.id)}
        tooltipLabel={(point) =>
          `Digit ${point.label} · ID ${point.id} · Click to compare distance`
        }
      />

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm text-slate-300">
        {selectedDigit && compareDigit ? (
          <p>
            Euclidean distance in <strong>784D pixel space</strong> between digit{" "}
            <strong>{selectedDigit.label}</strong> (ID {selectedDigit.id}) and digit{" "}
            <strong>{compareDigit.label}</strong> (ID {compareDigit.id}):{" "}
            <span className="font-mono text-blue-400">
              {distance?.toFixed(2)}
            </span>
          </p>
        ) : (
          <p>
            Click any point to measure its 784-dimensional Euclidean distance from
            your selected digit. The 2D plot is a PCA preview — distances are
            computed in the full pixel space.
          </p>
        )}
      </div>
    </div>
  );
}
