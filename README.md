# Pengu Dashboard

Open-source admin dashboard template built with **Next.js 16 + Tailwind CSS 4**, plus the exact prompts used to generate it.

![Preview: desktop and phone](docs/preview.jpg)

- KPI cards, a 12-month revenue line chart, an orders-by-weekday bar chart, a recent-orders table
- No chart library: charts are plain SVG and divs, so there are no extra dependencies
- All example data in `lib/data.ts`, number formatting in `lib/format.ts`
- Colors and fonts in one `@theme` block in `app/globals.css`
- Fits a 375 px phone, 0 axe-core violations, chart values readable by screen readers
- `prompts/`: every prompt, what the AI returned, what broke, how it was fixed

## Run it

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/pengucoder-vibecoding/pengu-dashboard.git
cd pengu-dashboard
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

1. Replace the example data in `lib/data.ts` (or fetch from your API in `app/page.tsx`).
2. Change colors in the `@theme` block of `app/globals.css`.
3. Change locale and currency in `lib/format.ts`.

## How it was built

Read [`prompts/`](prompts/README.md): plan → v1 → review with 4 checks → v2.
v1 looked done on a laptop but was 834 px wide on a phone and had 24 contrast failures. v2 fixes both.

| v1 on a 375 px phone (as generated) | v2 after one review prompt |
|---|---|
| ![v1](docs/v1-mobile.jpg) | ![v2](docs/v2-mobile.jpg) |

## License

MIT. Use it for personal and client projects. Template by Pengu Coder.
