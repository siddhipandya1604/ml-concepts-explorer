"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Digit } from "@/app/types";

interface Props {
  digit: Digit;
  components: number[][];
  mean: number[];
}

const CANVAS_SCALE = 6; // upscale 28x28 → 168x168

export default function PCAReconstructionPanel({ digit, components, mean }: Props) {
  const [numComponents, setNumComponents] = useState(1);
  const originalRef = useRef<HTMLCanvasElement>(null);
  const reconstructedRef = useRef<HTMLCanvasElement>(null);

  // Project digit pixels onto PCA components to get scores
  const scores = useMemo(() => {
    const centered = digit.pixels.map((v, i) => v - mean[i]);
    return components.map((comp) =>
      centered.reduce((sum, v, i) => sum + v * comp[i], 0)
    );
  }, [digit.pixels, components, mean]);

  // Reconstruct using the first `k` components
  const reconstruction = useCallback(
    (k: number): number[] => {
      const recon = [...mean];
      for (let c = 0; c < k; c++) {
        const score = scores[c];
        const comp = components[c];
        for (let i = 0; i < recon.length; i++) {
          recon[i] += score * comp[i];
        }
      }
      return recon.map((v) => Math.min(255, Math.max(0, Math.round(v))));
    },
    [scores, components, mean]
  );

  function drawToCanvas(
    ref: React.RefObject<HTMLCanvasElement>,
    pixels: number[]
  ) {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = 28 * CANVAS_SCALE;
    ctx.clearRect(0, 0, size, size);
    for (let y = 0; y < 28; y++) {
      for (let x = 0; x < 28; x++) {
        const v = pixels[y * 28 + x];
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x * CANVAS_SCALE, y * CANVAS_SCALE, CANVAS_SCALE, CANVAS_SCALE);
      }
    }
  }

  // Draw original once
  useEffect(() => {
    drawToCanvas(originalRef, digit.pixels);
  }, [digit.pixels]);

  // Draw reconstruction whenever numComponents changes
  useEffect(() => {
    drawToCanvas(reconstructedRef, reconstruction(numComponents));
  }, [numComponents, reconstruction]);

  const total = components.length;

  return (
    <div className="glass-panel p-6">
      <div className="mb-5">
        <h3 className="font-heading text-lg font-semibold text-slate-100">
          PCA Reconstruction
        </h3>
        <p className="mt-1 text-xs text-slate-400 leading-relaxed">
          Drag the slider to see how many principal components are needed to faithfully
          reconstruct your digit. Fewer components = less detail.
        </p>
      </div>

      {/* Slider */}
      <div className="mb-6 flex items-center gap-4">
        <span className="shrink-0 font-mono text-xs text-slate-500 w-8 text-right">1</span>
        <input
          type="range"
          min={1}
          max={total}
          value={numComponents}
          onChange={(e) => setNumComponents(Number(e.target.value))}
          className="flex-1 accent-blue-500 cursor-pointer"
        />
        <span className="shrink-0 font-mono text-xs text-slate-500 w-8">{total}</span>
        <span className="shrink-0 rounded bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 font-mono text-sm font-bold text-blue-400 w-20 text-center">
          {numComponents}D
        </span>
      </div>

      {/* Side-by-side canvases */}
      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Original (784D)
          </span>
          <canvas
            ref={originalRef}
            width={28 * CANVAS_SCALE}
            height={28 * CANVAS_SCALE}
            className="rounded-lg border border-white/10 shadow-inner"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Reconstruction ({numComponents} of {total} components)
          </span>
          <canvas
            ref={reconstructedRef}
            width={28 * CANVAS_SCALE}
            height={28 * CANVAS_SCALE}
            className="rounded-lg border border-blue-500/25 shadow-inner shadow-blue-500/5"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
      </div>

      {/* Insight note */}
      <p className="mt-4 text-xs text-slate-500 leading-relaxed border-t border-white/5 pt-3">
        {numComponents < 5 &&
          "📐 With just a few components the model captures the rough outline but misses fine detail."}
        {numComponents >= 5 && numComponents < 20 &&
          "🔍 Around 10–20 components most digits become clearly recognisable."}
        {numComponents >= 20 && numComponents < 40 &&
          "✨ 20–40 components preserves most of the structure with only minor noise."}
        {numComponents >= 40 &&
          "✅ At 50 components the reconstruction closely matches the original."}
      </p>
    </div>
  );
}
