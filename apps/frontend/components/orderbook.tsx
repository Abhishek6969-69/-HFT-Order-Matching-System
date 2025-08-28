"use client";
import { useEffect, useState } from "react";
import { mockOrderBook, type OBRow } from "@/lib/mock";

export default function OrderBook() {
  const [bids, setBids] = useState<OBRow[]>([]);
  const [asks, setAsks] = useState<OBRow[]>([]);

  useEffect(() => {
    const tick = () => {
      const { bids, asks } = mockOrderBook();
      setBids(bids);
      setAsks(asks);
    };
    tick();
    const id = setInterval(tick, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <div className="mb-1 font-medium">Bids</div>
        <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden">
          <table className="w-full">
            <thead className="bg-black/5 dark:bg-white/10">
              <tr>
                <th className="px-3 py-2 text-left">Price</th>
                <th className="px-3 py-2 text-left">Size</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((r, i) => (
                <tr key={i} className="odd:bg-black/2 dark:odd:bg-white/5">
                  <td className="px-3 py-1 tabular-nums text-emerald-600">
                    {r.price.toFixed(2)}
                  </td>
                  <td className="px-3 py-1 tabular-nums">
                    {r.size.toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div className="mb-1 font-medium">Asks</div>
        <div className="rounded-xl border border-black/10 dark:border-white/10 overflow-hidden">
          <table className="w-full">
            <thead className="bg-black/5 dark:bg-white/10">
              <tr>
                <th className="px-3 py-2 text-left">Price</th>
                <th className="px-3 py-2 text-left">Size</th>
              </tr>
            </thead>
            <tbody>
              {asks.map((r, i) => (
                <tr key={i} className="odd:bg-black/2 dark:odd:bg-white/5">
                  <td className="px-3 py-1 tabular-nums text-red-600">
                    {r.price.toFixed(2)}
                  </td>
                  <td className="px-3 py-1 tabular-nums">
                    {r.size.toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
