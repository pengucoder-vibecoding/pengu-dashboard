# 01 · Plan (no code)

## Prompt

```text
ROLE: You are a front-end developer using Next.js (App Router) + Tailwind CSS.
CONTEXT: Admin dashboard for a small online shop (placeholder name "Pengu Shop"). Example data only.
CONTENT: sidebar with 5 links, top bar with search, 4 KPI cards (revenue, orders, customers, conversion)
with % change vs last month, a 12-month revenue line chart, an orders-by-weekday bar chart,
a table of 8 recent orders (id, customer, date, amount, status).
CONSTRAINTS: Colors and fonts defined in one place only. No chart library: draw charts with SVG or plain divs.
Do not add any dependency without asking me first.
OUTPUT: 1) the folder tree, 2) the component list, 3) everything you are assuming. Do NOT write code yet.
```

## Result

```text
app/
  layout.tsx, page.tsx, globals.css (@theme tokens)
components/
  Sidebar.tsx, Topbar.tsx, KpiCards.tsx, RevenueChart.tsx (SVG), OrdersChart.tsx (divs), OrdersTable.tsx
lib/
  data.ts            all example data in one file
```

Assumptions listed: dark theme only; USD; static example data (no API); charts are display-only (no tooltips);
navigation links are placeholders.

## Fixes

Approved as is. Note for later: this prompt says nothing about phones or accessibility.
Last week's landing-page prompt said "mobile first". This one did not, on purpose, to see what the AI does by default.
