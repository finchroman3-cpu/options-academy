import { blackScholes, delta, gamma, theta, vega, type OptionType } from "./blackScholes";

export type Ticker = "AAPL" | "SPY" | "TSLA";
export type OptionQuote = {
  type: OptionType;
  strike: number;
  expiration: string;
  dte: number;
  bid: number;
  ask: number;
  mid: number;
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  iv: number;
  volume: number;
  openInterest: number;
};

export const stocks: Record<Ticker, { name: string; price: number; iv: number; strikes: number[] }> = {
  AAPL: { name: "Apple", price: 195, iv: 0.28, strikes: [130, 145, 160, 170, 180, 185, 190, 195, 200, 205, 210, 220, 230, 245, 260] },
  SPY: { name: "S&P 500 ETF", price: 480, iv: 0.18, strikes: [330, 360, 390, 420, 440, 460, 470, 480, 490, 500, 520, 540, 570, 600, 640] },
  TSLA: { name: "Tesla", price: 250, iv: 0.55, strikes: [120, 150, 175, 200, 220, 235, 245, 250, 260, 275, 300, 325, 350, 400, 450] },
};

const expirations = [
  { dte: 30, expiration: "2026-09-16" },
  { dte: 90, expiration: "2026-11-15" },
  { dte: 365, expiration: "2027-08-17" },
];

export function buildOptionChain(ticker: Ticker, stockPrice = stocks[ticker].price): OptionQuote[] {
  const spec = stocks[ticker];
  return expirations.flatMap((exp) =>
    spec.strikes.flatMap((strike, index) => {
      const T = exp.dte / 365;
      const skew = Math.max(0.85, 1 + (strike - stockPrice) / stockPrice * 0.4);
      const iv = spec.iv * skew + (exp.dte === 365 ? 0.03 : 0);
      return (["call", "put"] as OptionType[]).map((type) => {
        const mid = blackScholes(type, stockPrice, strike, T, 0.045, iv);
        const width = Math.max(0.08, mid * (exp.dte === 365 ? 0.045 : 0.03));
        return {
          type,
          strike,
          expiration: exp.expiration,
          dte: exp.dte,
          bid: Math.max(0.01, mid - width / 2),
          ask: mid + width / 2,
          mid,
          delta: delta(type, stockPrice, strike, T, 0.045, iv),
          gamma: gamma(stockPrice, strike, T, 0.045, iv),
          theta: theta(type, stockPrice, strike, T, 0.045, iv),
          vega: vega(stockPrice, strike, T, 0.045, iv),
          iv,
          volume: Math.max(12, Math.round(900 - Math.abs(index - 7) * 70 + exp.dte / 2)),
          openInterest: Math.max(150, Math.round(4500 - Math.abs(index - 7) * 260 + exp.dte * 5)),
        };
      });
    }),
  );
}

export const optionChains: Record<Ticker, OptionQuote[]> = {
  AAPL: buildOptionChain("AAPL"),
  SPY: buildOptionChain("SPY"),
  TSLA: buildOptionChain("TSLA"),
};

export const historicalPaths: Record<string, { ticker: Ticker; title: string; description: string; prices: number[]; ivPath: number[] }> = {
  covid: {
    ticker: "AAPL",
    title: "COVID Crash",
    description: "AAPL March 2020 style shock: stock drops about 30% in two weeks.",
    prices: [195, 190, 186, 181, 176, 169, 162, 154, 148, 142, 138, 135, 132, 136, 140],
    ivPath: [0.3, 0.34, 0.38, 0.43, 0.5, 0.58, 0.66, 0.72, 0.76, 0.8, 0.77, 0.72, 0.68, 0.61, 0.55],
  },
  earnings: {
    ticker: "TSLA",
    title: "Earnings Pop",
    description: "TSLA jumps overnight, then implied volatility collapses.",
    prices: [250, 253, 256, 287, 292, 289, 295, 301],
    ivPath: [0.72, 0.76, 0.82, 0.48, 0.45, 0.44, 0.43, 0.42],
  },
  grind: {
    ticker: "SPY",
    title: "Slow Grind",
    description: "SPY stays mostly flat for 30 days while theta eats premium.",
    prices: [480, 481, 479, 480, 482, 481, 480, 479, 480, 481, 482, 480, 479, 478, 480, 481, 480, 479, 481, 482, 481, 480, 479, 480, 481, 480, 479, 478, 480, 481, 480],
    ivPath: Array.from({ length: 31 }, (_, i) => 0.2 - i * 0.0015),
  },
};

export function nearestLeaps(ticker: Ticker) {
  return optionChains[ticker].filter((q) => q.type === "call" && q.dte >= 365);
}
