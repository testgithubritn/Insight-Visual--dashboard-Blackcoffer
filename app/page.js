"use client";

import { useEffect, useMemo, useState } from "react";
import FilterBar from "./components/FilterBar";
import ChartPanel from "./components/ChartPanel";
import IntensityBySector from "./components/charts/IntensityBySector";
import LikelihoodTimeline from "./components/charts/LikelihoodTimeline";
import TopicDistribution from "./components/charts/TopicDistribution";
import RelevanceByRegion from "./components/charts/RelevanceByRegion";
import TopCountries from "./components/charts/TopCountries";
import LikelihoodRelevanceScatter from "./components/charts/LikelihoodRelevanceScatter";

const EMPTY_FILTERS = {
  endYear: "",
  startYear: "",
  publishedYear: "",
  addedYear: "",
  topic: "",
  sector: "",
  region: "",
  country: "",
  pestle: "",
  source: "",
  impact: "",
};

export default function Home() {
  const [options, setOptions] = useState({});
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/filters")
      .then((r) => r.json())
      .then(setOptions)
      .catch(() => setError("Could not load filter options."));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });

    setLoading(true);
    fetch(`/api/insights?${params.toString()}`)
      .then((r) => r.json())
      .then((json) => {
        setData(json.results || []);
        setError(null);
      })
      .catch(() => setError("Could not load insights data."))
      .finally(() => setLoading(false));
  }, [filters]);

  const activeCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters]
  );

  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => setFilters(EMPTY_FILTERS);

  const isEmpty = !loading && data.length === 0;

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="brand">
          <span className="brand-mark" />
          <div>
            <h1>Insight Visualizer</h1>
            <p>Global signals across sector, region, topic and time</p>
          </div>
        </div>
        <div className="record-count">
          <span className="record-count-value">
            {loading ? "···" : data.length}
          </span>
          <span className="record-count-label">records matched</span>
        </div>
      </header>

      <FilterBar
        options={options}
        filters={filters}
        onChange={handleChange}
        onReset={handleReset}
        activeCount={activeCount}
      />

      {error && <div className="banner-error">{error}</div>}

      <section className="chart-grid">
        <ChartPanel
          title="Intensity by Sector"
          subtitle="Top 10 sectors by summed intensity"
          isEmpty={isEmpty}
        >
          <IntensityBySector data={data} />
        </ChartPanel>

        <ChartPanel
          title="Average Likelihood Timeline"
          subtitle="Mean likelihood by publication year"
          isEmpty={isEmpty}
        >
          <LikelihoodTimeline data={data} />
        </ChartPanel>

        <ChartPanel
          title="Topic Distribution"
          subtitle="Share of records by topic"
          isEmpty={isEmpty}
        >
          <TopicDistribution data={data} />
        </ChartPanel>

        <ChartPanel
          title="Relevance by Region"
          subtitle="Mean relevance score per region"
          isEmpty={isEmpty}
        >
          <RelevanceByRegion data={data} />
        </ChartPanel>

        <ChartPanel
          title="Top 10 Countries"
          subtitle="Record count by country"
          isEmpty={isEmpty}
        >
          <TopCountries data={data} />
        </ChartPanel>

        <ChartPanel
          title="Likelihood vs Relevance"
          subtitle="Each point is one insight record"
          isEmpty={isEmpty}
        >
          <LikelihoodRelevanceScatter data={data} />
        </ChartPanel>
      </section>
    </main>
  );
}
