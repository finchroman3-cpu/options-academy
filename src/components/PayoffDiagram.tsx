"use client";

import { Label, Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, ReferenceLine } from "recharts";

export type Series = { key: string; color: string; name: string };

export function PayoffDiagram({ data, series, height = 300, referenceX = [], referenceY = [] }: { data: Record<string, number>[]; series: Series[]; height?: number; referenceX?: { value: number; label: string; color?: string }[]; referenceY?: { value: number; label: string; color?: string }[] }) {
  return (
    <div className="h-[300px] w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 20, left: 4, bottom: 24 }}>
          <CartesianGrid stroke="#2a2a2a" />
          <XAxis dataKey="price" tick={{ fill: "#a3a3a3", fontSize: 12 }}>
            <Label value="Underlying price" offset={-14} position="insideBottom" fill="#a3a3a3" fontSize={12} />
          </XAxis>
          <YAxis tick={{ fill: "#a3a3a3", fontSize: 12 }}>
            <Label value="P&L ($)" angle={-90} position="insideLeft" fill="#a3a3a3" fontSize={12} />
          </YAxis>
          <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 8 }} formatter={(v) => `$${Number(v).toFixed(0)}`} />
          <Legend />
          <ReferenceLine y={0} stroke="#666" />
          {referenceX.map((line) => <ReferenceLine key={`${line.label}-${line.value}`} x={line.value} stroke={line.color ?? "#f59e0b"} strokeDasharray="4 4" label={{ value: line.label, fill: line.color ?? "#f59e0b", fontSize: 11 }} />)}
          {referenceY.map((line) => <ReferenceLine key={`${line.label}-${line.value}`} y={line.value} stroke={line.color ?? "#f59e0b"} strokeDasharray="4 4" label={{ value: line.label, fill: line.color ?? "#f59e0b", fontSize: 11 }} />)}
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} dot={false} strokeWidth={2} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
