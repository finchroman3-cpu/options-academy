import { Card } from "@/components/ui/card";

export function GreeksPanel({ delta, gamma, theta, vega, iv }: { delta: number; gamma: number; theta: number; vega: number; iv: number }) {
  const rows = [
    ["Delta", delta.toFixed(3), "Stock sensitivity"],
    ["Gamma", gamma.toFixed(4), "Delta acceleration"],
    ["Theta", theta.toFixed(3), "Daily decay"],
    ["Vega", vega.toFixed(3), "IV sensitivity"],
    ["IV", `${(iv * 100).toFixed(1)}%`, "Implied volatility"],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {rows.map(([label, value, caption]) => (
        <Card key={label} className="p-3">
          <div className="text-xs text-neutral-400">{label}</div>
          <div className="mt-1 text-xl font-semibold text-white">{value}</div>
          <div className="mt-1 text-xs text-neutral-500">{caption}</div>
        </Card>
      ))}
    </div>
  );
}
