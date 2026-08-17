"use client";

import { useMemo, useState } from "react";
import { Card, CardTitle } from "@/components/ui/card";
import { PayoffDiagram } from "@/components/PayoffDiagram";
import { SafeScore } from "@/components/SafeScore";
import { TradingViewChart } from "@/components/TradingViewChart";
import { nearestLeaps, stocks, type Ticker } from "@/lib/mockData";
import { money, preciseMoney } from "@/lib/utils";

export default function LeapsPage() {
  const [ticker, setTicker] = useState<Ticker>("AAPL");
  const [stockPrice, setStockPrice] = useState(stocks.AAPL.price);
  const chain = useMemo(() => nearestLeaps(ticker), [ticker]);
  const [strike, setStrike] = useState(chain[0].strike);
  const quote = chain.find((q) => q.strike === strike) ?? chain[0];
  const optionCost = quote.mid * 100;
  const shareCost = stockPrice * 100;
  const savings = shareCost - optionCost;
  const intrinsic = Math.max(stockPrice - quote.strike, 0);
  const extrinsic = Math.max(quote.mid - intrinsic, 0);
  const sliderMin = Math.round(stockPrice * 0.5);
  const sliderMax = Math.round(stockPrice * 1.6);
  const [livePrice, setLivePrice] = useState(stockPrice);
  const data = Array.from({ length: 35 }, (_, i) => {
    const price = Math.round(sliderMin + (i / 34) * (sliderMax - sliderMin));
    return { price, shares: (price - stockPrice) * 100, leaps: (Math.max(price - quote.strike, 0) - quote.mid) * 100 };
  });
  const rows = [-50, -20, -10, 10, 20].map((pct) => {
    const price = stockPrice * (1 + pct / 100);
    return { pct, shares: (price - stockPrice) * 100, leaps: (Math.max(price - quote.strike, 0) - quote.mid) * 100 };
  });

  function changeTicker(next: Ticker) {
    setTicker(next);
    setStockPrice(stocks[next].price);
    setLivePrice(stocks[next].price);
    setStrike(nearestLeaps(next)[0].strike);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">LEAPS vs 100 Shares</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-400">Compare capital, max loss, payoff, and free capital using mock AAPL, SPY, and TSLA chains.</p>
      </div>
      <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <Card className="space-y-4">
          <CardTitle>Inputs</CardTitle>
          <label className="block text-sm">Ticker<select className="focus-ring mt-2 w-full rounded-md border border-white/10 bg-black p-3" value={ticker} onChange={(e) => changeTicker(e.target.value as Ticker)}>{Object.keys(stocks).map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="block text-sm">Stock price<input className="focus-ring mt-2 w-full rounded-md border border-white/10 bg-black p-3" type="number" value={stockPrice} onChange={(e) => { setStockPrice(Number(e.target.value)); setLivePrice(Number(e.target.value)); }} /></label>
          <label className="block text-sm">LEAPS strike<select className="focus-ring mt-2 w-full rounded-md border border-white/10 bg-black p-3" value={strike} onChange={(e) => setStrike(Number(e.target.value))}>{chain.map((q) => <option key={q.strike} value={q.strike}>{q.strike}</option>)}</select></label>
          <SafeScore quote={quote} stockPrice={stockPrice} />
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Metric label="Option price" value={preciseMoney(quote.mid)} />
            <Metric label="Intrinsic" value={preciseMoney(intrinsic)} />
            <Metric label="Extrinsic" value={preciseMoney(extrinsic)} />
            <Metric label="Delta" value={quote.delta.toFixed(2)} />
            <Metric label="Theta/day" value={quote.theta.toFixed(3)} />
            <Metric label="IV" value={`${(quote.iv * 100).toFixed(0)}%`} />
          </div>
          <label className="block text-sm">Live stock: ${livePrice}<input className="mt-2 h-8 w-full" type="range" min={sliderMin} max={sliderMax} value={livePrice} onChange={(e) => setLivePrice(Number(e.target.value))} /></label>
        </Card>
        <div className="space-y-5">
          <TradingViewChart ticker={ticker} />
          <Card><PayoffDiagram data={data} series={[{ key: "shares", name: "100 Shares", color: "#22c55e" }, { key: "leaps", name: "1 LEAPS Contract", color: "#3b82f6" }]} /></Card>
          <Card>
            <CardTitle>Comparison</CardTitle>
            <div className="mt-4 hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[680px] text-sm">
                <tbody className="[&_td]:border-t [&_td]:border-white/10 [&_td]:px-3 [&_td]:py-2">
                  <tr><td>Capital required</td><td>Shares: {money(shareCost)}</td><td>LEAPS: {money(optionCost)}</td></tr>
                  <tr><td>Capital savings</td><td>{money(savings)}</td><td>{((savings / shareCost) * 100).toFixed(0)}%</td></tr>
                  <tr><td>Max loss</td><td>Shares: {money(shareCost)}</td><td>LEAPS: {money(optionCost)}</td></tr>
                  <tr><td>Free capital at 3%</td><td>{money(savings * 0.03)}</td><td>One-year T-bill estimate</td></tr>
                  <tr><td>Live P&L at ${livePrice}</td><td>Shares: {money((livePrice - stockPrice) * 100)}</td><td>LEAPS: {money((Math.max(livePrice - quote.strike, 0) - quote.mid) * 100)}</td></tr>
                  {rows.map((r) => <tr key={r.pct}><td>{r.pct > 0 ? "+" : ""}{r.pct}% move</td><td>{money(r.shares)}</td><td>{money(r.leaps)}</td></tr>)}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-3 sm:hidden">
              {[
                ["Capital required", `Shares: ${money(shareCost)}`, `LEAPS: ${money(optionCost)}`],
                ["Capital savings", money(savings), `${((savings / shareCost) * 100).toFixed(0)}%`],
                ["Max loss", `Shares: ${money(shareCost)}`, `LEAPS: ${money(optionCost)}`],
                ["Free capital at 3%", money(savings * 0.03), "One-year T-bill estimate"],
                [`Live P&L at $${livePrice}`, `Shares: ${money((livePrice - stockPrice) * 100)}`, `LEAPS: ${money((Math.max(livePrice - quote.strike, 0) - quote.mid) * 100)}`],
                ...rows.map((r) => [`${r.pct > 0 ? "+" : ""}${r.pct}% move`, money(r.shares), money(r.leaps)]),
              ].map(([label, shares, leaps]) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/5 p-3 text-sm">
                  <div className="font-semibold text-white">{label}</div>
                  <div className="mt-2 grid gap-1 text-neutral-300">
                    <span>{shares}</span>
                    <span>{leaps}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-md border border-white/10 bg-white/5 p-3"><div className="text-xs text-neutral-500">{label}</div><div className="text-base font-semibold text-white">{value}</div></div>;
}
