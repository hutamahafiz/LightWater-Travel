"use client";

// ============================================================================
//  LIGHT WATER TOUR — CONTENT STORE (SINGLE SOURCE OF TRUTH)
//  ---------------------------------------------------------------------------
//  FASE HYBRID: localStorage sebagai cache cepat, Supabase sebagai sumber data.
//
//  Alur data:
//     Supabase (DB)  ──► localStorage (cache) ──► Website + Admin
//     Admin CMS edit ──► Supabase (upsert) + localStorage sync
//
//  Fallback: jika Supabase tidak tersedia → tetap pakai localStorage/seed.
//  Interface (hooks, exports) TIDAK BERUBAH — kompatibel penuh.
// ============================================================================

import { useSyncExternalStore, useCallback, useEffect } from "react";
import {
  companyInfo as seedCompanyInfo,
  packagesData as seedPackages,
  blogPosts as seedBlogPosts,
  galleryImages as seedGallery,
  youtubeVideos as seedVideos,
  testimonials as seedTestimonials,
  scheduleList as seedSchedule,
  equipmentData as seedEquipment,
} from "@/data/travelData";

export const CONTENT_KEY = "lw_content";

// Naikkan versi ini kalau struktur seed berubah → store lama otomatis di-reseed.
const SCHEMA_VERSION = 5;

// ---------------------------------------------------------------------------
// Helper: slug & id
// ---------------------------------------------------------------------------
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function newId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// ---------------------------------------------------------------------------
// SEED NORMALIZATION
// Data publik lama tidak punya `id` / field lengkap. Di sini kita rapikan supaya
// admin & website memakai bentuk yang PERSIS SAMA.
// ---------------------------------------------------------------------------

// GALERI: publik hanya punya {title, category, url} → tambah id + status.
function seedGalleryNormalized() {
  return seedGallery.map((g, i) => ({
    id: `gal-${i + 1}`,
    title: g.title,
    category: g.category,
    url: g.url,
    status: "PUBLISHED",
    order: i + 1,
  }));
}

// VIDEO: satukan field admin (`url`) dengan field website
// (`embedUrl`,`youtubeUrl`,`poster`,`desc`).
function seedVideosNormalized() {
  return seedVideos.map((v, i) => ({
    id: v.id || `vid-${i + 1}`,
    title: v.title,
    category: v.category,
    embedUrl: v.embedUrl,
    youtubeUrl: v.youtubeUrl,
    poster: v.poster,
    desc: v.desc,
    status: "PUBLISHED",
    order: i + 1,
  }));
}

// TESTIMONI: website pakai {name,city,package,comment,rating,date},
// admin dulu pakai {name,packageUsed,description,rating} → digabung.
function seedTestimonialsNormalized() {
  return seedTestimonials.map((t, i) => ({
    id: `test-${i + 1}`,
    name: t.name,
    city: t.city || "Jambi",
    packageUsed: t.package || t.packageUsed || "",
    rating: t.rating ?? 5,
    comment: t.comment || t.description || "",
    date: t.date || "",
    status: "PUBLISHED",
    order: i + 1,
  }));
}

function seedBlogNormalized() {
  return seedBlogPosts.map((p, i) => ({
    ...p,
    id: p.id || `post-${i + 1}`,
    slug: p.slug || slugify(p.title),
    status: "PUBLISHED",
  }));
}

function seedPackagesNormalized() {
  return seedPackages.map((p) => ({
    ...p,
    slug: p.slug || slugify(p.title),
    status: "PUBLISHED",
  }));
}

// JADWAL KEBERANGKATAN publik (scheduleList) — sebelumnya tidak ada di CMS.
function seedScheduleNormalized() {
  return seedSchedule.map((s, i) => ({
    id: `sch-${i + 1}`,
    month: s.month,
    date: s.date,
    duration: s.duration,
    category: s.category,
    seatTotal: s.seatTotal,
    seatFilled: s.seatFilled,
    status: s.status,
  }));
}

