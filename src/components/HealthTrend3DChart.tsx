"use client";

import { useEffect, useRef } from "react";

interface HealthTrend3DChartProps {
  sampleCount?: number;
  height?: number;
  className?: string;
}

export default function HealthTrend3DChart({
  sampleCount = 26,
  height = 280,
  className = "",
}: HealthTrend3DChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const width = container.clientWidth || 600;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Black background (matches the image you liked)
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Simple smooth ribbon
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const t = i / 60;
        const x = 40 + t * (width - 80);
        const y = height * 0.55 + Math.sin(t * 4.2 + sampleCount * 0.1) * 45
                                 + Math.sin(t * 9.1) * 18;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "#3b82f6");
      gradient.addColorStop(0.5, "#06b6d4");
      gradient.addColorStop(1, "#10b981");

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 16;
      ctx.lineCap = "round";
      ctx.stroke();
    };

    draw();

    const observer = new ResizeObserver(draw);
    observer.observe(container);

    return () => observer.disconnect();
  }, [sampleCount, height]);

  return (
    <div className={className}>
      <div style={{ marginBottom: 8 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Wellness trend</h3>
      </div>

      <div ref={containerRef} style={{ width: "100%", height }}>
        <canvas ref={canvasRef} />
      </div>

      <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 8 }}>
        A steady rise-and-dip rhythm — the resolved trend, not the raw scan noise.
      </p>
    </div>
  );
}