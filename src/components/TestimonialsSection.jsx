"use client";

import { usePublicTestimonials } from "@/lib/contentStore";
import { Star, Quote, MapPin, CheckCircle } from "lucide-react";

export default function TestimonialsSection() {
  // Sumber data: CMS store (sinkron dengan /admin → Konten → Ulasan Jamaah).
  const testimonials = usePublicTestimonials();

  // Rating agregat dihitung dari data nyata, bukan angka mati.
  const avgRating =
    testimonials.length > 0
      ? (testimonials.reduce((sum, t) => sum + (Number(t.rating) || 0), 0) / testimonials.length).toFixed(1)
      : "5.0";

  return (
    <section id="testimoni" className="py-20 bg-[#FFF7ED] border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            <span>Bukti Kepercayaan Jemaah</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
            Pengalaman & Testimoni Jemaah Jambi
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Ribuan jemaah dari Kota Jambi, Muaro Jambi, Bungo, Merangin, dan sekitarnya telah mempercayakan perjalanan ibadah mereka kepada PT. Light Water.
          </p>
        </div>

        {/* Rating Aggregate Bar */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white rounded-2xl p-6 mb-12 shadow-papaya border border-orange-300 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="text-4xl font-serif font-extrabold text-amber-200">{avgRating}<span className="text-lg text-white">/5.0</span></div>
            <div>
              <div className="flex items-center justify-center md:justify-start gap-1 text-white">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <p className="text-xs text-orange-50 mt-1 font-medium">Berdasarkan {testimonials.length} Testimoni Jemaah Berangkat</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-orange-50 border-t md:border-t-0 md:border-l border-white/25 pt-4 md:pt-0 md:pl-6 font-medium">
            <div>
              <p className="font-extrabold text-white text-base">100%</p>
              <p>Berangkat Tepat Waktu</p>
            </div>
            <div>
              <p className="font-extrabold text-white text-base">⭐️5</p>
              <p>Hotel Pelataran Masjid</p>
            </div>
            <div>
              <p className="font-extrabold text-white text-base">0%</p>
              <p>Biaya Tersembunyi</p>
            </div>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={t.id || idx}
              className="bg-white p-6 rounded-2xl border border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-orange-500">
                    {[...Array(Number(t.rating) || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                    {t.date}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-orange-400/30" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic font-medium">
                &quot;{t.comment}&quot;
                </p>
              </div>

              <div className="pt-3 border-t border-orange-100 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-[11px] text-orange-700 font-extrabold">{t.packageUsed}</p>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-600 bg-orange-50/70 px-2 py-1 rounded border border-orange-200 font-medium">
                  <MapPin className="w-3 h-3 text-orange-500" />
                  <span>{t.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
