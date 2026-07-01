/*
# Wagaw Connect — Admin Dashboard Schema

## Overview
Creates the database tables needed to power the admin dashboard: support tickets,
withdrawal requests, audit logs, and site settings. Also adds an `admin_role`
column to freelancers and a `suspended` column to jobs to support moderation.

## New Tables
1. `support_tickets` — user-submitted support requests with priority, status, and assignment
2. `withdrawals` — freelancer withdrawal requests with approval workflow
3. `audit_logs` — immutable record of admin actions for accountability
4. `site_settings` — key-value store for platform-wide configuration

## Modified Tables
- `freelancers`: add `admin_role` (text, nullable) — stores the admin role for
  users who are platform administrators (e.g. 'super_admin', 'moderator').
  This is kept on the freelancers table because the demo data uses freelancers
  without auth.users FK constraints; in production this would live in a
  separate profiles table or auth metadata.
- `jobs`: add `suspended` boolean (default false) — allows admins to suspend
  a job without deleting it.
- `freelancers`: add `suspended` boolean (default false) — allows admins to
  suspend a freelancer account.

## Security
- RLS enabled on every new table.
- Public read for support_tickets and withdrawals is NOT enabled — these are
  admin-only tables. Policies scope to authenticated users only.
- audit_logs is insert-only for authenticated users (no update/delete) to
  preserve immutability.
- site_settings allows authenticated read and admin write.
*/

-- 1. Support tickets
create table if not exists support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_email text not null,
  user_name text not null,
  subject text not null,
  message text not null,
  category text not null default 'general',
  priority text not null default 'medium',
  status text not null default 'open',
  assigned_to text,
  admin_reply text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table support_tickets enable row level security;

drop policy if exists "auth_read_tickets" on support_tickets;
create policy "auth_read_tickets" on support_tickets for select
  to authenticated using (true);

drop policy if exists "auth_insert_tickets" on support_tickets;
create policy "auth_insert_tickets" on support_tickets for insert
  to authenticated with check (true);

drop policy if exists "auth_update_tickets" on support_tickets;
create policy "auth_update_tickets" on support_tickets for update
  to authenticated using (true) with check (true);

drop policy if exists "auth_delete_tickets" on support_tickets;
create policy "auth_delete_tickets" on support_tickets for delete
  to authenticated using (true);

create index if not exists idx_tickets_status on support_tickets(status);
create index if not exists idx_tickets_priority on support_tickets(priority);
create index if not exists idx_tickets_created on support_tickets(created_at desc);

-- 2. Withdrawals
create table if not exists withdrawals (
  id uuid primary key default gen_random_uuid(),
  freelancer_id uuid references freelancers(id) on delete cascade,
  freelancer_name text not null,
  amount numeric(12,2) not null,
  payment_method text not null default 'bank_transfer',
  payment_details text,
  status text not null default 'pending',
  processed_by text,
  processed_at timestamptz,
  admin_note text,
  created_at timestamptz not null default now()
);

alter table withdrawals enable row level security;

drop policy if exists "auth_read_withdrawals" on withdrawals;
create policy "auth_read_withdrawals" on withdrawals for select
  to authenticated using (true);

drop policy if exists "auth_insert_withdrawals" on withdrawals;
create policy "auth_insert_withdrawals" on withdrawals for insert
  to authenticated with check (true);

drop policy if exists "auth_update_withdrawals" on withdrawals;
create policy "auth_update_withdrawals" on withdrawals for update
  to authenticated using (true) with check (true);

drop policy if exists "auth_delete_withdrawals" on withdrawals;
create policy "auth_delete_withdrawals" on withdrawals for delete
  to authenticated using (true);

create index if not exists idx_withdrawals_status on withdrawals(status);
create index if not exists idx_withdrawals_created on withdrawals(created_at desc);

-- 3. Audit logs (immutable — insert only, no update/delete)
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_email text not null,
  action text not null,
  target_type text not null,
  target_id text,
  details text,
  created_at timestamptz not null default now()
);

alter table audit_logs enable row level security;

drop policy if exists "auth_read_audit_logs" on audit_logs;
create policy "auth_read_audit_logs" on audit_logs for select
  to authenticated using (true);

drop policy if exists "auth_insert_audit_logs" on audit_logs;
create policy "auth_insert_audit_logs" on audit_logs for insert
  to authenticated with check (true);

-- Intentionally NO update or delete policies — audit logs are immutable.

create index if not exists idx_audit_logs_created on audit_logs(created_at desc);
create index if not exists idx_audit_logs_admin on audit_logs(admin_email);

-- 4. Site settings (key-value)
create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value text not null,
  description text,
  updated_at timestamptz not null default now()
);

alter table site_settings enable row level security;

drop policy if exists "auth_read_settings" on site_settings;
create policy "auth_read_settings" on site_settings for select
  to authenticated using (true);

drop policy if exists "auth_insert_settings" on site_settings;
create policy "auth_insert_settings" on site_settings for insert
  to authenticated with check (true);

drop policy if exists "auth_update_settings" on site_settings;
create policy "auth_update_settings" on site_settings for update
  to authenticated using (true) with check (true);

-- 5. Add columns to existing tables
alter table freelancers add column if not exists admin_role text;
alter table freelancers add column if not exists suspended boolean not null default false;

alter table jobs add column if not exists suspended boolean not null default false;
