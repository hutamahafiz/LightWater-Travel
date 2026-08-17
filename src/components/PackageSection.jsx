"use client";

import { useState } from "react";
import { usePublicPackages } from "@/lib/contentStore";
import { Calendar, Clock, Plane, Building2, CheckCircle2, ChevronRight, Users, Sparkles, X, ChevronDown, MessageSquare, FileText, Image as ImageIcon, Globe, MapPin, Award } from "lucide-react";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import DigitalFlipbookModal from "@/components/DigitalFlipbookModal";
import ItineraryExplorerSection from "@/components/ItineraryExplorerSection";
import FlightPreviewModal from "@/components/FlightPreviewModal";

export default function PackageSection({ onOpenBooking, activeFilter, setActiveFilter }) {
  // Paket dari CMS store (/admin → Konten → Paket Ibadah).
  const packagesData = usePublicPackages();

  const [selectedPackageDetail, setSelectedPackageDetail] = useState(null);
  const [currency, setCurrency] = useState("IDR"); // 'IDR', 'SAR', 'USD'
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);
  const [isFlipbookOpen, setIsFlipbookOpen] = useState(false);
  const [flipbookPageIndex, setFlipbookPageIndex] = useState(0);

  const openFlipbookForPackage = (pkgId) => {
    let pageIdx = 0;
    if (pkgId === "umroh-vip") pageIdx = 0;
    else if (pkgId === "umroh-hemat") pageIdx = 1;
    else if (pkgId === "umroh-reguler") pageIdx = 2;
    else if (pkgId && pkgId.includes("turkey")) pageIdx = 3;
    else if (pkgId && pkgId.includes("ramadhan")) pageIdx = 4;
    setFlipbookPageIndex(pageIdx);
    setIsFlipbookOpen(true);
  };

  const categories = [
    { id: "all", label: "Semua Paket" },
    { id: "VIP", label: "Umroh VIP ⭐️5" },
    { id: "Reguler", label: "Umroh Reguler" },
    { id: "Ummat", label: "Umroh Hemat (Ummat)" },
    { id: "Ramadhan", label: "Umroh Ramadhan" },
    { id: "Haji", label: "Haji Plus" },
  ];

  const filteredPackages = packagesData.filter((pkg) => {
    if (activeFilter.category !== "all" && pkg.category !== activeFilter.category) {
      return false;
    }
    if (activeFilter.month !== "all") {
      const matchMonth = (pkg.departureDates || []).some((date) => date && date.includes(activeFilter.month));
      if (!matchMonth) return false;
    }
    return true;
  });

  const formatPrice = (valInIdr) => {
    if (currency === "SAR") {
      const sarVal = Math.round(valInIdr / 4200);
      return `SAR ${new Intl.NumberFormat("id-ID").format(sarVal)}`;
    }
    if (currency === "USD") {
      const usdVal = Math.round(valInIdr / 16200);
      return `$ ${new Intl.NumberFormat("en-US").format(usdVal)}`;
    }
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(valInIdr);
  };

  return (
    <section id="paket" className="py-20 bg-[#FFF7ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title & Controls */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
            <span>Katalog Paket Ibadah 2026 / 2027</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-snug sm:leading-tight">
            Pilihan Paket Umroh & Haji Plus Terlengkap
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Semua paket dirancang dengan prinsip <span className="font-extrabold text-orange-600">Garansi All-In</span> (termasuk paspor, visa, perlengkapan & pembimbing bersertifikat dari Jambi).
          </p>

          {/* Currency Comparator Switcher */}
          <div className="pt-2 flex flex-col items-center justify-center gap-1.5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-orange-600" />
                Mata Uang:
              </span>
              <div className="bg-orange-100/70 p-1 rounded-xl flex items-center gap-1 border border-orange-200">
                {[
                  { id: "IDR", label: "IDR (Rupiah)" },
                  { id: "SAR", label: "SAR (Riyal)" },
                  { id: "USD", label: "USD (Dolar)" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCurrency(c.id)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      currency === c.id
                        ? "bg-orange-500 text-white shadow-papaya"
                        : "text-slate-700 hover:text-slate-900"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            {currency !== "IDR" && (
              <span className="text-[10px] text-slate-400 font-medium italic">
                * Estimasi konversi berdasarkan kurs acuan {currency === "SAR" ? "1 SAR ~ Rp 4.200" : "1 USD ~ Rp 16.200"}
              </span>
            )}
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center justify-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter({ ...activeFilter, category: cat.id })}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeFilter.category === cat.id
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya border border-orange-300"
                  : "bg-white text-slate-700 hover:bg-orange-50 border border-orange-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl overflow-hidden border border-orange-200 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col justify-between group papaya-shimmer-border"
            >
              <div>
                {/* Header Badge & Duration */}
                <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-5 text-white relative">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white text-orange-950 px-2.5 py-1 rounded-md shadow-sm">
                      {pkg.badge}
                    </span>
                    <span className="text-xs font-bold text-amber-100 flex items-center gap-1 bg-black/20 px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      {pkg.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-amber-200 transition-colors">
                    {pkg.title}
                  </h3>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center gap-1.5 text-xs text-orange-50 font-medium">
                      <Plane className="w-3.5 h-3.5 text-white shrink-0" />
                      <span className="truncate">{pkg.airline}</span>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => setIsFlightModalOpen(true)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-extrabold border border-white/40 shadow-2xs hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer w-fit"
                        title="Lihat Spesifikasi Kabin Pesawat 5-Star"
                      >
                        <Plane className="w-3.5 h-3.5 text-amber-200" />
                        <span>Kabin Pesawat</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hotels & Quota info */}
                <div className="p-5 space-y-4">
                  {/* Seats urgency badge */}
                  <div className="flex items-center justify-between text-xs bg-orange-50 border border-orange-200 p-2.5 rounded-lg text-orange-950">
                    <span className="font-semibold flex items-center gap-1">
                      <Users className="w-4 h-4 text-orange-600" />
                      Status Kuota:
                    </span>
                    <span className="font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded border border-red-200">
                      Sisa {pkg.remainingSeats} Seat Lagi
                    </span>
                  </div>

                  {/* Hotels */}
                  <div className="space-y-2 text-xs text-slate-700 font-medium">
                    <div className="flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900">Makkah:</span> {pkg.hotelMakkah}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900">Madinah:</span> {pkg.hotelMadinah}
                      </div>
                    </div>
                  </div>

                  {/* Pricing Box */}
                  <div className="bg-orange-50/60 p-3.5 rounded-xl border border-orange-100 space-y-1">
                    <p className="text-[11px] text-slate-500 font-medium">Mulai dari (Sekamar Ber-4):</p>
                    <p className="text-2xl font-bold font-serif text-orange-600">
                      {formatPrice(pkg.prices.quad)}
                    </p>
                    <div className="flex justify-between text-[11px] text-slate-600 pt-1 border-t border-orange-200/60 font-medium">
                      <span>Ber-3: {formatPrice(pkg.prices.triple)}</span>
                      <span>Ber-2: {formatPrice(pkg.prices.double)}</span>
                    </div>
                  </div>

                  {/* Highlights Bullets */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs font-bold text-slate-800">Fasilitas Unggulan Paket:</p>
                    {(Array.isArray(pkg.highlights) ? pkg.highlights : []).slice(0, 3).map((hl, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-xs text-slate-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer with Top Aesthetic Divider Line */}
              <div className="p-5 pt-3.5 border-t border-orange-100/90">
                <div className="grid grid-cols-2 gap-2.5">
                  {pkg.brosurUrl ? (
                    <button
                      onClick={() => openFlipbookForPackage(pkg.id)}
                      className="w-full py-2.5 bg-orange-50/80 hover:bg-orange-100 border border-orange-200 text-orange-950 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs group"
                    >
                      <FileText className="w-3.5 h-3.5 text-orange-600 shrink-0 group-hover:scale-110 transition-transform" />
                      <span>Flipbook Brosur</span>
                    </button>
                  ) : (
                    <div className="w-full py-2.5 bg-slate-50 border border-slate-200 text-slate-400 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 opacity-60">
                      <span>Brosur Digital</span>
                    </div>
                  )}

                  <button
                    onClick={() => onOpenBooking(pkg.id)}
                    className="w-full py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-extrabold text-xs shadow-papaya hover:shadow transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Daftar Seat</span>
                    <ChevronRight className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Standalone Visual Timeline Itinerary & Detail Fasilitas Explorer Section */}
        <div className="pt-12">
          <ItineraryExplorerSection onOpenBooking={onOpenBooking} />
        </div>

      </div>

      {/* Flight Class Preview Modal */}
      <FlightPreviewModal
        isOpen={isFlightModalOpen}
        onClose={() => setIsFlightModalOpen(false)}
      />

      {/* Digital Flipbook Brochure Reader Modal */}
      <DigitalFlipbookModal
        isOpen={isFlipbookOpen}
        onClose={() => setIsFlipbookOpen(false)}
        initialPageIndex={flipbookPageIndex}
      />

      {/* Package Detail Modal with Interactive Itinerary Timeline */}
      {selectedPackageDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto no-scrollbar border border-orange-300 shadow-2xl relative animate-in fade-in zoom-in duration-200 my-auto">
            
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 z-20 flex items-center justify-between border-b border-orange-300">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white text-orange-950 px-2.5 py-0.5 rounded">
                  {selectedPackageDetail.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-white mt-1">
                  {selectedPackageDetail.title} ({selectedPackageDetail.duration})
                </h3>
              </div>
              <button
                onClick={() => setSelectedPackageDetail(null)}
                className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Hotel & Flight Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-orange-50/70 p-5 rounded-2xl border border-orange-200">
                <div>
                  <h4 className="text-xs font-bold text-orange-900 uppercase tracking-wider mb-2">Maskapai & Akomodasi</h4>
                  <ul className="text-xs text-slate-700 space-y-1.5 font-medium">
                    <li><span className="font-bold">Pesawat:</span> {selectedPackageDetail.airline}</li>
                    <li><span className="font-bold">Hotel Makkah:</span> {selectedPackageDetail.hotelMakkah}</li>
                    <li><span className="font-bold">Hotel Madinah:</span> {selectedPackageDetail.hotelMadinah}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-orange-900 uppercase tracking-wider mb-2">Rincian Biaya Paket</h4>
                  <ul className="text-xs text-slate-700 space-y-1.5 font-medium">
                    <li><span className="font-bold">Sekamar Ber-4 (Quad):</span> <span className="font-extrabold text-orange-600">{formatPrice(selectedPackageDetail.prices.quad)}</span></li>
                    <li><span className="font-bold">Sekamar Ber-3 (Triple):</span> <span className="font-extrabold text-orange-600">{formatPrice(selectedPackageDetail.prices.triple)}</span></li>
                    <li><span className="font-bold">Sekamar Ber-2 (Double):</span> <span className="font-extrabold text-orange-600">{formatPrice(selectedPackageDetail.prices.double)}</span></li>
                  </ul>
                </div>
              </div>

              {/* Interactive Day-by-Day Itinerary Timeline Component */}
              <ItineraryTimeline itinerary={selectedPackageDetail.itinerary} />

              {/* Highlights */}
              <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200">
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-3">Fasilitas Garansi All-In:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-medium">
                  {(Array.isArray(selectedPackageDetail?.highlights) ? selectedPackageDetail.highlights : []).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-amber-200/80">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    const pkgId = selectedPackageDetail.id;
                    setSelectedPackageDetail(null);
                    onOpenBooking(pkgId);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-extrabold text-xs rounded-xl shadow-papaya text-center cursor-pointer hover:scale-105 transition-all"
                >
                  Daftar Seat Paket Ini Sekarang
                </button>
                <a
                  href={`https://wa.me/6281378061188?text=Assalamu'alaikum,%20saya%20tertarik%20dengan%20${encodeURIComponent(selectedPackageDetail.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-orange-950 hover:bg-orange-900 text-white font-bold text-xs rounded-xl text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-orange-400" />
                  <span>Konsultasi WA Customer Service</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
}
