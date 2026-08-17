"use client";

// ============================================================================
//  LIGHT WATER TOUR — JAMAAH / OPERATIONAL STORE (HYBRID PERSISTENCE)
//  ---------------------------------------------------------------------------
//  Single Source of Truth untuk data operasional & portal jamaah:
//    - Akun Jamaah & Sesi Auth
//    - Dokumen Persyaratan (Upload jamaah + Verifikasi/Tolak Admin)
//    - Diskusi / Chat 2 Arah (Inbox Admin + Chat Portal Member)
//    - Notifikasi & Broadcast
//    - Riwayat & Verifikasi Pembayaran (2-Way Balance Sync)
//    - Data Manifest, Rooming List, Bus Groups & Serah Terima Perlengkapan
//    - Jadwal Manasik & Lead Magnet E-Book
//
//  Disimpan di localStorage key `lw_jamaah_ops` & sinkron dengan Supabase.
// ============================================================================

import { useSyncExternalStore, useCallback, useMemo } from "react";
import {
  memberProfile,
  activeBooking,
  memberDocuments,
  memberDiscussions,
  memberNotifications,
  memberPayments,
  memberEquipment,
} from "@/data/memberData";

export const OPS_KEY = "lw_jamaah_ops";
const SCHEMA_VERSION = 4;

export function newOpsId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// Jamaah utama (demo) — dipakai portal member sebagai fallback.
export const PRIMARY_JAMAAH_CODE = memberProfile.code;

// Template 7 dokumen resmi wajib PPIU Kemenag
export const REQUIRED_DOCUMENTS_TEMPLATE = [
  { id: "doc-paspor", name: "Paspor", note: "Masa berlaku min. 8 bulan", status: "EMPTY" },
  { id: "doc-ktp", name: "KTP", note: "Sesuai NIK e-KTP", status: "EMPTY" },
  { id: "doc-kk", name: "Kartu Keluarga", note: "Scan/Foto lembar KK", status: "EMPTY" },
  { id: "doc-vaksin", name: "Buku Vaksin Meningitis", note: "Sertifikat Vaksin Internasional (ICV)", status: "EMPTY" },
  { id: "doc-photo", name: "Pas Photo 4x6", note: "Latar belakang putih/biru, close up 80%", status: "EMPTY" },
  { id: "doc-kemenag", name: "Endorsement Kemenag", note: "Surat rekomendasi resmi Kemenag", status: "EMPTY" },
  { id: "doc-tambahan", name: "Buku Nikah / Akta Lahir", note: "Bagi pasutri / anak di bawah umur", status: "EMPTY" },
];

// ---------------------------------------------------------------------------
// SEED DATA
// ---------------------------------------------------------------------------
function seedAccounts() {
  return [
    {
      code: memberProfile.code,
      fullName: memberProfile.fullName,
      email: memberProfile.email,
      phone: memberProfile.phone,
      nik: memberProfile.ktp,
      gender: memberProfile.gender,
      birthDate: memberProfile.birthDate,
      address: memberProfile.address,
      bookingId: "LW-2701",
      packageName: "Paket Umroh VIP Bintang 5 (12 Hari)",
      status: "ACTIVE",
      joinedAt: memberProfile.joinedAt,
      lastLogin: "2026-08-09 08:14",
    },
    {
      code: "JMH033612",
      fullName: "Hj. Siti Rahmawati",
      email: "demo@lightwater.id",
      phone: "0812-7766-5544",
      nik: "1502015504820002",
      gender: "Perempuan",
      birthDate: "1982-04-15",
      address: "Jl. Kolonel Abunjani No. 12, Kota Jambi",
      bookingId: "LW-2702",
      packageName: "Paket Umroh Reguler Super Hemat (12 Hari)",
      status: "ACTIVE",
      joinedAt: "2026-08-02",
      lastLogin: "2026-08-08 19:40",
    },
    {
      code: "JMH033613",
      fullName: "Drs. H. Bambang Subagyo",
      email: "bambang@mail.com",
      phone: "0853-1122-3344",
      nik: "1502011208750003",
      gender: "Laki-laki",
      birthDate: "1975-08-12",
      address: "Jl. Lintas Sumatera, Bungo, Jambi",
      bookingId: "LW-2703",
      packageName: "Paket Umroh Plus Wisata Turki (12 Hari)",
      status: "ACTIVE",
      joinedAt: "2026-08-04",
      lastLogin: "2026-08-05 11:02",
    },
  ];
}

