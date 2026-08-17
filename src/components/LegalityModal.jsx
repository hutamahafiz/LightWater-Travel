"use client";

import { useCompanyProfile } from "@/lib/contentStore";
import { X, ShieldCheck, Award, ExternalLink, CheckCircle2, Building, FileCheck } from "lucide-react";

export default function LegalityModal({ isOpen, onClose }) {
  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto no-scrollbar border border-slate-100/90 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 z-10 flex items-center justify-between border-b border-white/20">
          <div>
            <span className="text-[10px] font-extrabold text-orange-950 uppercase tracking-widest bg-white/90 px-2.5 py-0.5 rounded border border-white/40">
              Transparansi & Kepatuhan Hukum
            </span>
            <h3 className="text-xl font-serif font-bold text-white mt-1">
              Verifikasi Dokumen Legalitas PT. Light Water
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Company Identity */}
          <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Profil Perusahaan</h4>
            <p className="text-base font-serif font-bold text-slate-900">{companyInfo.name}</p>
            <p className="text-xs text-slate-600 font-medium">Berdiri sejak <span className="font-bold text-slate-800">8 Februari 2008</span> (Pengalaman 18+ Tahun)</p>
            <p className="text-xs text-slate-600 font-medium">Alamat Resmi: {companyInfo.address}</p>
          </div>

          {/* Licenses List */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-orange-600" />
              Sertifikasi & Izin Operasional Kemenag RI
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                  Izin Umroh PPIU
                </span>
                <p className="text-sm font-bold text-slate-900">No. 9120202871144</p>
                <p className="text-xs text-emerald-700 font-bold">Status: Terdaftar & Terverifikasi Aktif</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                  Izin Haji Plus PIHK
                </span>
                <p className="text-sm font-bold text-slate-900">No. 415/2021</p>
                <p className="text-xs text-amber-800 font-bold">Status: Terdaftar & Terverifikasi Aktif</p>
              </div>
            </div>
          </div>

          {/* Verification Steps on SIMPU */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl border border-orange-400/30 space-y-3">
            <h4 className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              Cara Verifikasi Mandiri di Situs Kemenag RI:
            </h4>
            <ol className="text-xs text-slate-300 space-y-2 list-decimal list-inside leading-relaxed font-medium">
              <li>Kunjungi portal resmi Kemenag RI: <span className="text-orange-400 font-mono font-bold">simpu.kemenag.go.id</span></li>
              <li>Pilih menu <span className="font-semibold text-white">&quot;Cek PPIU / Travel Umroh Berizin&quot;</span>.</li>
              <li>Masukkan kata kunci pencarian <span className="font-bold text-orange-400 font-mono">&quot;LIGHT WATER&quot;</span> atau <span className="font-bold text-orange-400 font-mono">&quot;9120202871144&quot;</span>.</li>
              <li>Sistem Kemenag akan menampilkan status izin resmi PT. Light Water secara terverifikasi.</li>
            </ol>
            <a
              href="https://simpu.kemenag.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-4 py-2.5 rounded-xl transition-all mt-2 shadow-papaya"
            >
              <span>Buka Portal SIMPU Kemenag</span>
              <ExternalLink className="w-3.5 h-3.5 text-white" />
            </a>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
          >
            Tutup Informasi Legalitas
          </button>

        </div>
      </div>
    </div>
  );
}
