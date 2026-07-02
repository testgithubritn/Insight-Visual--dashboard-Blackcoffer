"use client";

import { Doughnut } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase } from "../chartSetup";

const PALETTE = [
  "#34d8c1", "#f2a93b", "#9d8cf2", "#5b9bf2",
  "#ef6f6f", "#b8e05c", "#3ad1e6", "#f27ab8",
];

export default function TopicDistribution({ data }) {
  const counts = {};
  for (const d of data) {
    counts[d.topic] = (counts[d.topic] || 0) + 1;
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 7);
  const rest = sorted.slice(7).reduce((s, [, v]) => s + v, 0);
  const labels = top.map(([t]) => t);
  const values = top.map(([, v]) => v);
  if (rest > 0) {
    labels.push("Other");
    values.push(rest);
  }

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: labels.map((_, i) => PALETTE[i % PALETTE.length]),
        borderColor: "#10182b",
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "62%",
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "#8b96ac",
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 7,
          font: { size: 11 },
          padding: 10,
        },
      },
      tooltip: tooltipBase,
    },
  };

  return <Doughnut data={chartData} options={options} />;
}
