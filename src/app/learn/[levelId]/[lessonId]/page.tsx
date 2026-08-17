"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, FlaskConical } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { GlossaryBadge } from "@/components/GlossaryBadge";
import { PayoffDiagram } from "@/components/PayoffDiagram";
import { SafeScore } from "@/components/SafeScore";
import { TermTooltip } from "@/components/Tooltip";
import { TradingViewChart } from "@/components/TradingViewChart";
import { blackScholes, delta, theta, vega } from "@/lib/blackScholes";
import { levels } from "@/lib/levels";
import { nearestLeaps, stocks } from "@/lib/mockData";
import { useAcademyStore } from "@/lib/store";
import { money, preciseMoney } from "@/lib/utils";

function MiniSimulation({ sim }: { sim: string }) {
  const [stock, setStock] = useState(195);
  const [strike, setStrike] = useState(170);
  const [coveredCallStrike, setCoveredCallStrike] = useState(200);
  const [putSellStrike, setPutSellStrike] = useState(190);
  const [dte, setDte] = useState(365);
  const [iv, setIv] = useState(0.3);
  const [wheelStep, setWheelStep] = useState(0);
  const [wheelPick, setWheelPick] = useState("MSFT");
  const [srLines, setSrLines] = useState<number[]>([72, 34]);
  const [srAnswer, setSrAnswer] = useState("");
  const [maIndex, setMaIndex] = useState(13);
  const [patternAnswers, setPatternAnswers] = useState<Record<string, string>>({});
  const [strategyTrend, setStrategyTrend] = useState("bullish");
  const [rsiIndex, setRsiIndex] = useState(9);
  const [rsiAnswer, setRsiAnswer] = useState("");
  const [vixValue, setVixValue] = useState(14);
  const [vixAnswer, setVixAnswer] = useState("");
  const [decision, setDecision] = useState({ trend: "", vix: "", rsi: "" });
  const T = dte / 365;
  const call = blackScholes("call", stock, strike, T, 0.045, iv);
  const put = blackScholes("put", stock, strike, T, 0.045, iv);
  const intrinsic = Math.max(stock - strike, 0);
  const extrinsic = Math.max(call - intrinsic, 0);
  const chart = Array.from({ length: 25 }, (_, i) => {
    const price = Math.round(stock * 0.55 + i * stock * 0.04);
    return { price, call: (Math.max(price - strike, 0) - call) * 100, put: (Math.max(strike - price, 0) - put) * 100, stock: (price - stock) * 100 };
  });
  const thetaCurve = [365, 180, 90, 60, 30, 14, 7, 1].map((days) => ({ price: days, theta: Math.abs(theta("call", stock, stock, days / 365, 0.045, iv)) * 100 }));
  const leaps = nearestLeaps("AAPL");
  const challenge = leaps.map((q) => ({ quote: q, intrinsic: Math.max(stocks.AAPL.price - q.strike, 0), extrinsic: Math.max(q.mid - Math.max(stocks.AAPL.price - q.strike, 0), 0) }));
  const incomeStrike = coveredCallStrike;
  const ccPremium = Math.max(0.75, 5.5 - (incomeStrike - 190) * 0.2);
  const ccAssigned = stock > incomeStrike;
  const ccProfit = ccAssigned ? (incomeStrike - 195) * 100 + ccPremium * 100 : ccPremium * 100 + (stock - 195) * 100;
  const ccDrop = (156 - 195) * 100 + ccPremium * 100;
  const cspStrike = putSellStrike;
  const cspPremium = Math.max(0.8, 1.25 + (cspStrike - 180) * 0.125);
  const effectiveCost = cspStrike - cspPremium;
  const cspAssigned = stock < cspStrike;
  const cspYield = (cspPremium / cspStrike) * 100;
  const wheelSteps = [
    { title: "Sell CSP", detail: "Sell AAPL $190 put and collect $250 while cash is reserved." },
    { title: "Assigned", detail: "AAPL falls to $185, so you buy 100 shares at $190. Effective cost is $187.50." },
    { title: "Sell Covered Call", detail: "Sell AAPL $200 call against the shares and collect $280." },
    { title: "Called Away", detail: "AAPL rises to $202, shares sell at $200, and the account returns to cash." },
    { title: "Repeat", detail: "Cash is free again, so the next cycle starts with another cash-secured put." },
  ];
  const wheelProfit = (200 - 187.5) * 100 + 280;
  const buyHoldProfit = (202 - 195) * 100;
  const wheelStocks = [
    { ticker: "MSFT", label: "Microsoft", liquidity: 95, ivScore: 82, fundamentals: 92, price: 335, note: "Liquid, moderate IV, durable business." },
    { ticker: "BIOX", label: "Small biotech", liquidity: 38, ivScore: 22, fundamentals: 35, price: 18, note: "Binary-event risk and thin options." },
    { ticker: "MEGA", label: "High-priced leader", liquidity: 88, ivScore: 76, fundamentals: 90, price: 1180, note: "Quality name, but cash requirement is high." },
    { ticker: "MEME", label: "Meme runner", liquidity: 80, ivScore: 28, fundamentals: 30, price: 42, note: "Premium is high because crash risk is high." },
  ];
  const selectedWheelStock = wheelStocks.find((candidate) => candidate.ticker === wheelPick) ?? wheelStocks[0];
  const maData = [
    { price: 1, close: 184, ma50: 190, ma200: 188 },
    { price: 2, close: 181, ma50: 187, ma200: 188 },
    { price: 3, close: 178, ma50: 184, ma200: 187 },
    { price: 4, close: 180, ma50: 182, ma200: 187 },
    { price: 5, close: 183, ma50: 181, ma200: 186 },
    { price: 6, close: 187, ma50: 183, ma200: 186 },
    { price: 7, close: 191, ma50: 186, ma200: 186 },
    { price: 8, close: 196, ma50: 190, ma200: 187 },
    { price: 9, close: 199, ma50: 194, ma200: 188 },
    { price: 10, close: 202, ma50: 198, ma200: 189 },
    { price: 11, close: 199, ma50: 199, ma200: 190 },
    { price: 12, close: 194, ma50: 197, ma200: 191 },
    { price: 13, close: 188, ma50: 193, ma200: 191 },
    { price: 14, close: 182, ma50: 189, ma200: 191 },
    { price: 15, close: 176, ma50: 185, ma200: 190 },
    { price: 16, close: 171, ma50: 181, ma200: 189 },
  ];
  const maVisible = maData.slice(0, maIndex + 1);
  const maPoint = maVisible[maVisible.length - 1];
  const maPrevious = maVisible[maVisible.length - 2] ?? maPoint;
  const goldenCross = maPrevious.ma50 <= maPrevious.ma200 && maPoint.ma50 > maPoint.ma200;
  const deathCross = maPrevious.ma50 >= maPrevious.ma200 && maPoint.ma50 < maPoint.ma200;
  const maBullish = maPoint.close > maPoint.ma200;
  const trendPatterns = [
    { id: "bullish", label: "Pattern A", answer: "bullish", data: [176, 181, 179, 187, 184, 193, 190, 199] },
    { id: "bearish", label: "Pattern B", answer: "bearish", data: [205, 200, 202, 195, 198, 190, 193, 186] },
    { id: "sideways", label: "Pattern C", answer: "sideways", data: [190, 196, 188, 197, 189, 195, 187, 196] },
  ];
  const strategyMap: Record<string, string> = {
    bullish: "LEAPS Call or Covered Call",
    bearish: "LEAPS Put",
    sideways: "Covered Call + CSP (The Wheel)",
  };
  const rsiData = [42, 48, 55, 63, 72, 77, 68, 58, 46, 28, 34, 44, 56].map((rsi, index) => ({
    price: index + 1,
    close: 188 + index * 1.4 + Math.sin(index) * 5,
    rsi,
  }));
  const rsiPoint = rsiData[rsiIndex];
  const rsiZone = rsiPoint.rsi > 70 ? "Overbought" : rsiPoint.rsi < 30 ? "Oversold" : rsiPoint.rsi >= 40 && rsiPoint.rsi <= 60 ? "Neutral" : "Transition";
  const vixIv = vixValue / 100;
  const vixPremium = blackScholes("call", 195, 170, 540 / 365, 0.045, vixIv);
  const decisionComplete = decision.trend && decision.vix && decision.rsi;
  const bestDecision = decision.trend === "bullish" && decision.vix === "low" && decision.rsi === "neutral";

  return (
    <Card className="space-y-4 border-blue-400/20 bg-blue-500/5">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/15 text-blue-200"><FlaskConical size={18} /></span>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">Try It</div>
          <CardTitle>Mini Simulation</CardTitle>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="space-y-4">
          {sim === "stockPicker" ? (
            <div className="text-sm text-neutral-300">Pick the stock that best balances liquidity, IV, quality, and cash required.</div>
          ) : sim === "wheelSim" ? (
            <div className="space-y-2">
              {wheelSteps.map((step, index) => (
                  <button key={step.title} onClick={() => setWheelStep(index)} className={`focus-ring w-full rounded-md border px-3 py-2 text-left text-sm transition active:scale-95 ${wheelStep === index ? "border-blue-400/50 bg-blue-500/15 text-blue-100" : "border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10"}`}>
                  {index + 1}. {step.title}
                </button>
              ))}
            </div>
          ) : ["srLines", "maCrossover", "patternMatch", "rsiPanel", "vixSlider", "decisionTree"].includes(sim) ? (
            <div className="rounded-md border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100">Use the controls in the chart area to test the setup before choosing an options strategy.</div>
          ) : (
            <>
              <label className="block text-sm text-neutral-300">Stock price: ${stock}<input className="mt-2 w-full" type="range" min="90" max="320" value={stock} onChange={(e) => setStock(Number(e.target.value))} /></label>
              <label className="block text-sm text-neutral-300">Strike: ${sim === "coveredCall" ? incomeStrike : sim === "cspComparison" ? cspStrike : strike}<input className="mt-2 w-full" type="range" min={sim === "coveredCall" ? "180" : sim === "cspComparison" ? "170" : "90"} max={sim === "coveredCall" ? "230" : sim === "cspComparison" ? "210" : "280"} step="5" value={sim === "coveredCall" ? incomeStrike : sim === "cspComparison" ? cspStrike : strike} onChange={(e) => sim === "coveredCall" ? setCoveredCallStrike(Number(e.target.value)) : sim === "cspComparison" ? setPutSellStrike(Number(e.target.value)) : setStrike(Number(e.target.value))} /></label>
              {sim !== "coveredCall" && sim !== "cspComparison" && <label className="block text-sm text-neutral-300">DTE: {dte}<input className="mt-2 w-full" type="range" min="1" max="730" value={dte} onChange={(e) => setDte(Number(e.target.value))} /></label>}
              {sim !== "coveredCall" && sim !== "cspComparison" && <label className="block text-sm text-neutral-300">IV: {(iv * 100).toFixed(0)}%<input className="mt-2 w-full" type="range" min="10" max="90" value={iv * 100} onChange={(e) => setIv(Number(e.target.value) / 100)} /></label>}
            </>
          )}
        </div>
        <div className="space-y-4">
          {sim === "srLines" ? (
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-md" onClick={(event) => {
                const box = event.currentTarget.getBoundingClientRect();
                const y = ((event.clientY - box.top) / box.height) * 100;
                setSrLines((lines) => [...lines.slice(-2), Math.max(10, Math.min(90, y))]);
              }}>
                <TradingViewChart ticker="AAPL" />
                {srLines.map((line, index) => (
                  <div key={`${line}-${index}`} className="pointer-events-none absolute left-0 right-0 border-t-2 border-amber-300" style={{ top: `${line}%` }}>
                    <span className="ml-2 rounded bg-black/80 px-2 py-0.5 text-xs text-amber-200">{index === srLines.length - 1 ? "Support" : "Resistance"}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-300">Click the chart to place support and resistance lines. If price approaches support on a bullish stock, a call or CSP can both fit depending on whether you want upside exposure or a paid entry attempt.</p>
              <ChoiceGroup
                question="Price is approaching support. What do you do?"
                options={["Buy call", "Sell CSP", "Ignore"]}
                selected={srAnswer}
                onSelect={setSrAnswer}
                correct={["Buy call", "Sell CSP"]}
              />
            </div>
          ) : sim === "maCrossover" ? (
            <div className="space-y-4">
              <label className="block text-sm text-neutral-300">Time step: {maIndex + 1}<input className="mt-2 w-full" type="range" min="1" max={maData.length - 1} value={maIndex} onChange={(e) => setMaIndex(Number(e.target.value))} /></label>
              <TrendLineChart data={maVisible} lines={[["close", "#60a5fa"], ["ma50", "#f59e0b"], ["ma200", "#a78bfa"]]} />
              <div className={`rounded-md border p-4 ${maBullish ? "border-emerald-400/30 bg-emerald-500/10" : "border-red-400/30 bg-red-500/10"}`}>
                <div className="font-semibold text-white">{maBullish ? "Bullish zone: price is above the 200-day MA" : "Bearish zone: price is below the 200-day MA"}</div>
                <p className="mt-1 text-sm text-neutral-300">{goldenCross ? "Golden Cross detected. A deep ITM LEAPS Call fits the trend." : deathCross ? "Death Cross detected. A LEAPS Put fits the bearish trend." : "Move the slider to watch MA50 and MA200 cross."}</p>
              </div>
            </div>
          ) : sim === "patternMatch" ? (
            <div className="space-y-4">
              <div className="grid gap-3 lg:grid-cols-3">
                {trendPatterns.map((pattern) => (
                  <div key={pattern.id} className="rounded-md border border-white/10 bg-white/5 p-3">
                    <div className="mb-2 text-sm font-semibold text-white">{pattern.label}</div>
                    <TrendLineChart data={pattern.data.map((close, index) => ({ price: index + 1, close }))} lines={[["close", "#60a5fa"]]} height={170} />
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      {["bullish", "bearish", "sideways"].map((answer) => (
                        <button key={answer} onClick={() => setPatternAnswers((current) => ({ ...current, [pattern.id]: answer }))} className={`focus-ring rounded-md border px-2 py-1 text-xs capitalize transition active:scale-95 ${patternAnswers[pattern.id] === answer ? answer === pattern.answer ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100" : "border-red-400/50 bg-red-500/15 text-red-100" : "border-white/10 bg-black/20 text-neutral-300 hover:bg-white/10"}`}>{answer}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-md border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold text-white">Match strategy to trend</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["bullish", "bearish", "sideways"].map((trend) => <Button key={trend} onClick={() => setStrategyTrend(trend)} className={strategyTrend === trend ? "" : "bg-white/10 hover:bg-white/15"}>{trend}</Button>)}
                </div>
                <p className="mt-3 text-sm text-emerald-200">{strategyMap[strategyTrend]}</p>
              </div>
            </div>
          ) : sim === "rsiPanel" ? (
            <div className="space-y-4">
              <label className="block text-sm text-neutral-300">Scenario point: {rsiIndex + 1}<input className="mt-2 w-full" type="range" min="0" max={rsiData.length - 1} value={rsiIndex} onChange={(e) => setRsiIndex(Number(e.target.value))} /></label>
              <TrendLineChart data={rsiData.slice(0, rsiIndex + 1)} lines={[["close", "#60a5fa"]]} />
              <RsiChart data={rsiData.slice(0, rsiIndex + 1)} />
              <div className={`rounded-md p-3 text-sm ${rsiPoint.rsi > 70 ? "bg-red-500/15 text-red-100" : rsiPoint.rsi < 30 ? "bg-emerald-500/15 text-emerald-100" : "bg-yellow-500/15 text-yellow-100"}`}>RSI = {rsiPoint.rsi}. Zone: {rsiZone}.</div>
              <ChoiceGroup question="RSI = 75. What do you do?" options={["Buy call", "Wait for pullback", "Sell covered call"]} selected={rsiAnswer} onSelect={setRsiAnswer} correct={["Wait for pullback", "Sell covered call"]} />
            </div>
          ) : sim === "vixSlider" ? (
            <div className="space-y-4">
              <label className="block text-sm text-neutral-300">VIX: {vixValue}<input className="mt-2 w-full" type="range" min="10" max="40" value={vixValue} onChange={(e) => setVixValue(Number(e.target.value))} /></label>
              <div className="grid gap-3 sm:grid-cols-3">
                <Metric label="Implied volatility" value={`${(vixIv * 100).toFixed(0)}%`} />
                <Metric label="LEAPS call premium" value={preciseMoney(vixPremium)} />
                <Metric label="Contract cost" value={money(vixPremium * 100)} />
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={Array.from({ length: 31 }, (_, i) => {
                    const v = i + 10;
                    return { price: v, premium: blackScholes("call", 195, 170, 540 / 365, 0.045, v / 100) };
                  })}>
                    <CartesianGrid stroke="#2a2a2a" />
                    <XAxis dataKey="price" tick={{ fill: "#a3a3a3", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#a3a3a3", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 8 }} />
                    <ReferenceLine x={vixValue} stroke="#f59e0b" />
                    <Area type="monotone" dataKey="premium" stroke="#f59e0b" fill="#f59e0b33" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-neutral-300">{vixValue < 15 ? "Low VIX: options are cheaper, so buying LEAPS is more attractive." : vixValue > 30 ? "High VIX: options are expensive, so selling premium or waiting can be better than buying." : "Medium VIX: compare premium against your setup quality."}</p>
              <ChoiceGroup question="VIX = 35. Best strategy?" options={["Buy LEAPS", "Sell CSP", "Wait"]} selected={vixAnswer} onSelect={setVixAnswer} correct={["Sell CSP", "Wait"]} />
            </div>
          ) : sim === "decisionTree" ? (
            <div className="space-y-4">
              <div className="rounded-md border border-white/10 bg-white/5 p-4 text-sm text-neutral-300">AAPL: Price $195, 200-day MA $180, higher highs, RSI 55, VIX 14, support $180, resistance $210.</div>
              <DecisionStep title="1. What trend?" options={[["bullish", "Bullish up"], ["bearish", "Bearish down"], ["sideways", "Sideways range"]]} value={decision.trend} onSelect={(value) => setDecision((current) => ({ ...current, trend: value }))} />
              <DecisionStep title="2. VIX level?" options={[["low", "Low <15"], ["medium", "Medium 15-25"], ["high", "High >25"]]} value={decision.vix} onSelect={(value) => setDecision((current) => ({ ...current, vix: value }))} />
              <DecisionStep title="3. RSI?" options={[["oversold", "Oversold <30"], ["neutral", "Neutral 40-60"], ["overbought", "Overbought >70"]]} value={decision.rsi} onSelect={(value) => setDecision((current) => ({ ...current, rsi: value }))} />
              {decisionComplete && (
                <div className={`rounded-md border p-4 ${bestDecision ? "border-emerald-400/40 bg-emerald-500/15" : "border-yellow-400/40 bg-yellow-500/15"}`}>
                  <div className="font-semibold text-white">{bestDecision ? "Recommendation: LEAPS Call Deep ITM" : "Review the setup"}</div>
                  <p className="mt-2 text-sm text-neutral-200">{bestDecision ? "Trend is up, VIX is low, and RSI is neutral. Options are relatively cheap, the trend has confirmation, and momentum is not stretched." : "The AAPL facts point to bullish, low VIX, neutral RSI. A bearish or high-VIX answer would fight the evidence."}</p>
                  <p className="mt-2 text-sm text-yellow-100">What not to do: avoid chasing short-dated OTM calls or buying premium after VIX spikes, because time decay and IV crush can work against you.</p>
                </div>
              )}
            </div>
          ) : sim === "coveredCall" ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric label="Premium received" value={money(ccPremium * 100)} />
                <Metric label="Monthly yield" value={`${((ccPremium / 195) * 100).toFixed(2)}%`} />
                <Metric label="Annualized yield" value={`${(((ccPremium / 195) * 100) * 12).toFixed(1)}%`} />
                <Metric label="If assigned" value={money((incomeStrike - 195) * 100 + ccPremium * 100)} />
              </div>
              <div className="rounded-md border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold text-white">{ccAssigned ? "Assigned: shares are called away" : "Not assigned: keep shares and premium"}</div>
                <p className="mt-2 text-sm text-neutral-300">At expiration stock is ${stock} and the call strike is ${incomeStrike}. Estimated position P&L from the original $195 stock price is {money(ccProfit)}.</p>
                <p className="mt-2 text-sm text-yellow-200">If AAPL drops 20% to $156, the premium softens the move but the share position is still down about {money(ccDrop)}.</p>
              </div>
            </div>
          ) : sim === "cspComparison" ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric label="Premium received" value={money(cspPremium * 100)} />
                <Metric label="Effective cost" value={preciseMoney(effectiveCost)} />
                <Metric label="Monthly yield on cash" value={`${cspYield.toFixed(2)}%`} />
                <Metric label="Annualized yield" value={`${(cspYield * 12).toFixed(1)}%`} />
              </div>
              <div className="overflow-hidden rounded-md border border-white/10">
                <div className="grid grid-cols-3 bg-white/10 px-3 py-2 text-xs font-semibold uppercase text-neutral-400"><span>Approach</span><span>Now</span><span>If AAPL falls below strike</span></div>
                <div className="grid grid-cols-3 gap-2 border-t border-white/10 px-3 py-3 text-sm text-neutral-300"><span>Limit order ${cspStrike}</span><span>$0 income</span><span>Buy at ${cspStrike}</span></div>
                <div className="grid grid-cols-3 gap-2 border-t border-white/10 bg-blue-500/10 px-3 py-3 text-sm text-blue-100"><span>Sell CSP ${cspStrike}</span><span>Collect {money(cspPremium * 100)}</span><span>Buy at effective {preciseMoney(effectiveCost)}</span></div>
              </div>
              <p className="text-sm text-neutral-300">{cspAssigned ? `At $${stock}, assignment is likely: shares are put to you at $${cspStrike}.` : `At $${stock}, the put is out of the money: you keep premium and buy nothing.`}</p>
            </div>
          ) : sim === "wheelSim" ? (
            <div className="space-y-4">
              <div className="rounded-md border border-blue-400/30 bg-blue-500/10 p-4">
                <div className="text-sm text-blue-200">Step {wheelStep + 1}</div>
                <div className="mt-1 text-xl font-semibold text-white">{wheelSteps[wheelStep].title}</div>
                <p className="mt-2 text-sm text-neutral-300">{wheelSteps[wheelStep].detail}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Metric label="CSP premium" value="$250" />
                <Metric label="CC premium" value="$280" />
                <Metric label="Wheel profit" value={money(wheelProfit)} />
              </div>
              <div className="rounded-md bg-white/5 p-3 text-sm text-neutral-300">Buy-and-hold from $195 to $202 gains {money(buyHoldProfit)}. The Wheel example gains {money(wheelProfit)} because premium plus called-away stock profit are both counted.</div>
            </div>
          ) : sim === "stockPicker" ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {wheelStocks.map((candidate) => {
                  const score = Math.round((candidate.liquidity + candidate.ivScore + candidate.fundamentals) / 3);
                  return (
                    <button key={candidate.ticker} onClick={() => setWheelPick(candidate.ticker)} className={`focus-ring rounded-md border p-3 text-left transition active:scale-95 ${wheelPick === candidate.ticker ? "border-emerald-400/50 bg-emerald-500/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}>
                      <div className="flex items-center justify-between gap-2"><strong className="text-white">{candidate.ticker}</strong><span className="text-sm text-neutral-400">{money(candidate.price)}/share</span></div>
                      <div className="mt-1 text-sm text-neutral-300">{candidate.label}</div>
                      <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-neutral-400"><span>Liq {candidate.liquidity}</span><span>IV {candidate.ivScore}</span><span>Biz {candidate.fundamentals}</span></div>
                      <div className="mt-2 text-sm font-semibold text-blue-200">Score {score}</div>
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-neutral-300"><strong className="text-white">{selectedWheelStock.ticker}</strong>: {selectedWheelStock.note}</p>
            </div>
          ) : ["payoff", "breakeven", "max", "risk", "leapsStock"].includes(sim) ? (
            <PayoffDiagram data={chart} series={[{ key: "call", name: "Long Call", color: "#3b82f6" }, { key: "put", name: "Long Put", color: "#ef4444" }, { key: "stock", name: "100 Shares", color: "#22c55e" }]} />
          ) : sim === "thetaCurve" || sim === "theta" || sim === "shortDated" ? (
            <PayoffDiagram data={thetaCurve} series={[{ key: "theta", name: "Theta pressure", color: "#f59e0b" }]} />
          ) : sim === "choose" ? (
            <div className="grid gap-3">
              {challenge.slice(0, 4).map(({ quote, intrinsic, extrinsic }) => (
                <div key={quote.strike} className="rounded-md border border-white/10 p-3">
                  <div className="flex items-center justify-between gap-2"><strong>AAPL {quote.strike}C</strong><SafeScore quote={quote} stockPrice={stocks.AAPL.price} /></div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-neutral-400 sm:grid-cols-4">
                    <span>Delta {quote.delta.toFixed(2)}</span><span>Intrinsic {preciseMoney(intrinsic)}</span><span>Extrinsic {preciseMoney(extrinsic)}</span><span>OI {quote.openInterest}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Metric label="Call price" value={preciseMoney(call)} />
              <Metric label="Put price" value={preciseMoney(put)} />
              <Metric label="Intrinsic" value={preciseMoney(intrinsic)} />
              <Metric label="Extrinsic" value={preciseMoney(extrinsic)} />
              <Metric label="Delta" value={delta("call", stock, strike, T, 0.045, iv).toFixed(2)} />
              <Metric label="Theta/day" value={theta("call", stock, strike, T, 0.045, iv).toFixed(3)} />
              <Metric label="Vega" value={vega(stock, strike, T, 0.045, iv).toFixed(3)} />
              <Metric label="Contract cost" value={money(call * 100)} />
            </div>
          )}
          {(sim === "deepItm" || sim === "leaps") && <p className="text-sm text-blue-200">As the strike moves deeper ITM, intrinsic value dominates, delta approaches 1.0, and extrinsic value becomes a smaller share of the price.</p>}
          {sim === "ivCrush" && <p className="text-sm text-yellow-200">Try dropping IV after lifting the stock price: the option can gain less than expected because volatility premium disappears.</p>}
        </div>
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-md border border-white/10 bg-white/5 p-3"><div className="text-xs text-neutral-500">{label}</div><div className="mt-1 text-lg font-semibold text-white">{value}</div></div>;
}

function TrendLineChart({ data, lines, height = 260 }: { data: Record<string, number>[]; lines: [string, string][]; height?: number }) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 18, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#2a2a2a" />
          <XAxis dataKey="price" tick={{ fill: "#a3a3a3", fontSize: 12 }} />
          <YAxis tick={{ fill: "#a3a3a3", fontSize: 12 }} domain={["dataMin - 5", "dataMax + 5"]} />
          <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 8 }} />
          {lines.map(([key, color]) => <Line key={key} type="monotone" dataKey={key} stroke={color} dot={false} strokeWidth={2} />)}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function RsiChart({ data }: { data: Record<string, number>[] }) {
  return (
    <div className="h-[170px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 18, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#2a2a2a" />
          <XAxis dataKey="price" tick={{ fill: "#a3a3a3", fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fill: "#a3a3a3", fontSize: 12 }} />
          <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 8 }} />
          <ReferenceLine y={70} stroke="#ef4444" />
          <ReferenceLine y={30} stroke="#22c55e" />
          <ReferenceLine y={50} stroke="#eab308" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="rsi" stroke="#eab308" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChoiceGroup({ question, options, selected, onSelect, correct }: { question: string; options: string[]; selected: string; onSelect: (value: string) => void; correct: string[] }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-white">{question}</div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const picked = selected === option;
          const good = picked && correct.includes(option);
          const bad = picked && !correct.includes(option);
          return <button key={option} onClick={() => onSelect(option)} className={`focus-ring rounded-md border px-3 py-2 text-left text-sm transition active:scale-95 ${good ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100" : bad ? "border-red-400/50 bg-red-500/15 text-red-100" : "border-white/10 bg-black/20 text-neutral-300 hover:bg-white/10"}`}>{option}</button>;
        })}
      </div>
      {selected && <p className="mt-3 text-sm text-neutral-300">{correct.includes(selected) ? "Correct. The setup can support that choice." : "Not the best read. Let the signal and strategy match before acting."}</p>}
    </div>
  );
}

function DecisionStep({ title, options, value, onSelect }: { title: string; options: [string, string][]; value: string; onSelect: (value: string) => void }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/5 p-4">
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(([key, label]) => <Button key={key} onClick={() => onSelect(key)} className={value === key ? "" : "bg-white/10 hover:bg-white/15"}>{label}</Button>)}
      </div>
    </div>
  );
}

export default function LessonPage() {
  const params = useParams<{ levelId: string; lessonId: string }>();
  const level = levels.find((l) => l.id === Number(params.levelId));
  const lesson = level?.lessons.find((l) => l.id === params.lessonId);
  const completeLesson = useAcademyStore((s) => s.completeLesson);
  const completed = useAcademyStore((s) => s.completedLessons.includes(params.lessonId));
  const [collected, setCollected] = useState<string[]>([]);
  const paragraphs = useMemo(() => lesson?.body.split(". ").filter(Boolean) ?? [], [lesson]);
  if (!level || !lesson) notFound();
  const isBonus = level.id === 10;

  return (
    <div className="space-y-6">
      <GlossaryBadge terms={collected} />
      <div>
        <Link href={`/learn/${level.id}`} className={isBonus ? "text-sm font-semibold text-amber-300" : "text-sm text-blue-300"}>{isBonus ? "Bonus" : `Level ${level.id}`}</Link>
        <div className="mt-3 inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">{isBonus ? "Bonus" : `L${level.id}`} · Lesson {level.lessons.findIndex((l) => l.id === lesson.id) + 1}</div>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">{lesson.title}</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-400">{lesson.analogy}</p>
      </div>
      <Card className="space-y-4 text-neutral-300">
        {paragraphs.map((p) => <p key={p} className="leading-7">{p}.</p>)}
        <div className="flex flex-wrap gap-2 pt-2">
          {lesson.terms.map((term) => <TermTooltip key={term} term={term}>{term}</TermTooltip>)}
        </div>
      </Card>
      <MiniSimulation sim={lesson.sim} />
      <div className="sticky bottom-16 z-20 -mx-4 flex flex-col gap-3 border-t border-white/10 bg-[#0a0a0a]/92 p-4 backdrop-blur sm:static sm:mx-0 sm:flex-row sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-0">
        <Button
          onClick={() => {
            completeLesson(lesson.id, lesson.terms);
            setCollected(lesson.terms);
          }}
          className={completed ? "w-full bg-emerald-600 hover:bg-emerald-500 sm:w-auto" : "w-full sm:w-auto"}
        >
          <CheckCircle2 size={18} /> {completed ? "Completed" : "Mark Complete"}
        </Button>
        <Link href={`/quiz/${level.quizId}`}><Button className="w-full bg-white/10 hover:bg-white/15 sm:w-auto">{isBonus ? "Bonus Quiz" : "Level Quiz"}</Button></Link>
      </div>
    </div>
  );
}
