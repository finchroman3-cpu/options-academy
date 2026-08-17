"use client";

import type { ComponentType } from "react";
import { useMemo, useState } from "react";
import { BadgeDollarSign, ChartNoAxesCombined, Layers3, Plus, Shield, Trash2, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { PayoffDiagram } from "@/components/PayoffDiagram";
import { blackScholes, delta, gamma, theta, vega, type OptionType } from "@/lib/blackScholes";
import { stocks } from "@/lib/mockData";
import { money } from "@/lib/utils";

type Leg = { id: string; side: 1 | -1; type: OptionType; strike: number; premium: number };
const S = stocks.SPY.price;
const strikes = stocks.SPY.strikes;
const makeLeg = (side: 1 | -1, type: OptionType, strike: number): Leg => ({ id: crypto.randomUUID(), side, type, strike, premium: blackScholes(type, S, strike, 90 / 365, 0.045, 0.22) });
const presets: Record<string, () => Leg[]> = {
  "Long Call": () => [makeLeg(1, "call", 490)],
  "Long Put": () => [makeLeg(1, "put", 470)],
  "Covered Call": () => [makeLeg(-1, "call", 500)],
  "Cash-Secured Put": () => [makeLeg(-1, "put", 460)],
  "Vertical Spread": () => [makeLeg(1, "call", 480), makeLeg(-1, "call", 500)],
  "Iron Condor": () => [makeLeg(1, "put", 440), makeLeg(-1, "put", 460), makeLeg(-1, "call", 500), makeLeg(1, "call", 520)],
  "Straddle": () => [makeLeg(1, "call", 480), makeLeg(1, "put", 480)],
};
const presetIcons: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  "Long Call": TrendingUp,
  "Long Put": TrendingDown,
  "Covered Call": BadgeDollarSign,
  "Cash-Secured Put": Shield,
  "Vertical Spread": ChartNoAxesCombined,
  "Iron Condor": Layers3,
  "Straddle": Plus,
};

export default function BuilderPage() {
  const [legs, setLegs] = useState<Leg[]>(presets["Long Call"]());
  const data = useMemo(() => Array.from({ length: 41 }, (_, i) => {
    const price = Math.round(320 + i * 8);
    const pnl = legs.reduce((sum, leg) => {
      const payoff = leg.type === "call" ? Math.max(price - leg.strike, 0) : Math.max(leg.strike - price, 0);
      return sum + (payoff - leg.premium) * 100 * leg.side;
    }, 0);
    return { price, strategy: pnl };
  }), [legs]);
  const values = data.map((d) => d.strategy);
  const maxProfit = Math.max(...values);
  const maxLoss = Math.min(...values);
  const breakevens = data.filter((d, i) => i > 0 && Math.sign(d.strategy) !== Math.sign(data[i - 1].strategy)).map((d) => d.price);
  const greeks = legs.reduce((g, leg) => {
    const sign = leg.side;
    return {
      delta: g.delta + delta(leg.type, S, leg.strike, 90 / 365, 0.045, 0.22) * sign,
      gamma: g.gamma + gamma(S, leg.strike, 90 / 365, 0.045, 0.22) * sign,
      theta: g.theta + theta(leg.type, S, leg.strike, 90 / 365, 0.045, 0.22) * sign,
      vega: g.vega + vega(S, leg.strike, 90 / 365, 0.045, 0.22) * sign,
    };
  }, { delta: 0, gamma: 0, theta: 0, vega: 0 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Strategy Builder</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-400">Create multi-leg SPY strategies and inspect payoff, breakevens, limits, and combined Greeks.</p>
      </div>
      <div className="grid gap-5 xl:grid-cols-[380px_1fr]">
        <Card className="space-y-4">
          <CardTitle>Presets</CardTitle>
          <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
            {Object.keys(presets).map((name) => {
              const Icon = presetIcons[name];
              return <Button key={name} className="justify-start bg-white/10 text-xs hover:bg-white/15" onClick={() => setLegs(presets[name]())}><Icon size={16} />{name}</Button>;
            })}
          </div>
          <CardTitle className="pt-2">Legs</CardTitle>
          <div className="space-y-3">
            {legs.length ? legs.map((leg) => (
              <div key={leg.id} className="grid grid-cols-2 gap-2 rounded-md border border-white/10 bg-white/5 p-3 sm:grid-cols-[68px_78px_1fr_40px]">
                <select className="focus-ring rounded border border-white/10 bg-black p-2" value={leg.side} onChange={(e) => setLegs((ls) => ls.map((l) => l.id === leg.id ? { ...l, side: Number(e.target.value) as 1 | -1 } : l))}><option value={1}>Buy</option><option value={-1}>Sell</option></select>
                <select className="focus-ring rounded border border-white/10 bg-black p-2" value={leg.type} onChange={(e) => setLegs((ls) => ls.map((l) => l.id === leg.id ? makeLeg(l.side, e.target.value as OptionType, l.strike) : l))}><option>call</option><option>put</option></select>
                <select className="focus-ring rounded border border-white/10 bg-black p-2" value={leg.strike} onChange={(e) => setLegs((ls) => ls.map((l) => l.id === leg.id ? makeLeg(l.side, l.type, Number(e.target.value)) : l))}>{strikes.map((k) => <option key={k}>{k}</option>)}</select>
                <button className="focus-ring rounded bg-red-500/20 p-2 text-red-200 transition hover:bg-red-500/30 active:scale-95" onClick={() => setLegs((ls) => ls.filter((l) => l.id !== leg.id))} aria-label="Remove leg"><Trash2 size={16} className="mx-auto" /></button>
              </div>
            )) : <div className="rounded-md border border-dashed border-white/15 bg-white/5 p-5 text-center text-sm text-neutral-400">Select a preset or add a leg to begin.</div>}
          </div>
          <Button className="w-full" onClick={() => setLegs((ls) => [...ls, makeLeg(1, "call", 480)])}><Plus size={18} />Add Leg</Button>
        </Card>
        <div className="space-y-5">
          <Card>
            <PayoffDiagram
              data={data}
              series={[{ key: "strategy", name: "Strategy", color: "#3b82f6" }]}
              referenceX={breakevens.map((value) => ({ value, label: "Breakeven", color: "#f59e0b" }))}
              referenceY={[
                ...(Number.isFinite(maxProfit) && maxProfit > 0 ? [{ value: maxProfit, label: "Max Profit", color: "#22c55e" }] : []),
                ...(Number.isFinite(maxLoss) && maxLoss < 0 ? [{ value: maxLoss, label: "Max Loss", color: "#ef4444" }] : []),
              ]}
            />
          </Card>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Breakeven(s)" value={breakevens.length ? breakevens.join(", ") : "None in range"} />
            <Metric label="Max profit" value={maxProfit > 99999 ? "Unlimited" : money(maxProfit)} />
            <Metric label="Max loss" value={money(maxLoss)} />
            <Metric label="Net premium" value={money(legs.reduce((s, l) => s + l.premium * 100 * l.side, 0))} />
            <Metric label="Delta" value={greeks.delta.toFixed(2)} />
            <Metric label="Gamma" value={greeks.gamma.toFixed(3)} />
            <Metric label="Theta" value={greeks.theta.toFixed(2)} />
            <Metric label="Vega" value={greeks.vega.toFixed(2)} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <Card className="p-3"><div className="text-xs text-neutral-500">{label}</div><div className="mt-1 text-lg font-semibold text-white">{value}</div></Card>;
}
