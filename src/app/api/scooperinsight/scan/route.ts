// app/api/scans/route.ts
//
// Contract: the device never asserts who its scan belongs to, what food
// the dog is on, or what medication is active — it only reports what it
// physically observed (handle slot, leash channel, BLE tag, chamber
// state, feature payload). Everything identity- and context-related is
// resolved here, server-side, from records the device has no access to.
//
// POST /api/scans
// Authorization: Bearer <device token>

import { NextResponse } from "next/server";
import { scanIngestSchema } from "@/lib/schema";
import { verifyDeviceToken, DeviceAuthError } from "@/lib/ble/devices/device-auth";
import { resolveDogIdentity } from "@/lib/id/identity-resolution";
import {
  findActiveDeviceBySerial,
  findDeviceSecret,
  findActiveBindingsForDevice,
  findDogById,
  findActiveFoodContext,
  findActiveMedicationContext,
  insertScanEvent,
  scheduleDailyAggregateRecalc,
} from "@/lib/repository";
import type { ScanIngestResponse } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Missing device token." }, { status: 401 });
    }
    const token = authHeader.slice("Bearer ".length);

    const rawBody = await request.json();
    const parsed = scanIngestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid scan payload.", issues: parsed.error.issues },
        { status: 400 }
      );
    }
    const payload = parsed.data;

    // 1. Device authentication — token must be signed for this exact serial.
    const deviceSecret = await findDeviceSecret(payload.device_serial);
    verifyDeviceToken(token, payload.device_serial, (serial) =>
      serial === payload.device_serial ? deviceSecret : null
    );

    // 2. Device must exist and be active — household_id comes from here,
    //    never from the request body, and scopes every query below.
    const device = await findActiveDeviceBySerial(payload.device_serial);
    if (!device) {
      return NextResponse.json({ error: "Device is not active." }, { status: 403 });
    }

    // 3. Device-side rejection (bad seal, low-quality read) short-circuits
    //    before any identity work — retained for QA, excluded from trend.
    if (payload.scan_quality === "rejected" || payload.chamber_status !== "sealed") {
      const scanEventId = await insertScanEvent({
        device,
        payload,
        identityStatus: "device_rejected",
        dogId: null,
        identityBindingId: null,
        foodContextId: null,
        medicationContextId: null,
        acceptedForTrend: false,
      });
      const body: ScanIngestResponse = {
        scan_event_id: scanEventId,
        dog_name: null,
        dog_profile_id: null,
        identity_status: "device_rejected",
        food_context_status: "not_applicable",
        sync_status: "rejected_for_trend",
      };
      return NextResponse.json(body, { status: 202 });
    }

    // 4. Identity resolution — only bindings for THIS device, active at
    //    the event's own timestamp, are ever considered.
    const bindings = await findActiveBindingsForDevice(device.id, payload.device_event_time);
    const identity = resolveDogIdentity({
      handleProfileSlot: payload.handle_profile_slot,
      leashChannelId: payload.leash_channel_id,
      observedBleTagId: payload.observed_ble_tag_id,
      candidateBindings: bindings,
    });

    if (identity.status !== "confirmed") {
      const scanEventId = await insertScanEvent({
        device,
        payload,
        identityStatus: identity.status,
        dogId: null,
        identityBindingId: null,
        foodContextId: null,
        medicationContextId: null,
        acceptedForTrend: false,
      });
      const body: ScanIngestResponse = {
        scan_event_id: scanEventId,
        dog_name: null,
        dog_profile_id: null,
        identity_status: identity.status,
        food_context_status: "unknown",
        sync_status: "needs_review",
      };
      return NextResponse.json(body, { status: 202 });
    }

    // 5. Object-ownership check: the resolved dog must belong to this
    //    device's own household. Belt-and-suspenders on top of the
    //    binding query already being device-scoped.
    const dog = await findDogById(identity.dog_id!, device.household_id);
    if (!dog || dog.status !== "active") {
      return NextResponse.json(
        { error: "Resolved dog is not accessible from this device." },
        { status: 403 }
      );
    }
    const matchedBinding = bindings.find((b) => b.dog_id === dog.id) ?? null;

    // 6. Context resolution — active food/medication records at event
    //    time, so a diet or medication change doesn't silently relabel
    //    older scans.
    const [foodContext, medicationContext] = await Promise.all([
      findActiveFoodContext(dog.id, payload.device_event_time),
      findActiveMedicationContext(dog.id, payload.device_event_time),
    ]);

    const scanEventId = await insertScanEvent({
      device,
      payload,
      identityStatus: "confirmed",
      dogId: dog.id,
      identityBindingId: matchedBinding?.id ?? null,
      foodContextId: foodContext?.id ?? null,
      medicationContextId: medicationContext?.id ?? null,
      acceptedForTrend: true,
    });

    // 7. Queue the daily-gradient job for this dog's local day. The job
    //    itself is a separate deliverable — this just marks the work.
    const localDate = payload.device_event_time.slice(0, 10);
    await scheduleDailyAggregateRecalc(dog.id, localDate);

    const body: ScanIngestResponse = {
      scan_event_id: scanEventId,
      dog_name: dog.name,
      dog_profile_id: dog.id,
      identity_status: "confirmed",
      food_context_status: foodContext?.format ?? "not_set",
      sync_status: "accepted",
    };
    return NextResponse.json(body, { status: 201 });
  } catch (err) {
    if (err instanceof DeviceAuthError) {
      return NextResponse.json({ error: err.message }, { status: 401 });
    }
    console.error("scan ingest failed", err);
    return NextResponse.json({ error: "Could not process scan." }, { status: 500 });
  }
}