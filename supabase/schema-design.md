# Light Water Tour — Database Design (Supabase / PostgreSQL)

> Status: DESIGN (belum dieksekusi). Tunggu GO dari Fiz.
> Target: Supabase self-hosted lokal (http://localhost:8000), db=postgres.
> Prinsip Fiz: add-only, no delete; backend-first; data real (bukan mock).

## Konvensi
- PK: `id uuid default gen_random_uuid()` (kecuali entitas yg butuh kode bisnis seperti jamaah_code / booking_id → disimpan sebagai kolom unik, bukan PK).
- Timestamp: `created_at timestamptz default now()`, `updated_at timestamptz default now()` (ditrigger).
- Soft-delete: kolom `deleted_at timestamptz` (NULL = aktif). TIDAK pernah DROP row (policy Fiz).
- Semua tabel `enable row level security`.
- Enum pakai `text` + CHECK constraint (bukan ENUM type) biar gampang add value baru tanpa ALTER TYPE.
- Relasi pakai FK ke `auth.users.id` (Supabase Auth) untuk pemilik akun.

## ER Diagram (logis)
```
auth.users (Supabase bawaan)
   │ 1
   ▼
jamaah (1) ──< (N) bookings
   │ 1
   ▼
jamaah_profile (1:1 data diri/manifest)
   │ 1
   ▼
documents (1:N)
equipments (1:N)
payments (1:N)
discussion_threads (1:N messages)
notifications (1:N)
activities (1:N)
timeline_events (1:N)
```

## Tabel & Kolom

### 1. jamaah  (akun inti jamaah / member)
| kolom | tipe | note |
|---|---|---|
| id | uuid PK | |
| auth_user_id | uuid FK auth.users.id | NULLABLE (bisa daftar dulu, login belakangan) |
| jamaah_code | text UNIQUE NOT NULL | `JMH` + 6 digit (generator di app) |
| full_name | text NOT NULL | |
| email | text | |
| phone | text | |
| ktp | text | |
| gender | text CHECK (Laki-laki/Wanita) | |
| birth_date | date | |
| birth_place | text | |
| address | text | |
| status | text CHECK (ACTIVE/SUSPENDED/PENDING) default PENDING | |
| joined_at | date | |
| last_login | timestamptz | |
| deleted_at | timestamptz | soft delete |
| created_at / updated_at | timestamptz | |

### 2. jamaah_profile  (manifest / data diri lengkap, 1:1 ke jamaah)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id UNIQUE |
| passport_no | text |
| passport_expiry | date |
| nik | text |
| father_name | text |
| blood_type | text |
| emergency_contact | text |
| seat_no | text |
| room_alloc | text |
| photo_url | text |
| deleted_at / created_at / updated_at | |

### 3. bookings  (paket umroh per jamaah)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| booking_id | text UNIQUE | `LW-27xx` |
| package_name | text |
| category | text (VIP/REGULER/HEMAT) |
| airline | text |
| hotel_makkah | text |
| hotel_madinah | text |
| departure_date | date |
| return_date | date |
| days_left | int |
| room_type | text |
| jemaah_count | int |
| total_price | numeric(14,2) |
| paid_amount | numeric(14,2) |
| payment_status | text CHECK (DP_VERIFIED/LUNAS/PENDING) |
| payment_method | text |
| seat_no | text |
| room_alloc | text |
| muthawwif | text |
| bus | text |
| va_bni | text |
| va_bsi | text |
| deleted_at / created_at / updated_at | |

### 4. documents  (7 dokumen wajib + lainnya)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| name | text NOT NULL | Paspor/KTP/KK/Vaksin/Photo/Endorsement/Refund |
| status | text CHECK (VERIFIED/PENDING/REJECTED/EMPTY) default EMPTY |
| file_url | text |
| file_name | text |
| uploaded_at | timestamptz |
| note | text |
| review_note | text | catatan admin saat verifikasi |
| reviewed_by | uuid FK auth.users.id |
| deleted_at / created_at / updated_at | |

### 5. equipments  (8 perlengkapan)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| name | text NOT NULL |
| status | text CHECK (RECEIVED/NOT_YET) default NOT_YET |
| received_at | timestamptz |
| deleted_at / created_at / updated_at | |

### 6. payments  (riwayat pembayaran)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| booking_id | text (FK logis ke bookings.booking_id) |
| trx_code | text | `TRX-DP-001` |
| type | text | DP Awal / Cicilan DP 2 / Pelunasan |
| amount | numeric(14,2) |
| date | date |
| method | text |
| status | text CHECK (VERIFIED/PENDING/REJECTED) |
| deleted_at / created_at / updated_at | |

### 7. discussion_threads  (inbox agent↔member)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| booking_id | text |
| subject | text |
| unread_by_admin | int default 0 |
| unread_by_member | int default 0 |
| last_message_at | timestamptz |
| deleted_at / created_at / updated_at | |

### 8. discussion_messages
| kolom | tipe |
|---|---|
| id | uuid PK |
| thread_id | uuid FK discussion_threads.id |
| sender | text CHECK (agent/member) |
| text | text |
| sent_at | timestamptz default now() |
| deleted_at / created_at | |

### 9. notifications
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| type | text CHECK (PAYMENT/DOCUMENT/EQUIPMENT/INFO) |
| text | text |
| time | timestamptz |
| unread | bool default true |
| deleted_at / created_at / updated_at | |

### 10. activities  (feed aktivitas portal)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| icon | text |
| text | text |
| color | text |
| happened_at | timestamptz |
| deleted_at / created_at / updated_at | |

### 11. timeline_events  (jadwal keberangkatan)
| kolom | tipe |
|---|---|
| id | uuid PK |
| jamaah_id | uuid FK jamaah.id |
| month | text |
| label | text |
| progress | int CHECK (0..100) |
| deleted_at / created_at / updated_at | |

## Indexes (performa)
- `jamaah(jamaah_code)`, `jamaah(email)`, `bookings(booking_id)`, `bookings(jamaah_id)`
- `documents(jamaah_id, status)`, `payments(jamaah_id, date)`
- GIN tsvector di `jamaah(full_name, email)` untuk search

## RLS (Row Level Security)
- SEMENTARA (fase dev, auth belum aktif): policy `using(true)` untuk SELECT/INSERT/UPDATE pada semua tabel → biar app bisa baca/tulis.
- SETELAH auth aktif: ganti jadi `using(auth.uid() = jamaah.auth_user_id)` untuk data privat; admin (role) bisa akses semua.

## Seed data
- Di-generate dari `src/data/memberData.js` + `src/lib/jamaahStore.js` (3 jamaah demo: JMH033611/12/13 + booking LW-2701/02/03 + dokumen/equipment/payment/diskusi).
- Script `scripts/seed-db.mjs` akan INSERT seed lewat service-role key (server-only).

## File yang akan dibuat
- `supabase/schema.sql` — DDL lengkap (drop table lama jika ada di schema ini, CREATE baru)
- `supabase/seed.sql` — INSERT seed data
- `scripts/run-schema.mjs` — jalankan DDL (via psql atau Studio)
- `scripts/seed-db.mjs` — jalankan seed

## Cara eksekusi (setelah GO)
1. BUKA Supabase Studio → SQL Editor → paste `supabase/schema.sql` → Run.
   (REST API gak bisa jalankan DDL, jadi lewat Studio UI — sudah dibuktikan kemarin 404/401).
2. Jalankan `node scripts/seed-db.mjs` untuk isi data demo.
3. Verifikasi: `node scripts/verify-supabase.mjs` → tabel `jamaah` terbaca.

## Risiko / Catatan
- API DDL tertutup di self-hosted → harus lewat Studio UI (bukan script). Script `run-schema.mjs` hanya fallback kalau nanti dibuka.
- Kolom `deleted_at` dipakai semua tabel (no hard delete).
- ENUM pakai CHECK text → mudah extend.
- Auth: jamaah pakai Supabase Auth (email). Saat ini app pakai localStorage dummy → migrasi bertahap (ada di plan terpisah).
