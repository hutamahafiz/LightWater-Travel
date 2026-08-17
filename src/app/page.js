"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustLegalityBar from "@/components/TrustLegalityBar";
import PriceTeaserSection from "@/components/PriceTeaserSection";
import HotelRadarSection from "@/components/HotelRadarSection";
import HotelDistanceMap from "@/components/HotelDistanceMap";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import BlogSection from "@/components/BlogSection";
import ManasikLeadMagnet from "@/components/ManasikLeadMagnet";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import LegalityModal from "@/components/LegalityModal";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";
import ContextualWAWidget from "@/components/ContextualWAWidget";
import AudioJingleWidget from "@/components/AudioJingleWidget";

// ============================================================================
// HALAMAN UTAMA / BERANDA PUBLIK (LANDING PAGE)
// ----------------------------------------------------------------------------
// Menampilkan showcase video, radar interaktif hotel Makkah & Madinah,
// ringkasan katalog paket, galeri foto/video, e-book manasik, FAQ, dan widget WA.
// ============================================================================

export default function Home() {
  const [isLegalityOpen, setIsLegalityOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const router = useRouter();
  const goDaftar = () => router.push("/daftar");

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Navigasi Header Sticky */}
      <Navbar onOpenLegality={() => setIsLegalityOpen(true)} />

      {/* Konten Utama */}
      <main>
        {/* 1. Hero Showcase Video & Call to Action */}
        <HeroSection onOpenLegality={() => setIsLegalityOpen(true)} onDaftar={goDaftar} />

        {/* 2. Banner Legalitas Resmi Kemenag RI */}
        <TrustLegalityBar onOpenLegality={() => setIsLegalityOpen(true)} />


        {/* 3. Price & Package Teaser (Ringkasan Paket & CTA ke /paket) */}
        <PriceTeaserSection onDaftar={goDaftar} />

        {/* 4. Radar Interaktif 3D Jarak Hotel ke Masjidil Haram & Nabawi */}
        <HotelRadarSection />

        {/* 5. Visual Gambar Jarak Hotel Ke Pelataran Masjid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <HotelDistanceMap />
        </div>

        {/* 5. Testimonials Jemaah Jambi */}
        <TestimonialsSection />

        {/* 5. Photo Gallery Teaser (6 foto + CTA ke /galeri) */}
        <GallerySection isPreview={true} />

        {/* 6. Blog & Local SEO Articles Teaser (3 artikel + CTA ke /blog) */}
        <BlogSection isPreview={true} />

        {/* 7. E-Book Lead Magnet & Online Manasik */}
        <ManasikLeadMagnet />

        {/* 8. FAQ & Tanya Jawab (sinkron dengan CMS /admin) */}
        <FaqSection isPreview={true} />
      </main>

      {/* Footer */}
      <Footer
        onOpenLegality={() => setIsLegalityOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* Modals & Floating Widgets */}
      <LegalityModal
        isOpen={isLegalityOpen}
        onClose={() => setIsLegalityOpen(false)}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <ContextualWAWidget />
      <AudioJingleWidget />
    </div>
  );
}
