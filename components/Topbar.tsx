export function Topbar() {
  return (
    <header className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
      <h1 className="text-xl font-bold">Overview</h1>
      <form role="search" className="flex items-center gap-4">
        <label htmlFor="q" className="sr-only">Search</label>
        <input
          id="q"
          name="q"
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm placeholder:text-muted sm:w-72"
        />
        <span aria-hidden="true" className="h-9 w-9 shrink-0 rounded-full bg-brand" />
      </form>
    </header>
  );
}
