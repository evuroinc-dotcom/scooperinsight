// lib/dog-trend-repository.ts
import { Pool } from "pg";
import type { DailyDogSummary, FoodContext, MedicationContext, UUID } from "./types";
import { foodFormatLabel, medicationLabel } from "./labels";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 30_000 });

export interface DogTrendDay {
  date: string;
  observed: number | null; // null = no accepted scans that day, chart should show a gap
  expected_lower: number | null;
  expected_center: number | null;
  expected_upper: number | null;
  accepted_scan_count: number;
}

export interface DogTrendResult {
  dog_id: UUID;
  dog_name: string;
  days: DogTrendDay[];
  food_context_label: string;
  medication_context_label: string;
  total_accepted_scans: number;
  is_transition_period: boolean;
}

/**
 * Object-level authorization check, same pattern as the scan-ingest route:
 * a dog can only be read if it belongs to the household the caller is
 * actually a verified member of. Returns null rather than throwing so the
 * page layer decides how to present "not found vs not yours" (deliberately
 * the same response either way, to avoid leaking which dog IDs exist).
 */
async function assertDogInHousehold(dogId: UUID, householdId: UUID): Promise<string | null> {
  const { rows } = await pool.query(
    `select name from dogs where id = $1 and household_id = $2 and status = 'active'`,
    [dogId, householdId]
  );
  return rows[0]?.name ?? null;
}

export async function getDogTrend(
  dogId: UUID,
  householdId: UUID,
  days = 7
): Promise<DogTrendResult | null> {
  const dogName = await assertDogInHousehold(dogId, householdId);
  if (!dogName) return null;

  const { rows: summaries } = await pool.query<DailyDogSummary>(
    `select id, dog_id, local_date, accepted_scan_count, weighted_daily_gradient,
            daily_confidence, expected_range_lower, expected_range_center,
            expected_range_upper, food_context_id, medication_context_id
     from daily_dog_summaries
     where dog_id = $1
       and local_date >= (current_date - $2::int)
     order by local_date asc`,
    [dogId, days]
  );

  const dayRows: DogTrendDay[] = summaries.map((s) => ({
    date: s.local_date,
    observed: s.accepted_scan_count > 0 ? s.weighted_daily_gradient : null,
    expected_lower: s.expected_range_lower,
    expected_center: s.expected_range_center,
    expected_upper: s.expected_range_upper,
    accepted_scan_count: s.accepted_scan_count,
  }));

  const distinctFoodContexts = new Set(summaries.map((s) => s.food_context_id).filter(Boolean));
  const isTransition = distinctFoodContexts.size > 1;

  const latestFoodContextId = summaries[summaries.length - 1]?.food_context_id ?? null;
  const latestMedicationContextId = summaries[summaries.length - 1]?.medication_context_id ?? null;

  const [foodContext, medicationContext] = await Promise.all([
    latestFoodContextId
      ? pool
          .query<FoodContext>(`select format from food_contexts where id = $1`, [latestFoodContextId])
          .then((r) => r.rows[0] ?? null)
      : Promise.resolve(null),
    latestMedicationContextId
      ? pool
          .query<MedicationContext>(`select category from medication_contexts where id = $1`, [
              latestMedicationContextId,
            ])
          .then((r) => r.rows[0] ?? null)
      : Promise.resolve(null),
  ]);

  return {
    dog_id: dogId,
    dog_name: dogName,
    days: dayRows,
    food_context_label: foodFormatLabel(foodContext),
    medication_context_label: medicationLabel(medicationContext),
    total_accepted_scans: summaries.reduce((sum, s) => sum + s.accepted_scan_count, 0),
    is_transition_period: isTransition,
  };
}