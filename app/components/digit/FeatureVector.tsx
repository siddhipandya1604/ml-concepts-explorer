"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { MNIST_PIXEL_COUNT } from "@/app/lib/constants";

interface Props {
  vector: number[];
  hoveredIndex: number | null;
  onHover: (index: number | null) => void;
}

export function FeatureVector({ vector, hoveredIndex, onHover }: Props) {
  const chartData = useMemo(() => {
    return vector.map((value, index) => ({
      index,
      intensity: Math.round(value),
    }));
  }, [vector]);

  return (
    <div className="glass-panel p-6 shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-heading font-semibold text-slate-200">
            1D Feature Vector
          </h3>
          <p className="text-xs text-slate-400">
            Reshaped {MNIST_PIXEL_COUNT}-dimensional array
          </p>
        </div>
        {hoveredIndex !== null && (
          <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded font-mono">
            Index {hoveredIndex}: {Math.round(vector[hoveredIndex])}
          </span>
        )}
      </div>

      <div className="h-44 w-full">
        <ResponsiveContainer>
          <AreaChart
            data={chartData}
            margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
            onMouseMove={(state) => {
              if (state && state.activeTooltipIndex !== undefined) {
                onHover(state.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => {
              onHover(null);
            }}
          >
            <defs>
              <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="index"
              stroke="#475569"
              tickLine={false}
              tickMargin={8}
              tick={{ fontSize: 9 }}
              domain={[0, 783]}
              ticks={[0, 100, 200, 300, 400, 500, 600, 700, 783]}
            />
            <YAxis
              stroke="#475569"
              tickLine={false}
              tick={{ fontSize: 9 }}
              domain={[0, 255]}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="rounded border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 shadow-xl">
                      <p className="font-mono text-slate-400">Index {data.index}</p>
                      <p className="font-bold text-blue-400">
                        Value: {data.intensity}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="intensity"
              stroke="#3b82f6"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorIntensity)"
            />
            {hoveredIndex !== null && (
              <ReferenceLine
                x={hoveredIndex}
                stroke="#60a5fa"
                strokeWidth={1.5}
                strokeDasharray="3 3"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-400">
        Sweep your cursor over the chart or the 2D image. The peaks correspond to 
        the high-intensity strokes of the handwritten digit. Flattening simply reads 
        these intensities row-by-row.
      </p>
    </div>
  );
}
