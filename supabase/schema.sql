create extension if not exists pgcrypto;

create table if not exists public.enrollment_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  whatsapp text not null,
  upload_token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists public.enrollment_submissions (
  lead_id uuid primary key references public.enrollment_leads(id) on delete cascade,
  file_name text not null,
  content_type text not null check (content_type in ('image/png', 'image/jpeg')),
  file_path text not null unique,
  sender_name text not null,
  amount numeric(10, 2) not null check (amount > 0),
  verify_token uuid not null,
  submitted_at timestamptz not null default now()
);

alter table public.enrollment_leads enable row level security;
alter table public.enrollment_submissions enable row level security;

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'payment-receipts',
  'payment-receipts',
  false,
  5242880,
  array['image/png', 'image/jpeg']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
