# 03 · Review v1, then fix with one prompt

## Checks (run on v1)

| # | Check | How | v1 result |
|---|---|---|---|
| 1 | Hard-coded colors | search for hex codes in `components/` and `app/*.tsx` | **2** (stroke and label color inside the SVG chart) |
| 2 | Phone layout | Playwright at 375 px, measure `document.documentElement.scrollWidth` | page was **834 px wide** (459 px of sideways scroll); sidebar fixed at 256 px; KPI cards stayed **4 columns**; bar chart spilled out of its card |
| 3 | Accessibility | axe-core 4.14.1 (wcag2a, wcag2aa, best-practice) | **24 elements** failed `color-contrast` (serious) |
| 4 | Charts for screen readers | inspect the SVG and bar chart | SVG had no role or label; **0 of 19** data points available as text |

axe-core and Playwright were run from a separate folder, not added to this project.

## Prompt

```text
Review results for v1:
1. At 375 px the page is 834 px wide. Make it fit the screen: sidebar becomes a horizontal nav on mobile,
   KPI cards 1 column on mobile / 2 on tablet / 4 on desktop, charts stack, and the orders table scrolls
   inside its card instead of widening the page.
2. axe-core reports 24 color-contrast failures. Fix them in the @theme tokens, not in individual components.
3. The SVG chart uses 2 hard-coded hex colors. Use currentColor and token classes.
4. Charts are invisible to screen readers. Give the SVG role="img" and a summary label, and expose every
   value as visually hidden text.
5. Format numbers in one place (Intl.NumberFormat) instead of pre-formatted strings in the data.
6. Add a visible focus style for keyboard users, defined once.
Keep the diff minimal. Run build, lint and report.
```

## Result

10 files changed, +131 / -83 lines.
- Sidebar: `md:` breakpoint; on phones it becomes a scrollable row of links. No JavaScript added.
- Grids: KPI `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`, charts `grid-cols-1 lg:grid-cols-3`.
- Table wrapped in an `overflow-x-auto` region with a label.
- Tokens: `--color-muted` `#6b7099` → `#a9adcf`, `--color-down` `#ef4444` → `#fb7185`,
  new `--color-brand-text` for brand-colored text on dark cards. Badge backgrounds at 15% opacity.
- Charts: `<figure>` + `<figcaption>`, SVG `role="img"` with a summary, values listed in `sr-only` text.
- `lib/format.ts`: currency, number and percent formatting in one place.

The first fix round still left 3 contrast failures (logo, red KPI delta, red badge). A second, smaller
token change fixed them.

## After (v2)

| Check | v1 | v2 |
|---|---|---|
| Hex codes in components | 2 | 0 |
| Page width on a 375 px phone | 834 px | 375 px |
| KPI columns on a phone | 4 | 1 |
| axe-core violations | 1 rule, 24 elements | 0 |
| Chart data available as text | 0 of 19 | 19 of 19 |
| `npm run build` / `npm run lint` | pass | pass |
