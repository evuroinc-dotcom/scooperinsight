
'use client';

import React, { useEffect, useState } from "react";
import { api } from "../api";
import type { DashboardData, Insight, GraphPoint } from "@/types/report";

interface PetDashboardProps {
  petId: string;
  deviceId: string;
}

// Placeholder for UpgradeControls that simulates API calls
function UpgradeControls({ deviceId, currentPlan, features, petId }: { deviceId: string, currentPlan: string, features: any, petId: string }) {
    const [isUpgrading, setIsUpgrading] = useState(false);

    const handleUpgrade = async () => {
        setIsUpgrading(true);
        try {
            await api.upgradeSubscription(deviceId, 'INSIGHT_PRO');
            // In a real app, you'd refetch the dashboard data or use state management.
        } catch (error) {
            alert('Upgrade failed.');
        } finally {
            setIsUpgrading(false);
        }
    };
    
    const handleDownload = () => {
        if (features.pdfReport) {
            api.downloadPdfReport(petId, deviceId);
        } else {
            alert('PDF reports are available on the INSIGHT_PRO plan.');
        }
    }

    return (
        <div style={{ marginTop: 24, padding: 16, border: '1px solid #eee', borderRadius: 8, background: '#fafafa' }}>
            <h4 style={{marginTop: 0}}>Subscription Controls</h4>
            <p>Current Plan: <strong>{currentPlan}</strong></p>
            {currentPlan !== 'INSIGHT_PRO' && (
                <button onClick={handleUpgrade} disabled={isUpgrading} style={{ marginRight: 8, cursor: 'pointer' }}>
                    {isUpgrading ? 'Upgrading...' : 'Upgrade to INSIGHT_PRO'}
                </button>
            )}
            {features.pdfReport && (
                 <button onClick={handleDownload} style={{ cursor: 'pointer' }}>Download PDF Report</button>
            )}
        </div>
    );
}

export function PetDashboard({ petId, deviceId }: PetDashboardProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.getDashboard(petId, deviceId);
        if (mounted) setData(res);
      } catch (err: any) {
        if (mounted) setError(err.message || "Failed to load dashboard");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [petId, deviceId]);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!data) return <p>No data</p>;

  const { pet, device, tiles, graphs, insights } = data;
  const features = device.features || {};

  return (
    <div>
      <header>
        <h2>{pet.name}</h2>
        <p>
          {pet.breed} • {pet.ageYears ? `${pet.ageYears} years` : "Age unknown"}
        </p>
        <p>Plan: <strong>{device.plan}</strong></p>
      </header>

      {tiles && (
        <section style={{ marginTop: 16 }}>
          <h3>Today</h3>
          <div style={{ display: "flex", gap: 16 }}>
            <Tile label="Hydration" score={tiles.hydration?.score} status={tiles.hydration?.status} />
            <Tile label="Nutrition" score={tiles.nutrition?.score} status={tiles.nutrition?.status} />
            <Tile label="Fatigue" score={tiles.fatigue?.score} status={tiles.fatigue?.status} />
          </div>
        </section>
      )}

      <section style={{ marginTop: 24 }}>
        <h3>Trends</h3>
        {features.graphs ? (
          <div>
            {/* Replace with real chart components later */}
            <GraphPlaceholder label="Hydration" points={graphs?.hydration || []} />
            <GraphPlaceholder label="Nutrition" points={graphs?.nutrition || []} />
            <GraphPlaceholder label="Fatigue" points={graphs?.fatigue || []} />
          </div>
        ) : (
          <LockedSection label="Upgrade to see detailed graphs" />
        )}
      </section>

      <section style={{ marginTop: 24 }}>
        <h3>AI Insights</h3>
        {features.aiInsights ? (
          <ul>
            {insights.map((i: Insight) => (
              <li key={i.id}>
                <strong>{i.type}</strong>: {i.message}
              </li>
            ))}
          </ul>
        ) : (
          <LockedSection label="Upgrade to unlock AI insights" />
        )}
      </section>

      <UpgradeControls deviceId={device.deviceId} currentPlan={device.plan} features={features} petId={pet.id} />
    </div>
  );
}

function Tile({ label, score, status }: { label: string; score?: number; status?: string }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, minWidth: 120, background: 'white' }}>
      <h4 style={{marginTop: 0}}>{label}</h4>
      <p style={{ fontSize: 24, fontWeight: 'bold', margin: 0 }}>{score != null ? Math.round(score) : "--"}</p>
      <p style={{ margin: 0, textTransform: 'capitalize' }}>{status?.replace('_', ' ').toLowerCase() || "Unknown"}</p>
    </div>
  );
}

function GraphPlaceholder({ label, points }: { label: string; points: GraphPoint[] }) {
  return (
    <div style={{ border: "1px dashed #ccc", padding: 12, marginBottom: 8, background: 'white' }}>
      <strong>{label}</strong>
      <p>{points.length} data points</p>
    </div>
  );
}

function LockedSection({ label }: { label: string }) {
  return (
    <div style={{ border: "1px dashed #aaa", padding: 20, opacity: 0.7, background: '#f9f9f9', textAlign: 'center', borderRadius: 8 }}>
      <p style={{ margin: 0, fontWeight: 'bold' }}>🔒 {label}</p>
    </div>
  );
}
