"use client";

import { Scatter } from "react-chartjs-2";
import "../chartSetup";
import { tooltipBase, baseScaleOptions } from "../chartSetup";

export default function LikelihoodRelevanceScatter({ data }) {
  const points = data.map((d) => ({
    x: d.likelihood || 0,
    y: d.relevance || 0,
    sector: d.sector,
  }));

  const chartData = {
    datasets: [
      {
        label: "Insights",
        data: points,
        backgroundColor: "rgba(157,140,242,0.65)",
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltipBase,
        callbacks: {
          label: (ctx) =>
            `Likelihood ${ctx.raw.x} · Relevance ${ctx.raw.y} · ${ctx.raw.sector}`,
        },
      },
    },
    scales: {
      x: {
        ...baseScaleOptions,
        title: { display: true, text: "Likelihood", color: "#8b96ac", font: { size: 11 } },
        min: 0,
        max: 6,
      },
      y: {
        ...baseScaleOptions,
        title: { display: true, text: "Relevance", color: "#8b96ac", font: { size: 11 } },
        min: 0,
        max: 10,
      },
    },
  };

  return <Scatter data={chartData} options={options} />;
}