function seedDocuments() {
  const mine = memberDocuments.map((d) => ({
    ...d,
    jamaahCode: memberProfile.code,
    jamaahName: memberProfile.fullName,
    fileName: d.uploadedAt ? `${d.name.toLowerCase().replace(/\s+/g, "-")}.jpg` : null,
    reviewNote: "",
  }));

  const sitiDocs = [
    {
      id: "doc-siti-1",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Paspor",
      status: "VERIFIED",
      uploadedAt: "2026-08-08",
      note: "Aktif s.d 2030-11-20",
      fileName: "paspor-siti.jpg",
      reviewNote: "Terverifikasi admin",
    },
    {
      id: "doc-siti-2",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "KTP",
      status: "VERIFIED",
      uploadedAt: "2026-08-08",
      note: "Sesuai e-KTP",
      fileName: "ktp-siti.jpg",
      reviewNote: "Terverifikasi admin",
    },
    {
      id: "doc-siti-3",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Buku Vaksin Meningitis",
      status: "PENDING",
      uploadedAt: "2026-08-08",
      note: "Menunggu verifikasi admin",
      fileName: "vaksin-siti.pdf",
      reviewNote: "",
    },
    {
      id: "doc-siti-4",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Kartu Keluarga",
      status: "VERIFIED",
      uploadedAt: "2026-08-08",
      note: "Lengkap",
      fileName: "kk-siti.pdf",
      reviewNote: "",
    },
    {
      id: "doc-siti-5",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Pas Photo 4x6",
      status: "VERIFIED",
      uploadedAt: "2026-08-08",
      note: "Background putih",
      fileName: "photo-siti.jpg",
      reviewNote: "",
    },
    {
      id: "doc-siti-6",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Endorsement Kemenag",
      status: "EMPTY",
      uploadedAt: null,
      note: "Diproses travel",
      fileName: null,
      reviewNote: "",
    },
    {
      id: "doc-siti-7",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      name: "Buku Nikah / Akta Lahir",
      status: "EMPTY",
      uploadedAt: null,
      note: "Opsional",
      fileName: null,
      reviewNote: "",
    },
  ];

  const others = [
    {
      id: "doc-o3",
      jamaahCode: "JMH033613",
      jamaahName: "Drs. H. Bambang Subagyo",
      name: "Paspor",
      status: "REJECTED",
      uploadedAt: "2026-08-06",
      note: "Masa berlaku < 8 bulan",
      fileName: "paspor-bambang.jpg",
      reviewNote: "Paspor kadaluarsa 2026-10-01. Mohon perpanjang lebih dulu.",
    },
  ];

  return [...mine, ...sitiDocs, ...others];
}

function seedThreads() {
  return [
    {
      id: "thr-1",
      jamaahCode: memberProfile.code,
      jamaahName: memberProfile.fullName,
      bookingId: "LW-2701",
      unreadByAdmin: 0,
      unreadByMember: 0,
      updatedAt: "2026-08-07 10:35",
      messages: memberDiscussions.map((m) => ({ ...m })),
    },
    {
      id: "thr-2",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      bookingId: "LW-2702",
      unreadByAdmin: 1,
      unreadByMember: 0,
      updatedAt: "2026-08-09 07:20",
      messages: [
        {
          id: "m-201",
          from: "member",
          text: "Assalamu'alaikum, saya sudah transfer pelunasan kemarin via Bank Mandiri. Mohon dicek ya pak.",
          time: "2026-08-09 07:10",
        },
        {
          id: "m-202",
          from: "member",
          text: "Bukti transfernya sudah saya upload di menu dokumen.",
          time: "2026-08-09 07:20",
        },
      ],
    },
    {
      id: "thr-3",
      jamaahCode: "JMH033613",
      jamaahName: "Drs. H. Bambang Subagyo",
      bookingId: "LW-2703",
      unreadByAdmin: 1,
      unreadByMember: 0,
      updatedAt: "2026-08-08 16:45",
      messages: [
        {
          id: "m-301",
          from: "member",
          text: "Paspor saya ditolak, apakah bisa dibantu proses perpanjangannya di Jambi?",
          time: "2026-08-08 16:45",
        },
      ],
    },
  ];
}

function seedNotifications() {
  return [
    ...memberNotifications.map((n) => ({
      ...n,
      jamaahCode: memberProfile.code,
      audience: "SINGLE",
      sentAt: "2026-08-08",
    })),
    {
      id: "n-siti-1",
      type: "PAYMENT",
      text: "Pembayaran Pelunasan Rp 114.000.000 (Paket Super Hemat) telah diverifikasi sah.",
      time: "Kemarin",
      sentAt: "2026-08-08",
      jamaahCode: "JMH033612",
      audience: "SINGLE",
      unread: false,
    },
    {
      id: "n-siti-2",
      type: "INFO",
      text: "Jadwal Manasik Akbar: 12 September 2026 di Aula Light Water Tour Jambi.",
      time: "2 hari lalu",
      sentAt: "2026-08-07",
      jamaahCode: "JMH033612",
      audience: "ALL",
      unread: true,
    },
  ];
}

