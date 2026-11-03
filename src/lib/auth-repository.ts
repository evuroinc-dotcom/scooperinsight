// lib/auth-repository.ts
import { Pool, PoolClient } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 30_000 });

export interface NewAccount {
  userId: string;
  householdId: string;
}

/**
 * Signup is one transaction: user, a default household owned by them, and
 * an 'owner' membership row. A user is never left without a household
 * mid-signup, and a household is never created without its owner row.
 */
export async function createUserWithHousehold(
  email: string,
  passwordHash: string,
  timezone: string
): Promise<NewAccount> {
  const client: PoolClient = await pool.connect();
  try {
    await client.query("begin");

    const userResult = await client.query(
      `insert into users (email_or_auth_provider_id, display_name) values ($1, $1) returning id`,
      [email]
    );
    const userId = userResult.rows[0].id;

    await client.query(`insert into user_credentials (user_id, password_hash) values ($1, $2)`, [
      userId,
      passwordHash,
    ]);

    const householdResult = await client.query(
      `insert into households (owner_user_id, name, timezone) values ($1, $2, $3) returning id`,
      [userId, "My household", timezone]
    );
    const householdId = householdResult.rows[0].id;

    await client.query(
      `insert into household_members (household_id, user_id, role, status) values ($1, $2, 'owner', 'active')`,
      [householdId, userId]
    );

    await client.query("commit");
    return { userId, householdId };
  } catch (err) {
    await client.query("rollback");
    throw err;
  } finally {
    client.release();
  }
}

export async function findUserCredentialsByEmail(
  email: string
): Promise<{ userId: string; passwordHash: string } | null> {
  const { rows } = await pool.query(
    `select u.id as user_id, c.password_hash
     from users u
     join user_credentials c on c.user_id = u.id
     where u.email_or_auth_provider_id = $1`,
    [email]
  );
  if (!rows[0]) return null;
  return { userId: rows[0].user_id, passwordHash: rows[0].password_hash };
}

export async function emailExists(email: string): Promise<boolean> {
  const { rows } = await pool.query(`select 1 from users where email_or_auth_provider_id = $1`, [email]);
  return rows.length > 0;
}

export type HouseholdRole = "owner" | "family_member" | "dog_walker" | "veterinarian";

export interface HouseholdMembership {
  householdId: string;
  role: HouseholdRole;
}

/** All active households this user belongs to, most-recently-owned first. Used to pick a default. */
export async function listMembershipsForUser(userId: string): Promise<HouseholdMembership[]> {
  const { rows } = await pool.query(
    `select household_id, role
     from household_members
     where user_id = $1 and status = 'active'
     order by (role = 'owner') desc`,
    [userId]
  );
  return rows.map((r) => ({ householdId: r.household_id, role: r.role }));
}

/** Object-level check: does this user have an active membership on this exact household? */
export async function getMembership(
  userId: string,
  householdId: string
): Promise<HouseholdRole | null> {
  const { rows } = await pool.query(
    `select role from household_members where user_id = $1 and household_id = $2 and status = 'active'`,
    [userId, householdId]
  );
  return rows[0]?.role ?? null;
}

export async function updateHousehold(
  householdId: string,
  data: { name?: string; timezone?: string }
): Promise<void> {
  await pool.query(
    `update households set name = coalesce($2, name), timezone = coalesce($3, timezone) where id = $1`,
    [householdId, data.name ?? null, data.timezone ?? null]
  );
}

/**
 * Adds a member by email. The invitee must already have an account in this
 * MVP — a real invite-by-email-before-signup flow is a reasonable next
 * addition but is out of scope here.
 */
export async function addHouseholdMember(
  householdId: string,
  inviteeEmail: string,
  role: HouseholdRole
): Promise<{ ok: true } | { ok: false; reason: string }> {
  const { rows } = await pool.query(`select id from users where email_or_auth_provider_id = $1`, [
    inviteeEmail,
  ]);
  if (!rows[0]) return { ok: false, reason: "No account exists for that email yet." };

  await pool.query(
    `insert into household_members (household_id, user_id, role, status)
     values ($1, $2, $3, 'active')
     on conflict (household_id, user_id) do update set role = excluded.role, status = 'active'`,
    [householdId, rows[0].id, role]
  );
  return { ok: true };
}