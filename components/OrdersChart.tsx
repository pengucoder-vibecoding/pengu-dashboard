import { ordersByWeekday } from "@/lib/data";
import { fmt } from "@/lib/format";

export function OrdersChart() {
  const max = Math.max(...ordersByWeekday.map((d) => d.value));
  return (
    <figure className="min-w-0 rounded-xl border border-border bg-surface p-5">
      <figcaption className="font-semibold">Orders by weekday</figcaption>
      <ul className="mt-4 flex h-48 items-end gap-2">
        {ordersByWeekday.map((d) => (
          <li key={d.day} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <div
              aria-hidden="true"
              className="w-full rounded-t bg-accent"
              style={{ height: `${(d.value / max) * 80}%` }}
            />
            <span className="text-xs text-muted">
              {d.day}
              <span className="sr-only">: {fmt.number(d.value)} orders</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
