import OrderBook from "@/components/orderbook";
import Trades from "@/components/Trades";
import OrderForm from "@/components/orderform";

export default function Page() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="lg:col-span-2 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl p-4 bg-white dark:bg-neutral-900 shadow">
          <h2 className="text-lg font-semibold mb-2">Order Book</h2>
          <OrderBook />
        </div>
        <div className="rounded-2xl p-4 bg-white dark:bg-neutral-900 shadow">
          <h2 className="text-lg font-semibold mb-2">Recent Trades</h2>
          <Trades />
        </div>
      </section>
      <aside className="rounded-2xl p-4 bg-white dark:bg-neutral-900 shadow">
        <h2 className="text-lg font-semibold mb-2">Place Order</h2>
        <OrderForm />
      </aside>
    </div>
  );
}
