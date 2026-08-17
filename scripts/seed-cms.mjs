// scripts/seed-cms.mjs
// Seed semua konten website (packages, posts, galleries, videos, testimonials, faqs,
// company_settings) dari travelData.js + contentStore seed ke tabel CMS Supabase.
// Pakai upsert (on conflict do update) — aman dijalankan berulang, TIDAK hapus data.
//   node scripts/seed-cms.mjs

import fs from "node:fs";
import { createRequire } from "node:module";
import { createClient } from "@supabase/supabase-js";

// ── env ──────────────────────────────────────────────────────────────────────
const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// ── helpers ───────────────────────────────────────────────────────────────────
function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

async function upsert(table, rows, conflictCol = "id") {
  if (!rows || rows.length === 0) { console.log(`  ⏭  ${table}: no rows`); return; }
  const { error } = await supabase.from(table).upsert(rows, { onConflict: conflictCol });
  if (error) { console.error(`  ✗ ${table}:`, error.message); process.exit(1); }
  console.log(`  ✓ ${table}: ${rows.length} rows upserted`);
}

// ── load data dari travelData.js ──────────────────────────────────────────────
// travelData.js pakai ESM export, load via dynamic import
const travelDataPath = new URL("../src/data/travelData.js", import.meta.url);
const {
  companyInfo,
  packagesData,
  blogPosts,
  galleryImages,
  youtubeVideos,
  testimonials,
  scheduleList,
  equipmentData,
} = await import(travelDataPath);

// ── SEED cms_packages ─────────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_packages...");
const packages = packagesData.map((p, i) => ({
  id: p.id || slugify(p.title),
  title: p.title,
  slug: p.slug || slugify(p.title),
  category: p.category || "VIP",
  badge: p.badge || "",
  duration: p.duration || "12 Hari",
  airline: p.airline || "",
  hotel_makkah: p.hotelMakkah || "",
  hotel_madinah: p.hotelMadinah || "",
  brosur_url: p.brosurUrl || "",
  prices: p.prices || {},
  total_seats: p.totalSeats || 45,
  remaining_seats: p.remainingSeats ?? 45,
  departure_dates: p.departureDates || [],
  highlights: p.highlights || [],
  itinerary: p.itinerary || [],
  status: "PUBLISHED",
  sort_order: i + 1,
}));
await upsert("cms_packages", packages);

// ── SEED cms_posts ────────────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_posts...");
const posts = blogPosts.map((p, i) => ({
  id: p.id || `post-${i + 1}`,
  title: p.title,
  slug: p.slug || slugify(p.title),
  summary: p.summary || p.excerpt || "",
  content: p.content || p.body || "",
  image: p.image || p.thumbnail || "",
  category: p.category || "Umroh",
  tags: Array.isArray(p.tags) ? p.tags : [],
  author: p.author || "Tim Light Water",
  status: "PUBLISHED",
  sort_order: i + 1,
  published_at: (() => {
    try {
      const d = new Date(p.date);
      return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    } catch { return new Date().toISOString(); }
  })(),
}));
await upsert("cms_posts", posts);

// ── SEED cms_galleries ────────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_galleries...");
const galleries = galleryImages.map((g, i) => ({
  id: `gal-${i + 1}`,
  title: g.title || `Foto ${i + 1}`,
  category: g.category || "Umroh",
  url: g.url || g.src || "",
  status: "PUBLISHED",
  sort_order: i + 1,
}));
await upsert("cms_galleries", galleries);

// ── SEED cms_videos ───────────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_videos...");
const videos = youtubeVideos.map((v, i) => ({
  id: v.id || `vid-${i + 1}`,
  title: v.title,
  category: v.category || "Umroh",
  embed_url: v.embedUrl || v.url || "",
  youtube_url: v.youtubeUrl || "",
  poster: v.poster || "",
  description: v.desc || v.description || "",
  status: "PUBLISHED",
  sort_order: i + 1,
}));
await upsert("cms_videos", videos);

