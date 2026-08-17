"use client";

import { useState } from "react";
import { Building2, MapPin, Footprints, Clock, ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react";

export default function HotelDistanceMap() {
  const [activeCity, setActiveCity] = useState("makkah");

  const hotelMapData = {
    makkah: [
      {
        name: "Pullman Zamzam Makkah (⭐️5)",
        distance: "50 Meter (Selangkah ke Pelataran)",
        walkTime: "1-2 Menit Jalan Kaki",
        gate: "Akses Langsung ke Pintu King Abdul Aziz No. 1",
        features: ["Lift langsung ke pelataran Thawaf", "Restoran menu Indonesia", "View Ka'bah dari kamar (City/Haram View)"],
        image: "/images/pullman_zamzam_makkah.jpg",
      },
      {
        name: "Fairmount Makkah Clock Tower (⭐️5)",
        distance: "70 Meter dari Pelataran Utama",
        walkTime: "2-3 Menit Jalan Kaki",
        gate: "Pintu Gerbang Utama Masjidil Haram",
        features: ["Hotel tertinggi di Abraj Al Bait", "Pelayanan VVIP 5-Star", "Koneksi eskalator langsung ke mall & masjid"],
        image: "/images/fairmount_makkah_hotel.jpg",
      },
    ],
    madinah: [
      {
        name: "Dar Al Taqwa Madinah (⭐️5)",
        distance: "30 Meter (Pelataran Masjid Nabawi)",
        walkTime: "1 Menit Jalan Kaki",
        gate: "Pintu Khusus Wanita & Utama Raudhah Syarifah",
        features: ["Selangkah ke Pintu Utama Jemaah Wanita", "View Kubah Hijau Masjid Nabawi", "Buffet Internasional & Indonesia"],
        image: "/images/dar_al_taqwa_madinah.jpg",
      },
      {
        name: "Frontel Al Harithia Madinah (⭐️5)",
        distance: "100 Meter dari Masjid Nabawi",
        walkTime: "3 Menit Jalan Kaki",
        gate: "Pintu Gerbang Utama Masjid Nabawi",
        features: ["Jarak sangat dekat untuk shalat berjamaah", "Kamar luas & bersih", "Layanan ramah bagi jemaah lansia"],
        image: "/images/frontel_madinah_hotel.jpg",
      },
    ],
  };

  return (
    <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-orange-300 relative overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider mb-2">
            <Building2 className="w-4 h-4 text-white" />
            <span>Garansi Akomodasi Strategis</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
            Visual Jarak Hotel Ke Pelataran Masjid
          </h3>
        </div>

        {/* City Toggle */}
        <div className="flex items-center gap-2 bg-orange-950/60 p-1.5 rounded-2xl border border-orange-300/40 shrink-0">
          <button
            type="button"
            onClick={() => setActiveCity("makkah")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeCity === "makkah"
                ? "bg-white text-orange-950 shadow-md font-extrabold"
                : "text-orange-100 hover:text-white"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Makkah Al Mukarramah</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveCity("madinah")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeCity === "madinah"
                ? "bg-white text-orange-950 shadow-md font-extrabold"
                : "text-orange-100 hover:text-white"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Madinah Al Munawwarah</span>
          </button>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hotelMapData[activeCity].map((hotel, idx) => (
          <div
            key={idx}
            className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/25 hover:border-white transition-all duration-300 flex flex-col justify-between group shadow-lg"
          >
            <div className="space-y-3">
              <div className="relative rounded-xl overflow-hidden aspect-16/9 bg-slate-900 border border-white/30">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <span className="absolute top-2.5 left-2.5 bg-white text-orange-950 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                  Akomodasi Bintang 5
                </span>
              </div>

              <h4 className="text-base font-serif font-bold text-white group-hover:text-amber-200 transition-colors">
                {hotel.name}
              </h4>

              {/* Distance Badges */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-orange-950/70 p-2.5 rounded-xl border border-orange-300/40 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="font-semibold text-white">{hotel.distance}</span>
                </div>
                <div className="bg-orange-950/70 p-2.5 rounded-xl border border-orange-300/40 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="font-semibold text-white">{hotel.walkTime}</span>
                </div>
              </div>

              <p className="text-xs text-amber-100 font-medium flex items-center gap-1.5">
                <Footprints className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{hotel.gate}</span>
              </p>

              <div className="space-y-1 pt-1 border-t border-white/15 text-xs text-orange-50 font-medium">
                {hotel.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
