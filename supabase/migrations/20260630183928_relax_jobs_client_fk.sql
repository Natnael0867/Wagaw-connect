/*
# Relax jobs.client_id for demo seeding

Drop the FK and NOT NULL on jobs.client_id so demo job postings can be seeded
without real auth accounts. RLS still enforces ownership for real users.
*/

alter table jobs
  drop constraint if exists jobs_client_id_fkey;

alter table jobs
  alter column client_id drop not null;
