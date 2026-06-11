"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

const CLUSTER_COLORS = [
  "#3b82f6","#ef4444","#22c55e","#f59e0b","#a855f7",
  "#ec4899","#14b8a6","#f97316","#6366f1","#84cc16",
];

interface Props {
  clusters: { cluster: number; count: number }[];
}

export default function ClusterStats({ clusters }: Props) {
  return (
    <div className="glass-panel p-6">
      <h3 className="mb-1 font-heading text-lg font-semibold text-slate-100">
        Cluster Sizes
      </h3>
      <p className="mb-4 text-xs text-slate-400">
        Number of digits assigned to each KMeans cluster
      </p>
      <div className="h-52 w-full">
        <ResponsiveContainer>
          <BarChart data={clusters} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <XAxis
              dataKey="cluster"
              stroke="#475569"
              tick={{ fontSize: 10, fill: "#64748b", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
              label={{ value: "Cluster", position: "insideBottom", offset: -4, fill: "#64748b", fontSize: 10 }}
            />
            <YAxis
              stroke="#475569"
              tick={{ fontSize: 10, fill: "#64748b", fontFamily: "Inter, sans-serif" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(9,13,22,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                fontSize: "12px",
                fontFamily: "Inter, sans-serif",
              }}
              labelFormatter={(v) => `Cluster ${v}`}
              formatter={(value: number) => [`${value} digits`, "Count"]}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {clusters.map((entry) => (
                <Cell
                  key={entry.cluster}
                  fill={CLUSTER_COLORS[entry.cluster % CLUSTER_COLORS.length]}
                  fillOpacity={0.75}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}