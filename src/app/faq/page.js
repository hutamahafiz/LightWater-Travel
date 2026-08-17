"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import { HelpCircle } from "lucide-react";

// ============================================================================
// HALAMAN PUSAT BANTUAN & FREQUENTLY ASKED QUESTIONS (/faq)
// ----------------------------------------------------------------------------
// Menyajikan daftar pertanyaan populer dan jawaban seputar pendaftaran,
// ketentuan berkas, visa, skema pembayaran, dan fasilitas ibadah.
// ============================================================================

export default function FaqPage() {

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-slate-900">
      <Navbar />

      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-800 mb-4"
          >
            ← Kembali ke Beranda
          </Link>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 border border-orange-300 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">Pusat Bantuan &amp; FAQ</h1>
              <p className="text-xs text-slate-500 font-medium">Light Water Tour — Umroh &amp; Haji Plus Jambi</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-6 font-medium">
            Semua jawaban di bawah dikelola langsung dari menu <strong>Content Management → FAQ</strong> di panel admin,
            sehingga informasi selalu terbaru dan sinkron dengan website.
          </p>
        </div>

        {/* Render full FAQ (no preview limit) */}
        <FaqSection isPreview={false} />
      </main>

      <Footer />
    </div>
  );
}
