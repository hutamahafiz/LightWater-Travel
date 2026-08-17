"use client";

import { X, ShieldCheck, Lock } from "lucide-react";

export default function PrivacyPolicyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto no-scrollbar border border-slate-100/90 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 z-10 flex items-center justify-between border-b border-white/20">
          <div>
            <span className="text-[10px] font-extrabold text-orange-950 uppercase tracking-widest bg-white/90 px-2 py-0.5 rounded border border-white/40">
              Kepatuhan UU PDP No. 27 Tahun 2022
            </span>
            <h3 className="text-xl font-serif font-bold text-white mt-1">
              Kebijakan Privasi & Perlindungan Data Jemaah
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs text-slate-700 leading-relaxed font-medium">
          <p>
            PT. Light Water (Light Water Tour & Travel) berkomitmen penuh untuk melindungi privasi dan keamanan data pribadi setiap calon jemaah Haji & Umroh sesuai Undang-Undang Perlindungan Data Pribadi (UU PDP No. 27 Tahun 2022).
          </p>

          <div className="space-y-2 border-t border-orange-100 pt-3">
            <h4 className="font-bold text-slate-900 text-sm">1. Data yang Dikumpulkan</h4>
            <p>Data pribadi yang dikumpulkan melalui form pendaftaran online (nama lengkap, nomor telepon/WhatsApp, kota asal, dan pilihan paket) digunakan semata-mata untuk verifikasi pemesanan seat, pengurusan visa umroh/haji ke Kemenag RI, dan penerbitan tiket pesawat.</p>
          </div>

          <div className="space-y-2 border-t border-orange-100 pt-3">
            <h4 className="font-bold text-slate-900 text-sm">2. Keamanan & Kerahasiaan Data</h4>
            <p>Data Anda dienkripsi dan tidak akan diperjualbelikan, disewakan, atau disebarluaskan kepada pihak ketiga di luar instansi resmi penyelenggara ibadah (Kementerian Agama RI, Kedutaan Besar Arab Saudi, dan Maskapai Penerbangan).</p>
          </div>

          <div className="space-y-2 border-t border-orange-100 pt-3">
            <h4 className="font-bold text-slate-900 text-sm">3. Hak Calon Jemaah</h4>
            <p>Anda berhak memperbarui, mengoreksi, atau menghapus data pendaftaran Anda dari database kami kapan saja dengan menghubungi tim admin kantor kami di Jambi.</p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl mt-4 shadow-papaya transition-all cursor-pointer"
          >
            Saya Mengerti & Menyetujui
          </button>
        </div>

      </div>
    </div>
  );
}
