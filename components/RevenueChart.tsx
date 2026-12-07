import { revenueByMonth } from "@/lib/data";
import { fmt } from "@/lib/format";

export function RevenueChart() {
  const w = 600, h = 220, pad = 30;
  const max = Math.max(...revenueByMonth.map((d) => d.value));
  const pts = revenueByMonth.map((d, i) => {
    const x = pad + (i * (w - pad * 2)) / (revenueByMonth.length - 1);
    const y = h - pad - (d.value / max) * (h - pad * 2);
    return [x, y];
  });
  const first = revenueByMonth[0], last = revenueByMonth[revenueByMonth.length - 1];
  const summary = `Revenue by month, from ${fmt.currency(first.value)} in ${first.month} to ${fmt.currency(last.value)} in ${last.month}.`;
  return (
    <figure className="min-w-0 rounded-xl border border-border bg-surface p-5">
      <figcaption className="font-semibold">Revenue</figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={summary} className="mt-4 w-full text-brand">
        <polyline fill="none" stroke="currentColor" strokeWidth="3" points={pts.map((p) => p.join(",")).join(" ")} />
        {revenueByMonth.map((d, i) => (
          <text key={d.month} x={pts[i][0]} y={h - 6} textAnchor="middle" fontSize="13" className="fill-muted">
            {i % 2 === 0 ? d.month : ""}
          </text>
        ))}
      </svg>
      {/* Same data as text for screen readers */}
      <ul className="sr-only">
        {revenueByMonth.map((d) => <li key={d.month}>{d.month}: {fmt.currency(d.value)}</li>)}
      </ul>
    </figure>
  );
}
