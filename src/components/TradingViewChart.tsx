"use client";

import { useEffect, useRef } from "react";
import type { Ticker } from "@/lib/mockData";

export function TradingViewChart({ ticker }: { ticker: Ticker }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: `NASDAQ:${ticker}`,
      width: "100%",
      height: 220,
      locale: "en",
      dateRange: "12M",
      colorTheme: "dark",
      trendLineColor: "rgba(59, 130, 246, 1)",
      underLineColor: "rgba(59, 130, 246, 0.18)",
      isTransparent: true,
      autosize: true,
    });
    const holder = document.createElement("div");
    holder.className = "tradingview-widget-container__widget";
    ref.current.append(holder, script);
  }, [ticker]);

  return <div ref={ref} className="min-h-[220px] overflow-hidden rounded-md border border-white/10 bg-black/30" />;
}
