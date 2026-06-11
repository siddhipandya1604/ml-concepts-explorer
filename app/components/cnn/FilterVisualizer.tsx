"use client";

interface Props {
  filters: number[][][];
}

export default function FilterVisualizer({ filters }: Props) {
  return (
    <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
      {filters.map((kernel, kernelIndex) => {
        return (
          <div
            key={kernelIndex}
            className="glass-panel p-2.5 flex flex-col items-center justify-center transition-all hover:scale-105"
          >
            <span className="mb-2 text-[9px] font-mono text-slate-500 uppercase font-semibold">
              Filter {kernelIndex}
            </span>
            <div className="grid grid-cols-3 gap-0.5 w-full aspect-square bg-slate-950/60 p-1.5 rounded border border-white/5">
              {kernel.flat().map((value, valueIndex) => {
                // Map weights: value usually ranges between -1 and 1.
                // Let's use blue for positive weights, red/orange for negative weights.
                const absVal = Math.min(Math.abs(value), 1);
                const color =
                  value >= 0
                    ? `rgba(59, 130, 246, ${0.1 + absVal * 0.9})` // Blue
                    : `rgba(239, 68, 68, ${0.1 + absVal * 0.9})`; // Red

                return (
                  <div
                    key={valueIndex}
                    className="aspect-square rounded-[1px] relative group"
                    style={{ backgroundColor: color }}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block z-20 pointer-events-none">
                      <div className="bg-slate-900 text-white text-[8px] font-mono px-1 py-0.5 rounded border border-slate-700 shadow-xl">
                        {value.toFixed(2)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}