// ── SEED cms_testimonials ─────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_testimonials...");
const testimonialsRows = testimonials.map((t, i) => ({
  id: `test-${i + 1}`,
  name: t.name,
  city: t.city || "Jambi",
  package_used: t.package || t.packageUsed || "",
  rating: t.rating ?? 5,
  comment: t.comment || t.description || "",
  review_date: t.date || "",
  status: "PUBLISHED",
  sort_order: i + 1,
}));
await upsert("cms_testimonials", testimonialsRows);

// ── SEED cms_faqs ─────────────────────────────────────────────────────────────
console.log("\n▶ Seeding cms_faqs...");
const faqs = [
  { id: "faq-1", question: "Berapa DP awal untuk mengamankan seat umroh?", answer: "DP awal cukup Rp 5.000.000 per jamaah untuk mendapatkan nomor porsi keberangkatan dan mengunci harga paket.", category: "Pembayaran", sort_order: 1 },
  { id: "faq-2", question: "Apakah pembuatan paspor dibantu tim Light Water?", answer: "Ya. Kami membantu penuh pengurusan paspor, visa umroh, serta penerbitan rekomendasi Kemenag untuk jemaah asal Jambi.", category: "Dokumen", sort_order: 2 },
  { id: "faq-3", question: "Apakah harga paket sudah termasuk perlengkapan?", answer: "Sudah. Semua paket bersifat All-In: tiket pesawat, hotel, visa, konsumsi 3x sehari, bus AC executive, serta perlengkapan eksklusif 12 item.", category: "Paket & Harga", sort_order: 3 },
  { id: "faq-4", question: "Bagaimana kalau saya batal berangkat?", answer: "Jemaah dapat mengajukan penjadwalan ulang keberangkatan. Ketentuan refund mengikuti kebijakan resmi PT. Light Water dan regulasi PPIU Kemenag RI.", category: "Kebijakan", sort_order: 4 },
  { id: "faq-5", question: "Apakah ada bimbingan manasik sebelum berangkat?", answer: "Ada, gratis. Manasik diselenggarakan di Kantor Light Water Jambi bersama pembimbing ibadah bersertifikat, dilengkapi audio guide wireless.", category: "Manasik", sort_order: 5 },
  { id: "faq-6", question: "Hotel yang digunakan berjarak berapa dari masjid?", answer: "Untuk paket VIP Bintang 5, hotel berada persis di pelataran Masjidil Haram & Masjid Nabawi (0-200 meter). Paket Ummat menggunakan hotel bintang 4 dengan jarak tempuh singkat.", category: "Akomodasi", sort_order: 6 },
];
await upsert("cms_faqs", faqs);

