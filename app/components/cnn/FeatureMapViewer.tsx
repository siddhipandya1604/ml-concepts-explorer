"use client";

interface Props {
  featureMaps: number[][][];
}

export default function FeatureMapViewer({ featureMaps }: Props) {
  return (
    <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
      {featureMaps.map((featureMap, mapIndex) => {
        const rows = featureMap.length;
        const cols = featureMap[0]?.length || 0;

        return (
          <div
            key={mapIndex}
            className="glass-panel p-2 flex flex-col items-center transition-all hover:scale-105"
          >
            <span className="mb-1.5 text-[9px] font-mono text-slate-500 uppercase font-semibold">
              Ch {mapIndex}
            </span>
            <div
              className="grid gap-[0.5px] w-full aspect-square bg-slate-950/60 p-1 rounded border border-white/5"
              style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              }}
            >
              {featureMap.flat().map((value, pixelIndex) => {
                // Feature maps are usually normalized 0 to 1 activations.
                // We show them as bright blue/white highlights on a dark background.
                const alpha = Math.min(Math.max(value, 0), 1);
                
                return (
                  <div
                    key={pixelIndex}
                    className="aspect-square relative group"
                    style={{
                      backgroundColor: `rgba(96, 165, 250, ${alpha})`, // Soft blue highlight
                    }}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-20 pointer-events-none">
                      <div className="bg-slate-900 text-white text-[8px] font-mono px-1 py-0.5 rounded border border-slate-700 shadow-xl">
                        {value.toFixed(2)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <span className="mt-1 text-[8px] font-mono text-slate-600">
              {rows}x{cols}
            </span>
          </div>
        );
      })}
    </div>
  );
}