function seedPayments() {
  return [
    ...memberPayments.map((p) => ({
      ...p,
      jamaahCode: memberProfile.code,
      jamaahName: memberProfile.fullName,
      bookingId: "LW-2701",
    })),
    {
      id: "pay-siti-1",
      code: "TRX-LUNAS-002",
      type: "Pelunasan 100%",
      amount: 114000000,
      date: "2026-08-02",
      method: "Bank Mandiri",
      status: "VERIFIED",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      bookingId: "LW-2702",
    },
    {
      id: "pay-bambang-1",
      code: "TRX-DP-003",
      type: "DP Awal (5 Jt)",
      amount: 10000000,
      date: "2026-08-04",
      method: "Scan QRIS",
      status: "PENDING",
      jamaahCode: "JMH033613",
      jamaahName: "Drs. H. Bambang Subagyo",
      bookingId: "LW-2703",
    },
  ];
}

function seedBookings() {
  return [
    {
      id: "LW-2701",
      jamaahCode: memberProfile.code,
      jamaahName: memberProfile.fullName,
      packageName: activeBooking.packageName,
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
      status: "DP_VERIFIED",
      paymentMethod: "Bank BCA",
      seatNo: "14A",
      roomAlloc: "Makkah Rm 402 / Madinah Rm 310",
      muthawwif: "Ustadz H. M. Ridwan, Lc.",
      bus: "Bus 1 Executive VIP",
      vaBni: "9899 7701 2345 6789",
      vaBsi: "7812 0099 8877 6655",
      createdAt: "2026-08-01",
    },
    {
      id: "LW-2702",
      jamaahCode: "JMH033612",
      jamaahName: "Hj. Siti Rahmawati",
      packageName: "Paket Umroh Reguler Super Hemat (12 Hari)",
      category: "Reguler",
      airline: "Garuda Indonesia GA-980 (Direct)",
      hotelMakkah: "Anjum Hotel Makkah (⭐️5)",
      hotelMadinah: "Al Aqeeq Madinah (⭐️5)",
      departureDate: "10 Oktober 2026",
      returnDate: "21 Oktober 2026",
      daysLeft: 63,
      roomType: "Triple Room",
      jemaahCount: 3,
      totalPrice: 114000000,
      paidAmount: 114000000,
      status: "LUNAS",
      paymentMethod: "Bank Mandiri",
      seatNo: "22C",
      roomAlloc: "Makkah Rm 505 / Madinah Rm 204",
      muthawwif: "Ustadz Drs. H. Ansori",
      bus: "Bus 2 Executive VIP",
      vaBni: "9899 7702 3344 5566",
      vaBsi: "7812 0099 3322 1100",
      createdAt: "2026-08-02",
    },
    {
      id: "LW-2703",
      jamaahCode: "JMH033613",
      jamaahName: "Drs. H. Bambang Subagyo",
      packageName: "Paket Umroh Plus Wisata Turki (12 Hari)",
      category: "Plus Turkey",
      airline: "Turkish Airlines TK-57",
      hotelMakkah: "Swissotel Makkah (⭐️5)",
      hotelMadinah: "Pullman Madinah (⭐️5)",
      departureDate: "15 November 2026",
      returnDate: "27 November 2026",
      daysLeft: 99,
      roomType: "Double Room",
      jemaahCount: 2,
      totalPrice: 110000000,
      paidAmount: 10000000,
      status: "PENDING",
      paymentMethod: "Scan QRIS",
      seatNo: "18B",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      muthawwif: "Ustadz H. M. Ridwan, Lc.",
      bus: "Bus 1 Executive VIP",
      vaBni: "9899 7703 1122 3344",
      vaBsi: "7812 0099 5566 7788",
      createdAt: "2026-08-04",
    },
    {
      id: "LW-2408",
      jamaahCode: memberProfile.code,
      jamaahName: memberProfile.fullName,
      packageName: "Paket Umroh Reguler (Ummat) 2025",
      category: "Ummat",
      totalPrice: 28500000,
      paidAmount: 28500000,
      status: "SELESAI",
      departureDate: "Maret 2025",
      createdAt: "2025-01-15",
    },
  ];
}

function seedManifests() {
  return [
    {
      id: "MAN-01",
      bookingId: "LW-2701",
      jamaahCode: memberProfile.code,
      fullName: "H. Ahmad Fauzi",
      passportNo: "A-9812401",
      passportExpiry: "2031-05-12",
      nik: "1502010101800001",
      birthPlace: "Jambi",
      birthDate: "1972-03-12",
      fatherName: "H. Fauzi (Alm)",
      bloodType: "O",
      emergencyContact: "Hj. Siti Rahmawati — 0812-7766-5544",
      flightCode: "Saudia SV-817",
      seatNo: "14A",
      roomAlloc: "Makkah Rm 402 / Madinah Rm 310",
      status: "VERIFIED",
    },
    {
      id: "MAN-02",
      bookingId: "LW-2702",
      jamaahCode: "JMH033612",
      fullName: "Hj. Siti Rahmawati",
      passportNo: "B-7719202",
      passportExpiry: "2030-11-20",
      nik: "1502015504820002",
      birthPlace: "Muaro Jambi",
      birthDate: "1982-04-15",
      fatherName: "H. Abdullah",
      bloodType: "A",
      emergencyContact: "H. Ahmad Fauzi — 0813-7890-1234",
      flightCode: "Garuda GA-980",
      seatNo: "22C",
      roomAlloc: "Makkah Rm 505 / Madinah Rm 204",
      status: "VERIFIED",
    },
    {
      id: "MAN-03",
      bookingId: "LW-2703",
      jamaahCode: "JMH033613",
      fullName: "Drs. H. Bambang Subagyo",
      passportNo: "A-5529108",
      passportExpiry: "2026-10-01",
      nik: "1502011208750003",
      birthPlace: "Bungo",
      birthDate: "1975-08-12",
      fatherName: "H. Subagyo (Alm)",
      bloodType: "B",
      emergencyContact: "Ibu Nurhayati — 0852-6611-2233",
      flightCode: "Turkish TK-57",
      seatNo: "18B",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      status: "EXPIRING",
    },
  ];
}

