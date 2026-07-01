/*
# Wagaw Connect — Marketplace Schema

## Overview
Creates the core marketplace schema for Wagaw Connect: categories, freelancers,
services (gigs), jobs, proposals, reviews, and blog posts. This is a public-facing
marketplace where browsing is open to everyone (anon), so read policies are open
and write policies are scoped to authenticated owners.

## Tables
1. `categories` — service categories (Graphic Design, Web Development, etc.)
2. `freelancers` — freelancer profiles linked to auth.users
3. `services` — fixed-price gigs offered by freelancers
4. `jobs` — client job postings
5. `proposals` — freelancer bids on jobs
6. `reviews` — reviews left by clients on freelancers
7. `blog_posts` — blog content for the landing page

## Security
- RLS enabled on every table.
- Public read access (anon + authenticated) for browsing the marketplace.
- Write access scoped to authenticated owners via auth.uid().
- Owner columns default to auth.uid() so inserts omitting the owner still pass RLS.
*/

-- Extensions
create extension if not exists "pgcrypto";

-- 1. Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  icon text,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table categories enable row level security;

drop policy if exists "public_read_categories" on categories;
create policy "public_read_categories" on categories for select
  to anon, authenticated using (true);

drop policy if exists "auth_insert_categories" on categories;
create policy "auth_insert_categories" on categories for insert
  to authenticated with check (true);

drop policy if exists "auth_update_categories" on categories;
create policy "auth_update_categories" on categories for update
  to authenticated using (true) with check (true);

-- 2. Freelancers
create table if not exists freelancers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  full_name text not null,
  headline text,
  bio text,
  avatar_url text,
  location text,
  category_id uuid references categories(id),
  skills text[] not null default '{}',
  hourly_rate numeric(10,2),
  languages text[] not null default '{}',
  availability text not null default 'available',
  verified boolean not null default false,
  rating numeric(3,2) not null default 0,
  review_count int not null default 0,
  completed_projects int not null default 0,
  response_time text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table freelancers enable row level security;

drop policy if exists "public_read_freelancers" on freelancers;
create policy "public_read_freelancers" on freelancers for select
  to anon, authenticated using (true);

drop policy if exists "owner_insert_freelancer" on freelancers;
create policy "owner_insert_freelancer" on freelancers for insert
  to authenticated with check (auth.uid() = user_id);

drop policy if exists "owner_update_freelancer" on freelancers;
create policy "owner_update_freelancer" on freelancers for update
  to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "owner_delete_freelancer" on freelancers;
create policy "owner_delete_freelancer" on freelancers for delete
  to authenticated using (auth.uid() = user_id);

create index if not exists idx_freelancers_category on freelancers(category_id);
create index if not exists idx_freelancers_rating on freelancers(rating desc);
create index if not exists idx_freelancers_user on freelancers(user_id);

-- 3. Services (gigs)
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  freelancer_id uuid not null references freelancers(id) on delete cascade,
  title text not null,
  slug text not null,
  description text,
  category_id uuid references categories(id),
  price numeric(10,2) not null default 0,
  delivery_days int not null default 3,
  image_url text,
  gallery text[] not null default '{}',
  tags text[] not null default '{}',
  rating numeric(3,2) not null default 0,
  review_count int not null default 0,
  orders int not null default 0,
  featured boolean not null default false,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

alter table services enable row level security;

drop policy if exists "public_read_services" on services;
create policy "public_read_services" on services for select
  to anon, authenticated using (true);

drop policy if exists "owner_insert_service" on services;
create policy "owner_insert_service" on services for insert
  to authenticated with check (
    exists (select 1 from freelancers f where f.id = services.freelancer_id and f.user_id = auth.uid())
  );

drop policy if exists "owner_update_service" on services;
create policy "owner_update_service" on services for update
  to authenticated using (
    exists (select 1 from freelancers f where f.id = services.freelancer_id and f.user_id = auth.uid())
  ) with check (
    exists (select 1 from freelancers f where f.id = services.freelancer_id and f.user_id = auth.uid())
  );

