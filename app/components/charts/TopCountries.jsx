"use client";

import { Bar } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase, baseScaleOptions } from "../chartSetup";

export default function TopCountries({ data }) {
  const counts = {};
  for (const d of data) {
    if (!d.country) continue;
    counts[d.country] = (counts[d.country] || 0) + 1;
  }
  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .reverse();

  const chartData = {
    labels: sorted.map(([c]) => c),
    datasets: [
      {
        label: "Records",
        data: sorted.map(([, v]) => v),
        backgroundColor: "#34d8c1",
        borderRadius: 4,
        maxBarThickness: 20,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y",
    plugins: {
      legend: { display: false },
      tooltip: tooltipBase,
    },
    scales: {
      x: { ...baseScaleOptions, beginAtZero: true, ticks: { ...baseScaleOptions.ticks, stepSize: 1 } },
      y: { ...baseScaleOptions, grid: { display: false } },
    },
  };

  return <Bar data={chartData} options={options} />;
}
