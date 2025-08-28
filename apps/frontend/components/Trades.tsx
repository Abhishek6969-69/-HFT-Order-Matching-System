"use client";
import { useEffect, useState } from "react";
import { mockTrades, type Trade } from "@/lib/mock";

export default function Trades() {
  const [trades, setTrades] = useState<Trade[]>([]);

  useEffect(() => {
    setTrades(mockTrades());
    const id = setInterval(() => setTrades(mockTrades()), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-black/5 dark:bg-white/10">
          <tr>
            <th className="px-3 py-2 text-left">Time</th>
            <th className="px-3 py-2 text-left">Price</th>
            <th className="px-3 py-2 text-left">Size</th>
            <th className="px-3 py-2 text-left">Side</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr key={i} className="odd:bg-black/2 dark:odd:bg-white/5">
              <td className="px-3 py-1 tabular-nums">
                {new Date(t.ts).toLocaleTimeString()}
              </td>
              <td className="px-3 py-1 tabular-nums">{t.price.toFixed(2)}</td>
              <td className="px-3 py-1 tabular-nums">{t.size.toFixed(3)}</td>
              <td
                className={`px-3 py-1 capitalize ${
                  t.side === "buy" ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {t.side}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
