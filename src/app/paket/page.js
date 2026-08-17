"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import PackageSection from "@/components/PackageSection";
import CostCalculator from "@/components/CostCalculator";
import ScheduleSection from "@/components/ScheduleSection";
import EquipmentChecklist from "@/components/EquipmentChecklist";
import Footer from "@/components/Footer";
import RegistrationFormModal from "@/components/RegistrationFormModal";
import LegalityModal from "@/components/LegalityModal";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";
import ContextualWAWidget from "@/components/ContextualWAWidget";
import { Sparkles, DollarSign, ArrowRight } from "lucide-react";

// ============================================================================
// HALAMAN KATALOG LENGKAP PAKET UMROH & HAJI PLUS (/paket)
// ----------------------------------------------------------------------------
// Menyajikan katalog seluruh paket keberangkatan, filter kategori,
// kalkulator simulasi biaya ibadah, jadwal safar, dan perlengkapan jemaah.
// ============================================================================

function PaketContent() {
  const searchParams = useSearchParams();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [isLegalityOpen, setIsLegalityOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [activePackageFilter, setActivePackageFilter] = useState({
    category: "all",
    month: "all",
  });

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const monthParam = searchParams.get("month");
    if (categoryParam || monthParam) {
      setActivePackageFilter({
        category: categoryParam || "all",
        month: monthParam || "all",
      });
    }
  }, [searchParams]);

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
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-400/20 rounded-full filter blur-3xl" />

          <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider shadow-inner">
              <DollarSign className="w-4 h-4 text-white" />
              <span>Transparansi Harga & Garansi All-In Service</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white leading-tight tracking-tight">
              Katalog & Rincian Biaya <br className="hidden sm:inline" />
              <span className="text-amber-200">Paket Umroh & Haji 2026/2027</span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-orange-50 max-w-2xl mx-auto leading-relaxed font-medium">
              Temukan transparansi harga tipe kamar (Quad, Triple, Double), jadwal kuota penerbangan, fasilitas hotel bintang 5 depan masjid, serta kalkulator simulasi estimasi biaya ibadah.
            </p>

            {/* Feature Statistic Chips */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3 text-xs text-white font-bold">
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-amber-300" />
                <span>Garansi 0% Hidden Fees</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Bintang 5 Pelataran Masjid</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-orange-950/40 border border-white/25 flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>Bonus Perlengkapan 12 Item</span>
              </div>
            </div>
          </div>
        </section>

        {/* 1. Full Package Catalog */}
        <PackageSection
          onOpenBooking={handleOpenBooking}
          activeFilter={activePackageFilter}
          setActiveFilter={setActivePackageFilter}
        />

        {/* 2. Interactive Savings & Cost Estimator Calculator */}
        <CostCalculator onOpenBooking={handleOpenBooking} />

        {/* 3. Schedule & Seat Quota Calendar */}
        <ScheduleSection onOpenBooking={handleOpenBooking} />

        {/* 4. Equipment Infographic */}
        <EquipmentChecklist />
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

export default function PaketPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center text-orange-600 font-bold">Loading Katalog...</div>}>
      <PaketContent />
    </Suspense>
  );
}
