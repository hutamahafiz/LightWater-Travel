"use client";

import { useState } from "react";
import { useSchedules } from "@/lib/contentStore";
import { Calendar, Clock, AlertTriangle, CheckCircle, ArrowRight, Sparkles } from "lucide-react";

export default function ScheduleSection({ onOpenBooking }) {
  // Jadwal keberangkatan dari CMS store (/admin → Konten → Jadwal Keberangkatan).
  const scheduleList = useSchedules();

  const [selectedMonthFilter, setSelectedMonthFilter] = useState("all");

  const months = ["all", "September 2026", "Oktober 2026", "November 2026", "Ramadhan 2027"];

  const filteredSchedule = scheduleList.filter((item) => {
    if (selectedMonthFilter !== "all" && item.month !== selectedMonthFilter) return false;
    return true;
  });

  return (
    <section id="jadwal" className="py-20 bg-[#FFF7ED] border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-orange-600" />
            <span>Jadwal Keberangkatan Terupdate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
            Jadwal Keberangkatan Jemaah Light Water
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Pilih bulan keberangkatan yang sesuai dengan rencana keluarga Anda. Kuota diperbarui secara bertahap oleh tim operasional kami.
          </p>
        </div>

        {/* Month Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-8">
          {months.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMonthFilter(m)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedMonthFilter === m
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya border border-orange-300"
                  : "bg-white text-slate-700 hover:bg-orange-50 border border-orange-200"
              }`}
            >
              {m === "all" ? "Semua Bulan" : m}
            </button>
          ))}
        </div>

        {/* Schedule Table / Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedule.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-900 bg-orange-100 border border-orange-200 px-2.5 py-1 rounded-md">
                    {item.month}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 ${
                      item.status === "Hampir Penuh"
                        ? "bg-red-100 text-red-700 border border-red-200"
                        : "bg-amber-100 text-amber-900 border border-amber-200"
                    }`}
                  >
                    {item.status === "Hampir Penuh" && <AlertTriangle className="w-3 h-3 text-red-600" />}
                    {item.status} (Sisa {item.seatsLeft} Seat)
                  </span>
                </div>

                <h3 className="text-base font-bold font-serif text-slate-900">{item.package}</h3>
                
                <div className="text-xs text-slate-600 space-y-1 bg-orange-50/60 p-3 rounded-xl border border-orange-100 font-medium">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-500">Est. Tanggal Berangkat:</span>
                    <span className="font-extrabold text-orange-600">{item.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-500">Asal Keberangkatan:</span>
                    <span className="font-bold text-slate-800">Bandara Thaha Jambi</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenBooking()}
                className="w-full py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-extrabold text-xs shadow-papaya transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Pilih & Amankan Seat Ini</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