// PERLENGKAPAN pria/wanita — sebelumnya tidak ada di CMS.
function seedEquipmentNormalized() {
  const map = (arr, gender) =>
    arr.map((e, i) => ({
      id: `eqp-${gender}-${i + 1}`,
      gender,
      name: e.name,
      qty: e.qty,
      desc: e.desc,
    }));
  return [
    ...map(seedEquipment.male || [], "male"),
    ...map(seedEquipment.female || [], "female"),
  ];
}

// LEGALITAS & USP — bagian dari companyInfo, kini bisa diedit terpisah.
function seedLegalitiesNormalized() {
  return (seedCompanyInfo.legalities || []).map((l, i) => ({
    id: `leg-${i + 1}`,
    label: l.label,
    code: l.code,
    status: l.status,
    icon: l.icon,
  }));
}

function seedUspsNormalized() {
  return (seedCompanyInfo.usps || []).map((u, i) => ({
    id: `usp-${i + 1}`,
    title: u.title,
    desc: u.desc,
    icon: u.icon,
  }));
}

// PROFIL PERUSAHAAN — sumber tunggal untuk footer, navbar, WA, legality modal.
function seedProfileNormalized() {
  const { legalities, usps, ...rest } = seedCompanyInfo;
  return { ...rest, website: "lightwaterjambi.com" };
}

// FAQ — sudah ada di CMS tapi belum pernah tampil di website.
function seedFaqs() {
  return [
    {
      id: "faq-1",
      question: "Berapa DP awal untuk mengamankan seat umroh?",
      answer:
        "DP awal cukup Rp 5.000.000 per jamaah untuk mendapatkan nomor porsi keberangkatan dan mengunci harga paket.",
      category: "Pembayaran",
      order: 1,
    },
    {
      id: "faq-2",
      question: "Apakah pembuatan paspor dibantu tim Light Water?",
      answer:
        "Ya. Kami membantu penuh pengurusan paspor, visa umroh, serta penerbitan rekomendasi Kemenag untuk jemaah asal Jambi.",
      category: "Dokumen",
      order: 2,
    },
    {
      id: "faq-3",
      question: "Apakah harga paket sudah termasuk perlengkapan?",
      answer:
        "Sudah. Semua paket bersifat All-In: tiket pesawat, hotel, visa, konsumsi 3x sehari, bus AC executive, serta perlengkapan eksklusif 12 item.",
      category: "Paket & Harga",
      order: 3,
    },
    {
      id: "faq-4",
      question: "Bagaimana kalau saya batal berangkat?",
      answer:
        "Jemaah dapat mengajukan penjadwalan ulang keberangkatan. Ketentuan refund mengikuti kebijakan resmi PT. Light Water dan regulasi PPIU Kemenag RI.",
      category: "Kebijakan",
      order: 4,
    },
    {
      id: "faq-5",
      question: "Apakah ada bimbingan manasik sebelum berangkat?",
      answer:
        "Ada, gratis. Manasik diselenggarakan di Kantor Light Water Jambi bersama pembimbing ibadah bersertifikat, dilengkapi audio guide wireless.",
      category: "Manasik",
      order: 5,
    },
    {
      id: "faq-6",
      question: "Hotel yang digunakan berjarak berapa dari masjid?",
      answer:
        "Untuk paket VIP Bintang 5, hotel berada persis di pelataran Masjidil Haram & Masjid Nabawi (0-200 meter). Paket Ummat menggunakan hotel bintang 4 dengan jarak tempuh singkat.",
      category: "Akomodasi",
      order: 6,
    },
  ];
}

