// ============================================================================
// DATA INISIAL & SEED PORTAL JAMAAH MANDIRI (MEMBER DATA)
// ----------------------------------------------------------------------------
// Berisi data fallback profil jamaah, akun demonstrasi, booking aktif,
// riwayat pembayaran, serta checklist dokumen persyaratan.
// ============================================================================


// Akun demo (login dummy). Password bebas diisi, asal email cocok.
export const DEMO_ACCOUNTS = [
  {
    email: "jamaah@lightwater.id",
    password: "jamaah123",
    name: "H. Ahmad Fauzi",
    method: "email",
  },
  {
    email: "demo@lightwater.id",
    password: "demo123",
    name: "Hj. Siti Rahmawati",
    method: "email",
  },
];

export const memberProfile = {
  code: "JMH033611",
  fullName: "H. Ahmad Fauzi",
  email: "jamaah@lightwater.id",
  phone: "0813-7890-1234",
  address: "Jl. Dr. Sutomo No. 45, Kota Jambi 36138",
  ktp: "1502010101800001",
  gender: "Laki-laki",
  birthDate: "1972-03-12",
  photo: "/images/profil-dummy.png",
  joinedAt: "2026-08-01",
};

// Paket aktif (ambil dari travelData: umroh-vip / LW-2701)
export const activeBooking = {
  bookingId: "LW-2701",
  packageName: "Paket Umroh VIP Bintang 5 (12 Hari)",
  category: "VIP",
  airline: "Saudia Airlines SV-817 (Direct)",
  hotelMakkah: "Pullman Zamzam / Al Safwa (⭐️5)",
  hotelMadinah: "Grand Millennium Al Haram / Leader Muna Kareem (⭐️5)",
  departureDate: "15 September 2026",
  returnDate: "26 September 2026",
  daysLeft: 38,
  roomType: "Quad Room",
  jemaahCount: 2,
  totalPrice: 90000000,
  paidAmount: 10000000,
  status: "DP_VERIFIED", // DP_VERIFIED | LUNAS | PENDING
  paymentMethod: "Bank BCA",
  seatNo: "14A",
  roomAlloc: "Makkah Rm 402 / Madinah Rm 310",
  muthawwif: "Ustadz H. M. Ridwan, Lc.",
  bus: "Bus 1 Executive VIP",
  vaBni: "9899 7701 2345 6789",
  vaBsi: "7812 0099 8877 6655",
};

// Manifest data diri jamaah (bisa diedit di portal)
export const memberManifest = {
  fullName: "H. Ahmad Fauzi",
  passportNo: "A-9812401",
  passportExpiry: "2031-05-12",
  nik: "1502010101800001",
  birthPlace: "Jambi",
  birthDate: "1972-03-12",
  fatherName: "H. Fauzi (Alm)",
  bloodType: "O",
  emergencyContact: "Hj. Siti Rahmawati — 0812-7766-5544",
  seatNo: "14A",
  roomAlloc: "Makkah Rm 402 / Madinah Rm 310",
};

// 7 Dokumen wajib (status: VERIFIED | PENDING | REJECTED | EMPTY)
export const memberDocuments = [
  { id: "doc-1", name: "Paspor", status: "VERIFIED", uploadedAt: "2026-08-02", note: "Aktif s.d 2031-05-12" },
  { id: "doc-2", name: "KTP", status: "VERIFIED", uploadedAt: "2026-08-02", note: "Sesuai NIK" },
  { id: "doc-3", name: "Kartu Keluarga", status: "VERIFIED", uploadedAt: "2026-08-03", note: "Lengkap" },
  { id: "doc-4", name: "Buku Vaksin Meningitis", status: "PENDING", uploadedAt: null, note: "Menunggu upload" },
  { id: "doc-5", name: "Pas Photo 4x6", status: "VERIFIED", uploadedAt: "2026-08-03", note: "Background biru" },
  { id: "doc-6", name: "Endorsement Kemenag", status: "EMPTY", uploadedAt: null, note: "Diproses travel" },
  { id: "doc-7", name: "Surat Refund (jika ada)", status: "EMPTY", uploadedAt: null, note: "Opsional" },
];