function seedRoomingList() {
  return [
    { id: "rm-101", hotel: "Pullman Zamzam Makkah", roomNo: "Kamar 402 (Quad)", type: "Quad (4 Bed)", occupants: ["H. Ahmad Fauzi", "Bpk. Suryadi", "Bpk. Faisal", "Bpk. Hendra"], status: "CONFIRMED" },
    { id: "rm-102", hotel: "Pullman Zamzam Makkah", roomNo: "Kamar 505 (Double)", type: "Double (2 Bed)", occupants: ["Hj. Siti Rahmawati", "Hj. Aminah"], status: "CONFIRMED" },
    { id: "rm-103", hotel: "Grand Millennium Madinah", roomNo: "Kamar 310 (Triple)", type: "Triple (3 Bed)", occupants: ["Drs. H. Bambang Subagyo", "Bpk. Zulkifli", "Bpk. Herman"], status: "PENDING" },
  ];
}

function seedBusGroups() {
  return [
    { id: "bus-1", busName: "Bus 1 Executive VIP (Mercedes 50 Seat)", leadMuthawwif: "Ustadz H. M. Ridwan, Lc.", totalPilgrims: 45, status: "READY" },
    { id: "bus-2", busName: "Bus 2 Executive VIP (Mercedes 50 Seat)", leadMuthawwif: "Ustadz Drs. H. Ansori", totalPilgrims: 40, status: "READY" },
  ];
}

function seedEquipmentChecklist() {
  return [
    { id: "eq-1", jamaahCode: memberProfile.code, jamaahName: "H. Ahmad Fauzi", koper: true, ihramMukena: true, batik: true, idCard: true, status: "SELESAI" },
    { id: "eq-2", jamaahCode: "JMH033612", jamaahName: "Hj. Siti Rahmawati", koper: true, ihramMukena: true, batik: true, idCard: true, status: "SELESAI" },
    { id: "eq-3", jamaahCode: "JMH033613", jamaahName: "Drs. H. Bambang Subagyo", koper: true, ihramMukena: false, batik: true, idCard: false, status: "PROSES" },
  ];
}

function seedLeadMagnet() {
  return [
    {
      id: "lm-1",
      name: "Bpk. Zulkifli",
      phone: "081266778899",
      source: "E-Book Manasik",
      createdAt: "2026-08-08 14:22",
      status: "NEW",
    },
  ];
}

function seedManasik() {
  return [
    { id: "mn-1", title: "Manasik Persiapan Umroh (Tatacara Ihram & Miqat)", date: "2026-09-12", time: "08:00–12:00 WIB", location: "Aula Light Water Tour, Jl. Jend. Sudirman No. 45 Jambi", status: "TERBUKA", attendees: 42, note: "Wajib diikuti seluruh jamaah kloter September 2026." },
    { id: "mn-2", title: "Simulasi Thawaf & Sa'i (Praktik Langsung Miniatur Ka'bah)", date: "2026-09-19", time: "13:00–16:00 WIB", location: "Masjid Agung Al-Falah (Masjid Seribu Tiang) Jambi", status: "TERBUKA", attendees: 38, note: "Membawa mukena/seragam ihram putih." },
    { id: "mn-3", title: "Bimbingan Spiritual, Doa Khusus & Pelepasan Rombongan", date: "2026-09-26", time: "19:00–21:00 WIB", location: "Aula Light Water Tour Jambi", status: "TERBUKA", attendees: 30, note: "Pembicara: Ustadz H. M. Ridwan, Lc." },
  ];
}

export function buildDefaultOps() {
  return {
    __v: SCHEMA_VERSION,
    accounts: seedAccounts(),
    documents: seedDocuments(),
    threads: seedThreads(),
    notifications: seedNotifications(),
    payments: seedPayments(),
    bookings: seedBookings(),
    manifests: seedManifests(),
    roomingList: seedRoomingList(),
    busGroups: seedBusGroups(),
    equipmentChecklist: seedEquipmentChecklist(),
    equipmentHandover: memberEquipment.map((e) => ({ ...e, jamaahCode: memberProfile.code, jamaahName: memberProfile.fullName })),
    leadMagnet: seedLeadMagnet(),
    manasik: seedManasik(),
  };
}

