"use client";

import { Bar } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase, baseScaleOptions } from "../chartSetup";

export default function RelevanceByRegion({ data }) {
  const totals = {};
  for (const d of data) {
    if (!d.region) continue;
    if (!totals[d.region]) totals[d.region] = { sum: 0, count: 0 };
    totals[d.region].sum += d.relevance || 0;
    totals[d.region].count += 1;
  }
  const sorted = Object.entries(totals)
    .map(([region, v]) => [region, +(v.sum / v.count).toFixed(2)])
    .sort((a, b) => b[1] - a[1]);

  const chartData = {
    labels: sorted.map(([r]) => r),
    datasets: [
      {
        label: "Avg. relevance",
        data: sorted.map(([, v]) => v),
        backgroundColor: "#5b9bf2",
        borderRadius: 4,
        maxBarThickness: 32,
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
      x: {
        ...baseScaleOptions,
        grid: { display: false },
        ticks: { ...baseScaleOptions.ticks, maxRotation: 40, minRotation: 40 },
      },
      y: { ...baseScaleOptions, beginAtZero: true },
    },
  };

  return <Bar data={chartData} options={options} />;
}
