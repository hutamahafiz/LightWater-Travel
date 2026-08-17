"use client";

import { useState } from "react";
import { Calendar, MapPin, CheckCircle2, ChevronRight, Plane, Building2, Coffee, Heart } from "lucide-react";

export default function ItineraryTimeline({ itinerary = [] }) {
  const [selectedDay, setSelectedDay] = useState(1);

  if (!itinerary || itinerary.length === 0) return null;

  const currentItem = itinerary.find((i) => i.day === selectedDay) || itinerary[0];

  return (
    <div className="bg-slate-50/80 rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
        <div>
          <span className="text-[10px] font-extrabold text-orange-950 uppercase tracking-widest bg-orange-100 px-2.5 py-0.5 rounded border border-orange-200">
            VISUAL TIMELINE ITINERARY
          </span>
          <h3 className="text-lg font-serif font-bold text-slate-950 mt-1">
            Rangkaian Perjalanan Hari Demi Hari
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-700 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
          Total {itinerary.length} Hari Perjalanan
        </span>
      </div>

      {/* Horizontal Day Selector Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto p-1.5 no-scrollbar max-w-full">
        {itinerary.map((item) => {
          const isActive = item.day === selectedDay;
          return (
            <button
              key={item.day}
              type="button"
              onClick={() => setSelectedDay(item.day)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white shadow-sm border border-orange-400 font-extrabold"
                  : "bg-white text-slate-700 hover:bg-orange-50 border border-slate-200"
              }`}
            >
              <span className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${isActive ? "bg-white text-orange-950 shadow-2xs" : "bg-orange-100 text-orange-900"}`}>
                {item.day}
              </span>
              <span>Hari {item.day}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Detail Card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm space-y-3.5 animate-in fade-in duration-200">
        <div className="flex items-center justify-between gap-2 border-b border-orange-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-serif font-extrabold flex items-center justify-center text-sm shadow">
              H{currentItem.day}
            </span>
            <h4 className="text-base font-serif font-bold text-slate-900">
              Hari ke-{currentItem.day}: {currentItem.title}
            </h4>
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 px-2.5 py-1 rounded border border-orange-200">
            Terjadwal
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-orange-50/50 p-4 rounded-xl border border-orange-100 font-medium">
          {currentItem.desc}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
          <span className="flex items-center gap-1 font-bold text-orange-700">
            <CheckCircle2 className="w-4 h-4 text-orange-500" />
            Bimbingan Pembimbing Ibadah dari Jambi
          </span>
          <div className="flex items-center gap-2">
            {selectedDay > 1 && (
              <button
                onClick={() => setSelectedDay(selectedDay - 1)}
                className="px-3 py-1.5 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg text-slate-700 font-bold"
              >
                ← Hari Sebelumnya
              </button>
            )}
            {selectedDay < itinerary.length && (
              <button
                onClick={() => setSelectedDay(selectedDay + 1)}
                className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg font-bold flex items-center gap-1 shadow-papaya"
              >
                <span>Hari Selanjutnya</span>
                <ChevronRight className="w-3.5 h-3.5 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
