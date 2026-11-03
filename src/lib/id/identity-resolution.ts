// lib/identity-resolution.ts
//
// Deterministic priority order from the spec:
//   1. Active handle-selected dog profile
//   2. Assigned leash channel
//   3. BLE tag confirmation
//   4. (caller's job) binding must already be active at event time
//   5. If conflict or missing identity: UNASSIGNED, excluded from the
//      dog's gradient curve until a human resolves it.
//
// This function is pure and has no DB access — the caller is responsible
// for fetching only bindings that are already active at device_event_time,
// scoped to the claiming device's household. That keeps object-level
// authorization in the caller (route handler), not buried in here.

import type { DogIdentityBinding, IdentityResolutionResult, UUID } from "./types";

interface ResolveIdentityInput {
  handleProfileSlot: number | null;
  leashChannelId: string | null;
  observedBleTagId: string | null;
  /** Bindings for this device, already filtered to status=active and active at event time. */
  candidateBindings: DogIdentityBinding[];
}

function dogIdFromHandle(slot: number | null, bindings: DogIdentityBinding[]): UUID | null {
  if (slot === null) return null;
  const match = bindings.find((b) => b.handle_profile_slot === slot);
  return match ? match.dog_id : null;
}

function dogIdFromLeash(channel: string | null, bindings: DogIdentityBinding[]): UUID | null {
  if (!channel) return null;
  const match = bindings.find((b) => b.leash_channel_id === channel);
  return match ? match.dog_id : null;
}

function dogIdFromTag(tag: string | null, bindings: DogIdentityBinding[]): UUID | null {
  if (!tag) return null;
  const match = bindings.find((b) => b.ble_tag_id === tag);
  return match ? match.dog_id : null;
}

export function resolveDogIdentity(input: ResolveIdentityInput): IdentityResolutionResult {
  const { handleProfileSlot, leashChannelId, observedBleTagId, candidateBindings } = input;

  const fromHandle = dogIdFromHandle(handleProfileSlot, candidateBindings);
  const fromLeash = dogIdFromLeash(leashChannelId, candidateBindings);
  const fromTag = dogIdFromTag(observedBleTagId, candidateBindings);

  const signals = [
    { source: "handle", dogId: fromHandle },
    { source: "leash", dogId: fromLeash },
    { source: "ble_tag", dogId: fromTag },
  ].filter((s) => s.dogId !== null) as { source: string; dogId: UUID }[];

  if (signals.length === 0) {
    return {
      status: "unassigned",
      dog_id: null,
      reason: "No identity signal (handle, leash, or tag) matched an active binding for this device.",
    };
  }

  const distinctDogIds = new Set(signals.map((s) => s.dogId));

  if (distinctDogIds.size > 1) {
    const summary = signals.map((s) => `${s.source}=${s.dogId}`).join(", ");
    return {
      status: "conflict",
      dog_id: null,
      reason: `Identity signals disagree: ${summary}.`,
    };
  }

  const [dogId] = distinctDogIds;
  const confirmingSources = signals.map((s) => s.source).join("+");
  return {
    status: "confirmed",
    dog_id: dogId,
    reason: `Confirmed via ${confirmingSources}.`,
  };
}