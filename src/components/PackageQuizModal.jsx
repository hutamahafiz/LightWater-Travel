"use client";

import { useState } from "react";
import { usePublicPackages } from "@/lib/contentStore";
import { X, Sparkles, CheckCircle2, ArrowRight, RefreshCw, Trophy, Users, Heart, Plane, ShieldCheck, User } from "lucide-react";

export default function PackageQuizModal({ isOpen, onClose, onDaftar }) {
  // Paket dari CMS store.
  const packagesData = usePublicPackages();

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    jemaahType: "pasutri", // 'single', 'pasutri', 'keluarga', 'rombongan'
    priority: "vip", // 'vip', 'promo', 'turkey', 'haji'
    budget: "mid", // 'low', 'mid', 'high'
  });
  const [recommendedPkg, setRecommendedPkg] = useState(null);

  if (!isOpen) return null;

  const handleSelectAnswer = (key, value) => {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);

    if (step < 3) {
      setStep(step + 1);
    } else {
      // Calculate best package match
      let match = packagesData[0];
      if (updated.priority === "turkey") {
        match = packagesData.find((p) => p.category === "Plus") || packagesData[3];
      } else if (updated.priority === "haji" || updated.budget === "high") {
        match = packagesData.find((p) => p.category === "Haji") || packagesData[5];
      } else if (updated.priority === "promo" || updated.budget === "low") {
        match = packagesData.find((p) => p.category === "Promo") || packagesData[1];
      } else {
        match = packagesData.find((p) => p.category === "VIP") || packagesData[0];
      }
      setRecommendedPkg(match);
      setStep(4);
    }
  };

  const handleReset = () => {
    setStep(1);
    setRecommendedPkg(null);
  };

  const formatRupiah = (val) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden border border-slate-100/90 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-5 text-white flex items-center justify-between border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-white/20 text-white border border-white/30">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-serif font-bold text-white">Smart Match Kuis Ibadah</h3>
              <p className="text-[10px] text-orange-50 font-medium">Rekomendasi Paket Sesuai Kebutuhan Anda (30 Detik)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Body */}
        <div className="p-6">
          {step <= 3 && (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-600">
                  <span>Pertanyaan {step} dari 3</span>
                  <span className="text-orange-600 font-extrabold">{Math.round((step / 3) * 100)}% Selesai</span>
                </div>
                <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${(step / 3) * 100}%` }}
                    className="h-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-400 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Step 1: Jemaah Type */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-base font-serif font-bold text-slate-900">
                    1. Siapa saja yang akan berangkat dalam rombongan Anda?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: "single", label: "1 Orang (Perorangan / Mandiri)", icon: User },
                      { id: "pasutri", label: "2 Orang (Pasutri / Berpasangan)", icon: Heart },
                      { id: "keluarga", label: "3 - 4 Orang (Keluarga Kecil)", icon: Users },
                      { id: "rombongan", label: "5+ Orang (Rombongan / Pengajian)", icon: Trophy },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectAnswer("jemaahType", opt.id)}
                          className="p-4 rounded-2xl border border-orange-200 hover:border-orange-400 bg-orange-50/40 hover:bg-orange-50 text-left transition-all flex items-center gap-3 cursor-pointer group shadow-xs"
                        >
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-slate-800 group-hover:text-orange-950">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Priority */}
              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="text-base font-serif font-bold text-slate-900">
                    2. Apa prioritas fasilitas utama yang paling Anda utamakan?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: "vip", label: "Hotel Bintang 5 Pelataran Masjid", desc: "Pullman Zamzam / Al Safwa Makkah" },
                      { id: "promo", label: "Paket Hemat & Terjangkau (Ummat)", desc: "Program Umroh Hemat (Ummat) Jemaah" },
                      { id: "turkey", label: "Kombinasi Ziarah Wisata Turki", desc: "City Tour Istanbul & Cappadocia" },
                      { id: "haji", label: "Program Haji Plus Furoda", desc: "Tanpa Waktu Tunggu Puluhan Tahun" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAnswer("priority", opt.id)}
                        className="p-4 rounded-2xl border border-orange-200 hover:border-orange-400 bg-orange-50/40 hover:bg-orange-50 text-left transition-all flex flex-col justify-between cursor-pointer group shadow-xs"
                      >
                        <span className="text-xs font-bold text-slate-900 group-hover:text-orange-700">{opt.label}</span>
                        <span className="text-[11px] text-slate-500 mt-1 font-medium">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Budget */}
              {step === 3 && (
                <div className="space-y-4">
                  <h4 className="text-base font-serif font-bold text-slate-900">
                    3. Berapa estimasi alokasi dana per orang yang Anda siapkan?
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { id: "low", label: "Rp 35.000.000 - Rp 39.000.000 / Orang", desc: "Cocok untuk Paket Umroh Hemat (Ummat) & Reguler" },
                      { id: "mid", label: "Rp 40.000.000 - Rp 55.000.000 / Orang", desc: "Cocok untuk Paket VIP Bintang 5 & Plus Turki" },
                      { id: "high", label: "Rp 100.000.000+ / Orang", desc: "Khusus Haji Plus Furoda / VIP Suite" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAnswer("budget", opt.id)}
                        className="p-4 rounded-2xl border border-orange-200 hover:border-orange-400 bg-orange-50/40 hover:bg-orange-50 text-left transition-all flex items-center justify-between cursor-pointer group shadow-xs"
                      >
                        <div>
                          <p className="text-xs font-serif font-bold text-slate-900 group-hover:text-orange-700">{opt.label}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5 font-medium">{opt.desc}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Recommendation Result */}
          {step === 4 && recommendedPkg && (
            <div className="space-y-5 text-center py-2 animate-in fade-in zoom-in-95 duration-300">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider border border-orange-200">
                <Trophy className="w-3.5 h-3.5 text-orange-600" />
                <span>99% Match Rekomendasi Pintar</span>
              </div>

              <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 rounded-3xl shadow-papaya border border-orange-300 relative overflow-hidden">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white text-orange-950 px-2.5 py-0.5 rounded shadow mb-2 inline-block">
                  {recommendedPkg.badge}
                </span>
                <h3 className="text-2xl font-serif font-extrabold text-white">
                  {recommendedPkg.title}
                </h3>
                <p className="text-xs text-orange-50 mt-1 font-medium">
                  Maskapai: {recommendedPkg.airline}
                </p>

                <div className="bg-white/15 backdrop-blur-md p-3.5 rounded-2xl border border-white/30 mt-4">
                  <span className="text-[10px] text-orange-50 uppercase tracking-wider block font-medium">Harga Kamar Quad Mulai Dari</span>
                  <span className="text-2xl font-serif font-extrabold text-white">
                    {formatRupiah(recommendedPkg.prices.quad)}
                  </span>
                </div>

                <div className="mt-4 text-left space-y-1.5 text-xs text-orange-50 font-medium">
                  {(Array.isArray(recommendedPkg?.highlights) ? recommendedPkg.highlights : []).slice(0, 3).map((hl, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 border border-orange-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-orange-50 flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-orange-600" />
                  <span>Ulangi Kuis</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onDaftar();
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-extrabold text-xs rounded-xl shadow-papaya flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 transition-all"
                >
                  <span>Daftar Paket Ini Sekarang</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
