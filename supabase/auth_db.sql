-- ============================================================
-- auth_db.sql — Manajemen Auth & Otorisasi Jamaah
-- Light Water Tour (Supabase self-hosted local)
-- Dijalankan via docker exec supabase-db (trust auth).
-- ============================================================

-- 1. app_roles (daftar peran)
create table if not exists public.app_roles (
  id text primary key,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

-- 2. jamaah_roles (jamaah <-> role, many-to-many)
create table if not exists public.jamaah_roles (
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  role_id text references public.app_roles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (jamaah_id, role_id)
);

-- 3. login_logs (audit login)
create table if not exists public.login_logs (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete set null,
  auth_user_id uuid,
  method text,
  ip text,
  user_agent text,
  success boolean default true,
  created_at timestamptz not null default now()
);

-- 4. password_resets (token reset manual, jika bukan pakai bawaan auth)
create table if not exists public.password_resets (
  id uuid primary key default gen_random_uuid(),
  jamaah_id uuid references public.jamaah(id) on delete cascade,
  token text not null,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

-- indexes
create index if not exists idx_jamaah_roles_jamaah on public.jamaah_roles(jamaah_id);
create index if not exists idx_login_logs_jamaah on public.login_logs(jamaah_id);
create index if not exists idx_login_logs_created on public.login_logs(created_at);

-- RLS
alter table public.app_roles enable row level security;
alter table public.jamaah_roles enable row level security;
alter table public.login_logs enable row level security;
alter table public.password_resets enable row level security;

-- DEV policies (terbuka, ganti setelah auth aktif)
drop policy if exists dev_all_app_roles on public.app_roles;
create policy dev_all_app_roles on public.app_roles for all using (true) with check (true);
drop policy if exists dev_all_jamaah_roles on public.jamaah_roles;
create policy dev_all_jamaah_roles on public.jamaah_roles for all using (true) with check (true);
drop policy if exists dev_all_login_logs on public.login_logs;
create policy dev_all_login_logs on public.login_logs for all using (true) with check (true);
drop policy if exists dev_all_password_resets on public.password_resets;
create policy dev_all_password_resets on public.password_resets for all using (true) with check (true);

-- ============================================================
-- SEED roles + link 3 jamaah demo ke role 'member'
-- ============================================================
insert into public.app_roles (id, name, description) values
('admin','Administrator','Akses penuh admin panel'),
('staff','Staff','Akses operasional terbatas'),
('member','Jamaah / Member','Akses portal member')
on conflict (id) do nothing;

-- link jamaah demo -> member
insert into public.jamaah_roles (jamaah_id, role_id)
select id, 'member' from public.jamaah
on conflict do nothing;

-- ============================================================
-- BUAT AUTH USER DEMO (bypass API 504 timeout)
-- Email jamaah demo -> bisa login. Password: LightWater123!
-- Catatan: ini pakai raw insert ke auth.users + auth.identities
-- (standar Supabase, aman untuk dev).
-- ============================================================
do $$
declare
  v_uid uuid;
  v_jamaah_id uuid;
  v_email text;
  v_now timestamptz := now();
begin
  -- hanya buat kalau belum ada
  for v_email, v_jamaah_id in
    select j.email, j.id from public.jamaah j
    where j.email is not null
      and not exists (select 1 from auth.users u where u.email = j.email)
  loop
    v_uid := gen_random_uuid();
    insert into auth.users (
      id, instance_id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, confirmation_token, email_change_token_current,
      recovery_token, is_super_admin, last_sign_in_at
    ) values (
      v_uid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
      v_email, crypt('LightWater123!', gen_salt('bf')),
      v_now, '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb,
      v_now, v_now, '', '', '', false, v_now
    );
    insert into auth.identities (
      id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_uid,
      jsonb_build_object('sub', v_uid::text, 'email', v_email),
      'email', v_now, v_now, v_now
    );
    -- hubungkan ke jamaah
    update public.jamaah set auth_user_id = v_uid where id = v_jamaah_id;
  end loop;
end $$;

-- verifikasi hasil
select 'auth_users' as k, count(*)::text from auth.users
union all select 'jamaah_linked', count(*)::text from public.jamaah where auth_user_id is not null
union all select 'jamaah_roles', count(*)::text from public.jamaah_roles;
