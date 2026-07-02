# Insight Visualizer

A Next.js dashboard for exploring insight records by sector, region, topic,
country, PESTLE category, source and year — with six interactive charts.

## What's included

- **12 filters** — Keyword search, End Year, Start Year, Published Year,
  Added Year, Topic, Sector, Region, Country, PESTLE, Source, Impact
  (all combine together, "All" = no filter)
- **Six charts** (Chart.js via react-chartjs-2):
  1. Intensity by Sector (Top 10)
  2. Average Likelihood Timeline
  3. Topic Distribution
  4. Relevance by Region
  5. Top 10 Countries
  6. Likelihood vs Relevance Scatter
- **Sample dataset** — `data/insights.json` (400 generated records across 15
  sectors, 65 topics, 10 regions, 50 countries, 15 sources) so the app works
  immediately with zero setup. Swap this for real data at any time (see below).
- Dev-mode indicator badge disabled (`devIndicators: false` in
  `next.config.mjs`)
- No `styled-jsx` — all styling lives in `app/globals.css` as plain classes,
  which avoids the client/server hydration mismatch styled-jsx can trigger
  under Turbopack

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How data flows

```
data/insights.json
      │
      ▼
lib/data.js            loads + filters records
      │
      ▼
app/api/insights        GET /api/insights?sector=...&region=...
app/api/filters          GET /api/filters   (dropdown option lists)
      │
      ▼
app/page.js              fetches both, computes chart aggregates client-side
      │
      ▼
app/components/charts/*  renders each Chart.js chart
```

## Switching to a real MongoDB database

Right now `lib/data.js` reads the local JSON file. To use MongoDB (the
`mongoose` dependency is already in `package.json`):

1. Add a `.env.local` with `MONGODB_URI=your-connection-string`
2. Create `lib/mongodb.js` with a cached mongoose connection
3. Define a schema matching the fields in `data/insights.json`
   (`sector`, `topic`, `region`, `country`, `pestle`, `source`,
   `intensity`, `likelihood`, `relevance`, `start_year`, `end_year`, `published`)
4. Replace `loadInsights()` / `filterInsights()` in `lib/data.js` with a
   `Model.find(filterQuery)` call
5. Import your real dataset with `mongoimport` or a seed script

No other files need to change — the API routes and charts consume whatever
`lib/data.js` returns.

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```
