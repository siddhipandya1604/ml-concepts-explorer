"use client";

const LAYERS = [
  { size: 784, label: "Input", sublabel: "28×28 pixels", color: "#64748b" },
  { size: 128, label: "Hidden 1", sublabel: "ReLU activation", color: "#3b82f6" },
  { size: 64,  label: "Hidden 2", sublabel: "ReLU activation", color: "#8b5cf6" },
  { size: 10,  label: "Output", sublabel: "Softmax (digits 0–9)", color: "#10b981" },
];

const MAX_DOTS = 16;

export default function FFNNArchitecture() {
  return (
    <div className="glass-panel p-6">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Feed-Forward Network Architecture (784 → 128 → 64 → 10)
      </p>
      <div className="flex items-center justify-center gap-6 overflow-x-auto pb-2">
        {LAYERS.map((layer, i) => {
          const dots = Math.min(layer.size, MAX_DOTS);
          const extraDots = layer.size > MAX_DOTS;
          return (
            <div key={i} className="flex items-center gap-6">
              {/* Layer column */}
              <div className="flex flex-col items-center gap-2">
                {/* Dots */}
                <div className="flex flex-col items-center gap-[3px]">
                  {Array.from({ length: dots }).map((_, d) => (
                    <div
                      key={d}
                      className="h-2.5 w-2.5 rounded-full transition-all"
                      style={{
                        backgroundColor: layer.color,
                        opacity: 0.4 + (d / dots) * 0.6,
                        transform: `scale(${0.7 + (d / dots) * 0.3})`,
                      }}
                    />
                  ))}
                  {extraDots && (
                    <div className="mt-1 text-center font-mono text-[9px] text-slate-600">
                      +{layer.size - MAX_DOTS}
                    </div>
                  )}
                </div>
                {/* Label */}
                <div className="mt-2 text-center">
                  <p className="font-mono text-sm font-bold" style={{ color: layer.color }}>
                    {layer.size}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-300">{layer.label}</p>
                  <p className="text-[9px] text-slate-500">{layer.sublabel}</p>
                </div>
              </div>

              {/* Connector */}
              {i < LAYERS.length - 1 && (
                <div className="flex flex-col items-center gap-0.5 mb-8">
                  <div className="h-px w-8 bg-gradient-to-r from-slate-700 to-slate-600" />
                  <span className="text-[10px] text-slate-600">→</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}