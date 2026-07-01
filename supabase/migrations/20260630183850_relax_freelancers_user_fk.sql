/*
# Make freelancers.user_id nullable for demo seeding

The freelancers table has a FK to auth.users which blocks inserting demo
freelancers that don't correspond to real auth accounts. For the public
marketplace browse experience, we drop the FK constraint so demo profiles
can be seeded. Real user-owned profiles are still enforced at the app layer
and via RLS (auth.uid() = user_id).
*/

alter table freelancers
  drop constraint if exists freelancers_user_id_fkey;

alter table freelancers
  alter column user_id drop not null;
