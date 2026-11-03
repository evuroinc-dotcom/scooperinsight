// lib/authz.ts
import { Pool } from "pg";
import { getMembership, listMembershipsForUser, type HouseholdRole } from "./auth-repository";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 30_000 });

/** The household a user lands on by default — their owned household if they have one. */
export async function getPrimaryHouseholdId(userId: string): Promise<string | null> {
  const memberships = await listMembershipsForUser(userId);
  return memberships[0]?.householdId ?? null;
}

/**
 * The one check every dog-scoped route must pass: resolve the dog's
 * household, then confirm the caller is an active member of THAT specific
 * household. Never trust a household_id passed in a request — this is the
 * only place it should come from.
 */
export async function requireHouseholdMembershipForDog(
  userId: string,
  dogId: string
): Promise<{ householdId: string; role: HouseholdRole } | null> {
  const { rows } = await pool.query(`select household_id from dogs where id = $1`, [dogId]);
  const householdId = rows[0]?.household_id;
  if (!householdId) return null;

  const role = await getMembership(userId, householdId);
  if (!role) return null;

  return { householdId, role };
}

/** Same pattern, for routes scoped by device instead of dog (pairing, bindings). */
export async function requireHouseholdMembershipForDevice(
  userId: string,
  deviceId: string
): Promise<{ householdId: string; role: HouseholdRole } | null> {
  const { rows } = await pool.query(`select household_id from devices where id = $1`, [deviceId]);
  const householdId = rows[0]?.household_id;
  if (!householdId) return null;

  const role = await getMembership(userId, householdId);
  if (!role) return null;

  return { householdId, role };
}

export function canManageHousehold(role: HouseholdRole): boolean {
  return role === "owner";
}

export function canEditDogContext(role: HouseholdRole): boolean {
  return role === "owner" || role === "family_member";
}