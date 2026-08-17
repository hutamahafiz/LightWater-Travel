"use client";

import { useState } from "react";
import { usePublicPackages, useCompanyProfile } from "@/lib/contentStore";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import { Plane, Building2, Calendar, CheckCircle2, ArrowRight, Sparkles, MessageSquare, ShieldCheck, Clock } from "lucide-react";

export default function ItineraryExplorerSection({ onOpenBooking }) {
  // Paket & profil dari CMS store.
  const packagesData = usePublicPackages();
  const companyInfo = useCompanyProfile();

  const [selectedPkgId, setSelectedPkgId] = useState(packagesData[0].id);

  const activePkg = packagesData.find((p) => p.id === selectedPkgId) || packagesData[0];

  const formatPrice = (val) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-orange-300 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-300/20 rounded-full filter blur-3xl pointer-events-none" />

      <div className="space-y-6 relative z-10">
        
        {/* Header with Centered Title & Centered Badge */}
        <div className="space-y-2 text-center border-b border-white/20 pb-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 border border-white/30 text-white text-[11px] font-serif font-extrabold uppercase tracking-widest backdrop-blur-md">
            <Calendar className="w-3.5 h-3.5 text-white" />
            <span>Detail Fasilitas & Visual Timeline Itinerary</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
            Transparansi Rangkaian Perjalanan Hari Demi Hari
          </h3>

          {/* Package Filter Selector Menu Tabs - White Frame with Black Text & Smooth Scroll Fix */}
          <div className="pt-3">
            <div className="bg-white rounded-2xl p-2 border border-white/60 shadow-lg overflow-x-auto no-scrollbar w-full">
              <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max px-2 py-1">
                {packagesData.map((pkg) => {
                  const isActive = pkg.id === activePkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white shadow-md font-extrabold scale-[1.02]"
                          : "bg-orange-50/70 hover:bg-orange-100 text-slate-800 font-bold border border-orange-200/60"
                      }`}
                    >
                      <span>{pkg.title}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-extrabold uppercase ${isActive ? "bg-white/25 text-white" : "bg-orange-200/80 text-orange-950"}`}>
                        {pkg.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Active Package Title Header Badge */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white text-orange-950 px-2.5 py-0.5 rounded shadow-2xs">
              {activePkg.category} • {activePkg.badge}
            </span>
            <h4 className="text-xl font-serif font-bold text-white mt-1">
              {activePkg.title} ({activePkg.duration})
            </h4>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking && onOpenBooking(activePkg.title)}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 text-slate-950 rounded-xl font-serif font-extrabold text-xs shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-200"
          >
            <span>Pesan {activePkg.title}</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>

        {/* Accommodation & Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Maskapai & Akomodasi */}
          <div className="bg-white text-slate-900 p-5 rounded-2xl shadow-md border border-white/40 space-y-3.5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Plane className="w-4.5 h-4.5 text-orange-600" />
              <h4 className="text-xs font-serif font-bold text-slate-950 uppercase tracking-wider">Maskapai & Akomodasi Hotel</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-start justify-between gap-2">
                <span className="text-slate-500 font-semibold">Maskapai Flight:</span>
                <span className="font-bold text-slate-900 text-right">{activePkg.airline}</span>
              </li>
              <li className="flex items-start justify-between gap-2">
                <span className="text-slate-500 font-semibold">Hotel Makkah:</span>
                <span className="font-bold text-orange-600 text-right">{activePkg.hotelMakkah}</span>
              </li>
              <li className="flex items-start justify-between gap-2">
                <span className="text-slate-500 font-semibold">Hotel Madinah:</span>
                <span className="font-bold text-orange-600 text-right">{activePkg.hotelMadinah}</span>
              </li>
            </ul>
          </div>

          {/* Rincian Biaya Transparan */}
          <div className="bg-white text-slate-900 p-5 rounded-2xl shadow-md border border-white/40 space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-orange-600" />
                <h4 className="text-xs font-serif font-bold text-slate-950 uppercase tracking-wider">Rincian Biaya Paket</h4>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                Garansi All-In
              </span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center justify-between p-2 rounded-xl bg-orange-50/60 border border-orange-100">
                <span className="text-slate-800 font-bold">Sekamar Ber-4 (Quad)</span>
                <span className="font-mono font-bold text-sm text-orange-600">{formatPrice(activePkg.prices.quad)}</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-xl bg-orange-50/60 border border-orange-100">
                <span className="text-slate-800 font-bold">Sekamar Ber-3 (Triple)</span>
                <span className="font-mono font-bold text-sm text-orange-600">{formatPrice(activePkg.prices.triple)}</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-xl bg-orange-50/60 border border-orange-100">
                <span className="text-slate-800 font-bold">Sekamar Ber-2 (Double)</span>
                <span className="font-mono font-bold text-sm text-orange-600">{formatPrice(activePkg.prices.double)}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Visual Timeline Itinerary Component Container */}
        <div className="bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-xl border border-white/40">
          <ItineraryTimeline itinerary={activePkg.itinerary} />
        </div>

        {/* Footer Action Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/20 text-xs">
          <div className="flex items-center gap-2 text-orange-50 font-medium">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Izin PPIU No. 9120202871144 • PIHK No. 415/2021 • PT Light Water Jambi</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={`https://wa.me/${companyInfo.waNumber}?text=Assalamu'alaikum%20Light%20Water,%20saya%20ingin%20tanya%20detail%20itinerary%20${encodeURIComponent(activePkg.title)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-white/20 hover:bg-white/30 border border-white/30 flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-amber-200" />
              <span>Konsultasi Itinerary WA</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking && onOpenBooking(activePkg.title)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-serif font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 border border-amber-200 flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer"
            >
              <span>Daftar Seat Now</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
