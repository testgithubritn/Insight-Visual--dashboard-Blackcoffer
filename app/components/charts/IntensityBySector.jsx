"use client";

import { Bar } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase, baseScaleOptions } from "../chartSetup";

const PALETTE = [
  "#34d8c1", "#f2a93b", "#9d8cf2", "#5b9bf2",
  "#ef6f6f", "#b8e05c", "#3ad1e6", "#f27ab8",
  "#f2c14e", "#7ee787",
];

export default function IntensityBySector({ data }) {
  const totals = {};
  for (const d of data) {
    totals[d.sector] = (totals[d.sector] || 0) + (d.intensity || 0);
  }
  const sorted = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const chartData = {
    labels: sorted.map(([sector]) => sector),
    datasets: [
      {
        label: "Total intensity",
        data: sorted.map(([, v]) => v),
        backgroundColor: sorted.map((_, i) => PALETTE[i % PALETTE.length]),
        borderRadius: 4,
        maxBarThickness: 28,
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
      x: { ...baseScaleOptions, beginAtZero: true },
      y: { ...baseScaleOptions, grid: { display: false } },
    },
  };

  return <Bar data={chartData} options={options} />;
}