// TEASER HARGA di landing page — sebelumnya hardcoded di komponen.
function seedPriceTeasers() {
  return [
    {
      id: "umroh-hemat",
      title: "Umroh Hemat (Ummat)",
      badge: "PILIHAN UMMAT",
      badgeStyle: "bg-emerald-100 text-emerald-950 border-emerald-200/80",
      topBadge: "",
      startingPrice: "Rp 35.500.000",
      priceNote: "*Tergantung tipe kamar",
      hotel: "Hotel Bintang 4 Makkah & Madinah",
      highlights: [
        "Fasilitas Lengkap & Berstandar Resmi",
        "Garansi All-In & Tanpa Biaya Tersembunyi",
        "Pembimbing Ibadah dari Jambi",
      ],
      popular: false,
      order: 1,
    },
    {
      id: "umroh-vip",
      title: "Umroh VIP Bintang 5",
      badge: "PALING POPULER",
      badgeStyle: "bg-amber-100 text-amber-950 border-amber-300",
      topBadge: "PALING BANYAK DIPILIH",
      startingPrice: "Rp 45.000.000",
      priceNote: "*Tergantung tipe kamar",
      hotel: "Pullman Zamzam / Al Safwa Makkah (⭐️5)",
      highlights: [
        "Depan Pelataran Masjidil Haram",
        "Grand Millennium & Leader Muna Madinah",
        "Garansi All-In & Perlengkapan Premium",
      ],
      popular: true,
      order: 2,
    },
    {
      id: "umroh-ramadhan",
      title: "Umroh Ramadhan & Full Month",
      badge: "SPESIAL RAMADHAN",
      badgeStyle: "bg-orange-100 text-orange-950 border-orange-200/80",
      topBadge: "",
      startingPrice: "Rp 46.000.000",
      priceNote: "*Tergantung tipe kamar",
      hotel: "Hotel Makkah & Madinah (15 - 30 Hari)",
      highlights: [
        "Pilihan 15 Hari Awal / Akhir / Itikaf",
        "Full Ramadhan 30 Hari di Tanah Suci",
        "Shalat Idul Fitri di Masjidil Haram",
      ],
      popular: false,
      order: 3,
    },
    {
      id: "haji-plus",
      title: "Haji Plus Furoda Khusus",
      badge: "KUOTA TERBATAS",
      badgeStyle: "bg-rose-100 text-rose-950 border-rose-200/80",
      topBadge: "",
      startingPrice: "Rp 165.000.000",
      priceNote: "*Tergantung tipe kamar",
      hotel: "Fairmount Clock Tower & Dar Al Taqwa (⭐️5)",
      highlights: [
        "Tenda AC VIP Arafah & Mina",
        "Resmi PIHK Kemenag RI",
        "Dokter Pendamping 24 Jam",
      ],
      popular: false,
      order: 4,
    },
  ];
}

// BROSUR digital flipbook — sebelumnya hardcoded di DigitalFlipbookModal.
function seedBrochures() {
  return [
    { id: "brosur-vip", title: "Brosur Resmi Paket Umroh VIP Bintang 5 2026", category: "VIP Bintang 5", url: "/images/BROSUR-202646.jpg" },
    { id: "brosur-hemat", title: "Brosur Resmi Paket Umroh Hemat (Ummat) 2026", category: "Umroh Hemat", url: "/images/BROSUR-202647.jpg" },
    { id: "brosur-reguler", title: "Brosur Resmi Paket Umroh Reguler Nyaman 2026", category: "Umroh Reguler", url: "/images/BROSUR-202648.jpg" },
    { id: "brosur-turkey", title: "Brosur Resmi Umroh Plus Wisata Syariah Turkey 2026", category: "Umroh Plus Turkey", url: "/images/BROSUR-UMMAT-TURKEY10.jpg" },
    { id: "brosur-ramadan", title: "Brosur Spesial Umroh Akhir Ramadan & Lailatul Qadr", category: "Spesial Ramadan", url: "/images/umroh-ramadan.jpg" },
    { id: "poster-jambi", title: "Jadwal & Program Bimbingan Ibadah Jemaah Jambi", category: "Jadwal Jambi", url: "/images/poster-Bungo41-x50.jpg" },
    { id: "poster-kemenag", title: "Sertifikasi Legalitas PPIU & PIHK Resmi Kemenag RI", category: "Legalitas Kemenag", url: "/images/poster-kemenag.jpg" },
  ];
}

