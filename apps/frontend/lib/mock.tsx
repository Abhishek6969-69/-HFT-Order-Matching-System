export type Side = "buy" | "sell";
export type OBRow = { price: number; size: number };
export type Trade = { price: number; size: number; side: Side; ts: number };

export function mockOrderBook() {
  const bids: OBRow[] = Array.from({ length: 10 }, (_, i) => ({
    price: 100 - i * 0.5,
    size: +(Math.random() * 5 + 1).toFixed(3)
  }));
  const asks: OBRow[] = Array.from({ length: 10 }, (_, i) => ({
    price: 100 + i * 0.5,
    size: +(Math.random() * 5 + 1).toFixed(3)
  }));
  return { bids, asks };
}

export function mockTrades(n = 12): Trade[] {
  return Array.from({ length: n }, () => ({
    price: +(100 + (Math.random() - 0.5) * 2).toFixed(2),
    size: +(Math.random() * 3 + 0.01).toFixed(3),
    side: Math.random() > 0.5 ? "buy" : "sell",
    ts: Date.now() - Math.floor(Math.random() * 60_000)
  }));
}