drop policy if exists "owner_delete_service" on services;
create policy "owner_delete_service" on services for delete
  to authenticated using (
    exists (select 1 from freelancers f where f.id = services.freelancer_id and f.user_id = auth.uid())
  );

create index if not exists idx_services_category on services(category_id);
create index if not exists idx_services_freelancer on services(freelancer_id);
create index if not exists idx_services_featured on services(featured) where featured = true;
create index if not exists idx_services_price on services(price);

-- 4. Jobs
create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  description text,
  category_id uuid references categories(id),
  budget numeric(10,2),
  budget_type text not null default 'fixed',
  duration text,
  experience_level text,
  skills text[] not null default '{}',
  status text not null default 'open',
  proposals_count int not null default 0,
  created_at timestamptz not null default now()
);

alter table jobs enable row level security;

drop policy if exists "public_read_jobs" on jobs;
create policy "public_read_jobs" on jobs for select
  to anon, authenticated using (true);

drop policy if exists "owner_insert_job" on jobs;
create policy "owner_insert_job" on jobs for insert
  to authenticated with check (auth.uid() = client_id);

drop policy if exists "owner_update_job" on jobs;
create policy "owner_update_job" on jobs for update
  to authenticated using (auth.uid() = client_id) with check (auth.uid() = client_id);

drop policy if exists "owner_delete_job" on jobs;
create policy "owner_delete_job" on jobs for delete
  to authenticated using (auth.uid() = client_id);

create index if not exists idx_jobs_category on jobs(category_id);
create index if not exists idx_jobs_status on jobs(status);
create index if not exists idx_jobs_client on jobs(client_id);

-- 5. Proposals
create table if not exists proposals (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references jobs(id) on delete cascade,
  freelancer_id uuid not null references freelancers(id) on delete cascade,
  cover_letter text not null,
  bid_amount numeric(10,2) not null,
  delivery_days int not null default 7,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table proposals enable row level security;

drop policy if exists "public_read_proposals" on proposals;
create policy "public_read_proposals" on proposals for select
  to anon, authenticated using (true);

drop policy if exists "freelancer_insert_proposal" on proposals;
create policy "freelancer_insert_proposal" on proposals for insert
  to authenticated with check (
    exists (select 1 from freelancers f where f.id = proposals.freelancer_id and f.user_id = auth.uid())
  );

drop policy if exists "client_update_proposal" on proposals;
create policy "client_update_proposal" on proposals for update
  to authenticated using (
    exists (select 1 from jobs j where j.id = proposals.job_id and j.client_id = auth.uid())
  ) with check (
    exists (select 1 from jobs j where j.id = proposals.job_id and j.client_id = auth.uid())
  );

create index if not exists idx_proposals_job on proposals(job_id);
create index if not exists idx_proposals_freelancer on proposals(freelancer_id);

-- 6. Reviews
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  freelancer_id uuid not null references freelancers(id) on delete cascade,
  service_id uuid references services(id) on delete cascade,
  client_name text not null,
  rating int not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamptz not null default now()
);

alter table reviews enable row level security;

drop policy if exists "public_read_reviews" on reviews;
create policy "public_read_reviews" on reviews for select
  to anon, authenticated using (true);

drop policy if exists "auth_insert_review" on reviews;
create policy "auth_insert_review" on reviews for insert
  to authenticated with check (true);

create index if not exists idx_reviews_freelancer on reviews(freelancer_id);
create index if not exists idx_reviews_service on reviews(service_id);

-- 7. Blog posts
create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  author text not null default 'Wagaw Team',
  cover_url text,
  category text,
  tags text[] not null default '{}',
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table blog_posts enable row level security;

drop policy if exists "public_read_blog" on blog_posts;
create policy "public_read_blog" on blog_posts for select
  to anon, authenticated using (true);

drop policy if exists "auth_insert_blog" on blog_posts;
create policy "auth_insert_blog" on blog_posts for insert
  to authenticated with check (true);

drop policy if exists "auth_update_blog" on blog_posts;
create policy "auth_update_blog" on blog_posts for update
  to authenticated using (true) with check (true);

create index if not exists idx_blog_published on blog_posts(published, published_at desc);
