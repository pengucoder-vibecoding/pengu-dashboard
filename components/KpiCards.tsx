import { kpis } from "@/lib/data";
import { fmt } from "@/lib/format";

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      {kpis.map((k) => {
        const up = k.change >= 0;
        return (
          <div key={k.label} className="rounded-xl border border-border bg-surface p-5">
            <div className="text-sm text-muted">{k.label}</div>
            <div className="mt-2 text-2xl font-bold">{fmt[k.format](k.value)}</div>
            <div className={`mt-1 text-sm ${up ? "text-up" : "text-down"}`}>
              <span aria-hidden="true">{up ? "▲" : "▼"} </span>
              <span className="sr-only">{up ? "Up" : "Down"} </span>
              {Math.abs(k.change)}% vs last month
            </div>
          </div>
        );
      })}
    </div>
  );
}
