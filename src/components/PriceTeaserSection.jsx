"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, Clock, Crown, Trophy } from "lucide-react";
import PackageQuizModal from "@/components/PackageQuizModal";
import { usePriceTeasers } from "@/lib/contentStore";

export default function PriceTeaserSection({ onDaftar }) {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Teaser harga dari CMS store (/admin → Konten → Teaser Harga Landing).
  const packageTeasers = usePriceTeasers();

  return (
    <section className="py-16 md:py-24 bg-[#FFF7ED] relative overflow-hidden text-slate-900 border-b border-orange-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 text-orange-950 text-xs font-serif font-extrabold tracking-wide border border-orange-200 shadow-2xs">
            <span>Transparansi Biaya & Varian Paket 2026/2027</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-950 leading-snug sm:leading-tight tracking-tight">
            Transparansi Biaya Paket Umroh & Haji Plus
          </h2>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Pilihan paket ibadah terlengkap dengan fasilitas hotel bintang 5 depan pelataran Masjidil Haram & Nabawi tanpa biaya tersembunyi.
          </p>
        </div>

        {/* Teaser Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {packageTeasers.map((pkg) => {
            const highlights = Array.isArray(pkg.highlights)
              ? pkg.highlights
              : typeof pkg.highlights === "string"
              ? pkg.highlights.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
              : [];

            return (
              <div
                key={pkg.id || pkg.title}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative border ${
                  pkg.popular
                    ? "bg-white border-2 border-amber-400 shadow-2xl scale-[1.03] z-10 hover:scale-[1.04]"
                    : "bg-white/95 border border-slate-200/90 shadow-md hover:shadow-xl hover:border-orange-300"
                }`}
              >
                {/* Single Horizontal Line Top Crown Badge */}
                {pkg.popular && pkg.topBadge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 text-slate-950 text-[11px] font-serif font-extrabold px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 whitespace-nowrap uppercase tracking-wider border border-amber-200 z-20">
                    <Crown className="w-3.5 h-3.5 text-slate-950 fill-slate-950 shrink-0" />
                    <span>{pkg.topBadge}</span>
                  </div>
                )}

                <div className="space-y-3">
                  {/* Category Pill Badge */}
                  {pkg.badge && (
                    <span className={`inline-block text-[10px] font-serif font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg border w-fit ${pkg.badgeStyle || "bg-orange-100 text-orange-950 border-orange-200"}`}>
                      {pkg.badge}
                    </span>
                  )}

                  {/* Package Title & Hotel Subtitle */}
                  <div>
                    <h3 className="text-lg font-serif font-bold text-slate-950 leading-snug">{pkg.title}</h3>
                    {pkg.hotel && (
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 font-medium">
                        <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span className="truncate">{pkg.hotel}</span>
                      </div>
                    )}
                  </div>

                  {/* Dedicated Structured Price Box Frame */}
                  <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-200/80 text-center my-3 shadow-2xs space-y-0.5">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">MULAI DARI</span>
                    <p className="text-2xl font-serif font-extrabold text-slate-950 tracking-tight">
                      {pkg.startingPrice || "-"}
                    </p>
                    {pkg.priceNote && <span className="text-[10px] text-slate-400 font-medium block">{pkg.priceNote}</span>}
                  </div>

                  {/* Highlights List */}
                  <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-1">
                    {(pkg.highlights || []).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button Footer */}
                <div className="pt-5 border-t border-slate-100">
                  <button
                    onClick={() => onDaftar(pkg.title)}
                    className={`w-full py-3 rounded-xl font-serif font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-papaya hover:scale-[1.02]"
                        : "bg-slate-950 hover:bg-slate-900 text-white shadow-xs hover:scale-[1.02]"
                    }`}
                  >
                    <span>Lihat Rincian Paket</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Big CTA Banner with Integrated Smart Quiz */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-8 md:p-10 text-white shadow-2xl border border-white/20 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center text-[10px] sm:text-xs font-serif font-extrabold uppercase tracking-widest bg-white/20 text-white px-3 py-1 rounded-full border border-white/30 backdrop-blur-xs">
              <span>TRANSPARANSI BIAYA & PILIHAN VARIAN IBADAH</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              Ingin Melihat Rincian Harga Lengkap & Brosur Resmi?
            </h3>
            <p className="text-xs sm:text-sm text-orange-50 max-w-2xl font-medium leading-relaxed">
              Akses rincian harga kamar (Quad, Triple, Double), jadwal keberangkatan, brosur cetak resmi, atau gunakan <strong>Smart Quiz AI (30 Detik)</strong> untuk rekomendasi paket terbaik sesuai kebutuhan keluarga.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0 w-full lg:w-64 relative z-10">
            {/* Smart Quiz Integrated Button - Top (Matching Daftar Online Radiant Gold Style, No Icon) */}
            <button
              type="button"
              onClick={() => setIsQuizOpen(true)}
              className="w-full py-3.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 text-slate-950 rounded-xl font-serif font-extrabold text-xs sm:text-sm shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center cursor-pointer border border-amber-200"
            >
              <span>Smart Quiz Rekomendasi Paket</span>
            </button>

            {/* See All Prices & Packages Button - Bottom (Solid White) */}
            <Link
              href="/paket"
              className="w-full py-3.5 bg-white hover:bg-orange-50 text-orange-950 rounded-xl font-serif font-extrabold text-xs sm:text-sm shadow-xl hover:scale-[1.02] transition-all text-center flex items-center justify-center gap-2 cursor-pointer border border-white/40"
            >
              <span>Lihat Semua Harga & Paket</span>
              <ArrowRight className="w-4 h-4 text-orange-950" />
            </Link>
          </div>
        </div>

        {/* Package Quiz Modal */}
        <PackageQuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          onDaftar={onDaftar}
        />

      </div>
    </section>
  );
}