// ---------------------------------------------------------------------------
// STORE CORE
// ---------------------------------------------------------------------------
let memoryCache = null;
const listeners = new Set();

function readRaw() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(OPS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.__v !== SCHEMA_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeRaw(data) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(OPS_KEY, JSON.stringify(data));
  } catch {
    /* ignore storage error */
  }
}

const SERVER_SNAPSHOT = buildDefaultOps();
function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function getSnapshot() {
  if (memoryCache) return memoryCache;
  const stored = readRaw();
  if (stored) {
    memoryCache = stored;
  } else {
    memoryCache = buildDefaultOps();
    writeRaw(memoryCache);
  }
  return memoryCache;
}

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (e) => {
    if (e.key === OPS_KEY) {
      memoryCache = readRaw() || buildDefaultOps();
      emit();
    }
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

export function setOps(updater) {
  const current = getSnapshot();
  const next = typeof updater === "function" ? updater(current) : { ...current, ...updater };
  memoryCache = { ...next, __v: SCHEMA_VERSION };
  writeRaw(memoryCache);
  emit();
  return memoryCache;
}

export function resetOps() {
  memoryCache = buildDefaultOps();
  writeRaw(memoryCache);
  emit();
  return memoryCache;
}

export function useOps() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useOpsSlice(key) {
  const all = useOps();
  return all?.[key];
}

// ---------------------------------------------------------------------------
// MODUL OPERASIONAL — VERIFIKASI & UPLOAD DOKUMEN JAMAAH
// ----------------------------------------------------------------------------
// Menyediakan hook manajemen 7 dokumen resmi wajib PPIU Kemenag RI.
// Otomatis men-generate template dokumen jika akun jamaah baru belum memiliki berkas.
// ---------------------------------------------------------------------------
export function useDocuments(jamaahCode) {
  const documentsSlice = useOpsSlice("documents");
  
  const items = useMemo(() => {
    const all = documentsSlice || [];
    if (!jamaahCode) return all;
    const filtered = all.filter((d) => d.jamaahCode === jamaahCode);
    if (filtered.length > 0) return filtered;
    
    // Inisialisasi otomatis template 7 dokumen resmi bagi jamaah baru
    return REQUIRED_DOCUMENTS_TEMPLATE.map((tpl, i) => ({
      id: `doc-${jamaahCode}-${i + 1}`,
      jamaahCode,
      jamaahName: "",
      name: tpl.name,
      status: tpl.status,
      uploadedAt: null,
      note: tpl.note,
      fileName: null,
      reviewNote: "",
    }));
  }, [documentsSlice, jamaahCode]);

  // Fungsi verifikasi/penolakan dokumen oleh tim operasional admin
  const review = useCallback((id, status, reviewNote = "") => {
    setOps((prev) => ({
      ...prev,
      documents: (prev.documents || []).map((d) =>
        d.id === id
          ? {
              ...d,
              status,
              reviewNote,
              note:
                status === "VERIFIED"
                  ? "Terverifikasi admin"
                  : status === "REJECTED"
                  ? reviewNote || "Perlu revisi"
                  : d.note,
            }
          : d
      ),
    }));
  }, []);

  // Fungsi pengunggahan dokumen oleh jamaah melalui Portal Member
  const upload = useCallback((doc) => {
    setOps((prev) => {
      const list = prev.documents || [];
      const exists = list.some((d) => d.id === doc.id || (d.jamaahCode === doc.jamaahCode && d.name === doc.name));
      const payload = {
        ...doc,
        status: "PENDING",
        uploadedAt: new Date().toISOString().slice(0, 10),
        note: `Menunggu verifikasi admin (file: ${doc.fileName || "dokumen"})`,
      };
      return {
        ...prev,
        documents: exists
          ? list.map((d) => (d.id === doc.id || (d.jamaahCode === doc.jamaahCode && d.name === doc.name) ? { ...d, ...payload } : d))
          : [payload, ...list],
      };
    });
  }, []);

  return { items, review, upload };
}

// ---------------------------------------------------------------------------
// MODUL LAYANAN PELANGGAN — CHAT / THREAD KONSULTASI 2 ARAH
// ----------------------------------------------------------------------------
// Komunikasi interaktif antara Customer Service Travel (agent) & Jamaah (member)
// ---------------------------------------------------------------------------
export function useThreads(jamaahCode) {
  const threadsSlice = useOpsSlice("threads");
  
  const items = useMemo(() => {
    const all = threadsSlice || [];
    if (!jamaahCode) return all;
    const filtered = all.filter((t) => t.jamaahCode === jamaahCode);
    if (filtered.length > 0) return filtered;
    
    // Inisialisasi ruang obrolan default jika belum ada
    return [
      {
        id: `thr-${jamaahCode}`,
        jamaahCode,
        jamaahName: "Jamaah",
        bookingId: "",
        unreadByAdmin: 0,
        unreadByMember: 0,
        updatedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        messages: [
          {
            id: `msg-welcome-${jamaahCode}`,
            from: "agent", // 'agent' merujuk pada Customer Service / Admin Travel
            text: "Assalamu'alaikum, selamat datang di layanan konsultasi Light Water Tour. Silakan ajukan pertanyaan seputar paket, dokumen, jadwal manasik, atau teknis keberangkatan Anda.",
            time: "Baru saja",
          },
        ],
      },
    ];
  }, [threadsSlice, jamaahCode]);

  // Mengirim pesan baru ke dalam thread diskusi
  const sendMessage = useCallback((threadId, from, text, extraInfo = {}) => {
    if (!text || !text.trim()) return;
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    
    setOps((prev) => {
      const list = prev.threads || [];
      const exists = list.some((t) => t.id === threadId);
      
      const newMsg = { id: newOpsId("m"), from, text: text.trim(), time: stamp };
      
      if (exists) {
        return {
          ...prev,
          threads: list.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  updatedAt: stamp,
                  unreadByAdmin: from === "member" ? (t.unreadByAdmin || 0) + 1 : 0,
                  unreadByMember: from === "agent" ? (t.unreadByMember || 0) + 1 : t.unreadByMember,
                  messages: [...t.messages, newMsg],
                }
              : t
          ),
        };
      }
      
      // Buat thread baru jika belum terdaftar sebelumnya
      const newThread = {
        id: threadId || newOpsId("thr"),
        jamaahCode: extraInfo.jamaahCode || jamaahCode,
        jamaahName: extraInfo.jamaahName || "Jamaah",
        bookingId: extraInfo.bookingId || "",
        unreadByAdmin: from === "member" ? 1 : 0,
        unreadByMember: from === "agent" ? 1 : 0,
        updatedAt: stamp,
        messages: [
          {
            id: newOpsId("m-welcome"),
            from: "agent",
            text: "Assalamu'alaikum, selamat datang di layanan konsultasi Light Water Tour.",
            time: stamp,
          },
          newMsg,
        ],
      };
      return { ...prev, threads: [newThread, ...list] };
    });
  }, [jamaahCode]);

  // Menandai pesan sebagai telah dibaca
  const markRead = useCallback((threadId, role) => {
    setOps((prev) => ({
      ...prev,
      threads: (prev.threads || []).map((t) =>
        t.id === threadId
          ? {
              ...t,
              unreadByAdmin: role === "admin" ? 0 : t.unreadByAdmin,
              unreadByMember: role === "member" ? 0 : t.unreadByMember,
            }
          : t
      ),
    }));
  }, []);

  return { items, sendMessage, markRead };
}

