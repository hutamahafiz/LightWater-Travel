"use client";

import { useState } from "react";
import { useFaqs } from "@/lib/contentStore";
import { HelpCircle, ChevronDown, MessageCircle } from "lucide-react";

export default function FaqSection({ isPreview = false, limitPerCategory = 4 }) {
  const faqs = useFaqs();
  const [openId, setOpenId] = useState(null);

  // Kelompokkan berdasarkan category (jika kosong → "Umum")
  const grouped = {};
  faqs.forEach((f) => {
    const cat = f.category || "Umum";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(f);
  });
  const categories = Object.keys(grouped);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  if (faqs.length === 0) return null;

  return (
    <section className="py-10 sm:py-12 bg-[#FFF7ED] text-slate-900 border-y border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FAQ &amp; Tanya Jawab</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-slate-900 leading-tight">
            Pertanyaan yang Sering Diajukan Jamaah
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Temukan jawaban seputar paket, dokumen, dan pembayaran umroh Light Water Tour.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {categories.map((cat) => {
            const items = isPreview ? grouped[cat].slice(0, limitPerCategory) : grouped[cat];
            return (
              <div key={cat} className="space-y-1.5">
                <div className="flex items-center gap-2 mb-1">
                  <MessageCircle className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <h3 className="text-xs font-extrabold text-orange-950 uppercase tracking-wider">{cat}</h3>
                  <div className="flex-1 h-px bg-orange-200/70" />
                </div>
                <div className="space-y-1.5">
                  {items.map((f) => {
                    const isOpen = openId === f.id;
                    return (
                      <div
                        key={f.id}
                        className="bg-white border border-orange-200/90 rounded-xl shadow-2xs overflow-hidden transition-all hover:border-orange-300"
                      >
                        <button
                          onClick={() => toggle(f.id)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 sm:py-3 text-left cursor-pointer hover:bg-orange-50/40 transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{f.question}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-orange-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3.5 pt-2 text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed border-t border-orange-100 text-left bg-orange-50/20">
                            {f.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {isPreview && (
          <div className="text-center mt-6">
            <a
              href="/faq"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 cursor-pointer hover:brightness-105 transition-all"
            >
              Lihat Semua FAQ
              <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
