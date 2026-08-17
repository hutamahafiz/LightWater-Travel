"use client";

import { useState } from "react";
import { X, BookOpen, ChevronLeft, ChevronRight, Download, Sparkles, CheckCircle2 } from "lucide-react";

export default function FlipbookPreviewModal({ isOpen, onClose }) {
  const [page, setPage] = useState(0);

  if (!isOpen) return null;

  const pages = [
    {
      title: "SAMPUL BUKU SAKU MANASIK",
      subtitle: "Panduan Praktis Ibadah Umroh & Haji Sesuai Sunnah",
      content: "Disusun khusus oleh Tim Pembimbing Ibadah PT. Light Water Tour & Travel Jambi untuk seluruh calon jemaah.",
      isCover: true,
    },
    {
      title: "BAB 1: PERSAPAN & MIQAT IHRAM",
      subtitle: "Niat & Tata Cara Ber-Ihram dari Miqat Yalamlam / Bir Ali",
      content: `
        1. Mandi sunnah ihram & memakai wewangian di badan sebelum niat.
        2. Memakai kain ihram (pria: 2 lembar kain tanpa jahitan; wanita: pakaian syar'i menutup aurat).
        3. Membaca Niat Umroh: "Labbaykallahumma 'umratan" (Aku sambut panggilan-Mu ya Allah untuk berumroh).
        4. Memperbanyak bacaan Talbiyah selama perjalanan menuju Makkah.
      `,
    },
    {
      title: "BAB 2: THAWAF DI MASJIDIL HARAM",
      subtitle: "Mengelilingi Ka'bah 7 Putaran Dimulai dari Hajar Aswad",
      content: `
        1. Masuk Masjidil Haram mendahulukan kaki kanan & membaca doa masuk masjid.
        2. Mengarahkan pandangan ke Rukun Hajar Aswad, mengisyaratkan tangan kanan & mengucapkan "Bismillahi Allahu Akbar".
        3. Mengelilingi Ka'bah 7 putaran (posisi Ka'bah di sebelah kiri).
        4. Shalat sunnah 2 rakaat di belakang Maqam Ibrahim & minum air Zamzam.
      `,
    },
    {
      title: "BAB 3: SAI & TAHALLUL",
      subtitle: "Berjalan Antara Bukit Shafa & Marwah 7 Kali",
      content: `
        1. Naik ke Bukit Shafa, menghadap Ka'bah dan membaca doa Sai.
        2. Berjalan menuju Bukit Marwah (lari-lari kecil / Idhtiba bagi pria di antara lampu hijau).
        3. Putaran ke-7 berakhir di Bukit Marwah.
        4. Melakukan Tahallul: Menggunting minimal 3 helai rambut (pria disunnahkan mencukur gundul).
      `,
    },
  ];

  const currentPage = pages[page];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden border border-slate-100/90 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-5 text-white flex items-center justify-between border-b border-white/20">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-white" />
            <div>
              <h3 className="text-sm font-serif font-bold text-white">3D Flipbook E-Book Manasik</h3>
              <p className="text-[10px] text-orange-50 font-medium">Preview Buku Saku Digital Light Water</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Book Page Frame */}
        <div className="p-6 bg-orange-50/40 min-h-[360px] flex flex-col justify-between">
          <div className="bg-white p-6 rounded-2xl border-2 border-orange-300 shadow-xl relative overflow-hidden transition-all duration-300 min-h-[280px] flex flex-col justify-between">
            {currentPage.isCover ? (
              <div className="text-center py-6 space-y-4 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 rounded-xl border border-orange-300">
                <Sparkles className="w-8 h-8 text-amber-200 mx-auto" />
                <h4 className="text-lg font-serif font-extrabold text-white">{currentPage.title}</h4>
                <p className="text-xs text-orange-50 font-bold">{currentPage.subtitle}</p>
                <p className="text-[11px] text-orange-50/90 leading-relaxed font-medium">{currentPage.content}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="border-b border-orange-100 pb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 px-2 py-0.5 rounded border border-orange-200">
                    Halaman {page} dari {pages.length - 1}
                  </span>
                  <h4 className="text-sm font-serif font-bold text-orange-950 mt-1">{currentPage.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">{currentPage.subtitle}</p>
                </div>
                <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-orange-50/50 p-4 rounded-xl border border-orange-200 font-medium">
                  {currentPage.content}
                </div>
              </div>
            )}

            {/* Page Footer Controls */}
            <div className="pt-4 border-t border-orange-100 flex items-center justify-between">
              <button
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                className="px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 disabled:opacity-40 text-slate-700 text-xs font-bold flex items-center gap-1 border border-orange-200"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-[11px] font-bold text-slate-500">
                {page === 0 ? "Sampul" : `Hal ${page}/${pages.length - 1}`}
              </span>

              <button
                disabled={page === pages.length - 1}
                onClick={() => setPage(page + 1)}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 disabled:opacity-40 text-white text-xs font-extrabold flex items-center gap-1 shadow-papaya"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Download Action */}
          <div className="mt-4 pt-2 border-t border-orange-200 text-center">
            <a
              href={`https://wa.me/6281378061188?text=Assalamu'alaikum,%20saya%20ingin%20download%20E-Book%20Buku%20Saku%20Manasik%20Umroh%20PDF`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-serif font-extrabold text-xs shadow-papaya hover:scale-105 transition-all"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Download E-Book Versi Lengkap (PDF Gratis)</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
