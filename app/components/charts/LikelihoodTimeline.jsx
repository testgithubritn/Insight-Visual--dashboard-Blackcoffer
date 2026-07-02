"use client";

import { Line } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase, baseScaleOptions } from "../chartSetup";

export default function LikelihoodTimeline({ data }) {
  const byYear = {};
  for (const d of data) {
    const year = d.published ? d.published.slice(0, 4) : null;
    if (!year) continue;
    if (!byYear[year]) byYear[year] = { sum: 0, count: 0 };
    byYear[year].sum += d.likelihood || 0;
    byYear[year].count += 1;
  }
  const years = Object.keys(byYear).sort();
  const averages = years.map((y) => +(byYear[y].sum / byYear[y].count).toFixed(2));

  const chartData = {
    labels: years,
    datasets: [
      {
        label: "Avg. likelihood",
        data: averages,
        borderColor: "#f2a93b",
        backgroundColor: "rgba(242,169,59,0.12)",
        pointBackgroundColor: "#f2a93b",
        pointBorderColor: "#0a0e17",
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: tooltipBase,
    },
    scales: {
      x: { ...baseScaleOptions, grid: { display: false } },
      y: { ...baseScaleOptions, beginAtZero: true, suggestedMax: 5 },
    },
  };

  return <Line data={chartData} options={options} />;
}