// ---------------------------------------------------------------------------
// DEFAULT CONTENT (dipakai saat localStorage masih kosong / versi lama)
// ---------------------------------------------------------------------------
export function buildDefaultContent() {
  return {
    __v: SCHEMA_VERSION,
    profile: seedProfileNormalized(),
    legalities: seedLegalitiesNormalized(),
    usps: seedUspsNormalized(),
    packages: seedPackagesNormalized(),
    posts: seedBlogNormalized(),
    galleries: seedGalleryNormalized(),
    videos: seedVideosNormalized(),
    testimonials: seedTestimonialsNormalized(),
    faqs: seedFaqs(),
    schedules: seedScheduleNormalized(),
    equipment: seedEquipmentNormalized(),
    priceTeasers: seedPriceTeasers(),
    brochures: seedBrochures(),
  };
}

// ---------------------------------------------------------------------------
// SUPABASE — mapping key store → nama tabel CMS
// ---------------------------------------------------------------------------
const CMS_TABLE_MAP = {
  packages:     "cms_packages",
  posts:        "cms_posts",
  galleries:    "cms_galleries",
  videos:       "cms_videos",
  testimonials: "cms_testimonials",
  faqs:         "cms_faqs",
  schedules:    "departures",
};
// Key yang disimpan di company_settings (singleton JSONB)
const SETTINGS_KEYS = new Set(["profile", "legalities", "usps", "priceTeasers", "brochures"]);
// DB column name map (camelCase store → snake_case DB)
const DB_COL = {
  packageName:    "package_name",
  hotelMakkah:    "hotel_makkah",
  hotelMadinah:   "hotel_madinah",
  brosurUrl:      "brosur_url",
  remainingSeats: "remaining_seats",
  totalSeats:     "total_seats",
  departureDates: "departure_dates",
  sortOrder:      "sort_order",
  publishedAt:    "published_at",
  packageUsed:    "package_used",
  reviewDate:     "review_date",
  embedUrl:       "embed_url",
  youtubeUrl:     "youtube_url",
  createdAt:      "created_at",
  updatedAt:      "updated_at",
};

/** Konversi satu row dari snake_case DB ke camelCase store */
function rowToStore(row) {
  if (!row || typeof row !== "object") return row;
  const out = {};
  const reverseMap = Object.fromEntries(Object.entries(DB_COL).map(([c, d]) => [d, c]));
  for (const [k, v] of Object.entries(row)) {
    const storeKey = reverseMap[k] || k;
    out[storeKey] = v;
  }
  return out;
}

/** Konversi satu item store ke snake_case untuk DB upsert */
function itemToDb(item) {
  if (!item || typeof item !== "object") return item;
  const out = {};
  for (const [k, v] of Object.entries(item)) {
    const dbKey = DB_COL[k] || k;
    // hapus field yang tidak ada di DB
    if (["__v", "slug"].includes(k)) { out[k] = v; continue; }
    out[dbKey] = v;
  }
  return out;
}

/** Lazy-import supabase client (browser only) */
let _sbClient = null;
async function getSb() {
  if (_sbClient) return _sbClient;
  if (typeof window === "undefined") return null;
  try {
    const { supabase } = await import("./supabaseClient");
    _sbClient = supabase;
    return _sbClient;
  } catch { return null; }
}

// ---------------------------------------------------------------------------
// STORE CORE — subscribe / getSnapshot (useSyncExternalStore)
// ---------------------------------------------------------------------------
let memoryCache = null;
const listeners = new Set();

function readRaw() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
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
    localStorage.setItem(CONTENT_KEY, JSON.stringify(data));
  } catch { /* storage penuh / private mode */ }
}

/**
 * Ambil data dari Supabase → simpan ke localStorage + update memoryCache.
 * Dipanggil sekali saat app mount (via useSupabaseSync()).
 */
