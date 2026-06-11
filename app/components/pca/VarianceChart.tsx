"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ComposedChart,
} from "recharts";

interface Props {
  variance: number[];
  cumulative?: number[];
}

export default function VarianceChart({ variance, cumulative }: Props) {
  const data = variance.map((value, index) => ({
    component: index + 1,
    variance: Number((value * 100).toFixed(2)),
    cumulative: cumulative
      ? Number((cumulative[index] * 100).toFixed(2))
      : undefined,
  }));

  // Find the index where cumulative > 80% and > 95%
  const idx80 = cumulative ? cumulative.findIndex((v) => v >= 0.8) + 1 : null;
  const idx95 = cumulative ? cumulative.findIndex((v) => v >= 0.95) + 1 : null;

  return (
    <div className="glass-panel p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-100">
            Explained Variance by Principal Component
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            How much information each component captures · cumulative reaches 95% around PC {idx95 ?? "…"}
          </p>
        </div>
        <div className="flex shrink-0 gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-blue-400" />
            <span className="text-slate-400">Per-component</span>
          </div>
          {cumulative && (
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-slate-400">Cumulative</span>
            </div>
          )}
        </div>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer>
          <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="varGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="component"
              stroke="#475569"
              tick={{ fontSize: 10, fill: "#64748b", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
              label={{
                value: "Principal Component",
                position: "insideBottom",
                offset: -12,
                fill: "#64748b",
                fontSize: 11,
              }}
            />
            <YAxis
              stroke="#475569"
              tick={{ fontSize: 10, fill: "#64748b", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
              unit="%"
              label={{
                value: "Variance",
                angle: -90,
                position: "insideLeft",
                offset: 10,
                fill: "#64748b",
                fontSize: 11,
              }}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(9,13,22,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                fontSize: "12px",
                fontFamily: "Inter, sans-serif",
              }}
              labelFormatter={(v) => `PC ${v}`}
              formatter={(value: number, name: string) => [
                `${value}%`,
                name === "variance" ? "Explained" : "Cumulative",
              ]}
            />
            {idx80 && (
              <ReferenceLine
                x={idx80}
                stroke="#f59e0b"
                strokeDasharray="4 3"
                label={{ value: "80%", fill: "#f59e0b", fontSize: 10, position: "top" }}
              />
            )}
            {idx95 && (
              <ReferenceLine
                x={idx95}
                stroke="#10b981"
                strokeDasharray="4 3"
                label={{ value: "95%", fill: "#10b981", fontSize: 10, position: "top" }}
              />
            )}
            <Area
              type="monotone"
              dataKey="variance"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#varGrad)"
              dot={false}
            />
            {cumulative && (
              <Line
                type="monotone"
                dataKey="cumulative"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 3"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
