// lib/types.ts
// Mirrors the schema scaffold from the identity-matrix spec. Kept as plain
// interfaces (not DB-library-specific) so both the pg query layer and the
// route handler can share one vocabulary.

export type UUID = string;

export interface Device {
  id: UUID;
  serial_number: string;
  household_id: UUID;
  status: "active" | "unpaired" | "revoked";
  calibration_profile_id: string | null;
}

export interface DogIdentityBinding {
  id: UUID;
  dog_id: UUID;
  device_id: UUID;
  leash_channel_id: string | null;
  ble_tag_id: string | null;
  handle_profile_slot: number | null;
  active_from: string; // ISO timestamp
  active_to: string | null; // null = still active
  status: "active" | "inactive";
}

export interface Dog {
  id: UUID;
  household_id: UUID;
  name: string;
  status: "active" | "inactive";
}

export interface FoodContext {
  id: UUID;
  dog_id: UUID;
  format:
    | "dry_only"
    | "dry_plus_home_cooked"
    | "wet"
    | "raw_freeze_dried"
    | "prescription"
    | "mixed_other";
  home_cooked_type: string | null;
  start_date: string;
  end_date: string | null;
}

export interface MedicationContext {
  id: UUID;
  dog_id: UUID;
  category:
    | "antibiotic"
    | "gi_medication"
    | "anti_inflammatory"
    | "parasite_treatment"
    | "other_prescription"
    | "supplement_only";
  active_from: string;
  active_to: string | null;
}

/** What the device actually sends. */
export interface ScanIngestPayload {
  device_serial: string;
  device_event_id: string;
  device_event_time: string; // ISO timestamp, device clock
  handle_profile_slot: number | null;
  leash_channel_id: string | null;
  observed_ble_tag_id: string | null;
  chamber_status: "sealed" | "open" | "error";
  scan_quality: "accepted" | "rejected";
  feature_vector_version: string;
  local_gradient_score: number; // 0-100
  confidence: number; // 0-1
}

export interface DailyDogSummary {
  id: UUID;
  dog_id: UUID;
  local_date: string;
  accepted_scan_count: number;
  weighted_daily_gradient: number | null;
  daily_confidence: number | null;
  expected_range_lower: number | null;
  expected_range_center: number | null;
  expected_range_upper: number | null;
  food_context_id: UUID | null;
  medication_context_id: UUID | null;
}

export type IdentityStatus = "confirmed" | "conflict" | "unassigned" | "device_rejected";
export type SyncStatus = "accepted" | "needs_review" | "rejected_for_trend";

/** What the server sends back to the device (and, indirectly, informs the dashboard toast). */
export interface ScanIngestResponse {
  scan_event_id: UUID | null;
  dog_name: string | null;
  dog_profile_id: UUID | null;
  identity_status: IdentityStatus;
  food_context_status: string;
  sync_status: SyncStatus;
}

export interface IdentityResolutionResult {
  status: "confirmed" | "conflict" | "unassigned";
  dog_id: UUID | null;
  reason: string;
}