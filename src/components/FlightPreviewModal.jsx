"use client";

import { useState } from "react";
import { X, Plane, ShieldCheck, CheckCircle2, Tv, Utensils, Wifi, Briefcase, Award } from "lucide-react";

export default function FlightPreviewModal({ isOpen, onClose }) {
  const [selectedAirline, setSelectedAirline] = useState("saudia");

  if (!isOpen) return null;

  const airlinesData = {
    saudia: {
      name: "Saudia Airlines (5-Star Skytrax)",
      fleet: "Boeing 777-300ER / Airbus A330",
      route: "Jakarta (CGK) ➔ Jeddah (JED) / Madinah (MED) Direct",
      features: [
        "Fasilitas Tempat Shalat Khusus di bagian belakang kabin",
        "Menu makanan halal internasional & khas Indonesia 2x",
        "Personal Touchscreen Entertainment System (Film, Doa, Murottal)",
        "Bagasi 2 x 23 Kg (Total 46 Kg) + 5 Liter Air Zamzam",
        "In-Flight Audio Receiver untuk panduan doa perjalanan"
      ],
      image: "/images/aircraft_cabin_luxury.jpg"
    },
    garuda: {
      name: "Garuda Indonesia (5-Star Skytrax)",
      fleet: "Airbus A330-900neo / Boeing 777",
      route: "Jakarta (CGK) ➔ Jeddah (JED) Direct Non-Stop",
      features: [
        "Awak kabin fasih bahasa Indonesia & Melayu",
        "Hidangan hangat khas Nusantara (Nasi Rendang, Ayam Goreng)",
        "Layanan kenyamanan penerbangan langsung tanpa transit",
        "Bagasi 30 Kg + 5 Liter Air Zamzam resmi",
        "Sertifikasi penerbangan haji & umroh terpercaya"
      ],
      image: "/images/garuda_cabin_luxury.jpg"
    }
  };

  const activeAirline = airlinesData[selectedAirline];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden border border-slate-100/90 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-5 text-white flex items-center justify-between border-b border-white/20">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-white" />
            <div>
              <h3 className="text-sm font-serif font-bold text-white">Spesifikasi Maskapai Bintang 5</h3>
              <p className="text-[10px] text-orange-50 font-medium">Garansi Terbang Nyaman Direct Flight</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Airline Selector Tabs */}
        <div className="bg-orange-50/70 p-3 border-b border-orange-200 flex gap-2">
          <button
            type="button"
            onClick={() => setSelectedAirline("saudia")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              selectedAirline === "saudia"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow border border-orange-300 font-extrabold"
                : "bg-white text-slate-700 hover:bg-orange-100/60 border border-orange-200"
            }`}
          >
            <Plane className="w-4 h-4 text-orange-500" />
            <span>Saudia Airlines</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedAirline("garuda")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              selectedAirline === "garuda"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow border border-orange-300 font-extrabold"
                : "bg-white text-slate-700 hover:bg-orange-100/60 border border-orange-200"
            }`}
          >
            <Plane className="w-4 h-4 text-orange-500" />
            <span>Garuda Indonesia</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Banner */}
          <div className="relative rounded-2xl overflow-hidden aspect-16/9 bg-slate-900 border border-orange-200">
            <img
              src={activeAirline.image}
              alt={activeAirline.name}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-500 text-white px-2.5 py-0.5 rounded shadow">
                Mitra Resmi Light Water
              </span>
              <h4 className="text-lg font-serif font-bold text-white mt-1">
                {activeAirline.name}
              </h4>
              <p className="text-xs text-orange-100 font-medium">{activeAirline.fleet} • {activeAirline.route}</p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-2">
            <h5 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-orange-600" />
              <span>Fasilitas Pelayanan Penerbangan:</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
              {activeAirline.features.map((f, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-orange-50/50 p-2.5 rounded-xl border border-orange-200">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="bg-orange-50 p-3.5 rounded-xl border border-orange-200 text-xs text-orange-950 flex items-center justify-between font-medium">
            <span className="font-bold flex items-center gap-2">
              <Plane className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Rute Penerbangan Jemaah: Jambi ➔ Jakarta ➔ Jeddah/Madinah Direct</span>
            </span>
            <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
          </div>
        </div>

      </div>
    </div>
  );
}
