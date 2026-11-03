// lib/repository.ts
//
// Every query here is scoped by an ID chain that originates from the
// verified device row, never from a client-supplied field. This is the
// "deny by default, verify object ownership per request" pattern OWASP's
// Authorization Cheat Sheet describes: a request can only ever touch rows
// that are reachable from the device's own household_id.

import { Pool } from "pg";
import type {
  Device,
  Dog,
  DogIdentityBinding,
  FoodContext,
  MedicationContext,
  ScanIngestPayload,
  UUID,
} from "./types";

// Firebase App Hosting runs on Cloud Run under the hood: instances scale
// out and cold-start, which is unfriendly to a traditional Postgres
// connection count. Keep the pool small per instance, and prefer a
// connection string from a serverless-aware provider (Neon, Supabase) that
// pools in front of Postgres itself — see README for the recommended setup.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30_000,
});

export async function findActiveDeviceBySerial(serial: string): Promise<Device | null> {
  const { rows } = await pool.query(
    `select id, serial_number, household_id, status, calibration_profile_id
     from devices
     where serial_number = $1 and status = 'active'
     limit 1`,
    [serial]
  );
  return rows[0] ?? null;
}

/** The secret used to verify this device's token, keyed by serial. Stored separately from user auth. */
export async function findDeviceSecret(serial: string): Promise<string | null> {
  const { rows } = await pool.query(
    `select secret from device_credentials where device_serial = $1`,
    [serial]
  );
  return rows[0]?.secret ?? null;
}

/**
 * Bindings for this exact device, active at the event's timestamp. This is
 * the query that makes identity resolution safe: nothing outside this
 * device's own bindings is ever considered.
 */
export async function findActiveBindingsForDevice(
  deviceId: UUID,
  atTime: string
): Promise<DogIdentityBinding[]> {
  const { rows } = await pool.query(
    `select id, dog_id, device_id, leash_channel_id, ble_tag_id, handle_profile_slot,
            active_from, active_to, status
     from dog_identity_bindings
     where device_id = $1
       and status = 'active'
       and active_from <= $2
       and (active_to is null or active_to >= $2)`,
    [deviceId, atTime]
  );
  return rows;
}

export async function findDogById(dogId: UUID, householdId: UUID): Promise<Dog | null> {
  // household_id is included in the WHERE clause even though dog_id is
  // already unique — this is the belt-and-suspenders object-ownership
  // check: a binding can never resolve to a dog outside the device's
  // own household, even if a bug upstream let a stray ID through.
  const { rows } = await pool.query(
    `select id, household_id, name, status
     from dogs
     where id = $1 and household_id = $2`,
    [dogId, householdId]
  );
  return rows[0] ?? null;
}

export async function findActiveFoodContext(
  dogId: UUID,
  atTime: string
): Promise<FoodContext | null> {
  const { rows } = await pool.query(
    `select id, dog_id, format, home_cooked_type, start_date, end_date
     from food_contexts
     where dog_id = $1
       and start_date <= $2
       and (end_date is null or end_date >= $2)
     order by start_date desc
     limit 1`,
    [dogId, atTime]
  );
  return rows[0] ?? null;
}

export async function findActiveMedicationContext(
  dogId: UUID,
  atTime: string
): Promise<MedicationContext | null> {
  const { rows } = await pool.query(
    `select id, dog_id, category, active_from, active_to
     from medication_contexts
     where dog_id = $1
       and active_from <= $2
       and (active_to is null or active_to >= $2)
     order by active_from desc
     limit 1`,
    [dogId, atTime]
  );
  return rows[0] ?? null;
}

interface InsertScanEventArgs {
  device: Device;
  payload: ScanIngestPayload;
  identityStatus: "confirmed" | "conflict" | "unassigned" | "device_rejected";
  dogId: UUID | null;
  identityBindingId: UUID | null;
  foodContextId: UUID | null;
  medicationContextId: UUID | null;
  acceptedForTrend: boolean;
}

/** Scan events are append-only: no UPDATE or DELETE path exists for this table. */
export async function insertScanEvent(args: InsertScanEventArgs): Promise<UUID> {
  const { device, payload, identityStatus, dogId, identityBindingId, foodContextId, medicationContextId, acceptedForTrend } =
    args;

  const provenance = {
    device_id: device.id,
    device_serial: device.serial_number,
    device_event_id: payload.device_event_id,
    identity_status: identityStatus,
    identity_binding_id: identityBindingId,
    feature_vector_version: payload.feature_vector_version,
    transformation: "ingest-v1",
    received_at: new Date().toISOString(),
  };

  const { rows } = await pool.query(
    `insert into scan_events
       (dog_id, household_id, device_id, identity_binding_id, food_context_id,
        medication_context_id, device_event_time, received_at, scan_quality,
        feature_vector_version, local_gradient_score, confidence,
        provenance_json, accepted_for_trend, identity_status)
     values
       ($1, $2, $3, $4, $5,
        $6, $7, now(), $8,
        $9, $10, $11,
        $12, $13, $14)
     returning id`,
    [
      dogId,
      device.household_id,
      device.id,
      identityBindingId,
      foodContextId,
      medicationContextId,
      payload.device_event_time,
      payload.scan_quality,
      payload.feature_vector_version,
      payload.local_gradient_score,
      payload.confidence,
      JSON.stringify(provenance),
      acceptedForTrend,
      identityStatus,
    ]
  );

  return rows[0].id;
}

/** Stub — the end-of-day aggregation job is a separate deliverable. This just marks work for it to pick up. */
export async function scheduleDailyAggregateRecalc(dogId: UUID, localDate: string): Promise<void> {
  await pool.query(
    `insert into daily_recalc_queue (dog_id, local_date)
     values ($1, $2)
     on conflict (dog_id, local_date) do nothing`,
    [dogId, localDate]
  );
}