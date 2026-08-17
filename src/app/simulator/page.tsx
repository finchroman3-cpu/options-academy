"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { GreeksPanel } from "@/components/GreeksPanel";
import { OptionChain } from "@/components/OptionChain";
import { blackScholes, delta, gamma, theta, vega } from "@/lib/blackScholes";
import { buildOptionChain, type OptionQuote } from "@/lib/mockData";
import { scenarios } from "@/lib/scenarios";
import { useAcademyStore } from "@/lib/store";
import { money, preciseMoney } from "@/lib/utils";

export default function SimulatorPage() {
  const [scenarioId, setScenarioId] = useState("covid");
  const [day, setDay] = useState(0);
  const scenario = scenarios[scenarioId];
  const price = scenario.prices[day];
  const iv = scenario.ivPath[day] ?? scenario.ivPath.at(-1) ?? 0.3;
  const chain = useMemo(() => buildOptionChain(scenario.ticker, price).filter((q) => q.dte === 30), [scenario.ticker, price]);
  const [selected, setSelected] = useState<OptionQuote | null>(null);
  const portfolio = useAcademyStore((s) => s.portfolio);
  const history = useAcademyStore((s) => s.tradeHistory);
  const buyPosition = useAcademyStore((s) => s.buyPosition);
  const updatePosition = useAcademyStore((s) => s.updatePosition);
  const sellPosition = useAcademyStore((s) => s.sellPosition);
  const resetPortfolio = useAcademyStore((s) => s.resetPortfolio);
  const pos = portfolio.positions[0];
  const mark = pos ? blackScholes(pos.type, price, pos.strike, Math.max(pos.dte - day, 0) / 365, 0.045, iv) : 0;
  const pnl = pos ? (mark - pos.entryPrice) * 100 * pos.quantity : 0;

  function walk() {
    const next = Math.min(day + 1, scenario.prices.length - 1);
    setDay(next);
    if (pos) updatePosition(pos.id, blackScholes(pos.type, scenario.prices[next], pos.strike, Math.max(pos.dte - next, 0) / 365, 0.045, scenario.ivPath[next] ?? iv), Math.max(pos.dte - 1, 0));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Walk-Forward Simulator</h1>
          <p className="mt-2 max-w-3xl leading-7 text-neutral-400">Start with $10,000, buy a mock option, then advance one day at a time.</p>
        </div>
        <Button className="w-full bg-white/10 hover:bg-white/15 sm:w-auto" onClick={() => { resetPortfolio(); setDay(0); }}><RotateCcw size={18} />Reset</Button>
      </div>
      <div className="grid gap-5 xl:grid-cols-[340px_1fr]">
        <Card className="space-y-4">
          <CardTitle>Scenario</CardTitle>
          <select className="focus-ring w-full rounded-md border border-white/10 bg-black p-3" value={scenarioId} onChange={(e) => { setScenarioId(e.target.value); setDay(0); }}>
            {Object.entries(scenarios).map(([id, s]) => <option key={id} value={id}>{s.title}</option>)}
          </select>
          <p className="text-sm text-neutral-400">{scenario.description}</p>
          <div className="inline-flex w-fit rounded-full border border-blue-400/30 bg-blue-500/15 px-4 py-2 text-sm font-bold text-blue-100">Day {day} / {scenario.prices.length - 1}</div>
          <div className="grid grid-cols-2 gap-2">
            <Metric label="Stock" value={preciseMoney(price)} />
            <Metric label="Cash" value={money(portfolio.cash)} />
            <Metric label="IV" value={`${(iv * 100).toFixed(0)}%`} />
            <Metric label="Ticker" value={scenario.ticker} />
          </div>
          <Button className="w-full" onClick={walk} disabled={day >= scenario.prices.length - 1}>Walk Forward</Button>
          {selected && !pos && <Button className="w-full bg-emerald-600 hover:bg-emerald-500" onClick={() => buyPosition({ id: crypto.randomUUID(), ticker: scenario.ticker, type: selected.type, strike: selected.strike, dte: selected.dte, quantity: 1, entryPrice: selected.ask, currentPrice: selected.ask })}>Buy {selected.type} {selected.strike} for {money(selected.ask * 100)}</Button>}
          {pos && <Button className="w-full bg-red-600 hover:bg-red-500" onClick={() => sellPosition(pos.id)}>Sell Position for {money(mark * 100 * pos.quantity)}</Button>}
        </Card>
        <div className="space-y-5">
          {pos && (
            <Card className={pnl >= 0 ? "border-emerald-400/25 bg-emerald-500/5" : "border-red-400/25 bg-red-500/5"}>
              <CardTitle>Open Position</CardTitle>
              <div className="mt-3 grid gap-3 sm:grid-cols-4">
                <Metric label="Position" value={`${pos.ticker} ${pos.strike} ${pos.type}`} />
                <Metric label="Entry" value={preciseMoney(pos.entryPrice)} />
                <Metric label="Mark" value={preciseMoney(mark)} />
                <Metric label="P&L" value={money(pnl)} valueClassName={pnl >= 0 ? "text-emerald-300" : "text-red-300"} />
              </div>
              <div className="mt-4"><GreeksPanel delta={delta(pos.type, price, pos.strike, pos.dte / 365, 0.045, iv)} gamma={gamma(price, pos.strike, pos.dte / 365, 0.045, iv)} theta={theta(pos.type, price, pos.strike, pos.dte / 365, 0.045, iv)} vega={vega(price, pos.strike, pos.dte / 365, 0.045, iv)} iv={iv} /></div>
            </Card>
          )}
          <Card>
            <CardTitle>Option Chain</CardTitle>
            <div className="mt-4"><OptionChain quotes={chain} onSelect={setSelected} selectedKey={selected ? `${selected.type}-${selected.dte}-${selected.strike}` : undefined} /></div>
          </Card>
          <Card>
            <CardTitle>Trade History</CardTitle>
            <div className="mt-3 space-y-2 text-sm text-neutral-300">{history.length ? history.map((t) => <div key={t.id} className="flex justify-between rounded-md bg-white/5 p-2"><span>{t.date} {t.action} {t.description}</span><span>{money(t.amount)}</span></div>) : <p className="text-neutral-500">No trades yet.</p>}</div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, valueClassName = "text-white" }: { label: string; value: string; valueClassName?: string }) {
  return <div className="rounded-md border border-white/10 bg-white/5 p-3"><div className="text-xs text-neutral-500">{label}</div><div className={`text-base font-semibold ${valueClassName}`}>{value}</div></div>;
}
