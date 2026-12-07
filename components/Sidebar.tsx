import { navLinks } from "@/lib/data";

// Desktop: vertical sidebar. Mobile: horizontal scrollable nav. No JavaScript needed.
export function Sidebar() {
  return (
    <aside className="border-b border-border bg-surface md:w-64 md:shrink-0 md:border-r md:border-b-0 md:p-6">
      <div className="px-4 pt-4 text-lg font-bold text-brand-text md:p-0">Pengu Shop</div>
      <nav aria-label="Main" className="flex gap-1 overflow-x-auto px-4 py-3 md:mt-8 md:block md:space-y-1 md:p-0">
        {navLinks.map((l, i) => (
          <a
            key={l}
            href="#"
            aria-current={i === 0 ? "page" : undefined}
            className={`block shrink-0 rounded-lg px-3 py-2 text-sm ${i === 0 ? "bg-brand font-semibold text-bg" : "text-muted hover:text-text"}`}
          >
            {l}
          </a>
        ))}
      </nav>
    </aside>
  );
}
