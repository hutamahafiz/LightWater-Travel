"use client";

import { useState } from "react";
import { Download, BookOpen, Video, CheckCircle2, Sparkles, Eye } from "lucide-react";
import FlipbookPreviewModal from "@/components/FlipbookPreviewModal";
import { captureLeadMagnet } from "@/lib/jamaahStore";

export default function ManasikLeadMagnet() {
  const [downloadName, setDownloadName] = useState("");
  const [downloadWa, setDownloadWa] = useState("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [isFlipbookOpen, setIsFlipbookOpen] = useState(false);

  const handleDownload = (e) => {
    e.preventDefault();
    if (!downloadName || !downloadWa) return;
    // Simpan lead ke jamaah store → muncul di /admin (Leads E-Book / Manasik).
    captureLeadMagnet({ name: downloadName, phone: downloadWa, source: "E-Book Manasik" });
    setDownloadSuccess(true);
  };

  return (
    <section className="py-16 bg-[#FFF7ED] text-slate-900 border-y border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 sm:p-10 border border-orange-300 shadow-2xl text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 text-white" />
                <span>Manasik Online & E-Book Gratis</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                Unduh Panduan Lengkap Manasik & Checklist Umroh Jambi (PDF)
              </h2>

              <p className="text-xs sm:text-sm text-orange-50 leading-relaxed font-medium">
                Pelajari rukun umroh, doa-doa penting di Thawaf & Sai, serta tips fisik dari pembimbing ibadah Light Water sebelum Anda berangkat ke Tanah Suci.
              </p>

              {/* 3D Flipbook Trigger Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setIsFlipbookOpen(true)}
                  className="px-5 py-3 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-serif font-black rounded-xl flex items-center justify-center lg:justify-start gap-2.5 transition-all cursor-pointer shadow-lg hover:scale-[1.03] active:scale-95 border border-amber-200"
                >
                  <Eye className="w-4 h-4 text-slate-950" />
                  <span>Preview E-Book 3D Flipbook (Balik Halaman)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-orange-50 pt-2 text-left font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>Doa-Doa Lengkap Thawaf & Sai</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>Checklist Koper H-7 Keberangkatan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>Panduan Raudhah & Ziarah Madinah</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>Format PDF Ringkas Siap Cetak</span>
                </div>
              </div>
            </div>

            {/* Right Download Form */}
            <div className="lg:col-span-5 bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-orange-200 shadow-xl text-slate-900">
              {!downloadSuccess ? (
                <form onSubmit={handleDownload} className="space-y-4">
                  <div className="text-center pb-2 border-b border-orange-100">
                    <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider block">Buku Saku Digital Jemaah</span>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">Dapatkan Link Download via WhatsApp</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap Anda</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Hj. Siti Rahma"
                      value={downloadName}
                      onChange={(e) => setDownloadName(e.target.value)}
                      className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2.5 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nomor WhatsApp Aktif</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={downloadWa}
                      onChange={(e) => setDownloadWa(e.target.value)}
                      className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2.5 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>Download E-Book PDF Sekarang</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto border border-orange-300">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Terima Kasih, Bapak/Ibu {downloadName}!</h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Panduan Manasik Umroh PDF telah disiapkan. Klik tombol di bawah untuk mengunduh langsung file PDF.
                  </p>
                  <a
                    href="https://wa.me/6281378061188?text=Assalamu'alaikum%20Light%20Water,%20saya%20sudah%20minta%20Panduan%20Manasik%20PDF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 px-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs rounded-xl shadow-papaya cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Buka File PDF</span>
                  </a>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* 3D Flipbook Modal */}
      <FlipbookPreviewModal
        isOpen={isFlipbookOpen}
        onClose={() => setIsFlipbookOpen(false)}
      />
    </section>
  );
}