// 8 Perlengkapan (status: RECEIVED | NOT_YET)
export const memberEquipment = [
  { id: "eq-1", name: "Koper Bagasi Hardcase 28 Inch", status: "RECEIVED" },
  { id: "eq-2", name: "Koper Kabin 20 Inch", status: "RECEIVED" },
  { id: "eq-3", name: "Kain Ihram Premium 1 Set", status: "RECEIVED" },
  { id: "eq-4", name: "Sabuk / Ikat Pinggang Ihram", status: "RECEIVED" },
  { id: "eq-5", name: "Tas Dada / Sling Bag Dokumen", status: "RECEIVED" },
  { id: "eq-6", name: "Seragam Batik Light Water", status: "NOT_YET" },
  { id: "eq-7", name: "Syal Identitas Jemaah", status: "NOT_YET" },
  { id: "eq-8", name: "Audio Guide Wireless Receiver", status: "NOT_YET" },
];

// Riwayat pembayaran
export const memberPayments = [
  {
    id: "pay-1",
    code: "TRX-DP-001",
    type: "DP Awal (5 Jt)",
    amount: 5000000,
    date: "2026-08-01",
    method: "Bank BCA",
    status: "VERIFIED",
  },
  {
    id: "pay-2",
    code: "TRX-DP-002",
    type: "Cicilan DP 2",
    amount: 5000000,
    date: "2026-08-10",
    method: "Bank BCA",
    status: "VERIFIED",
  },
];

// Diskusi / tanya agen
export const memberDiscussions = [
  {
    id: "msg-1",
    from: "agent",
    text: "Assalamu'alaikum Bpk. Ahmad Fauzi, kami konfirmasi seat 14A sudah teralokasi untuk keberangkatan 15 Sep 2026. Mohon lengkapi buku vaksin meningitis ya pak.",
    time: "2026-08-07 09:12",
  },
  {
    id: "msg-2",
    from: "member",
    text: "Wa'alaikumussalam. Insya Allah minggu ini kami urus vaksinnya. Terima kasih.",
    time: "2026-08-07 10:30",
  },
  {
    id: "msg-3",
    from: "agent",
    text: "Sama-sama pak. Untuk perlengkapan (batik, syal, audio guide) akan kami serahkan saat manasik mendatang.",
    time: "2026-08-07 10:35",
  },
];

// Notifikasi
export const memberNotifications = [
  { id: "n-1", type: "PAYMENT", text: "Sisa tagihan Rp 80.000.000 jatuh tempo 30 Agu 2026.", time: "2 jam lalu", unread: true },
  { id: "n-2", type: "DOCUMENT", text: "Buku Vaksin Meningitis belum diupload — segera lengkapi.", time: "5 jam lalu", unread: true },
  { id: "n-3", type: "EQUIPMENT", text: "Perlengkapan batch 2 (batik, syal, audio guide) siap diambil saat manasik.", time: "1 hari lalu", unread: false },
  { id: "n-4", type: "INFO", text: "Jadwal Manasik Gelombang 1: 31 Agu 2026 di Kantor Light Water Jambi.", time: "2 hari lalu", unread: false },
];

// Aktivitas portal (feed)
export const memberActivity = [
  { id: 1, icon: "verify", text: "DP LW-2701 berhasil diverifikasi", time: "10 Agu 2026", color: "blue" },
  { id: 2, icon: "doc", text: "Dokumen Paspor & KTP terverifikasi", time: "3 Agu 2026", color: "emerald" },
  { id: 3, icon: "seat", text: "Seat 14A teralokasi (Saudia SV-817)", time: "2 Agu 2026", color: "amber" },
  { id: 4, icon: "pay", text: "Pembayaran DP awal Rp 5.000.000 diterima", time: "1 Agu 2026", color: "purple" },
  { id: 5, icon: "info", text: "Akun Jamaah JMH033611 dibuat", time: "1 Agu 2026", color: "slate" },
];

// Jadwal keberangkatan mini (target tren chart)
export const memberTimeline = [
  { month: "Agu", label: "Pembayaran & Dokumen", progress: 30 },
  { month: "Agu", label: "Manasik 1", progress: 45 },
  { month: "Sep", label: "Pelunasan", progress: 70 },
  { month: "Sep", label: "Keberangkatan", progress: 100 },
];
