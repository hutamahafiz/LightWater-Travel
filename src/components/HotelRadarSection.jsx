"use client";

import { useState } from "react";
import { Compass, Footprints, MapPin, Building2, Navigation, ChevronRight, CheckCircle2, Award, LocateFixed } from "lucide-react";
import Link from "next/link";

// ============================================================================
// KOMPONEN RADAR & ESTIMASI JARAK HOTEL (HOTEL RADAR SECTION)
// ----------------------------------------------------------------------------
// Visualisasi interaktif estimasi jarak & waktu jalan kaki dari hotel bintang 5
// mitra Light Water ke pelataran Masjidil Haram (Makkah) & Masjid Nabawi (Madinah).
// ============================================================================

export default function HotelRadarSection() {
  const [activeCity, setActiveCity] = useState("Makkah"); // 'Makkah' or 'Madinah'

  const [selectedHotelId, setSelectedHotelId] = useState("pullman-zamzam");
  const [maxDistanceFilter, setMaxDistanceFilter] = useState(500); // 100, 250, 500

  const hotelsData = {
    Makkah: [
      {
        id: "pullman-zamzam",
        name: "Pullman Zamzam Makkah",
        shortName: "Pullman Zamzam",
        stars: 5,
        distanceMeters: 50,
        walkMinutes: "2 Menit",
        gateInfo: "Pelataran Utama Abraj Al Bait Clock Tower",
        shuttle: false,
        isoX: 24,
        isoY: 36,
        image: "/images/pullman_zamzam_makkah_hotel.jpg",
        packages: ["Paket Umroh VIP Bintang 5"],
        desc: "Hotel bintang 5 tertinggi persis di depan pelataran utama Masjidil Haram. Akses selangkah langsung ke pintu utama Thawaf.",
      },
      {
        id: "al-safwa",
        name: "Al Safwa Royal Orchid Makkah",
        shortName: "Al Safwah Royale",
        stars: 5,
        distanceMeters: 60,
        walkMinutes: "2 Menit",
        gateInfo: "Pelataran Ajyad Gate Masjidil Haram",
        shuttle: false,
        isoX: 26,
        isoY: 50,
        image: "/images/al_safwa_orchid_makkah.jpg",
        packages: ["Paket Umroh VIP Bintang 5"],
        desc: "Pemandangan langsung menghadap Ka'bah dan pelataran Ajyad. Akses lift langsung menuju lantai pelataran ibadah.",
      },
      {
        id: "elaf-kindi",
        name: "Elaf Kinda Hotel Makkah",
        shortName: "Elaf Kinda",
        stars: 4,
        distanceMeters: 140,
        walkMinutes: "3 Menit",
        gateInfo: "Kawasan Kompleks Ibrahim Al Khalil",
        shuttle: false,
        isoX: 13,
        isoY: 44,
        image: "/images/elaf_kindi_makkah_hotel.jpg",
        packages: ["Paket Umroh Hemat (Ummat)"],
        desc: "Hotel bintang 4 sangat favorit jemaah Jambi dengan jalur jalan kaki datar menuju pintu King Abdul Aziz Gate.",
      },
      {
        id: "le-meridien",
        name: "Le Meridien Makkah",
        shortName: "Le Meridien",
        stars: 4,
        distanceMeters: 220,
        walkMinutes: "5 Menit",
        gateInfo: "Jalur Kudai / Ajyad Tunnel Access",
        shuttle: false,
        isoX: 68,
        isoY: 34,
        image: "/images/le_meridien_makkah_hotel.jpg",
        packages: ["Paket Umroh Reguler Nyaman"],
        desc: "Suasana nyaman dengan restoran buffet makanan khas Indonesia & akses eskalator langsung ke pelataran masjid.",
      },
      {
        id: "anjum-makkah",
        name: "Anjum Hotel Makkah",
        shortName: "Anjum Makkah",
        stars: 4,
        distanceMeters: 280,
        walkMinutes: "6 Menit",
        gateInfo: "Pelataran Utara Shaza Gate / King Abdullah Expansion",
        shuttle: false,
        isoX: 66,
        isoY: 80,
        image: "/images/anjum_hotel_makkah.jpg",
        packages: ["Paket Umroh Reguler Nyaman"],
        desc: "Hotel megah bintang 4 terbesar di Makkah dengan jembatan khusus penyeberangan langsung ke perluasan King Abdullah Gate.",
      },
    ],
    Madinah: [
      {
        id: "grand-millennium",
        name: "Grand Millennium Al Haram Madinah",
        shortName: "Grand Millennium",
        stars: 5,
        distanceMeters: 80,
        walkMinutes: "2 Menit",
        gateInfo: "Pelataran Utama Pintu King Fahd Gate 21",
        shuttle: false,
        isoX: 27,
        isoY: 22,
        image: "/images/grand_millennium_madinah_hotel.jpg",
        packages: ["Paket Umroh VIP Bintang 5"],
        desc: "Hotel bintang 5 di barisan terdepan Masjid Nabawi. Hanya 2 menit jalan kaki santai menuju Pintu Utama King Fahd Gate.",
      },
      {
        id: "leader-muna",
        name: "Leader Muna Kareem Madinah",
        shortName: "Leader Al Muna",
        stars: 5,
        distanceMeters: 100,
        walkMinutes: "3 Menit",
        gateInfo: "Pintu Jemaah Wanita Gate 25 & Gate 26",
        shuttle: false,
        isoX: 43,
        isoY: 13,
        image: "/images/leader_muna_kareem_madinah.jpg",
        packages: ["Paket Umroh VIP Bintang 5"],
        desc: "Lokasi paling ideal untuk jemaah wanita karena berada tepat di depan akses khusus pintu masuk Raudhah jemaah putri.",
      },
      {
        id: "mirage-al-salam",
        name: "Mirage Al Salam Madinah",
        shortName: "Mirage Al Salam",
        stars: 4,
        distanceMeters: 180,
        walkMinutes: "4 Menit",
        gateInfo: "Sektor Al Markaziyah Al Shamaliyah",
        shuttle: false,
        isoX: 10,
        isoY: 72,
        image: "/images/mirage_al_salam_madinah.jpg",
        packages: ["Paket Umroh Hemat (Ummat)"],
        desc: "Kamar bersih dan dekat dengan kawasan pertokoan kurma serta tempat makan Indonesia di Kota Madinah.",
      },
      {
        id: "concorde-madinah",
        name: "Concorde Al Madinah",
        shortName: "Concorde Madinah",
        stars: 4,
        distanceMeters: 240,
        walkMinutes: "5 Menit",
        gateInfo: "Pintu Selatan Bab Al Salam",
        shuttle: false,
        isoX: 82,
        isoY: 74,
        image: "/images/concorde_madinah_hotel.jpg",
        packages: ["Paket Umroh Reguler Nyaman"],
        desc: "Fasilitas lengkap bintang 4 dengan pelayanan staf ramah berbahasa Indonesia selama rombongan jemaah di Madinah.",
      },
    ],
  };

  const activeHotels = hotelsData[activeCity].filter(
    (h) => h.distanceMeters <= maxDistanceFilter
  );

  const selectedHotel =
    activeHotels.find((h) => h.id === selectedHotelId) || activeHotels[0] || hotelsData[activeCity][0];

  const handleCitySwitch = (city) => {
    setActiveCity(city);
    setSelectedHotelId(hotelsData[city][0].id);
  };

  // Center coordinate of Mosque (Ka'bah / Nabawi)
  const centerCoords = {
    Makkah: { x: 55, y: 55 },
    Madinah: { x: 52, y: 46 },
  };
  const currentCenter = centerCoords[activeCity] || { x: 50, y: 50 };

  return (
    <section className="py-16 bg-[#FFF7ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Orange Container Card */}
        <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-orange-400/60 relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header Section */}
          <div className="text-center space-y-3 max-w-3xl mx-auto mb-10 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/20 text-white border border-white/30 text-xs font-extrabold uppercase tracking-wider backdrop-blur-md shadow-sm">
              <Compass className="w-3.5 h-3.5 text-amber-200 animate-spin [animation-duration:12s]" />
              <span>Radar Interaktif 3D Isometric Map</span>
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-white leading-snug sm:leading-tight drop-shadow-sm">
              Kepastian Jarak Selangkah ke Pelataran Masjid
            </h2>
            <p className="text-sm text-amber-100 font-medium">
              Pantau secara transparan lokasi hotel 3D, jalur jalan kaki, dan estimasi jarak meter dari hotel rombongan Light Water menuju Masjidil Haram Makkah &amp; Masjid Nabawi Madinah.
            </p>

            {/* City Toggle Buttons */}
            <div className="flex items-center justify-center flex-wrap gap-3 pt-4">
              <button
                type="button"
                onClick={() => handleCitySwitch("Makkah")}
                className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 border ${
                  activeCity === "Makkah"
                    ? "bg-white text-orange-950 border-white shadow-lg scale-105"
                    : "bg-orange-950/40 text-orange-100 hover:text-white border-white/20 hover:bg-orange-950/60"
                }`}
              >
                <Building2 className="w-4 h-4 text-orange-600" />
                <span>Makkah Al Mukarramah (Masjidil Haram)</span>
              </button>

              <button
                type="button"
                onClick={() => handleCitySwitch("Madinah")}
                className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 border ${
                  activeCity === "Madinah"
                    ? "bg-white text-orange-950 border-white shadow-lg scale-105"
                    : "bg-orange-950/40 text-orange-100 hover:text-white border-white/20 hover:bg-orange-950/60"
                }`}
              >
                <Building2 className="w-4 h-4 text-orange-600" />
                <span>Madinah Al Munawwarah (Masjid Nabawi)</span>
              </button>
            </div>

            {/* Distance Radius Filter Buttons */}
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2 text-xs">
              <span className="text-orange-100 font-medium mr-2">Filter Radius:</span>
              {[
                { label: "Semua Radius", val: 500 },
                { label: "< 100 Meter (Sangat Dekat)", val: 100 },
                { label: "< 250 Meter (3-5 Menit)", val: 250 },
              ].map((f) => (
                <button
                  key={f.val}
                  type="button"
                  onClick={() => setMaxDistanceFilter(f.val)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    maxDistanceFilter === f.val
                      ? "bg-white/30 text-white border-white font-extrabold"
                      : "bg-orange-950/30 text-orange-100 border-white/15 hover:border-white/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3D ISOMETRIC MAP STAGE & HOTEL DETAILS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
            
            {/* LEFT: 3D Isometric Map Visualizer Canvas (lg:col-span-7) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center w-full">
              <div className="relative w-full h-[440px] sm:h-[500px] lg:h-[540px] rounded-3xl border-2 border-white/30 bg-orange-950/90 shadow-2xl overflow-hidden backdrop-blur-md group">
                
                {/* 3D Isometric Vector Background Image */}
                <img
                  src={
                    activeCity === "Makkah"
                      ? "/images/makkah_isometric_map.jpg"
                      : "/images/madinah_isometric_map.jpg"
                  }
                  alt={`Peta Isometric 3D ${activeCity}`}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient Radial Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-950/80 via-transparent to-orange-950/30 pointer-events-none" />

                {/* SVG Walking Path Line to Selected Hotel */}
                {selectedHotel && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
                    <line
                      x1={`${currentCenter.x}%`}
                      y1={`${currentCenter.y}%`}
                      x2={`${selectedHotel.isoX}%`}
                      y2={`${selectedHotel.isoY}%`}
                      stroke="#FBBF24"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                      className="animate-[dash_2s_linear_infinite]"
                    />
                  </svg>
                )}

                {/* CENTER POINT 0M: Ka'bah / Masjid Nabawi (Full Non-Abbreviated Name) */}
                <div
                  style={{
                    left: `${currentCenter.x}%`,
                    top: `${currentCenter.y}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-45 flex flex-col items-center cursor-pointer group"
                >
                  <div className="relative px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 border border-white flex items-center gap-1.5 shadow-2xl">
                    <span className="text-[10px] font-serif font-black text-slate-950 tracking-tight">
                      {activeCity === "Makkah" ? "Masjidil Haram (Ka'bah)" : "Masjid Nabawi (Madinah)"}
                    </span>
                    <span className="text-[8px] font-extrabold text-slate-950 bg-white/95 px-1.5 py-0.2 rounded-full shadow-2xs">0 METER</span>
                    {/* Glowing Pulse Ring */}
                    <span className="absolute inset-0 rounded-full bg-amber-300/50 animate-ping pointer-events-none" />
                  </div>
                </div>

                {/* 3D FLOATING HOTEL LOCATION PINS (Full Non-Abbreviated Names) */}
                {activeHotels.map((hotel) => {
                  const isSelected = selectedHotel.id === hotel.id;

                  return (
                    <div
                      key={hotel.id}
                      onClick={() => setSelectedHotelId(hotel.id)}
                      style={{
                        left: `${hotel.isoX}%`,
                        top: `${hotel.isoY}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center cursor-pointer transition-all duration-300 ${
                        isSelected ? "scale-115 z-50" : "hover:scale-105 opacity-90 hover:opacity-100"
                      }`}
                    >
                      {/* Floating 3D Pin Icon */}
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`px-2.5 py-1 rounded-xl border-2 shadow-2xl flex items-center gap-1.5 transition-all whitespace-nowrap ${
                            isSelected
                              ? "bg-white text-orange-950 border-amber-300 shadow-papaya font-extrabold"
                              : "bg-slate-950/90 text-amber-200 border-orange-400/60 hover:bg-slate-900"
                          }`}
                        >
                          <MapPin className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-orange-600 fill-orange-500" : "text-amber-300"}`} />
                          <span className="text-[10px] font-bold tracking-tight">
                            {hotel.shortName || hotel.name}
                          </span>
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-orange-500 text-white shadow-2xs">
                            {hotel.distanceMeters}m
                          </span>
                        </div>

                        {/* Pin Stem Arrow */}
                        <div className={`w-2 h-2 rotate-45 -mt-1 border-r border-b ${
                          isSelected ? "bg-white border-amber-300" : "bg-slate-950 border-orange-400"
                        }`} />
                      </div>
                    </div>
                  );
                })}

                {/* Overlay Controls Info */}
                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px] text-amber-200 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <LocateFixed className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                    <span>Klik pin 3D hotel untuk melihat rincian & waktu tempuh</span>
                  </div>
                  <span className="font-mono text-white font-bold">{activeCity} MAP</span>
                </div>

              </div>

              {/* Map Legend */}
              <div className="mt-4 flex items-center gap-6 text-xs text-orange-100 font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow" />
                  <span>Titik 0m: Pelataran Masjid</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-papaya" />
                  <span>Pin Hotel 3D Rombongan</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Selected Hotel Details Card (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col h-full justify-start">
              {selectedHotel && (
                <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in duration-300 border border-orange-200 relative overflow-hidden h-full flex flex-col justify-between">
                  {/* Image & Star Rating */}
                  <div className="relative rounded-2xl overflow-hidden aspect-16/9 bg-slate-900 border border-orange-100">
                    <img
                      src={selectedHotel.image}
                      alt={selectedHotel.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                    
                    {/* Star Badge */}
                    <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-xl text-amber-400 font-bold text-xs border border-amber-400/40 flex items-center gap-1 shadow">
                      {"★".repeat(selectedHotel.stars)}
                      <span className="text-white text-[10px] ml-1">Bintang {selectedHotel.stars}</span>
                    </div>

                    {/* Distance Highlight Badge */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 rounded-xl font-extrabold text-xs shadow-papaya flex items-center gap-1.5 border border-white">
                        <Navigation className="w-3.5 h-3.5 fill-white" />
                        <span>{selectedHotel.distanceMeters} METER</span>
                      </div>

                      <div className="bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-amber-300 font-extrabold text-xs border border-orange-400/40 flex items-center gap-1.5">
                        <Footprints className="w-3.5 h-3.5 text-orange-400" />
                        <span>{selectedHotel.walkMinutes} Jalan Kaki</span>
                      </div>
                    </div>
                  </div>

                  {/* Hotel Title & Description */}
                  <div>
                    <h3 className="text-xl font-serif font-extrabold text-slate-950 tracking-tight">
                      {selectedHotel.name}
                    </h3>
                    <p className="text-xs text-orange-600 font-bold mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span>{selectedHotel.gateInfo}</span>
                    </p>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2">
                      {selectedHotel.desc}
                    </p>
                  </div>

                  {/* Inclusion in Light Water Packages */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">
                      Tersedia Pada Paket Ibadah:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedHotel.packages.map((pkgName) => (
                        <div
                          key={pkgName}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-950 text-xs font-bold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
                          <span>{pkgName}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <div className="pt-2">
                    <Link
                      href="/paket"
                      className="w-full py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-2xl font-extrabold text-xs shadow-papaya flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02]"
                    >
                      <span>Lihat Paket Berfasilitas Hotel Ini</span>
                      <ChevronRight className="w-4 h-4 text-white" />
                    </Link>
                  </div>

                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
