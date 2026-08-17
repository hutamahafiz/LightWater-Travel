-- ============================================================
-- Light Water Tour — SEED DATA (demo 3 jamaah)
-- Dijalankan oleh scripts/db-setup.mjs setelah schema.sql
-- UUID sengaja fix agar FK child bisa dirujuk.
-- ============================================================

-- jamaah
insert into public.jamaah (id, jamaah_code, full_name, email, phone, ktp, gender, birth_date, birth_place, address, status, joined_at) values
('11111111-1111-1111-1111-111111111111','JMH033611','H. Ahmad Fauzi','jamaah@lightwater.id','0813-7890-1234','1502010101800001','Laki-laki','1972-03-12','Jambi','Jl. Dr. Sutomo No. 45, Kota Jambi 36138','ACTIVE','2026-08-01'),
('22222222-2222-2222-2222-222222222222','JMH033612','Hj. Siti Rahmawati','demo@lightwater.id','0812-7766-5544',null,'Wanita',null,null,null,'ACTIVE','2026-08-02'),
('33333333-3333-3333-3333-333333333333','JMH033613','Drs. H. Bambang Subagyo','bambang@mail.com','0853-1122-3344',null,'Laki-laki',null,null,null,'SUSPENDED','2026-08-04')
on conflict (jamaah_code) do nothing;

-- jamaah_profile (J1)
insert into public.jamaah_profile (jamaah_id, passport_no, passport_expiry, nik, father_name, blood_type, emergency_contact, seat_no, room_alloc, photo_url) values
('11111111-1111-1111-1111-111111111111','A-9812401','2031-05-12','1502010101800001','H. Fauzi (Alm)','O','Hj. Siti Rahmawati — 0812-7766-5544','14A','Makkah Rm 402 / Madinah Rm 310','/images/profil-dummy.png')
on conflict (jamaah_id) do nothing;

-- bookings
insert into public.bookings (jamaah_id, booking_id, package_name, category, airline, hotel_makkah, hotel_madinah, departure_date, return_date, days_left, room_type, jemaah_count, total_price, paid_amount, payment_status, payment_method, seat_no, room_alloc, muthawwif, bus, va_bni, va_bsi) values
('11111111-1111-1111-1111-111111111111','LW-2701','Paket Umroh VIP Bintang 5 (12 Hari)','VIP','Saudia Airlines SV-817 (Direct)','Pullman Zamzam / Al Safwa (⭐️5)','Grand Millennium Al Haram / Leader Muna Kareem (⭐️5)','2026-09-15','2026-09-26',38,'Quad Room',2,90000000,10000000,'DP_VERIFIED','Bank BCA','14A','Makkah Rm 402 / Madinah Rm 310','Ustadz H. M. Ridwan, Lc.','Bus 1 Executive VIP','9899 7701 2345 6789','7812 0099 8877 6655'),
('22222222-2222-2222-2222-222222222222','LW-2702','Paket Umroh Reguler Super Hemat (12 Hari)','REGULER',null,null,null,null,null,null,null,1,0,0,'PENDING',null,null,null,null,null,null,null),
('33333333-3333-3333-3333-333333333333','LW-2703','Paket Umroh Hemat (Ummat)','HEMAT',null,null,null,null,null,null,null,1,0,0,'PENDING',null,null,null,null,null,null,null)
on conflict (booking_id) do nothing;

-- documents (J1 = 7 wajib, J2 = 2 pending, J3 = 1 rejected)
insert into public.documents (jamaah_id, name, status, file_name, uploaded_at, note) values
('11111111-1111-1111-1111-111111111111','Paspor','VERIFIED',null,'2026-08-02','Aktif s.d 2031-05-12'),
('11111111-1111-1111-1111-111111111111','KTP','VERIFIED',null,'2026-08-02','Sesuai NIK'),
('11111111-1111-1111-1111-111111111111','Kartu Keluarga','VERIFIED',null,'2026-08-03','Lengkap'),
('11111111-1111-1111-1111-111111111111','Buku Vaksin Meningitis','PENDING',null,null,'Menunggu upload'),
('11111111-1111-1111-1111-111111111111','Pas Photo 4x6','VERIFIED',null,'2026-08-03','Background biru'),
('11111111-1111-1111-1111-111111111111','Endorsement Kemenag','EMPTY',null,null,'Diproses travel'),
('11111111-1111-1111-1111-111111111111','Surat Refund (jika ada)','EMPTY',null,null,'Opsional'),
('22222222-2222-2222-2222-222222222222','Paspor','PENDING','paspor-siti.jpg','2026-08-08','Menunggu verifikasi admin'),
('22222222-2222-2222-2222-222222222222','Buku Vaksin Meningitis','PENDING','vaksin-siti.pdf','2026-08-08','Menunggu verifikasi admin'),
('33333333-3333-3333-3333-333333333333','Paspor','REJECTED','paspor-bambang.jpg','2026-08-06','Masa berlaku < 8 bulan');

