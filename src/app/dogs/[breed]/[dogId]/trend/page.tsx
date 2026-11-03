// app/dogs/[dogId]/trend/page.tsx
import { getDogTrend } from "@/lib/dog-trend-repository";
import DogTrendChart from "@/components/DogTrendChart";
import Script from "next/script";
import { notFound, redirect } from "next/navigation";
import { getAuthenticatedUserId } from "@/lib/session";
import { requireHouseholdMembershipForDog } from "@/lib/authz";

export default async function DogTrendPage({ params }: { params: { dogId: string } }) {
  const userId = await getAuthenticatedUserId();
  if (!userId) redirect("/login");

  const membership = await requireHouseholdMembershipForDog(userId, params.dogId);
  // Same 404 whether the dog doesn't exist or belongs to a household this
  // user isn't a member of — no signal that would let a caller probe IDs.
  if (!membership) notFound();

  const trend = await getDogTrend(params.dogId, membership.householdId, 7);
  if (!trend) notFound();

  return (
    <main style={{ maxWidth: 480, margin: "0 auto", padding: "2rem 1rem" }}>
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js" strategy="beforeInteractive" />

      <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>
        {trend.dog_name} — last 7 days
      </h1>
      <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 16 }}>
        Observed nutritional gradient vs. usual response band
        {trend.is_transition_period && " · diet changed mid-window, treat with caution"}
      </p>

      <DogTrendChart days={trend.days} />

      <div
        style={{
          borderTop: "1px solid #E9ECEF",
          marginTop: 20,
          paddingTop: 16,
          fontSize: 14,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#6B7280" }}>Food</span>
          <span>{trend.food_context_label}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#6B7280" }}>Medication</span>
          <span>{trend.medication_context_label}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#6B7280" }}>Accepted scans</span>
          <span>{trend.total_accepted_scans}</span>
        </div>
      </div>
    </main>
  );
}