"use client";
import { useState } from "react";

export default function OrderForm() {
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [type, setType] = useState<"market" | "limit">("limit");
  const [price, setPrice] = useState("100.00");
  const [qty, setQty] = useState("1.0");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      userId: "demo",
      symbol: "BTCUSDT",
      side, type,
      quantity: parseFloat(qty),
      price: type === "limit" ? parseFloat(price) : undefined
    };
    alert(`Submitting order:\n${JSON.stringify(payload, null, 2)}`);
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button type="button"
          onClick={() => setSide("buy")}
          className={`rounded-xl px-3 py-2 border ${side==="buy"?"border-emerald-500 bg-emerald-500/10":"border-black/10 dark:border-white/10"}`}>
          Buy
        </button>
        <button type="button"
          onClick={() => setSide("sell")}
          className={`rounded-xl px-3 py-2 border ${side==="sell"?"border-red-500 bg-red-500/10":"border-black/10 dark:border-white/10"}`}>
          Sell
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center gap-2">
          <input type="radio" name="type" checked={type==="market"} onChange={() => setType("market")} />
          <span>Market</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="type" checked={type==="limit"} onChange={() => setType("limit")} />
          <span>Limit</span>
        </label>
      </div>

      {type === "limit" && (
        <div>
          <label className="text-sm opacity-70">Price</label>
          <input value={price} onChange={(e)=>setPrice(e.target.value)}
                 className="mt-1 w-full rounded-xl border px-3 py-2 bg-transparent border-black/10 dark:border-white/10" />
        </div>
      )}

      <div>
        <label className="text-sm opacity-70">Quantity</label>
        <input value={qty} onChange={(e)=>setQty(e.target.value)}
               className="mt-1 w-full rounded-xl border px-3 py-2 bg-transparent border-black/10 dark:border-white/10" />
      </div>

      <button type="submit"
        className={`w-full rounded-2xl px-4 py-2 text-white ${side==="buy"?"bg-emerald-600":"bg-red-600"}`}>
        {side === "buy" ? "Place Buy" : "Place Sell"}
      </button>
    </form>
  );
}
