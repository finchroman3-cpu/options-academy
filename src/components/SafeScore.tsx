import type { OptionQuote } from "@/lib/mockData";

export function safetyScore(quote: OptionQuote, stockPrice: number) {
  const intrinsic = Math.max(stockPrice - quote.strike, 0);
  const extrinsicRatio = quote.mid > 0 ? Math.max(0, quote.mid - intrinsic) / quote.mid : 1;
  return Math.round(Math.max(0, Math.min(100, quote.delta * 70 + (1 - extrinsicRatio) * 20 + Math.min(quote.openInterest / 5000, 1) * 10)));
}

export function SafeScore({ quote, stockPrice }: { quote: OptionQuote; stockPrice: number }) {
  const score = safetyScore(quote, stockPrice);
  const color = score >= 80 ? "from-emerald-400 to-green-600 text-white" : score >= 60 ? "from-yellow-300 to-amber-600 text-black" : "from-red-400 to-rose-700 text-white";
  return <span className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r px-3 py-1.5 text-sm font-bold shadow-lg shadow-black/30 ${color}`}>{score}/100 safety</span>;
}
