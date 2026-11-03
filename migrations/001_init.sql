-- migrations/001_init.sql
-- Combines the schema scaffold from the identity-matrix spec with the
-- three additions the scan-capture API contract needs (see README).

create extension if not exists "pgcrypto"; -- for gen_random_uuid()

create table users (
  id uuid primary key default gen_random_uuid(),
  email_or_auth_provider_id text not null unique,
  display_name text,
  created_at timestamptz not null default now()
);

create table households (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references users(id),
  name text not null,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now()
);

create table household_members (
  household_id uuid not null references households(id),
  user_id uuid not null references users(id),
  role text not null check (role in ('owner', 'family_member', 'dog_walker', 'veterinarian')),
  status text not null default 'active' check (status in ('active', 'invited', 'revoked')),
  primary key (household_id, user_id)
);

create table dogs (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references households(id),
  name text not null,
  breed_group text,
  birth_date_or_year text,
  weight_band text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now()
);
create index idx_dogs_household on dogs(household_id);

create table devices (
  id uuid primary key default gen_random_uuid(),
  serial_number text not null unique,
  model text,
  firmware_version text,
  calibration_profile_id text,
  household_id uuid not null references households(id),
  paired_at timestamptz not null default now(),
  status text not null default 'active' check (status in ('active', 'unpaired', 'revoked'))
);
create index idx_devices_household on devices(household_id);

-- Addition: keeps device signing secrets separate from user login
-- credentials, per the spec's explicit security requirement.
create table device_credentials (
  device_serial text primary key references devices(serial_number),
  secret text not null
);

create table dog_identity_bindings (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references dogs(id),
  device_id uuid not null references devices(id),
  leash_channel_id text,
  ble_tag_id text,
  handle_profile_slot int,
  active_from timestamptz not null default now(),
  active_to timestamptz,
  status text not null default 'active' check (status in ('active', 'inactive'))
);
create index idx_bindings_device_active on dog_identity_bindings(device_id, status, active_from, active_to);

create table food_contexts (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references dogs(id),
  brand_name text,
  product_line text,
  formula_name text,
  format text not null check (
    format in ('dry_only', 'dry_plus_home_cooked', 'wet', 'raw_freeze_dried', 'prescription', 'mixed_other')
  ),
  home_cooked_type text,
  home_cooked_share_band text,
  treats_supplements_json jsonb,
  start_date date not null,
  end_date date,
  entered_by_user_id uuid references users(id)
);
create index idx_food_contexts_dog_active on food_contexts(dog_id, start_date, end_date);

create table medication_contexts (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references dogs(id),
  category text not null check (
    category in ('antibiotic', 'gi_medication', 'anti_inflammatory', 'parasite_treatment', 'other_prescription', 'supplement_only')
  ),
  active_from timestamptz not null,
  active_to timestamptz,
  notes_optional text,
  entered_by_user_id uuid references users(id)
);
create index idx_medication_contexts_dog_active on medication_contexts(dog_id, active_from, active_to);

create table scan_events (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid references dogs(id), -- nullable: unassigned/conflict/rejected scans have no dog
  household_id uuid not null references households(id),
  device_id uuid not null references devices(id),
  identity_binding_id uuid references dog_identity_bindings(id),
  food_context_id uuid references food_contexts(id),
  medication_context_id uuid references medication_contexts(id),
  device_event_time timestamptz not null,
  received_at timestamptz not null default now(),
  scan_quality text not null check (scan_quality in ('accepted', 'rejected')),
  feature_vector_version text not null,
  local_gradient_score numeric(5, 2),
  confidence numeric(4, 3),
  provenance_json jsonb not null,
  -- Addition: lets the daily-gradient job skip rejected/unassigned scans
  -- without re-deriving status from provenance_json every run.
  accepted_for_trend boolean not null default false
);
create index idx_scan_events_dog_time on scan_events(dog_id, device_event_time);
create index idx_scan_events_household on scan_events(household_id);
-- No update/delete grants on this table in application roles — scan
-- events are meant to be immutable (see README / spec).

create table daily_dog_summaries (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references dogs(id),
  local_date date not null,
  accepted_scan_count int not null default 0,
  weighted_daily_gradient numeric(5, 2),
  daily_confidence numeric(4, 3),
  expected_range_lower numeric(5, 2),
  expected_range_center numeric(5, 2),
  expected_range_upper numeric(5, 2),
  observed_vs_expected numeric(5, 2),
  food_context_id uuid references food_contexts(id),
  medication_context_id uuid references medication_contexts(id),
  model_version text,
  unique (dog_id, local_date)
);

-- Addition: the end-of-day job (a separate deliverable) consumes this;
-- scheduleDailyAggregateRecalc() in repository.ts just marks work for it.
create table daily_recalc_queue (
  dog_id uuid not null references dogs(id),
  local_date date not null,
  primary key (dog_id, local_date)
);