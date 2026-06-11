"use client";

import { motion } from "framer-motion";

const STAGES = [
  { dims: "784D", label: "Original pixels", bars: 48, color: "#64748b" },
  { dims: "154D", label: "First reduction", bars: 20, color: "#60a5fa" },
  { dims: "50D",  label: "PCA components", bars: 10, color: "#818cf8" },
  { dims: "20D",  label: "Mid compression", bars: 6,  color: "#a78bfa" },
  { dims: "2D",   label: "Visualisable",    bars: 2,  color: "#10b981" },
];

export default function PCAAnimator() {
  return (
    <div className="glass-panel p-5">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Dimensionality Reduction Pipeline
      </p>
      <div className="flex flex-wrap items-end justify-center gap-3">
        {STAGES.map((stage, index) => (
          <div key={stage.dims} className="flex items-end gap-3">
            {/* Stage block */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.25, ease: "easeOut" }}
              className="flex flex-col items-center gap-2"
            >
              {/* Mini bar chart representing "how many dims" */}
              <div className="flex h-16 items-end gap-[2px]">
                {Array.from({ length: stage.bars }).map((_, b) => (
                  <motion.div
                    key={b}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: index * 0.25 + b * 0.02, ease: "easeOut" }}
                    className="w-1 rounded-t origin-bottom"
                    style={{
                      backgroundColor: stage.color,
                      height: `${30 + Math.random() * 70}%`,
                      opacity: 0.6 + b / stage.bars * 0.4,
                    }}
                  />
                ))}
              </div>
              {/* Label */}
              <div
                className="rounded-lg border px-4 py-2 text-center"
                style={{
                  borderColor: `${stage.color}40`,
                  background: `${stage.color}10`,
                }}
              >
                <p className="text-xl font-bold font-heading" style={{ color: stage.color }}>
                  {stage.dims}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">{stage.label}</p>
              </div>
            </motion.div>

            {/* Arrow between stages */}
            {index < STAGES.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.25 + 0.2 }}
                className="mb-[38px] flex flex-col items-center"
              >
                <div className="h-px w-6 bg-gradient-to-r from-slate-600 to-slate-500" />
                <span className="text-slate-500 -mt-[6px] translate-x-2 text-base">›</span>
              </motion.div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">
        PCA finds the directions of maximum variance and projects data onto the top components
      </p>
    </div>
  );
}
