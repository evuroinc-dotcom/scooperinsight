"use client";

import { useCallback, useState } from "react";
import DataCollectionBeam from "@/components/DataCollectionBeam";
import HealthTrend3DChart from "@/components/HealthTrend3DChart";

/**
 * BiomarkerDashboard
 * ---------------------------------------------------------------
 * Turbulent incoming scans on the left, a steady 3D health trend
 * on the right. The two are connected by one counter: every
 * particle DataCollectionBeam absorbs at its ingestion point
 * increments sampleCount, which is what advances the trend
 * chart's visible window.
 */
export default function BiomarkerDashboard() {
  const [sampleCount, setSampleCount] = useState(0);

  const handleAbsorb = useCallback(() => {
    setSampleCount((n) => n + 1);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 24,
        alignItems: "flex-start",
      }}
    >
      <div style={{ flex: "1 1 320px", minWidth: 280 }}>
        <DataCollectionBeam
          strandCount={48}
          initialShape="beam"
          scansPerSecond={6}
          onAbsorb={handleAbsorb}
        />
      </div>

      <div
        style={{
          flex: "1 1 260px",
          minWidth: 260,
          border: "1px solid #E9ECEF",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <HealthTrend3DChart sampleCount={sampleCount} />
      </div>
    </div>
  );
}