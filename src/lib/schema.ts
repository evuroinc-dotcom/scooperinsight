// lib/schema.ts
import { z } from "zod";

export const scanIngestSchema = z.object({
  device_serial: z.string().min(1),
  device_event_id: z.string().min(1),
  device_event_time: z.string().datetime(),
  handle_profile_slot: z.number().int().nullable().default(null),
  leash_channel_id: z.string().nullable().default(null),
  observed_ble_tag_id: z.string().nullable().default(null),
  chamber_status: z.enum(["sealed", "open", "error"]),
  scan_quality: z.enum(["accepted", "rejected"]),
  feature_vector_version: z.string().min(1),
  local_gradient_score: z.number().min(0).max(100),
  confidence: z.number().min(0).max(1),
});

export type ScanIngestInput = z.infer<typeof scanIngestSchema>;