export async function syncFromSupabase() {
  const sb = await getSb();
  if (!sb) return;
  try {
    const current = getSnapshot(); // ambil cache saat ini sebagai base
    const next = { ...current };

    // Fetch setiap tabel CMS
    for (const [storeKey, table] of Object.entries(CMS_TABLE_MAP)) {
      const { data, error } = await sb
        .from(table)
        .select("*")
        .is("deleted_at", null)
        .order("sort_order", { ascending: true, nullsFirst: false });
      if (!error && data?.length) {
        next[storeKey] = data.map(rowToStore);
      }
    }

    // Fetch company_settings
    const { data: settings } = await sb.from("company_settings").select("key, value");
    if (settings?.length) {
      for (const { key, value } of settings) {
        const storeKey = key === "price_teasers" ? "priceTeasers" : key;
        next[storeKey] = value;
      }
    }

    memoryCache = { ...next, __v: SCHEMA_VERSION };
    writeRaw(memoryCache);
    emit();
  } catch (e) {
    console.warn("[contentStore] syncFromSupabase error:", e?.message);
  }
}

/**
 * Upsert satu item ke Supabase.
 * Dipanggil dari setContent ketika ada perubahan.
 */
async function upsertToSupabase(storeKey, item) {
  const sb = await getSb();
  if (!sb || !item) return;

  // company_settings keys (profile, legalities, usps, priceTeasers, brochures)
  if (SETTINGS_KEYS.has(storeKey)) {
    const dbKey = storeKey === "priceTeasers" ? "price_teasers" : storeKey;
    await sb.from("company_settings").upsert({ key: dbKey, value: item }, { onConflict: "key" });
    return;
  }

  const table = CMS_TABLE_MAP[storeKey];
  if (!table) return;

  const dbItem = itemToDb(item);
  // hapus field virtual yang tidak ada di DB
  delete dbItem.__v;
  await sb.from(table).upsert(dbItem, { onConflict: "id" });
}

/**
 * Soft-delete satu item di Supabase (set deleted_at = now()).
 */
async function softDeleteInSupabase(storeKey, id) {
  const sb = await getSb();
  const table = CMS_TABLE_MAP[storeKey];
  if (!sb || !table) return;
  await sb.from(table).update({ deleted_at: new Date().toISOString() }).eq("id", id);
}

