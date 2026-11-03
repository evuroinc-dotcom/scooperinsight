"use client";

import { useEffect, useRef } from "react";
import type { DogTrendDay } from "@/lib/dog-trend-repository";

// Chart.js is loaded from a script tag in the host page (see README) rather
// than imported, so this file has no build-time dependency on it beyond the
// ambient type below.
declare global {
  interface Window {
    Chart: any;
  }
}

interface DogTrendChartProps {
  days: DogTrendDay[];
}

export default function DogTrendChart({ days }: DogTrendChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current || !window.Chart) return;

    const labels = days.map((d) =>
      new Date(d.date).toLocaleDateString(undefined, { weekday: "short" })
    );

    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new window.Chart(canvasRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Expected upper",
            data: days.map((d) => d.expected_upper),
            borderWidth: 0,
            pointRadius: 0,
            fill: "+1",
            backgroundColor: "rgba(42, 120, 214, 0.1)",
          },
          {
            label: "Expected lower",
            data: days.map((d) => d.expected_lower),
            borderWidth: 0,
            pointRadius: 0,
            fill: false,
          },
          {
            label: "Observed",
            data: days.map((d) => d.observed),
            borderColor: "#2a78d6",
            backgroundColor: "#2a78d6",
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: "#2a78d6",
            spanGaps: false, // a null day (no accepted scans) shows as a real gap, not interpolated
            tension: 0.25,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            filter: (item: any) => item.dataset.label === "Observed",
          },
        },
        scales: {
          y: { grid: { color: "#e1e0d9" } },
          x: { grid: { display: false } },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [days]);

  return (
    <div style={{ position: "relative", height: 220 }}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Observed nutritional gradient over the last few days, shown against the usual expected range"
      />
    </div>
  );
}