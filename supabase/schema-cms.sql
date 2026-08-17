-- ============================================================
-- Light Water Tour — CMS Schema Extension
-- Tabel untuk konten website yang dikelola via /admin CMS
-- Jalankan SETELAH schema.sql sudah ada
-- ============================================================

-- 12. cms_packages
create table if not exists public.cms_packages (
  id text primary key,
  title text not null,
  slug text unique,
  category text,
  badge text,
  duration text,
  airline text,
  hotel_makkah text,
  hotel_madinah text,
  brosur_url text,
  prices jsonb default '{}',
  total_seats int default 45,
  remaining_seats int default 45,
  departure_dates jsonb default '[]',
  highlights jsonb default '[]',
  itinerary jsonb default '[]',
  status text check (status in ('PUBLISHED','DRAFT','ARCHIVED')) default 'PUBLISHED',
  sort_order int default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. cms_posts
create table if not exists public.cms_posts (
  id text primary key,
  title text not null,
  slug text unique,
  summary text,
  content text,
  image text,
  category text,
  tags jsonb default '[]',
  author text default 'Tim Light Water',
  status text check (status in ('PUBLISHED','DRAFT','ARCHIVED')) default 'PUBLISHED',
  sort_order int default 0,
  published_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 14. cms_galleries
create table if not exists public.cms_galleries (
  id text primary key,
  title text not null,
  category text,
  url text,
  status text check (status in ('PUBLISHED','DRAFT')) default 'PUBLISHED',
  sort_order int default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 15. cms_videos
create table if not exists public.cms_videos (
  id text primary key,
  title text not null,
  category text,
  embed_url text,
  youtube_url text,
  poster text,
  description text,
  status text check (status in ('PUBLISHED','DRAFT')) default 'PUBLISHED',
  sort_order int default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 16. cms_testimonials
create table if not exists public.cms_testimonials (
  id text primary key,
  name text not null,
  city text,
  package_used text,
  rating int check (rating between 1 and 5) default 5,
  comment text,
  review_date text,
  status text check (status in ('PUBLISHED','DRAFT')) default 'PUBLISHED',
  sort_order int default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 17. cms_faqs
create table if not exists public.cms_faqs (
  id text primary key,
  question text not null,
  answer text,
  category text,
  sort_order int default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 18. company_settings (singleton per key)
create table if not exists public.company_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 19. departures
create table if not exists public.departures (
  id text primary key,
  label text,
  departure_date date,
  airline text,
  hotel_makkah text,
  hotel_madinah text,
  status text check (status in ('CONFIRMED','TENTATIVE','FULL','CANCELLED')) default 'TENTATIVE',
  checklist jsonb default '{}',
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 20. manasik_events
create table if not exists public.manasik_events (
  id text primary key,
  title text not null,
  event_date date,
  event_time text,
  location text,
  muthawwif text,
  capacity int,
  attendees int default 0,
  status text check (status in ('UPCOMING','DONE','CANCELLED')) default 'UPCOMING',
  notes text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- triggers updated_at
create or replace function set_updated_at() returns trigger as $$ begin new.updated_at = now(); return new; end; $$ language plpgsql;

do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_packages_updated') then create trigger trg_cms_packages_updated before update on public.cms_packages for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_posts_updated') then create trigger trg_cms_posts_updated before update on public.cms_posts for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_galleries_updated') then create trigger trg_cms_galleries_updated before update on public.cms_galleries for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_videos_updated') then create trigger trg_cms_videos_updated before update on public.cms_videos for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_testimonials_updated') then create trigger trg_cms_testimonials_updated before update on public.cms_testimonials for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_cms_faqs_updated') then create trigger trg_cms_faqs_updated before update on public.cms_faqs for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_company_settings_updated') then create trigger trg_company_settings_updated before update on public.company_settings for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_departures_updated') then create trigger trg_departures_updated before update on public.departures for each row execute function set_updated_at(); end if; end $$;
do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_manasik_updated') then create trigger trg_manasik_updated before update on public.manasik_events for each row execute function set_updated_at(); end if; end $$;

-- trigger decrement_seats
create or replace function decrement_package_seats() returns trigger as $$
begin
  if new.payment_status = 'DP_VERIFIED' and (old.payment_status is null or old.payment_status != 'DP_VERIFIED') then
    update public.cms_packages
    set remaining_seats = greatest(0, remaining_seats - coalesce(new.jemaah_count, 1))
    where id = (
      select id from public.cms_packages
      where lower(title) like '%' || lower(split_part(new.package_name, '(', 1)) || '%'
      limit 1
    );
  end if;
  return new;
end;
$$ language plpgsql;

do $$ begin if not exists (select 1 from pg_trigger where tgname = 'trg_booking_decrement_seats') then create trigger trg_booking_decrement_seats after update of payment_status on public.bookings for each row execute function decrement_package_seats(); end if; end $$;

-- indexes
create index if not exists idx_cms_packages_status on public.cms_packages(status);
create index if not exists idx_cms_posts_status on public.cms_posts(status);
create index if not exists idx_cms_galleries_status on public.cms_galleries(status);
create index if not exists idx_cms_videos_status on public.cms_videos(status);
create index if not exists idx_cms_testimonials_status on public.cms_testimonials(status);

-- RLS
alter table public.cms_packages enable row level security;
alter table public.cms_posts enable row level security;
alter table public.cms_galleries enable row level security;
alter table public.cms_videos enable row level security;
alter table public.cms_testimonials enable row level security;
alter table public.cms_faqs enable row level security;
alter table public.company_settings enable row level security;
alter table public.departures enable row level security;
alter table public.manasik_events enable row level security;

drop policy if exists dev_all_cms_packages on public.cms_packages;
create policy dev_all_cms_packages on public.cms_packages for all using (true) with check (true);
drop policy if exists dev_all_cms_posts on public.cms_posts;
create policy dev_all_cms_posts on public.cms_posts for all using (true) with check (true);
drop policy if exists dev_all_cms_galleries on public.cms_galleries;
create policy dev_all_cms_galleries on public.cms_galleries for all using (true) with check (true);
drop policy if exists dev_all_cms_videos on public.cms_videos;
create policy dev_all_cms_videos on public.cms_videos for all using (true) with check (true);
drop policy if exists dev_all_cms_testimonials on public.cms_testimonials;
create policy dev_all_cms_testimonials on public.cms_testimonials for all using (true) with check (true);
drop policy if exists dev_all_cms_faqs on public.cms_faqs;
create policy dev_all_cms_faqs on public.cms_faqs for all using (true) with check (true);
drop policy if exists dev_all_company_settings on public.company_settings;
create policy dev_all_company_settings on public.company_settings for all using (true) with check (true);
drop policy if exists dev_all_departures on public.departures;
create policy dev_all_departures on public.departures for all using (true) with check (true);
drop policy if exists dev_all_manasik on public.manasik_events;
create policy dev_all_manasik on public.manasik_events for all using (true) with check (true);