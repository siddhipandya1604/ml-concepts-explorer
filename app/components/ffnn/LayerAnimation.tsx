"use client";

import { motion } from "framer-motion";
import type { ActivationRecord } from "@/app/types";

interface Props {
  activations: ActivationRecord | null;
}

const LAYER_LABELS = [
  { key: "hidden1" as const, label: "Hidden Layer 1", size: 128, color: "#3b82f6" },
  { key: "hidden2" as const, label: "Hidden Layer 2", size: 64, color: "#8b5cf6" },
  { key: "output" as const, label: "Output Layer", size: 10, color: "#10b981" },
];

export default function LayerAnimation({ activations }: Props) {
  if (!activations) {
    return (
      <div className="glass-panel p-8 text-center text-slate-400">
        <p className="text-sm">
          💡 Select a digit at the top to visualize its active neurons propagating through the layers.
        </p>
      </div>
    );
  }

  // Find predicted digit (index of max activation in output layer)
  const outputValues = activations.layers.output;
  const predictedDigit = outputValues.indexOf(Math.max(...outputValues));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        {LAYER_LABELS.map((layer) => {
          const values = activations.layers[layer.key];
          const max = Math.max(...values, 0.001);

          return (
            <div
              key={layer.key}
              className="glass-panel p-5 relative overflow-hidden"
            >
              {/* Header */}
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{layer.label}</h4>
                  <p className="text-[10px] text-slate-400">{layer.size} Neurons</p>
                </div>
                {layer.key === "output" && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Predicts: {predictedDigit}
                  </span>
                )}
              </div>

              {/* Bar Visualizer */}
              <div className="flex h-36 items-end gap-px bg-slate-950/40 p-2.5 rounded-lg border border-white/5 relative">
                {values.map((value, i) => {
                  const percent = (value / max) * 100;
                  const isPredicted = layer.key === "output" && i === predictedDigit;
                  
                  return (
                    <div
                      key={i}
                      className="group flex-1 flex flex-col justify-end h-full relative"
                    >
                      {/* Interactive neuron tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20 pointer-events-none">
                        <div className="bg-slate-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded border border-slate-700 shadow-xl whitespace-nowrap">
                          {layer.key === "output" ? `Digit ${i}` : `Neuron ${i}`}: {value.toFixed(3)}
                        </div>
                      </div>

                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${percent}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 15 }}
                        className="w-full rounded-t-sm"
                        style={{
                          backgroundColor: isPredicted ? "#10b981" : layer.color,
                          boxShadow: isPredicted ? "0 0 8px rgba(16, 185, 129, 0.4)" : undefined,
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* X-axis labels for output layer */}
              {layer.key === "output" && (
                <div className="flex justify-between px-3 mt-1.5 text-[9px] font-mono text-slate-500">
                  {values.map((_, i) => (
                    <span
                      key={i}
                      className={i === predictedDigit ? "font-bold text-emerald-400" : ""}
                    >
                      {i}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