// ---------------------------------------------------------------------------
// MODUL NOTIFIKASI & PENGUMUMAN
// ----------------------------------------------------------------------------
// Mengelola notifikasi siaran publik maupun pengumuman khusus jamaah tertentu
// ---------------------------------------------------------------------------
export function useNotifications(jamaahCode) {
  const notifSlice = useOpsSlice("notifications");
  
  const items = useMemo(() => {
    const all = notifSlice || [];
    return jamaahCode
      ? all.filter((n) => n.audience === "ALL" || n.jamaahCode === jamaahCode)
      : all;
  }, [notifSlice, jamaahCode]);

  // Mengirim notifikasi baru
  const send = useCallback(({ type, text, audience, jamaahCode: target }) => {
    const now = new Date();
    setOps((prev) => ({
      ...prev,
      notifications: [
        {
          id: newOpsId("n"),
          type: type || "INFO",
          text,
          audience: audience || "ALL",
          jamaahCode: audience === "ALL" ? null : target,
          time: "Baru saja",
          sentAt: now.toISOString().slice(0, 10),
          unread: true,
        },
        ...(prev.notifications || []),
      ],
    }));
  }, []);

  // Menandai seluruh notifikasi telah dibaca
  const markAllRead = useCallback((code) => {
    setOps((prev) => ({
      ...prev,
      notifications: (prev.notifications || []).map((n) =>
        !code || n.jamaahCode === code || n.audience === "ALL" ? { ...n, unread: false } : n
      ),
    }));
  }, []);

  // Menghapus notifikasi
  const remove = useCallback((id) => {
    setOps((prev) => ({
      ...prev,
      notifications: (prev.notifications || []).filter((n) => n.id !== id),
    }));
  }, []);

  return { items, send, markAllRead, remove };
}

