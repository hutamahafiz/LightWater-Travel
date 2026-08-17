"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";
import RegistrationFormModal from "@/components/RegistrationFormModal";
import LegalityModal from "@/components/LegalityModal";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";
import ContextualWAWidget from "@/components/ContextualWAWidget";
import { Camera, Film } from "lucide-react";

// ============================================================================
// HALAMAN GALERI FOTO & DOKUMENTASI VIDEO (/galeri)
// ----------------------------------------------------------------------------
// Menyajikan galeri dokumentasi foto keberangkatan jemaah, kunjungan situs ziarah,
// serta cuplikan video kegiatan manasik dan ibadah di Tanah Suci.
// ============================================================================

export default function GaleriPage() {

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [isLegalityOpen, setIsLegalityOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const handleOpenBooking = (pkgId = null) => {
    setSelectedPackageId(pkgId);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Sticky Glass Navbar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenLegality={() => setIsLegalityOpen(true)}
      />

      <main>
        {/* Modern & Cool Page Hero Header */}
        <section className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-16 md:pb-20 px-4 border-b border-orange-300 overflow-hidden text-white">
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-400/20 rounded-full filter blur-3xl" />

          <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider shadow-inner">
              <Camera className="w-4 h-4 text-white" />
              <span>Dokumentasi Keberangkatan & Ziarah Suci</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white leading-tight tracking-tight">
              Galeri Foto & Video <br className="hidden sm:inline" />
              <span className="text-amber-200">Dokumentasi Jemaah Light Water</span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-orange-50 max-w-2xl mx-auto leading-relaxed font-medium">
              Momen bersejarah perjalanan ibadah rombongan masyarakat Provinsi Jambi di Masjidil Haram Makkah, Masjid Nabawi Madinah, Wisata Syariah Turki, Petra, dan Masjidil Aqsha.
            </p>

            {/* Feature Statistic Chips */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3 text-xs text-white font-bold">
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-amber-300" />
                <span>100+ Foto Dokumentasi Asli</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <Film className="w-3.5 h-3.5 text-amber-300" />
                <span>Video Live Suasana Makkah</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>Rombongan Jambi 2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* 1. Photo Gallery Section */}
        <GallerySection />

        {/* 2. YouTube Video Documentation Section */}
        <VideoSection />
      </main>

      <Footer
        onOpenLegality={() => setIsLegalityOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* Modals & Floating Widgets */}
      <RegistrationFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialPackageId={selectedPackageId}
      />

      <LegalityModal
        isOpen={isLegalityOpen}
        onClose={() => setIsLegalityOpen(false)}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <ContextualWAWidget />
    </div>
  );
}