// Snapshot server-side & first paint: pakai default (hindari hydration mismatch).
const SERVER_SNAPSHOT = buildDefaultContent();

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function getSnapshot() {
  if (memoryCache) return memoryCache;
  const stored = readRaw();
  if (stored) {
    memoryCache = stored;
  } else {
    memoryCache = buildDefaultContent();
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
    if (e.key === CONTENT_KEY) {
      memoryCache = readRaw() || buildDefaultContent();
      emit();
    }
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

/** Tulis perubahan ke store + broadcast + sync ke Supabase. */
export function setContent(updater, { supabaseKey, supabaseItem, supabaseDeleteId } = {}) {
  const current = getSnapshot();
  const next = typeof updater === "function" ? updater(current) : { ...current, ...updater };
  memoryCache = { ...next, __v: SCHEMA_VERSION };
  writeRaw(memoryCache);
  emit();
  // Fire-and-forget sync ke Supabase
  if (supabaseKey && supabaseItem) upsertToSupabase(supabaseKey, supabaseItem);
  if (supabaseKey && supabaseDeleteId) softDeleteInSupabase(supabaseKey, supabaseDeleteId);
  return memoryCache;
}

/** Kembalikan semua konten ke data awal (seed travelData.js). */
export function resetContent() {
  memoryCache = buildDefaultContent();
  writeRaw(memoryCache);
  emit();
  return memoryCache;
}

/**
 * Hook: trigger sinkronisasi dari Supabase sekali saat komponen mount.
 * Pasang di root layout agar semua halaman mendapat data DB terbaru.
 * Contoh: di src/app/layout.js → <SupabaseContentSync />
 */
export function useSupabaseSync() {
  useEffect(() => {
    syncFromSupabase();
  }, []);
}

/** Hook utama: baca seluruh konten (reaktif). */

export function useContent() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Hook: ambil satu koleksi saja, mis. useContentSlice("galleries"). */
export function useContentSlice(key) {
  const all = useContent();
  return all?.[key];
}

/**
 * Hook CRUD generik untuk koleksi array (galleries, videos, posts, dst).
 * Save/remove otomatis sync ke Supabase via setContent options.
 */
export function useCollection(key, idField = "id") {
  const items = useContentSlice(key) || [];

  const save = useCallback(
    (item) => {
      setContent(
        (prev) => {
          const list = prev[key] || [];
          const exists = list.some((it) => it[idField] === item[idField]);
          return {
            ...prev,
            [key]: exists
              ? list.map((it) => (it[idField] === item[idField] ? { ...it, ...item } : it))
              : [{ ...item }, ...list],
          };
        },
        { supabaseKey: key, supabaseItem: item }
      );
    },
    [key, idField]
  );

  const remove = useCallback(
    (id) => {
      setContent(
        (prev) => ({
          ...prev,
          [key]: (prev[key] || []).filter((it) => it[idField] !== id),
        }),
        { supabaseKey: key, supabaseDeleteId: id }
      );
    },
    [key, idField]
  );

  const replaceAll = useCallback(
    (list) => setContent((prev) => ({ ...prev, [key]: list })),
    [key]
  );

  return { items, save, remove, replaceAll };
}

// ---------------------------------------------------------------------------
// SELECTOR PUBLIK — website hanya menampilkan yang berstatus PUBLISHED.
// ---------------------------------------------------------------------------
const isLive = (it) => !it.status || it.status === "PUBLISHED";

export function usePublicGalleries() {
  return (useContentSlice("galleries") || []).filter(isLive);
}
export function usePublicVideos() {
  return (useContentSlice("videos") || []).filter(isLive);
}
export function usePublicTestimonials() {
  return (useContentSlice("testimonials") || []).filter(isLive);
}
export function usePublicPosts() {
  return (useContentSlice("posts") || []).filter(isLive);
}
export function usePublicPackages() {
  return (useContentSlice("packages") || []).filter(isLive);
}
export function useCompanyProfile() {
  return useContentSlice("profile") || seedProfileNormalized();
}
export function useLegalities() {
  return useContentSlice("legalities") || [];
}
export function useUsps() {
  return useContentSlice("usps") || [];
}
export function useFaqs() {
  return useContentSlice("faqs") || [];
}
export function useSchedules() {
  return useContentSlice("schedules") || [];
}
export function useEquipment() {
  const list = useContentSlice("equipment") || [];
  return {
    male: list.filter((e) => e.gender === "male"),
    female: list.filter((e) => e.gender === "female"),
    all: list,
  };
}
export function usePriceTeasers() {
  const teasers = useContentSlice("priceTeasers");
  const seeds = seedPriceTeasers();

  if (!Array.isArray(teasers) || teasers.length === 0) {
    return seeds;
  }

  return teasers.map((pkg, idx) => {
    const seed = seeds.find((s) => s.id === pkg.id) || seeds[idx] || {};
    const rawHighlights =
      Array.isArray(pkg.highlights) && pkg.highlights.length > 0
        ? pkg.highlights
        : typeof pkg.highlights === "string" && pkg.highlights.trim()
        ? pkg.highlights.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
        : seed.highlights || [];

    return {
      ...seed,
      ...pkg,
      badge: pkg.badge || seed.badge || "PILIHAN UMMAT",
      badgeStyle: pkg.badgeStyle || seed.badgeStyle || "bg-emerald-100 text-emerald-950 border-emerald-200/80",
      topBadge: pkg.topBadge !== undefined && pkg.topBadge !== "" ? pkg.topBadge : seed.topBadge || "",
      startingPrice: pkg.startingPrice || seed.startingPrice || "Rp 35.500.000",
      priceNote: pkg.priceNote || seed.priceNote || "*Tergantung tipe kamar",
      hotel: pkg.hotel || seed.hotel || "",
      highlights: rawHighlights,
      popular: pkg.popular !== undefined ? pkg.popular : seed.popular || false,
    };
  });
}
export function useBrochures() {
  return useContentSlice("brochures") || [];
}