// ---------------------------------------------------------------------------
// MODUL MANAJEMEN AKUN JAMAAH
// ----------------------------------------------------------------------------
// Sinkronisasi data identitas, NIK, kontak, dan status keanggotaan jamaah
// ---------------------------------------------------------------------------
export function useAccounts() {
  const items = useOpsSlice("accounts") || [];

  const save = useCallback((acc) => {
    setOps((prev) => {
      const list = prev.accounts || [];
      const exists = list.some((a) => a.code === acc.code || (acc.email && a.email?.toLowerCase() === acc.email?.toLowerCase()));
      return {
        ...prev,
        accounts: exists
          ? list.map((a) => (a.code === acc.code || (acc.email && a.email?.toLowerCase() === acc.email?.toLowerCase()) ? { ...a, ...acc } : a))
          : [{ ...acc }, ...list],
      };
    });
  }, []);

  const setStatus = useCallback((code, status) => {
    setOps((prev) => ({
      ...prev,
      accounts: (prev.accounts || []).map((a) => (a.code === code ? { ...a, status } : a)),
    }));
  }, []);

  const remove = useCallback((code) => {
    setOps((prev) => ({
      ...prev,
      accounts: (prev.accounts || []).filter((a) => a.code !== code),
    }));
  }, []);

  return { items, save, setStatus, remove };
}

// ---------------------------------------------------------------------------
// MODUL PEMBAYARAN & SINKRONISASI 2-WAY BALANCE
// ----------------------------------------------------------------------------
// Pencatatan setoran DP, pelunasan bertahap, serta verifikasi bukti transfer
// ---------------------------------------------------------------------------
export function usePaymentsOps(jamaahCode) {
  const paymentsSlice = useOpsSlice("payments");
  
  const items = useMemo(() => {
    const all = paymentsSlice || [];
    return jamaahCode ? all.filter((p) => p.jamaahCode === jamaahCode) : all;
  }, [paymentsSlice, jamaahCode]);

  // Verifikasi transaksi pembayaran dan sinkronkan total terbayar ke booking terkait
  const verify = useCallback((id, status) => {
    setOps((prev) => {
      const payments = prev.payments || [];
      const targetPay = payments.find((p) => p.id === id);
      
      const updatedPayments = payments.map((p) => (p.id === id ? { ...p, status } : p));
      
      // Jika status menjadi VERIFIED, perbarui akumulasi dana lunas/DP pada booking
      let updatedBookings = prev.bookings || [];
      if (targetPay && status === "VERIFIED") {
        updatedBookings = updatedBookings.map((b) => {
          if (b.id === targetPay.bookingId || b.jamaahCode === targetPay.jamaahCode) {
            const newPaid = (parseInt(b.paidAmount) || 0) + (parseInt(targetPay.amount) || 0);
            const isFull = newPaid >= (parseInt(b.totalPrice) || 0);
            return {
              ...b,
              paidAmount: newPaid,
              status: isFull ? "LUNAS" : "DP_VERIFIED",
            };
          }
          return b;
        });
      }

      return {
        ...prev,
        payments: updatedPayments,
        bookings: updatedBookings,
      };
    });
  }, []);

  const add = useCallback((payment) => {
    setOps((prev) => ({
      ...prev,
      payments: [{ id: newOpsId("pay"), ...payment }, ...(prev.payments || [])],
    }));
  }, []);

  return { items, verify, add };
}

// ---------------------------------------------------------------------------
// MODUL MANAJEMEN BOOKING PAKET UMROH & HAJI
// ----------------------------------------------------------------------------
// Mengelola data pemesanan paket, pilihan tipe kamar, dan status keberangkatan
// ---------------------------------------------------------------------------
export function useBookings(jamaahCode) {
  const bookingsSlice = useOpsSlice("bookings");
  
  const items = useMemo(() => {
    const all = bookingsSlice || [];
    return jamaahCode ? all.filter((b) => b.jamaahCode === jamaahCode) : all;
  }, [bookingsSlice, jamaahCode]);

  const saveBooking = useCallback((booking) => {
    setOps((prev) => {
      const list = prev.bookings || [];
      const exists = list.some((b) => b.id === booking.id);
      return {
        ...prev,
        bookings: exists
          ? list.map((b) => (b.id === booking.id ? { ...b, ...booking } : b))
          : [{ ...booking }, ...list],
      };
    });
  }, []);

  const updateBookingStatus = useCallback((id, status) => {
    setOps((prev) => ({
      ...prev,
      bookings: (prev.bookings || []).map((b) => (b.id === id ? { ...b, status } : b)),
    }));
  }, []);

  return { items, saveBooking, updateBookingStatus };
}

// ---------------------------------------------------------------------------
// MODUL MANIFEST OPERASIONAL & PENERBANGAN
// ----------------------------------------------------------------------------
// Sinkronisasi data manifest resmi untuk maskapai dan keimigrasian
// ---------------------------------------------------------------------------
export function useManifests(jamaahCode) {
  const manifestsSlice = useOpsSlice("manifests");
  
  const items = useMemo(() => {
    const all = manifestsSlice || [];
    return jamaahCode ? all.filter((m) => m.jamaahCode === jamaahCode) : all;
  }, [manifestsSlice, jamaahCode]);

  const saveManifest = useCallback((manifest) => {
    setOps((prev) => {
      const list = prev.manifests || [];
      const exists = list.some((m) => m.id === manifest.id || m.jamaahCode === manifest.jamaahCode);
      return {
        ...prev,
        manifests: exists
          ? list.map((m) => (m.id === manifest.id || m.jamaahCode === manifest.jamaahCode ? { ...m, ...manifest } : m))
          : [{ id: newOpsId("man"), ...manifest }, ...list],
      };
    });
  }, []);

  return { items, saveManifest };
}


