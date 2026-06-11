"use client";

const STAGES = [
  {
    name: "Input Image",
    dims: "28×28",
    channels: "1 Channel",
    color: "#64748b",
    desc: "Raw grayscale pixels",
  },
  {
    name: "Conv Layer 1",
    dims: "24×24",
    channels: "8 Feature Maps",
    color: "#3b82f6",
    desc: "5×5 filters, ReLU",
  },
  {
    name: "Conv Layer 2",
    dims: "20×20",
    channels: "16 Feature Maps",
    color: "#8b5cf6",
    desc: "5×5 filters, ReLU",
  },
  {
    name: "Embedding Space",
    dims: "2D",
    channels: "Compressed",
    color: "#ec4899",
    desc: "Fully-Connected Layer",
  },
  {
    name: "Output Layer",
    dims: "10D",
    channels: "Softmax Logits",
    color: "#10b981",
    desc: "Classification (0-9)",
  },
];

export default function CNNArchitecture() {
  return (
    <div className="glass-panel p-6">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Convolutional Neural Network Architecture
      </p>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between overflow-x-auto pb-2">
        {STAGES.map((stage, i) => (
          <div key={i} className="flex flex-1 items-center gap-4">
            {/* Stage Box */}
            <div className="flex-1 rounded-xl border border-white/5 bg-slate-950/40 p-4 transition-all hover:border-slate-800 hover:bg-slate-900/50">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: stage.color }}
                />
                <span className="font-mono text-xs font-bold text-slate-400">
                  {stage.dims}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">
                {stage.name}
              </h4>
              <p className="text-[10px] font-semibold text-slate-400 mt-1" style={{ color: stage.color }}>
                {stage.channels}
              </p>
              <p className="text-[9px] text-slate-500 mt-1 leading-snug">
                {stage.desc}
              </p>
            </div>

            {/* Connecting arrow */}
            {i < STAGES.length - 1 && (
              <div className="hidden md:flex flex-col items-center justify-center text-slate-700">
                <span className="text-sm font-mono font-light">→</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}