"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCompanyProfile } from "@/lib/contentStore";
import {
  Plane,
  Building2,
  ArrowRight,
  MessageSquare,
  Sparkles,
  CheckCircle,
  Search,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  Smartphone,
  Film,
  Layers,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import CustomSelect from "@/components/CustomSelect";
import PackageQuizModal from "@/components/PackageQuizModal";
import Link from "next/link";
import { useRouter } from "next/navigation";

// ============================================================================
// KOMPONEN HERO SECTION UTAMA (HERO BANNER & VIDEO SHOWCASE)
// ----------------------------------------------------------------------------
// Fitur utama:
//   - Dual-Screen Video Player: Sinema Thawaf Ka'bah & Live Story Dokumentasi
//   - Quick Search & Filter Keberangkatan Paket Ibadah
//   - Peluncur Kuis Rekomendasi Paket Sesuai Kebutuhan Jamaah
//   - Akses Cepat Informasi Legalitas Resmi Kemenag
// ============================================================================

export default function HeroSection({ onOpenLegality, onDaftar }) {
  const router = useRouter();
  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();



  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Video Interactive State
  const [activeMediaTab, setActiveMediaTab] = useState("dual"); // 'dual' | 'tawaf' | 'opening'
  const [isTawafMuted, setIsTawafMuted] = useState(true);
  const [isOpeningMuted, setIsOpeningMuted] = useState(true);
  const [isTawafPlaying, setIsTawafPlaying] = useState(true);
  const [isOpeningPlaying, setIsOpeningPlaying] = useState(true);
  const [activeFullscreenVideo, setActiveFullscreenVideo] = useState(null); // null | 'tawaf' | 'opening'

  const tawafVideoRef = useRef(null);
  const openingVideoRef = useRef(null);
  const fullscreenVideoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveFullscreenVideo(null);
      }
    };
    if (activeFullscreenVideo) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [activeFullscreenVideo]);

  const toggleTawafPlay = (e) => {
    e.stopPropagation();
    if (tawafVideoRef.current) {
      if (isTawafPlaying) {
        tawafVideoRef.current.pause();
      } else {
        tawafVideoRef.current.play();
      }
      setIsTawafPlaying(!isTawafPlaying);
    }
  };

  const toggleOpeningPlay = (e) => {
    e.stopPropagation();
    if (openingVideoRef.current) {
      if (isOpeningPlaying) {
        openingVideoRef.current.pause();
      } else {
        openingVideoRef.current.play();
      }
      setIsOpeningPlaying(!isOpeningPlaying);
    }
  };

  const toggleTawafMute = (e) => {
    e.stopPropagation();
    if (tawafVideoRef.current) {
      tawafVideoRef.current.muted = !isTawafMuted;
      setIsTawafMuted(!isTawafMuted);
    }
  };

  const toggleOpeningMute = (e) => {
    e.stopPropagation();
    if (openingVideoRef.current) {
      openingVideoRef.current.muted = !isOpeningMuted;
      setIsOpeningMuted(!isOpeningMuted);
    }
  };

  const openFullscreen = (videoType, e) => {
    if (e) e.stopPropagation();
    setActiveFullscreenVideo(videoType);
  };

  const categoryOptions = [
    { value: "all", label: "Semua Tipe Paket" },
    { value: "VIP", label: "Umroh VIP Bintang 5" },
    { value: "Reguler", label: "Umroh Reguler" },
    { value: "Ummat", label: "Umroh Hemat (Ummat)" },
    { value: "Ramadhan", label: "Umroh Ramadhan" },
    { value: "Haji", label: "Haji Plus" },
  ];

  const monthOptions = [
    { value: "all", label: "Semua Bulan" },
    { value: "September 2026", label: "September 2026" },
    { value: "Oktober 2026", label: "Oktober 2026" },
    { value: "November 2026", label: "November 2026" },
    { value: "Ramadhan 2027", label: "Ramadhan 2027" },
  ];

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      const queryParams = new URLSearchParams();
      if (selectedCategory && selectedCategory !== "all") {
        queryParams.set("category", selectedCategory);
      }
      if (selectedMonth && selectedMonth !== "all") {
        queryParams.set("month", selectedMonth);
      }
      const queryString = queryParams.toString();
      router.push(`/paket${queryString ? `?${queryString}` : ""}`);
    }
  };

  return (
    <section id="beranda" className="relative pt-16 sm:pt-20 lg:pt-24 pb-12 md:pb-20 overflow-hidden bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#F59E0B] text-white">
      {/* Abstract Background Glows & Organic Shapes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-300/30 via-transparent to-transparent opacity-90" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-300/25 rounded-full filter blur-3xl" />
      <div className="absolute bottom-10 -right-20 w-[30rem] h-[30rem] bg-orange-800/30 rounded-full filter blur-3xl" />

      {/* Abstract Background Motif: Elegant Islamic Arch Silhouettes */}
      <div className="absolute -top-10 -right-10 w-96 h-[32rem] opacity-20 pointer-events-none text-white">
        <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M150 20 C220 100 280 180 280 280 L280 400 L20 400 L20 280 C20 180 80 100 150 20 Z" stroke="currentColor" strokeWidth="3" strokeDasharray="8 8" />
          <path d="M150 60 C200 130 250 200 250 280 L250 400 L50 400 L50 280 C50 200 100 130 150 60 Z" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="absolute -bottom-20 -left-10 w-80 h-[28rem] opacity-15 pointer-events-none text-amber-200">
        <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M150 20 C220 100 280 180 280 280 L280 400 L20 400 L20 280 C20 180 80 100 150 20 Z" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      {/* Decorative Geometric Dot Pattern Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#FFFFFF_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold tracking-wide shadow-sm">
                <span>Biro Perjalanan Umroh & Haji Plus Resmi Jambi</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400/30 backdrop-blur-md border border-amber-200/40 text-amber-100 text-xs font-bold">
                <Radio className="w-3 h-3 text-amber-300 animate-pulse" />
                <span>18+ Tahun Mengabdi Jemaah</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white leading-snug sm:leading-tight tracking-tight drop-shadow-md">
              Ibadah Khusyuk, <br className="hidden sm:inline" />
              <span className="text-amber-200 underline decoration-amber-300/60 decoration-wavy">Fasilitas Bintang 5</span> <br className="hidden sm:inline" />
              Garansi All-In Tanpa Tambahan Biaya
            </h1>

            {/* Subtext */}
            <p className="text-amber-100 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium drop-shadow-xs">
              Melayani jemaah Haji & Umroh Jambi sejak 2008 dengan standar pelayanan terpercaya. Maskapai bintang 5 (Saudia & Garuda Indonesia), hotel selangkah dari Masjidil Haram, dan pembimbing berpengalaman bersertifikasi Kemenag.
            </p>

            {/* Key Feature Bullets */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-left max-w-lg mx-auto lg:mx-0 text-xs sm:text-sm text-white font-semibold">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xs p-2 rounded-lg border border-white/15">
                <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">Hotel Depan Pelataran Haram</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xs p-2 rounded-lg border border-white/15">
                <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">Mekkah Dulu Baru Madinah</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xs p-2 rounded-lg border border-white/15">
                <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">Audio Wireless Thawaf & Sai</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xs p-2 rounded-lg border border-white/15">
                <CheckCircle className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="truncate">All-In Paspor, Visa & Koper</span>
              </div>
            </div>

            {/* Dual CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <Link
                href="/daftar"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-extrabold text-slate-950 text-sm bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:brightness-110 shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-200"
              >
                <span>Daftar Umroh Sekarang</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </Link>

              <button
                type="button"
                onClick={() => onOpenLegality()}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-white text-sm bg-white/20 hover:bg-white/30 border border-white/40 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>Cek Legalitas</span>
              </button>
            </div>
          </motion.div>

          {/* Right Hero: Symmetrical Dual-Screen Showcase & Interactive Search Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-4"
          >
            {/* TOP DUALABLE TAB SWITCHER */}
            <div className="flex items-center justify-between bg-black/40 backdrop-blur-xl p-1.5 rounded-2xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-1 sm:gap-1.5 w-full">
                <button
                  type="button"
                  onClick={() => setActiveMediaTab("dual")}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeMediaTab === "dual"
                      ? "bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 text-slate-950 shadow-md font-extrabold scale-[1.02]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Tampilan Bersanding</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMediaTab("tawaf")}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeMediaTab === "tawaf"
                      ? "bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 text-slate-950 shadow-md font-extrabold scale-[1.02]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Tawaf Ka&apos;bah</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMediaTab("opening")}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeMediaTab === "opening"
                      ? "bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 text-slate-950 shadow-md font-extrabold scale-[1.02]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Momen Jamaah</span>
                </button>
              </div>
            </div>

            {/* LUXURY DUAL-SCREEN MEDIA SHOWCASE STAGE */}
            <div className="relative">
              {/* MODE 1: DUAL-VIEW (Luxury Split Cinema & Live Story Reel) */}
              {activeMediaTab === "dual" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch"
                >
                  {/* Left Column (Col 7): Cinema Screen with Attached Luxury USP Cards */}
                  <div className="col-span-12 sm:col-span-7 flex flex-col justify-between space-y-3">
                    
                    {/* Top Luxury USP Pill: Akomodasi Hotel Bintang 5 */}
                    <div className="w-full bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-amber-200/90 shadow-lg flex items-center gap-3 text-slate-900">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-amber-600 font-extrabold uppercase leading-tight">Akomodasi Hotel Bintang 5</p>
                        <p className="text-xs font-bold text-slate-900 leading-tight truncate">Pelataran Masjidil Haram & Nabawi</p>
                      </div>
                    </div>

                    {/* Main Cinematic Kaaba Video Screen */}
                    <div 
                      onClick={() => openFullscreen("tawaf")}
                      className="relative group p-1.5 bg-white/20 backdrop-blur-xl shadow-2xl border border-white/35 rounded-3xl cursor-pointer hover:border-amber-300 transition-all duration-300 flex-1 flex flex-col justify-between"
                    >
                      <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-4/3 sm:aspect-16/11 flex items-center justify-center">
                        <video
                          ref={tawafVideoRef}
                          src="/hero-tawaf.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover object-center opacity-95 group-hover:scale-105 transition-transform duration-700"
                        />
                        
                        {/* Live Indicator Pill Over Video */}
                        <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          <span>Suasana Baitullah</span>
                        </div>

                        {/* Subtle Vignette Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                        {/* Hover Play Indicator */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          <div className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-xl">
                            <Maximize2 className="w-4 h-4 text-amber-300" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Control Bar */}
                      <div className="p-2 flex items-center justify-between bg-black/30 rounded-xl mt-1.5 border border-white/10">
                        <button
                          type="button"
                          onClick={toggleTawafPlay}
                          className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-all cursor-pointer flex items-center gap-1.5 text-[11px] font-bold"
                          title={isTawafPlaying ? "Jeda Video" : "Putar Video"}
                        >
                          {isTawafPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                          <span className="text-[10px] hidden sm:inline">{isTawafPlaying ? "Jeda" : "Putar"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => openFullscreen("tawaf", e)}
                          className="px-3 py-1 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-slate-950 font-black text-[11px] flex items-center gap-1 shadow-md transition-all cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3" />
                          <span>Layar Penuh</span>
                        </button>
                      </div>
                    </div>

                    {/* Bottom Luxury Maskapai USP Pill: Maskapai Bintang 5 */}
                    <div className="w-full bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-orange-200/90 shadow-lg flex items-center gap-3 text-slate-900">
                      <div className="w-8 h-8 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                        <Plane className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] text-orange-600 font-extrabold uppercase leading-tight">Maskapai Bintang 5</p>
                        <p className="text-xs font-bold text-slate-900 leading-tight truncate">Saudia & Garuda Indonesia Direct</p>
                      </div>
                    </div>

                  </div>

                  {/* Right Column (Col 5): Luxury Story Reel Card (No Fake Phone Mockup) */}
                  <div 
                    onClick={() => openFullscreen("opening")}
                    className="col-span-12 sm:col-span-5 relative flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="relative h-full w-full bg-gradient-to-b from-white/30 via-white/20 to-white/30 p-1.5 rounded-3xl shadow-2xl border border-white/40 backdrop-blur-xl hover:border-amber-300/90 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between">
                      
                      {/* Ultra-Clean Cinematic Screen Container */}
                      <div className="relative rounded-2xl overflow-hidden bg-slate-950 h-full min-h-[380px] sm:min-h-[420px] aspect-[9/16] flex items-center justify-center">
                        
                        {/* Top Story Badge */}
                        <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-extrabold">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            <span>Momen Jamaah Jambi</span>
                          </div>
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        </div>

                        {/* Video Content */}
                        <video
                          ref={openingVideoRef}
                          src="/opening-travel2.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover object-center bg-slate-950 opacity-95 group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* Subtle Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                        {/* Bottom Floating Story Info & Fullscreen Control */}
                        <div className="absolute bottom-3 left-3 right-3 z-20 space-y-2">
                          <p className="text-[11px] text-white font-bold leading-tight drop-shadow-md">
                            &ldquo;Obatnya Baitullah&rdquo; • Khusyuk & Terlayani
                          </p>

                          <div className="flex items-center justify-between bg-black/60 backdrop-blur-md p-1.5 rounded-xl border border-white/20 shadow-lg">
                            <button
                              type="button"
                              onClick={toggleOpeningPlay}
                              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-all cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                              title="Play/Pause"
                            >
                              {isOpeningPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-white" />}
                              <span>{isOpeningPlaying ? "Jeda" : "Putar"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => openFullscreen("opening", e)}
                              className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-110 text-slate-950 font-black text-[10px] flex items-center gap-1 shadow cursor-pointer"
                              title="Layar Penuh"
                            >
                              <Maximize2 className="w-3 h-3" />
                              <span>Layar Penuh</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* MODE 2: FULL FOCUS TAWAF KA'BAH */}
              {activeMediaTab === "tawaf" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openFullscreen("tawaf")}
                  className="relative group rounded-3xl overflow-hidden p-1.5 bg-white/25 backdrop-blur-xl shadow-2xl border border-white/40 cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-16/9 sm:aspect-16/10">
                    <video
                      ref={tawafVideoRef}
                      src="/hero-tawaf.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-center opacity-95 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom Controls */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                      <button
                        type="button"
                        onClick={toggleTawafPlay}
                        className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-black/80 text-white border border-white/20 transition-all font-bold text-xs flex items-center gap-1.5 shadow-lg"
                      >
                        {isTawafPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                        <span>{isTawafPlaying ? "Jeda" : "Putar"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => openFullscreen("tawaf", e)}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-xl hover:brightness-110 transition-all"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Tonton HD Layar Penuh</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* MODE 3: FULL FOCUS OPENING TRAVEL */}
              {activeMediaTab === "opening" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openFullscreen("opening")}
                  className="relative group rounded-3xl overflow-hidden p-1.5 bg-white/25 backdrop-blur-xl shadow-2xl border border-white/40 cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-16/9 sm:aspect-16/10 flex items-center justify-center">
                    <video
                      ref={openingVideoRef}
                      src="/opening-travel2.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-contain bg-slate-950 opacity-95 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom Controls */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                      <button
                        type="button"
                        onClick={toggleOpeningPlay}
                        className="px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md hover:bg-black/80 text-white border border-white/20 transition-all font-bold text-xs flex items-center gap-1.5 shadow-lg"
                      >
                        {isOpeningPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                        <span>{isOpeningPlaying ? "Jeda" : "Putar"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => openFullscreen("opening", e)}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-xl hover:brightness-110 transition-all"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Tonton HD Layar Penuh</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* BOTTOM SYMMETRICAL SEARCH BAR */}
            <form onSubmit={handleQuickSearch} className="bg-white p-4 sm:p-5 rounded-2xl space-y-3.5 border border-orange-200 shadow-2xl text-slate-900">
              <div className="flex items-center justify-between border-b border-orange-100 pb-2.5">
                <div className="flex items-center gap-2 text-slate-900 font-extrabold text-xs">
                  <Search className="w-4 h-4 text-orange-500" />
                  <span className="text-slate-900 tracking-tight">Cari Jadwal & Tipe Paket Umroh</span>
                </div>
                <span className="text-[10px] bg-orange-100 text-orange-800 font-bold px-2 py-0.5 rounded-md">
                  Jadwal 2026/2027
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 block">Tipe Program</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-orange-50/60 border border-orange-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {categoryOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 block">Bulan Keberangkatan</label>
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full bg-orange-50/60 border border-orange-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {monthOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-papaya hover:scale-[1.01] active:scale-[0.99]"
              >
                <Search className="w-4 h-4 text-white" />
                <span>Tampilkan Hasil Paket Sesuai Pilihan</span>
              </button>
            </form>

          </motion.div>
        </div>
      </div>

      {/* FULLSCREEN HD VIDEO MODAL PLAYER */}
      <AnimatePresence>
        {activeFullscreenVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => setActiveFullscreenVideo(null)}
          >
            {/* FLOATING TOP-RIGHT CLOSE BUTTON (ALWAYS VISIBLE & ACCESSIBLE) */}
            <button
              type="button"
              onClick={() => setActiveFullscreenVideo(null)}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-60 px-4 py-2.5 rounded-full bg-white/20 hover:bg-white/35 text-white backdrop-blur-xl border border-white/40 shadow-2xl flex items-center gap-2 font-black text-xs cursor-pointer transition-all hover:scale-105"
            >
              <X className="w-4 h-4 text-amber-300" />
              <span>Kembali ke Halaman (Esc)</span>
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative bg-slate-900 rounded-3xl overflow-hidden border border-orange-500/40 shadow-2xl flex flex-col ${
                activeFullscreenVideo === "opening"
                  ? "w-full max-w-md max-h-[90vh]"
                  : "w-full max-w-4xl"
              }`}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-3.5 sm:p-4 bg-slate-950/90 border-b border-white/10 text-white shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                    {activeFullscreenVideo === "tawaf" ? <Film className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white">
                      {activeFullscreenVideo === "tawaf" ? "Atmosfer Thawaf Baitullah Makkah" : "Momen Doa & Kebersamaan Jamaah"}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {activeFullscreenVideo === "tawaf" ? "Rekaman spiritual jemaah di depan Ka'bah Al-Musyarrafah" : "Dokumentasi autentik jemaah PT. Light Water Tour"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveFullscreenVideo(null)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Tutup (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Video Player Container */}
              <div className={`relative bg-black flex items-center justify-center ${
                activeFullscreenVideo === "opening" ? "aspect-[9/16] max-h-[65vh]" : "aspect-16/9"
              }`}>
                <video
                  ref={fullscreenVideoRef}
                  src={activeFullscreenVideo === "tawaf" ? "/hero-tawaf.mp4" : "/opening-travel2.mp4"}
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Modal Footer CTA */}
              <div className="p-3 sm:p-4 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 shrink-0">
                <p className="text-xs text-amber-200/90 text-center sm:text-left">
                  Raih kesempatan beribadah khusyuk bersama PT. Light Water Tour & Travel Jambi.
                </p>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFullscreenVideo(null);
                      if (onDaftar) onDaftar();
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs hover:brightness-110 transition-all shadow cursor-pointer"
                  >
                    Daftar Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFullscreenVideo(null)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Package Quiz Modal */}
      <PackageQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onDaftar={onDaftar}
      />
    </section>
  );
}


