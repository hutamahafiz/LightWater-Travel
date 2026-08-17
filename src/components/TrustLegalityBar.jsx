"use client";

import { useLegalities } from "@/lib/contentStore";
import { ShieldCheck, Award, CheckCircle2, Plane, ExternalLink, ShieldAlert } from "lucide-react";

export default function TrustLegalityBar({ onOpenLegality }) {
  // Legalitas dari CMS store (/admin → Konten → Legalitas & Izin).
  const legalitiesList = useLegalities();

  return (
    <section id="legalitas" className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-orange-200 p-6 md:p-8 space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-orange-100 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              <span>Garansi Keamanan & Legalitas Jemaah</span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">
              Travel Umroh & Haji Plus Resmi Berizin Kemenag RI
            </h2>
          </div>
          <button
            onClick={onOpenLegality}
            className="inline-flex items-center gap-2 text-xs font-bold text-orange-800 bg-orange-50 hover:bg-orange-100 px-4 py-2.5 rounded-lg border border-orange-200 transition-colors w-fit shadow-sm"
          >
            <span>Verifikasi Dokumen Legalitas</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {legalitiesList.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-orange-50/40 border border-orange-100 hover:border-orange-300 hover:bg-orange-50/80 transition-all group shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  {idx === 0 && <ShieldCheck className="w-5 h-5" />}
                  {idx === 1 && <Award className="w-5 h-5" />}
                  {idx === 2 && <CheckCircle2 className="w-5 h-5" />}
                  {idx === 3 && <Plane className="w-5 h-5" />}
                </div>
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-900 bg-orange-100 px-2 py-0.5 rounded mb-1 border border-orange-200">
                    {item.status}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900">{item.label}</h3>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">{item.code}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Guarantees Banner */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-4 rounded-xl text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-papaya">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-amber-100">Komitmen Layanan 18+ Tahun PT. Light Water</p>
              <p className="text-xs text-orange-50 font-medium">
                100% Kepastian Keberangkatan • Pembimbing Bersetifikat • Harga All-In Tanpa Biaya Tersembunyi
              </p>
            </div>
          </div>
          <button
            onClick={onOpenLegality}
            className="text-xs font-extrabold text-orange-950 bg-white hover:bg-orange-50 px-4 py-2 rounded-lg shadow-md transition-all shrink-0 cursor-pointer"
          >
            Lihat Nomor Izin Resmi
          </button>
        </div>

      </div>
    </section>
  );
}
