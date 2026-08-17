# Travel-LightWater-Website

> Official website & admin command center portal for Light Water Travel Haji & Umroh Jambi.

![Next.js](https://img.shields.io/badge/Next.js-16.3.0-000000?style=for-the-badge&logo=nextdotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-Proprietary-amber?style=for-the-badge)

---

## 🌟 Overview

**Travel-LightWater-Website** adalah platform digital komprehensif untuk **PT Light Water Travel (PT Light Water Tour & Travel)** di Provinsi Jambi. Platform ini menggabungkan landing page publik yang modern, interaktif, dan ultra-estetik untuk calon jemaah Haji & Umroh dengan **Admin Command Center Workspace** yang kaya fitur untuk operasional travel.

---

## ✨ Fitur Utama

### 🕌 Public Website (Jemaah Portal)
- **Hero Dual-Screen Video Showcase & Trust Bar**: Banner utama ultra-estetik dengan pemutar video dual-screen *Luxury Split Cinema & Live Story Reel* (suasana Thawaf Ka'bah & video dokumentasi jemaah), mode layar penuh HD dengan kontrol keyboard Esc, dan informasi legalitas resmi Kementerian Agama (PPIU & PIHK).
- **Radar Interaktif 3D Isometric Map**: Visualisasi 3D presisi untuk posisi hotel bintang 5 terhadap pelataran Masjidil Haram Makkah & Masjid Nabawi Madinah dengan estimasi meter & rute jalan kaki.
- **Paket Haji & Umroh**: Katalog paket penerbangan direct, simulasi tabungan umroh bulanan, dan kalkulator estimasi biaya otomatis.
- **Pendaftaran Online Jamaah (`/daftar`)**: Form pendaftaran instan dengan validasi manifest, pilihan kamar, data paspor, dan pemilihan metode pembayaran DP.
- **Portal Jamaah Mandiri (`/member`)**: Dasbor khusus jemaah selaras dengan UI Admin untuk cek status DP, alokasi kursi pesawat, nomor kamar Makkah/Madinah, checklist perlengkapan, upload dokumen wajib, popover notifikasi navbar interaktif, dan kartu digital jamaah digital.
- **FAQ & Tanya Jawab**: Pusat bantuan dengan layout terstruktur dan ringkas seputar pembayaran, dokumen, dan kebijakan safar.
- **Galeri Foto & Video**: Dokumentasi jemaah dengan modal Lightbox foto original dan interactive video poster player.
- **Blog & Panduan Safar**: Artikel berita dan tips ibadah dengan mode baca banner original uncropped.
- **Kalkulator Tabungan & Manasik Magnet**: Tool kuis pemilihan paket dan simulasi finansial jemaah.

### 🏢 Admin Command Center (`/admin`)
- **Workspace Overview**: Area sparkline charts real-time untuk Cash Inflow & pendaftaran jemaah.
- **Content Management (CMS)**: CRUD Paket Ibadah, Artikel Blog, Galeri Media (Foto & Youtube), Ulasan Jamaah 5-Star, dan FAQ sinkron langsung dengan Supabase PostgreSQL.
- **Oprational Jamaah**: Manifest Paspor & Seat, Penataan Kamar (Rooming List), Pembagian Bus & Muthawwif, serta Checklist Serah Terima Koper.
- **Official Printable Kwitansi**: Modal Kwitansi Resmi dengan terbilang nominal, stempel terverifikasi sah, pencetakan terisolasi (*Isolated Print Window*), dan *Direct PDF Download*.
- **Executive Business Intelligence & Analytics**: Tren Pendaftaran Jamaah 2026, Demografi Asal Kota, Kanal Perolehan Leads (WA Direct, Kuis, Alumni), & CSAT Score.
- **WA Reminder Broadcast Suite**: Editor teks draf otomatis dan *Live WhatsApp Phone Frame Simulator*.
- **Auto-Followup Leads CRM**: CRM leads jemaah, script generator personalisasi otomatis, dan peluncur langsung `wa.me`.
- **Laporan & Live Data Inspection**: Inspeksi tabel data sebelum ekspor laporan keuangan.
- **Collapsible Sidebar**: Navigasi sidebar responsif mode mini (`w-16`) & mode penuh (`w-60`).
- **Enclave Passcode Authentication**: Portal login *Split-Screen Glassmorphic* dengan pengamanan passcode `1234`.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16.3 (App Router with Turbopack)](https://nextjs.org/)
- **Database & Backend**: [Supabase PostgreSQL](https://supabase.com/) with Row Level Security (RLS) & Local Storage Fallback
- **UI & Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS Design System
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: Framer Motion & CSS Micro-animations
- **Interactive Utilities**: Canvas Confetti, QR Code Generator & Custom Modals

---

## 🚀 Panduan Instalasi & Development

### Prasyarat
- [Node.js](https://nodejs.org/) v18.0.0 atau lebih baru
- npm / yarn / pnpm

### 1. Clone Repository
```bash
git clone https://github.com/hutamahafizhuseini98-wq/Travel-LightWater-Website.git
cd Travel-LightWater-Website
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Jalankan Development Server
```bash
npm run dev
```
Buka `http://localhost:3000` di browser Anda. Halaman Admin dapat diakses via `http://localhost:3000/admin` (Passcode: `1234`).

---

## 📦 Build & Production

Untuk membuat production build teroptimasi:

```bash
npm run build
```

Jalankan server produksi:
```bash
npm run start
```

---

## ☁️ Panduan Deployment (Vercel)

Proyek ini telah dioptimasi 100% untuk deployment instan di [Vercel](https://vercel.com/):

1. Hubungkan repositori GitHub `Travel-LightWater-Website` ke Vercel.
2. Vercel akan otomatis mendeteksi Framework **Next.js**.
3. Klik **Deploy**. Selesai!

---

## 📄 License

This repository is private and proprietary.
All rights reserved by PT Hutama Digital AI Solution.
