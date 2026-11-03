# ScooperInsight ® — Health Insights in Every Scoop

ScooperInsight ® is a veterinary-grade health intelligence platform hosted at **scooperleash.com**. It utilizes Near-Infrared (NIR) technology to revolutionize pet health monitoring, analyzing a dog's waste to provide real-time metabolic and hydration insights.
# Scan-capture API contract

Implements the ingestion endpoint and identity-resolution logic from the
identity-matrix spec, following the deny-by-default, object-level
authorization pattern it calls for.

## Files

- `lib/types.ts` — shared types mirroring the schema scaffold.
- `lib/identity-resolution.ts` — pure function implementing the
  handle → leash → BLE-tag priority order and the confirmed / conflict /
  unassigned outcomes.
- `lib/device-auth.ts` — verifies the device's signed token against a
  per-device secret and cross-checks it matches the claimed serial.
- `lib/repository.ts` — parameterized Postgres queries. Every query is
  reachable only through the verified device's own `household_id` — no
  query accepts a client-supplied household or dog ID directly.
- `lib/schema.ts` — Zod validation for the exact payload shape from the
  spec's example.
- `app/api/scans/route.ts` — the route handler tying it together.

## Provisioning and deploying alongside Firebase App Hosting

Firebase App Hosting runs your Next.js app on Cloud Run under the hood —
it doesn't provide Postgres itself, so this is a separate piece of
infrastructure that the app connects out to.

**1. Provision the database.** A serverless-aware Postgres provider (Neon
or Supabase) is the easier fit than Cloud SQL here: Cloud Run instances
scale out and cold-start, and a normal Postgres connection limit gets
exhausted fast under that pattern. Neon and Supabase both give you a
*pooled* connection string (PgBouncer in transaction mode) built for
exactly this — use that pooled URL, not the direct one, as `DATABASE_URL`.
Cloud SQL works too if you'd rather stay all-GCP, but you'd add the Cloud
SQL Auth Proxy as a sidecar to get the same protection.

**2. Run the migration.** `migrations/001_init.sql` in this same folder
creates the full schema — the spec's original tables plus the three
additions below. Run it once against the new database:

```bash
psql "$DATABASE_URL" -f migrations/001_init.sql
```

**3. Wire the secret into App Hosting.** Don't put `DATABASE_URL` in
`apphosting.yaml` directly — store it in Secret Manager and reference it:

```bash
firebase apphosting:secrets:set DATABASE_URL
```

```yaml
# apphosting.yaml
env:
  - variable: DATABASE_URL
    secret: DATABASE_URL
```

**4. Seed one test device so you can actually call the endpoint.** Insert
a household, dog, device, and a row in `device_credentials` with a secret,
then mint a matching HS256 JWT (`{ sub: serial, device_id }`) signed with
that secret — that's the `DEVICE_TOKEN` the curl example below expects.

## Two small additions to the original schema


The spec's schema scaffold didn't include these; both are needed for this
contract to run as written:

```sql
create table device_credentials (
  device_serial text primary key references devices(serial_number),
  secret text not null
);

alter table scan_events
  add column accepted_for_trend boolean not null default false;

create table daily_recalc_queue (
  dog_id uuid not null references dogs(id),
  local_date date not null,
  primary key (dog_id, local_date)
);
```

`device_credentials` keeps device signing secrets separate from user auth,
matching the spec's explicit requirement. `accepted_for_trend` is what lets
the end-of-day job (a separate deliverable) cheaply skip rejected/unassigned
scans without re-deriving identity status from `provenance_json` each time.
`daily_recalc_queue` is a placeholder for that same job to consume — it's
just marked here, not implemented.

## Dependencies

```
npm install pg jsonwebtoken zod bcryptjs
npm install -D @types/pg @types/jsonwebtoken @types/bcryptjs
```

Environment variables:

| Variable | Used by |
|---|---|
| `DATABASE_URL` | all repositories |
| `SESSION_SECRET` | `lib/session.ts` — signs user session cookies |
| `JOB_SECRET` | `app/api/jobs/daily-gradient` — shared secret for the scheduler trigger |

## Scheduling the daily-gradient job

`app/api/jobs/daily-gradient` expects to be called once a day by something
like Cloud Scheduler, with `x-job-secret: $JOB_SECRET` — it is not meant to
be reachable from the app's own UI. Example Cloud Scheduler HTTP target:

```
POST https://your-app/api/jobs/daily-gradient
Header: x-job-secret: <JOB_SECRET>
```

Run it after most households' local midnight has passed — with a single
global schedule this means picking a time (e.g. 6am UTC) that's safely
after midnight for your primary user base, accepting that a household in
an unusual timezone may have its day rolled up a little late. Per-timezone
scheduling is a reasonable future improvement, not implemented here.

## Response contract

| scan_quality / identity outcome | HTTP | sync_status |
|---|---|---|
| Device rejected (bad seal / low quality) | 202 | `rejected_for_trend` |
| Identity unassigned or conflicting | 202 | `needs_review` |
| Identity confirmed | 201 | `accepted` |
| Unknown/inactive device | 403 | — |
| Bad or mismatched device token | 401 | — |
| Malformed payload | 400 | — |

## Example request

```bash
curl -X POST https://your-app/api/scans \
  -H "Authorization: Bearer $DEVICE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "device_serial": "SL-00018492",
    "device_event_id": "ESP32-000381",
    "device_event_time": "2026-08-31T20:31:14Z",
    "handle_profile_slot": 1,
    "leash_channel_id": "LEASH-A",
    "observed_ble_tag_id": "TAG-44AF90",
    "chamber_status": "sealed",
    "scan_quality": "accepted",
    "feature_vector_version": "nir-v1",
    "local_gradient_score": 72,
    "confidence": 0.89
  }'
```
## Official Domain
The platform is accessible at: [https://www.scooperleash.com](https://www.scooperleash.com)

## Key Features

- **High-Fidelity Wellness Dashboard:** A clinical monitoring UI for real-time telemetry and metabolic markers.
- **AI-Powered Metabolic Insights:** Powered by Genkit and Gemini 2.5 Flash to generate clinical health reports based on 128-band NIR data.
- **Nutritional Blueprint:** Strictly typed macro-nutrient distribution (Protein, Fat, Carbs) visualized with technical precision.
- **Edge Ingestion Gateway:** Low-latency 18-band spectral packet handling for hardware synchronization.
- **Technical Registry Archive:** High-resolution hardware documentation and visual archives.

## Technical Architecture

- **Domain:** scooperleash.com
- **Auth Identity:** noreply@scooperleash.com (Synchronized with Firebase Auth Relay)
- **Framework:** Next.js (App Router)
- **Data Layer:** Firebase Firestore (Real-time synchronization)
- **AI Layer:** Genkit with Gemini 2.5 Flash
- **Hardware Bridge:** Web Bluetooth (BLE) for NIR matrix capture
- **Styling:** Tailwind CSS & ShadCN UI

---
© 2026 ScooperInsight ® INC · scooperleash.com
