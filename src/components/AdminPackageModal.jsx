"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, Trash2, Calendar, Building2, Plane, DollarSign, Sparkles, Save, CheckCircle2 } from "lucide-react";

export default function AdminPackageModal({ isOpen, onClose, packageData, onSave }) {
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    category: "VIP",
    badge: "Paling Populer",
    duration: "12 Hari",
    airline: "Saudia Airlines / Garuda Indonesia (Direct)",
    hotelMakkah: "Pullman Zamzam / Al Safwa Hotel (⭐️5)",
    hotelMadinah: "Grand Millennium Al Haram / Leader Muna Kareem (⭐️5)",
    brosurUrl: "/images/BROSUR-202646.jpg",
    prices: {
      quad: 45000000,
      triple: 48500000,
      double: 52000000,
    },
    remainingSeats: 12,
    totalSeats: 45,
    departureDates: ["12 September 2026", "10 Oktober 2026"],
    highlights: ["Hotel Bintang 5 persis di pelataran Masjidil Haram", "Penerbangan Direct Garuda/Saudia", "Audio Guide Wireless"],
    itinerary: [
      { day: 1, title: "Keberangkatan Jambi - Jakarta - Jeddah", desc: "Berkumpul di Bandara Sultan Thaha Jambi menuju Jakarta lalu penerbangan ke Jeddah." },
      { day: 2, title: "Tiba di Makkah - Umroh Pertama", desc: "Check-in hotel Makkah dan melaksanakan Ibadah Umroh Pertama." }
    ]
  });

  const [newHighlight, setNewHighlight] = useState("");
  const [newDate, setNewDate] = useState("");

  useEffect(() => {
    if (packageData) {
      setFormData({
        ...packageData,
        prices: packageData.prices || { quad: 45000000, triple: 48500000, double: 52000000 },
        departureDates: packageData.departureDates || [],
        highlights: packageData.highlights || [],
        itinerary: packageData.itinerary || []
      });
    } else {
      setFormData({
        id: `paket-${Date.now()}`,
        title: "",
        category: "VIP",
        badge: "Paket Baru",
        duration: "12 Hari",
        airline: "Saudia Airlines / Garuda Indonesia",
        hotelMakkah: "Pullman Zamzam (⭐️5)",
        hotelMadinah: "Grand Millennium (⭐️5)",
        brosurUrl: "/images/BROSUR-202646.jpg",
        prices: { quad: 42000000, triple: 45000000, double: 48000000 },
        remainingSeats: 20,
        totalSeats: 45,
        departureDates: ["15 Oktober 2026"],
        highlights: ["Bimbingan Ibadah Khusyuk", "Hotel Dekat Masjid"],
        itinerary: [
          { day: 1, title: "Keberangkatan", desc: "Perjalanan menuju Tanah Suci." }
        ]
      });
    }
  }, [packageData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const addHighlight = () => {
    if (!newHighlight.trim()) return;
    setFormData({ ...formData, highlights: [...formData.highlights, newHighlight.trim()] });
    setNewHighlight("");
  };

  const removeHighlight = (idx) => {
    const updated = formData.highlights.filter((_, i) => i !== idx);
    setFormData({ ...formData, highlights: updated });
  };

  const addDepartureDate = () => {
    if (!newDate.trim()) return;
    setFormData({ ...formData, departureDates: [...formData.departureDates, newDate.trim()] });
    setNewDate("");
  };

  const removeDepartureDate = (idx) => {
    const updated = formData.departureDates.filter((_, i) => i !== idx);
    setFormData({ ...formData, departureDates: updated });
  };

  const addItineraryDay = () => {
    const nextDay = formData.itinerary.length + 1;
    setFormData({
      ...formData,
      itinerary: [
        ...formData.itinerary,
        { day: nextDay, title: `Kegiatan Hari ke-${nextDay}`, desc: "Rincian kegiatan ibadah/ziarah." }
      ]
    });
  };

  const removeItineraryDay = (idx) => {
    const updated = formData.itinerary.filter((_, i) => i !== idx).map((item, i) => ({ ...item, day: i + 1 }));
    setFormData({ ...formData, itinerary: updated });
  };

  const updateItineraryItem = (idx, field, value) => {
    const updated = [...formData.itinerary];
    updated[idx] = { ...updated[idx], [field]: value };
    setFormData({ ...formData, itinerary: updated });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="liquid-glass-card text-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-orange-300 my-8">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-orange-100/95 via-amber-100/80 to-orange-100/95 backdrop-blur-md text-slate-900 flex justify-between items-center border-b border-orange-200/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100/90 flex items-center justify-center border border-orange-300 shadow-2xs">
              <Sparkles className="w-4 h-4 text-orange-600" />
            </div>
            <h3 className="font-extrabold text-base text-orange-950 tracking-wide">
              {packageData ? "Edit Paket Ibadah CMS" : "Tambah Paket Ibadah Baru"}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 bg-orange-100/80 hover:bg-orange-200 rounded-xl text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border border-orange-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
          
          {/* Main Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Paket</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Contoh: Paket Umroh VIP Bintang 5"
                className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kategori Paket</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
              >
                <option value="VIP">VIP Bintang 5</option>
                <option value="Ummat">Ummat / Hemat</option>
                <option value="Ramadhan">Spesial Ramadhan</option>
                <option value="Haji Plus">Haji Plus / Khusus</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Badge Tag</label>
              <input
                type="text"
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                placeholder="Contoh: Paling Populer / Sisa 3 Seat"
                className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Durasi Hari</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="Contoh: 12 Hari"
                className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
              />
            </div>
          </div>

          {/* Maskapai & Hotel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-orange-50/60 p-4 rounded-2xl border border-orange-200">
            <div>
              <label className="block text-xs font-bold text-orange-950 uppercase mb-1">Maskapai Penerbangan</label>
              <input
                type="text"
                value={formData.airline}
                onChange={(e) => setFormData({ ...formData, airline: e.target.value })}
                className="w-full px-3.5 py-2 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-orange-950 uppercase mb-1">Hotel Makkah</label>
              <input
                type="text"
                value={formData.hotelMakkah}
                onChange={(e) => setFormData({ ...formData, hotelMakkah: e.target.value })}
                className="w-full px-3.5 py-2 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-orange-950 uppercase mb-1">Hotel Madinah</label>
              <input
                type="text"
                value={formData.hotelMadinah}
                onChange={(e) => setFormData({ ...formData, hotelMadinah: e.target.value })}
                className="w-full px-3.5 py-2 bg-white border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 shadow-2xs"
              />
            </div>
          </div>

          {/* Brosur Paket (tampil di kartu paket & flipbook website) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">URL Brosur Paket</label>
            <input
              type="text"
              value={formData.brosurUrl}
              onChange={(e) => setFormData({ ...formData, brosurUrl: e.target.value })}
              placeholder="/images/BROSUR-202646.jpg"
              className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
            />
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Gambar brosur yang muncul di tombol &quot;Lihat Brosur&quot; kartu paket.</p>
          </div>

          {/* Pricing Quad, Triple, Double */}
          <div>
            <span className="block text-xs font-bold text-slate-700 uppercase mb-2">Harga Paket per Tipe Kamar (IDR)</span>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Quad (4 Orang/Kamar)</label>
                <input
                  type="number"
                  value={formData.prices.quad}
                  onChange={(e) => setFormData({ ...formData, prices: { ...formData.prices, quad: Number(e.target.value) } })}
                  className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 shadow-2xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Triple (3 Orang/Kamar)</label>
                <input
                  type="number"
                  value={formData.prices.triple}
                  onChange={(e) => setFormData({ ...formData, prices: { ...formData.prices, triple: Number(e.target.value) } })}
                  className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 shadow-2xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Double (2 Orang/Kamar)</label>
                <input
                  type="number"
                  value={formData.prices.double}
                  onChange={(e) => setFormData({ ...formData, prices: { ...formData.prices, double: Number(e.target.value) } })}
                  className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 shadow-2xs"
                />
              </div>
            </div>
          </div>

          {/* Seat Quotas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Total Kuota Seat</label>
              <input
                type="number"
                value={formData.totalSeats}
                onChange={(e) => setFormData({ ...formData, totalSeats: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Sisa Seat Tersedia</label>
              <input
                type="number"
                value={formData.remainingSeats}
                onChange={(e) => setFormData({ ...formData, remainingSeats: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-orange-900 shadow-2xs"
              />
            </div>
          </div>

          {/* Tanggal Keberangkatan */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Jadwal Keberangkatan</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                placeholder="Contoh: 20 November 2026"
                className="flex-1 px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 shadow-2xs"
              />
              <button
                type="button"
                onClick={addDepartureDate}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-bold text-xs rounded-xl cursor-pointer shadow-papaya border border-orange-400 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-white" />
                <span>Tambah Tanggal</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.departureDates.map((date, idx) => (
                <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-950 text-xs font-bold rounded-lg border border-orange-300 flex items-center gap-1.5 shadow-2xs">
                  {date}
                  <button type="button" onClick={() => removeDepartureDate(idx)} className="text-orange-800 hover:text-red-600 font-black cursor-pointer">×</button>
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Keunggulan / Highlights Paket</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                placeholder="Tambah poin keunggulan..."
                className="flex-1 px-3 py-2 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 shadow-2xs"
              />
              <button
                type="button"
                onClick={addHighlight}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-amber-300" />
                <span>Poin</span>
              </button>
            </div>
            <ul className="space-y-1.5">
              {formData.highlights.map((hl, idx) => (
                <li key={idx} className="flex justify-between items-center p-2.5 bg-orange-50/50 rounded-xl text-xs font-medium text-slate-800 border border-orange-200">
                  <span>• {hl}</span>
                  <button type="button" onClick={() => removeHighlight(idx)} className="text-red-500 hover:text-red-700 text-xs font-bold cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary Day-by-Day */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase">Itinerary Harian ({formData.itinerary.length} Hari)</label>
              <button
                type="button"
                onClick={addItineraryDay}
                className="px-3 py-1.5 bg-orange-100 text-orange-950 font-bold text-xs rounded-lg hover:bg-orange-200 cursor-pointer border border-orange-300 shadow-2xs flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-orange-600" />
                <span>Tambah Hari</span>
              </button>
            </div>
            <div className="space-y-3">
              {formData.itinerary.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-orange-50/50 border border-orange-200 rounded-2xl space-y-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-orange-900 bg-orange-100 px-2.5 py-0.5 rounded-lg border border-orange-300">
                      Hari {item.day}
                    </span>
                    <button type="button" onClick={() => removeItineraryDay(idx)} className="text-red-500 hover:text-red-700 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItineraryItem(idx, "title", e.target.value)}
                    placeholder="Judul kegiatan hari ini"
                    className="w-full px-3 py-1.5 bg-white border border-orange-200 rounded-lg text-xs font-bold text-slate-900"
                  />
                  <textarea
                    value={item.desc}
                    onChange={(e) => updateItineraryItem(idx, "desc", e.target.value)}
                    placeholder="Deskripsi rinci kegiatan"
                    rows={2}
                    className="w-full px-3 py-1.5 bg-white border border-orange-200 rounded-lg text-xs font-medium text-slate-800"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-orange-100/80 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-orange-100/80 hover:bg-orange-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer border border-orange-300"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-2 shadow-papaya border border-orange-400"
            >
              <Save className="w-4 h-4 text-white" />
              <span>Simpan Paket CMS</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
