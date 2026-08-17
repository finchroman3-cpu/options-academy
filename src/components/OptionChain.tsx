"use client";

import type { OptionQuote } from "@/lib/mockData";
import { preciseMoney } from "@/lib/utils";

export function OptionChain({ quotes, onSelect, selectedKey }: { quotes: OptionQuote[]; onSelect?: (quote: OptionQuote) => void; selectedKey?: string }) {
  return (
    <div className="overflow-x-auto rounded-md border border-white/10">
      <table className="w-full min-w-[760px] border-collapse text-sm">
        <thead className="bg-white/5 text-left text-neutral-300">
          <tr>
            {["Type", "DTE", "Strike", "Bid", "Ask", "Delta", "Theta", "IV", "Vol", "OI"].map((h) => (
              <th key={h} className={`px-3 py-2 font-medium ${h === "Type" ? "sticky left-0 z-10 bg-neutral-900" : h === "Strike" ? "sticky left-[70px] z-10 bg-neutral-900" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {quotes.map((q) => {
            const key = `${q.type}-${q.dte}-${q.strike}`;
            return (
              <tr
                key={key}
                onClick={() => onSelect?.(q)}
                className={`border-t border-white/5 ${onSelect ? "cursor-pointer hover:bg-white/5" : ""} ${selectedKey === key ? "bg-blue-500/15" : ""}`}
              >
                <td className="sticky left-0 z-10 bg-neutral-950 px-3 py-2 capitalize text-white">{q.type}</td>
                <td className="px-3 py-2">{q.dte}</td>
                <td className="sticky left-[70px] z-10 bg-neutral-950 px-3 py-2 font-semibold text-white">{q.strike}</td>
                <td className="px-3 py-2">{preciseMoney(q.bid)}</td>
                <td className="px-3 py-2">{preciseMoney(q.ask)}</td>
                <td className="px-3 py-2">{q.delta.toFixed(2)}</td>
                <td className="px-3 py-2 text-red-300">{q.theta.toFixed(3)}</td>
                <td className="px-3 py-2">{(q.iv * 100).toFixed(0)}%</td>
                <td className="px-3 py-2">{q.volume}</td>
                <td className="px-3 py-2">{q.openInterest}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