-- equipments (J1 = 8)
insert into public.equipments (jamaah_id, name, status, received_at) values
('11111111-1111-1111-1111-111111111111','Koper Bagasi Hardcase 28 Inch','RECEIVED',now()),
('11111111-1111-1111-1111-111111111111','Koper Kabin 20 Inch','RECEIVED',now()),
('11111111-1111-1111-1111-111111111111','Kain Ihram Premium 1 Set','RECEIVED',now()),
('11111111-1111-1111-1111-111111111111','Sabuk / Ikat Pinggang Ihram','RECEIVED',now()),
('11111111-1111-1111-1111-111111111111','Tas Dada / Sling Bag Dokumen','RECEIVED',now()),
('11111111-1111-1111-1111-111111111111','Seragam Batik Light Water','NOT_YET',null),
('11111111-1111-1111-1111-111111111111','Syal Identitas Jemaah','NOT_YET',null),
('11111111-1111-1111-1111-111111111111','Audio Guide Wireless Receiver','NOT_YET',null);

-- payments (J1 = 2)
insert into public.payments (jamaah_id, booking_id, trx_code, type, amount, date, method, status) values
('11111111-1111-1111-1111-111111111111','LW-2701','TRX-DP-001','DP Awal (5 Jt)',5000000,'2026-08-01','Bank BCA','VERIFIED'),
('11111111-1111-1111-1111-111111111111','LW-2701','TRX-DP-002','Cicilan DP 2',5000000,'2026-08-10','Bank BCA','VERIFIED');

-- discussion_threads
insert into public.discussion_threads (id, jamaah_id, booking_id, subject, unread_by_admin, unread_by_member, last_message_at) values
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','11111111-1111-1111-1111-111111111111','LW-2701','Seat & Perlengkapan',0,0,'2026-08-07 10:35:00'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb','22222222-2222-2222-2222-222222222222','LW-2702','Konfirmasi Dokumen',0,0,'2026-08-08 19:40:00')
on conflict (id) do nothing;

-- discussion_messages
insert into public.discussion_messages (thread_id, sender, text, sent_at) values
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','agent','Assalamu''alaikum Bpk. Ahmad Fauzi, kami konfirmasi seat 14A sudah teralokasi untuk keberangkatan 15 Sep 2026. Mohon lengkapi buku vaksin meningitis ya pak.','2026-08-07 09:12:00'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','member','Wa''alaikumussalam. Insya Allah minggu ini kami urus vaksinnya. Terima kasih.','2026-08-07 10:30:00'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','agent','Sama-sama pak. Untuk perlengkapan (batik, syal, audio guide) akan kami serahkan saat manasik mendatang.','2026-08-07 10:35:00'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb','agent','Ibu Siti, mohon segera upload Paspor dan Buku Vaksin untuk proses visa.','2026-08-08 19:40:00');

-- notifications (J1)
insert into public.notifications (jamaah_id, type, text, time, unread) values
('11111111-1111-1111-1111-111111111111','PAYMENT','Sisa tagihan Rp 80.000.000 jatuh tempo 30 Agu 2026.','2026-08-13 06:00:00',true),
('11111111-1111-1111-1111-111111111111','DOCUMENT','Buku Vaksin Meningitis belum diupload — segera lengkapi.','2026-08-13 03:00:00',true),
('11111111-1111-1111-1111-111111111111','EQUIPMENT','Perlengkapan batch 2 (batik, syal, audio guide) siap diambil saat manasik.','2026-08-12 08:00:00',false),
('11111111-1111-1111-1111-111111111111','INFO','Jadwal Manasik Gelombang 1: 31 Agu 2026 di Kantor Light Water Jambi.','2026-08-11 08:00:00',false);

-- activities (J1)
insert into public.activities (jamaah_id, icon, text, color, happened_at) values
('11111111-1111-1111-1111-111111111111','verify','DP LW-2701 berhasil diverifikasi','blue','2026-08-10 10:00:00'),
('11111111-1111-1111-1111-111111111111','doc','Dokumen Paspor & KTP terverifikasi','emerald','2026-08-03 10:00:00'),
('11111111-1111-1111-1111-111111111111','seat','Seat 14A teralokasi (Saudia SV-817)','amber','2026-08-02 10:00:00'),
('11111111-1111-1111-1111-1111111111aa','pay','Pembayaran DP awal Rp 5.000.000 diterima','purple','2026-08-01 10:00:00'),
('11111111-1111-1111-1111-111111111111','info','Akun Jamaah JMH033611 dibuat','slate','2026-08-01 08:00:00');

-- timeline_events (J1)
insert into public.timeline_events (jamaah_id, month, label, progress) values
('11111111-1111-1111-1111-111111111111','Agu','Pembayaran & Dokumen',30),
('11111111-1111-1111-1111-111111111111','Agu','Manasik 1',45),
('11111111-1111-1111-1111-111111111111','Sep','Pelunasan',70),
('11111111-1111-1111-1111-111111111111','Sep','Keberangkatan',100);
