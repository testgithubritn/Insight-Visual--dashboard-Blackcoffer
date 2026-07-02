import fs from "fs";
import path from "path";

let cache = null;

export function loadInsights() {
  if (cache) return cache;
  const filePath = path.join(process.cwd(), "data", "insights.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  cache = JSON.parse(raw);
  return cache;
}

export function getFilterOptions() {
  const data = loadInsights();
  const uniq = (key) =>
    Array.from(new Set(data.map((d) => d[key]).filter((v) => v && v !== "")))
      .sort();

  const endYears = Array.from(
    new Set(data.map((d) => d.end_year).filter((v) => v))
  ).sort();
  const startYears = Array.from(
    new Set(data.map((d) => d.start_year).filter((v) => v))
  ).sort();
  const publishedYears = Array.from(
    new Set(data.map((d) => (d.published ? d.published.slice(0, 4) : "")).filter((v) => v))
  ).sort();
  const addedYears = Array.from(
    new Set(data.map((d) => (d.added ? d.added.slice(0, 4) : "")).filter((v) => v))
  ).sort();

  return {
    endYear: endYears,
    startYear: startYears,
    publishedYear: publishedYears,
    addedYear: addedYears,
    topic: uniq("topic"),
    sector: uniq("sector"),
    region: uniq("region"),
    country: uniq("country"),
    pestle: uniq("pestle"),
    source: uniq("source"),
    impact: uniq("impact"),
  };
}

export function filterInsights(data, filters) {
  return data.filter((d) => {
    if (filters.endYear && d.end_year !== filters.endYear) return false;
    if (filters.startYear && d.start_year !== filters.startYear) return false;
    if (filters.publishedYear && d.published?.slice(0, 4) !== filters.publishedYear) return false;
    if (filters.addedYear && d.added?.slice(0, 4) !== filters.addedYear) return false;
    if (filters.topic && d.topic !== filters.topic) return false;
    if (filters.sector && d.sector !== filters.sector) return false;
    if (filters.region && d.region !== filters.region) return false;
    if (filters.country && d.country !== filters.country) return false;
    if (filters.pestle && d.pestle !== filters.pestle) return false;
    if (filters.source && d.source !== filters.source) return false;
    if (filters.impact && d.impact !== filters.impact) return false;
    return true;
  });
}