// ---------------------------------------------------------------------------
// AKSI — OPERASIONAL PENATAAN KAMAR & BUS
// ---------------------------------------------------------------------------
export function useRoomingList() {
  const items = useOpsSlice("roomingList") || [];
  const save = useCallback((room) => {
    setOps((prev) => {
      const list = prev.roomingList || [];
      const exists = list.some((r) => r.id === room.id);
      return {
        ...prev,
        roomingList: exists ? list.map((r) => (r.id === room.id ? { ...r, ...room } : r)) : [...list, room],
      };
    });
  }, []);
  const remove = useCallback((id) => {
    setOps((prev) => ({ ...prev, roomingList: (prev.roomingList || []).filter((r) => r.id !== id) }));
  }, []);
  return { items, save, remove };
}

export function useBusGroups() {
  const items = useOpsSlice("busGroups") || [];
  const save = useCallback((bus) => {
    setOps((prev) => {
      const list = prev.busGroups || [];
      const exists = list.some((b) => b.id === bus.id);
      return {
        ...prev,
        busGroups: exists ? list.map((b) => (b.id === bus.id ? { ...b, ...bus } : b)) : [...list, bus],
      };
    });
  }, []);
  const remove = useCallback((id) => {
    setOps((prev) => ({ ...prev, busGroups: (prev.busGroups || []).filter((b) => b.id !== id) }));
  }, []);
  return { items, save, remove };
}

export function useEquipmentChecklist() {
  const items = useOpsSlice("equipmentChecklist") || [];
  const toggleItem = useCallback((id, field) => {
    setOps((prev) => ({
      ...prev,
      equipmentChecklist: (prev.equipmentChecklist || []).map((it) => {
        if (it.id === id) {
          const updated = { ...it, [field]: !it[field] };
          const done = updated.koper && updated.ihramMukena && updated.batik && updated.idCard;
          return { ...updated, status: done ? "SELESAI" : "PROSES" };
        }
        return it;
      }),
    }));
  }, []);
  const save = useCallback((it) => {
    setOps((prev) => {
      const list = prev.equipmentChecklist || [];
      const exists = list.some((e) => e.id === it.id);
      return {
        ...prev,
        equipmentChecklist: exists ? list.map((e) => (e.id === it.id ? { ...e, ...it } : e)) : [...list, it],
      };
    });
  }, []);
  return { items, toggleItem, save };
}

// ---------------------------------------------------------------------------
// AKSI — LEAD MAGNET (E-Book / Manasik)
// ---------------------------------------------------------------------------
export function useLeadMagnet() {
  const items = useOpsSlice("leadMagnet") || [];

  const capture = useCallback(({ name, phone, source }) => {
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    setOps((prev) => ({
      ...prev,
      leadMagnet: [
        {
          id: newOpsId("lm"),
          name,
          phone,
          source: source || "E-Book Manasik",
          createdAt: stamp,
          status: "NEW",
        },
        ...(prev.leadMagnet || []),
      ],
    }));
  }, []);

  const setStatus = useCallback((id, status) => {
    setOps((prev) => ({
      ...prev,
      leadMagnet: (prev.leadMagnet || []).map((l) => (l.id === id ? { ...l, status } : l)),
    }));
  }, []);

  const remove = useCallback((id) => {
    setOps((prev) => ({
      ...prev,
      leadMagnet: (prev.leadMagnet || []).filter((l) => l.id !== id),
    }));
  }, []);

  return { items, capture, setStatus, remove };
}

// ---------------------------------------------------------------------------
// AKSI — MANASIK (jadwal bimbingan)
// ---------------------------------------------------------------------------
export function useManasik() {
  const items = useOpsSlice("manasik") || [];
  const setAll = useCallback((next) => {
    setOps((prev) => ({ ...prev, manasik: next }));
  }, []);
  const add = useCallback((m) => {
    setOps((prev) => ({ ...prev, manasik: [{ id: newOpsId("mn"), ...m }, ...(prev.manasik || [])] }));
  }, []);
  const remove = useCallback((id) => {
    setOps((prev) => ({ ...prev, manasik: (prev.manasik || []).filter((m) => m.id !== id) }));
  }, []);
  return { items, setAll, add, remove };
}

/** Helper non-hook: dipakai di event handler form publik. */
export function captureLeadMagnet({ name, phone, source }) {
  const now = new Date();
  const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
  setOps((prev) => ({
    ...prev,
    leadMagnet: [
      {
        id: newOpsId("lm"),
        name,
        phone,
        source: source || "E-Book Manasik",
        createdAt: stamp,
        status: "NEW",
      },
      ...(prev.leadMagnet || []),
    ],
  }));
}
