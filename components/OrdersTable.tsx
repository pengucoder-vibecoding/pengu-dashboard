import { recentOrders, type OrderStatus } from "@/lib/data";
import { fmt } from "@/lib/format";

const badge: Record<OrderStatus, string> = {
  Paid: "bg-up/15 text-up",
  Pending: "bg-accent/15 text-accent",
  Refunded: "bg-down/15 text-down",
};

export function OrdersTable() {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h2 id="orders-title" className="font-semibold">Recent orders</h2>
      {/* Scrolls inside its card on small screens instead of widening the page */}
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="orders-title">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="text-left text-muted">
            <tr>
              <th scope="col" className="pb-3">Order</th>
              <th scope="col" className="pb-3">Customer</th>
              <th scope="col" className="pb-3">Date</th>
              <th scope="col" className="pb-3 text-right">Amount</th>
              <th scope="col" className="pb-3 pl-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o.id} className="border-t border-border">
                <td className="py-3">{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.date}</td>
                <td className="text-right tabular-nums">{fmt.currency(o.amount)}</td>
                <td className="pl-4">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${badge[o.status]}`}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