// ── SEED company_settings ─────────────────────────────────────────────────────
console.log("\n▶ Seeding company_settings...");
const { legalities, usps, ...profileRest } = companyInfo;
const settings = [
  { key: "profile", value: { ...profileRest, website: "lightwaterjambi.com" } },
  { key: "legalities", value: legalities || [] },
  { key: "usps", value: usps || [] },
  { key: "price_teasers", value: [
    { id: "umroh-hemat", title: "Umroh Hemat (Ummat)", badge: "PILIHAN UMMAT", badgeStyle: "bg-emerald-100 text-emerald-950 border-emerald-200/80", topBadge: "", startingPrice: "Rp 35.500.000", priceNote: "*Tergantung tipe kamar", hotel: "Hotel Bintang 4 Makkah dan Madinah", highlights: ["Fasilitas Lengkap dan Berstandar Resmi", "Garansi All-In Tanpa Biaya Tersembunyi", "Pembimbing Ibadah dari Jambi"], popular: false, sort_order: 1 },
    { id: "umroh-vip", title: "Umroh VIP Bintang 5", badge: "PALING POPULER", badgeStyle: "bg-amber-100 text-amber-950 border-amber-300", topBadge: "PALING BANYAK DIPILIH", startingPrice: "Rp 45.000.000", priceNote: "*Tergantung tipe kamar", hotel: "Pullman Zamzam / Al Safwa Makkah (\u2b505)", highlights: ["Depan Pelataran Masjidil Haram", "Grand Millennium Madinah", "Garansi All-In dan Perlengkapan Premium"], popular: true, sort_order: 2 },
    { id: "umroh-ramadhan", title: "Umroh Ramadhan Full Month", badge: "SPESIAL RAMADHAN", badgeStyle: "bg-orange-100 text-orange-950 border-orange-200/80", topBadge: "", startingPrice: "Rp 46.000.000", priceNote: "*Tergantung tipe kamar", hotel: "Hotel Makkah dan Madinah (15-30 Hari)", highlights: ["Pilihan 15 Hari Awal / Akhir / Itikaf", "Full Ramadhan 30 Hari di Tanah Suci", "Shalat Idul Fitri di Masjidil Haram"], popular: false, sort_order: 3 },
    { id: "haji-plus", title: "Haji Plus Furoda Khusus", badge: "KUOTA TERBATAS", badgeStyle: "bg-rose-100 text-rose-950 border-rose-200/80", topBadge: "", startingPrice: "Rp 165.000.000", priceNote: "*Tergantung tipe kamar", hotel: "Fairmount Clock Tower dan Dar Al Taqwa (\u2b505)", highlights: ["Tenda AC VIP Arafah dan Mina", "Resmi PIHK Kemenag RI", "Dokter Pendamping 24 Jam"], popular: false, sort_order: 4 },
  ]},
  { key: "brochures", value: [
    { id: "brosur-vip", title: "Brosur Resmi Paket Umroh VIP Bintang 5 2026", category: "VIP Bintang 5", url: "/images/BROSUR-202646.jpg" },
    { id: "brosur-hemat", title: "Brosur Resmi Paket Umroh Hemat (Ummat) 2026", category: "Umroh Hemat", url: "/images/BROSUR-202647.jpg" },
    { id: "brosur-reguler", title: "Brosur Resmi Paket Umroh Reguler Nyaman 2026", category: "Umroh Reguler", url: "/images/BROSUR-202648.jpg" },
    { id: "brosur-turkey", title: "Brosur Resmi Umroh Plus Wisata Syariah Turkey 2026", category: "Umroh Plus Turkey", url: "/images/BROSUR-UMMAT-TURKEY10.jpg" },
    { id: "poster-jambi", title: "Jadwal & Program Bimbingan Ibadah Jemaah Jambi", category: "Jadwal Jambi", url: "/images/poster-Bungo41-x50.jpg" },
    { id: "poster-kemenag", title: "Sertifikasi Legalitas PPIU & PIHK Resmi Kemenag RI", category: "Legalitas Kemenag", url: "/images/poster-kemenag.jpg" },
  ]},
];
await upsert("company_settings", settings, "key");

// ── SEED departures dari scheduleList ─────────────────────────────────────────
console.log("\n▶ Seeding departures...");
const departures = (scheduleList || []).map((s, i) => {
  let depDate = null;
  if (s.date) {
    try {
      const d = new Date(s.date);
      depDate = isNaN(d.getTime()) ? null : d.toISOString().split("T")[0];
    } catch { depDate = null; }
  }
  return {
    id: `dep-${i + 1}`,
    label: s.date ? `${s.month} — ${s.date}` : `${s.month} — ${s.category || "Umroh"}`,
    departure_date: depDate,
    airline: "Saudia Airlines / Garuda Indonesia",
    hotel_makkah: "Pullman Zamzam / Al Safwa (⭐️5)",
    hotel_madinah: "Grand Millennium / Leader Muna Kareem (⭐️5)",
    status: s.status === "PENUH" ? "FULL" : s.status === "TERSEDIA" ? "CONFIRMED" : "TENTATIVE",
    checklist: {},
  };
});
await upsert("departures", departures);

console.log("\n✅ Semua konten berhasil di-seed ke database!");
console.log("   Gunakan: node scripts/verify-cms-read.mjs untuk verifikasi.\n");
