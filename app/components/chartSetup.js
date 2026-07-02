"use client";

import { Chart as ChartJS, registerables } from "chart.js";

ChartJS.register(...registerables);

export const gridColor = "rgba(255,255,255,0.06)";
export const tickColor = "#8b96ac";
export const fontFamily =
  'ui-sans-serif, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

export const tooltipBase = {
  backgroundColor: "#141d33",
  borderColor: "#212c47",
  borderWidth: 1,
  titleColor: "#e9edf6",
  bodyColor: "#8b96ac",
  padding: 10,
  cornerRadius: 6,
  titleFont: { family: fontFamily, weight: "600", size: 12 },
  bodyFont: { family: fontFamily, size: 12 },
  displayColors: false,
};

export const baseScaleOptions = {
  ticks: { color: tickColor, font: { family: fontFamily, size: 11 } },
  grid: { color: gridColor, drawTicks: false },
  border: { color: "#212c47" },
};
