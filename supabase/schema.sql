-- ============================================================
-- Light Water Tour — Supabase / PostgreSQL Schema (FULL)
-- Self-hosted local: http://localhost:8000  db=postgres
-- Dijalankan oleh scripts/db-setup.mjs (pg lewat pooler :6543)
-- Policy Fiz: add-only / no hard delete (deleted_at di semua tabel)
-- ============================================================

create extension if not exists "pgcrypto";

-- helper: auto-update updated_at
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- 1. jamaah (akun inti)
create table if not exists public.jamaah (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) on delete set null,
  jamaah_code text unique not null,
  full_name text not null,
  email text,
  phone text,
  ktp text,
  gender text check (gender in ('Laki-laki','Wanita')),
  birth_date date,
  birth_place text,
  address text,
  status text check (status in ('ACTIVE','SUSPENDED','PENDING')) default 'PENDING',
  joined_at date,
  last_login timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. jamaah_profile (manifest 1:1)
create table if not exists public.jamaah_profile (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid unique references public.jamaah(id) on delete cascade,
  passport_no text,
  passport_expiry date,
  nik text,
  father_name text,
  blood_type text,
  emergency_contact text,
  seat_no text,
  room_alloc text,
  photo_url text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. bookings (paket umroh)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  booking_id text unique,
  package_name text,
  category text check (category in ('VIP','REGULER','HEMAT')),
  airline text,
  hotel_makkah text,
  hotel_madinah text,
  departure_date date,
  return_date date,
  days_left int,
  room_type text,
  jemaah_count int,
  total_price numeric(14,2) default 0,
  paid_amount numeric(14,2) default 0,
  payment_status text check (payment_status in ('DP_VERIFIED','LUNAS','PENDING')) default 'PENDING',
  payment_method text,
  seat_no text,
  room_alloc text,
  muthawwif text,
  bus text,
  va_bni text,
  va_bsi text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. documents (7 dokumen wajib + lainnya)
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  name text not null,
  status text check (status in ('VERIFIED','PENDING','REJECTED','EMPTY')) default 'EMPTY',
  file_url text,
  file_name text,
  uploaded_at timestamptz,
  note text,
  review_note text,
  reviewed_by uuid references auth.users(id) on delete set null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. equipments (8 perlengkapan)
create table if not exists public.equipments (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  name text not null,
  status text check (status in ('RECEIVED','NOT_YET')) default 'NOT_YET',
  received_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. payments (riwayat pembayaran)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  booking_id text,
  trx_code text,
  type text,
  amount numeric(14,2) default 0,
  date date,
  method text,
  status text check (status in ('VERIFIED','PENDING','REJECTED')) default 'PENDING',
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. discussion_threads (inbox agent<->member)
create table if not exists public.discussion_threads (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  booking_id text,
  subject text,
  unread_by_admin int default 0,
  unread_by_member int default 0,
  last_message_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. discussion_messages
create table if not exists public.discussion_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid references public.discussion_threads(id) on delete cascade,
  sender text check (sender in ('agent','member')),
  text text,
  sent_at timestamptz default now(),
  deleted_at timestamptz,
  created_at timestamptz not null default now()
);

-- 9. notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  type text check (type in ('PAYMENT','DOCUMENT','EQUIPMENT','INFO')),
  text text,
  time timestamptz default now(),
  unread boolean default true,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. activities (feed)
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  icon text,
  text text,
  color text,
  happened_at timestamptz default now(),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. timeline_events (jadwal keberangkatan)
create table if not exists public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  month text,
  label text,
  progress int check (progress between 0 and 100),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at triggers
create trigger trg_jamaah_updated before update on public.jamaah for each row execute function set_updated_at();
create trigger trg_jamaah_profile_updated before update on public.jamaah_profile for each row execute function set_updated_at();
create trigger trg_bookings_updated before update on public.bookings for each row execute function set_updated_at();
create trigger trg_documents_updated before update on public.documents for each row execute function set_updated_at();
create trigger trg_equipments_updated before update on public.equipments for each row execute function set_updated_at();
create trigger trg_payments_updated before update on public.payments for each row execute function set_updated_at();
create trigger trg_threads_updated before update on public.discussion_threads for each row execute function set_updated_at();
create trigger trg_notifications_updated before update on public.notifications for each row execute function set_updated_at();
create trigger trg_activities_updated before update on public.activities for each row execute function set_updated_at();
create trigger trg_timeline_updated before update on public.timeline_events for each row execute function set_updated_at();

-- indexes
create index if not exists idx_jamaah_code on public.jamaah(jamaah_code);
create index if not exists idx_jamaah_email on public.jamaah(email);
create index if not exists idx_bookings_booking_id on public.bookings(booking_id);
create index if not exists idx_bookings_jamaah_id on public.bookings(jamaah_id);
create index if not exists idx_documents_jamaah_status on public.documents(jamaah_id, status);
create index if not exists idx_payments_jamaah_date on public.payments(jamaah_id, date);
create index if not exists idx_jamaah_search on public.jamaah using gin (to_tsvector('simple', coalesce(full_name,'') || ' ' || coalesce(email,'')));

-- RLS
alter table public.jamaah enable row level security;
alter table public.jamaah_profile enable row level security;
alter table public.bookings enable row level security;
alter table public.documents enable row level security;
alter table public.equipments enable row level security;
alter table public.payments enable row level security;
alter table public.discussion_threads enable row level security;
alter table public.discussion_messages enable row level security;
alter table public.notifications enable row level security;
alter table public.activities enable row level security;
alter table public.timeline_events enable row level security;

-- DEV policies (terbuka). Ganti setelah auth aktif -> auth.uid() = jamaah.auth_user_id
drop policy if exists dev_all_jamaah on public.jamaah;
create policy dev_all_jamaah on public.jamaah for all using (true) with check (true);
drop policy if exists dev_all_jamaah_profile on public.jamaah_profile;
create policy dev_all_jamaah_profile on public.jamaah_profile for all using (true) with check (true);
drop policy if exists dev_all_bookings on public.bookings;
create policy dev_all_bookings on public.bookings for all using (true) with check (true);
drop policy if exists dev_all_documents on public.documents;
create policy dev_all_documents on public.documents for all using (true) with check (true);
drop policy if exists dev_all_equipments on public.equipments;
create policy dev_all_equipments on public.equipments for all using (true) with check (true);
drop policy if exists dev_all_payments on public.payments;
create policy dev_all_payments on public.payments for all using (true) with check (true);
drop policy if exists dev_all_threads on public.discussion_threads;
create policy dev_all_threads on public.discussion_threads for all using (true) with check (true);
drop policy if exists dev_all_messages on public.discussion_messages;
create policy dev_all_messages on public.discussion_messages for all using (true) with check (true);
drop policy if exists dev_all_notifications on public.notifications;
create policy dev_all_notifications on public.notifications for all using (true) with check (true);
drop policy if exists dev_all_activities on public.activities;
create policy dev_all_activities on public.activities for all using (true) with check (true);
drop policy if exists dev_all_timeline on public.timeline_events;
create policy dev_all_timeline on public.timeline_events for all using (true) with check (true);
