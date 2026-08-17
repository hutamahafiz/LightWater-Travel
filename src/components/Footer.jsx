"use client";

import Link from "next/link";
import { useCompanyProfile } from "@/lib/contentStore";
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, Heart } from "lucide-react";

// ============================================================================
// KOMPONEN FOOTER UTAMA (FOOTER COMPONENT)
// ----------------------------------------------------------------------------
// Informasi kontak resmi kantor cabang Jambi, jam operasional,
// tautan cepat kebijakan privasi, serta ringkasan izin legalitas Kemenag.
// ============================================================================

export default function Footer({ onOpenLegality, onOpenPrivacy }) {

  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();

  return (
    <footer id="kontak" className="bg-gradient-to-b from-[#EA580C] via-[#F97316] to-[#C2410C] text-white pt-16 pb-8 border-t border-orange-400/40 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center">
              <img
                src={companyInfo.logoUrl}
                alt={companyInfo.brandName}
                className="h-16 sm:h-20 w-auto object-contain [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
              />
            </div>

            <p className="text-xs text-orange-50 leading-relaxed font-medium">
              PT. Light Water (Berdiri 8 Februari 2008) — Biro perjalanan Umroh & Haji Plus resmi terpercaya di Provinsi Jambi. Pelayanan khusyuk dengan garansi tanpa biaya tersembunyi.
            </p>

            <div className="pt-2 text-xs space-y-2 text-orange-50 font-medium">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-200 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-200 shrink-0" />
                <span>{companyInfo.phone} / {companyInfo.bookingPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-200 shrink-0" />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-200 shrink-0" />
                <span>{companyInfo.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-amber-200 uppercase tracking-wider">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs text-orange-50 font-medium">
              <li><Link href="/" className="hover:text-amber-200 transition-colors">Beranda</Link></li>
              <li><Link href="/paket" className="hover:text-amber-200 transition-colors">Price & Katalog Paket</Link></li>
              <li><Link href="/galeri" className="hover:text-amber-200 transition-colors">Gallery & Video Dokumentasi</Link></li>
              <li><Link href="/blog" className="hover:text-amber-200 transition-colors">Blog & Panduan Ibadah</Link></li>
              <li><Link href="/faq" className="hover:text-amber-200 transition-colors">FAQ & Bantuan</Link></li>
            </ul>
          </div>

          {/* Legalities & Office Map */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-extrabold text-amber-200 uppercase tracking-wider">Legalitas & Lokasi Kantor</h4>
            
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-amber-400/40 text-xs space-y-2 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">Izin Umroh PPIU:</span>
                <span className="font-bold text-amber-300">No. 9120202871144</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">Izin Haji Plus PIHK:</span>
                <span className="font-bold text-amber-300">No. 415/2021</span>
              </div>
              <button
                onClick={onOpenLegality}
                className="w-full mt-2 py-2 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:brightness-110 text-slate-950 font-extrabold text-[11px] rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer shadow-md"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-950" />
                <span>Verifikasi Izin Resmi Kemenag</span>
              </button>
            </div>

            {/* Google Map Link */}
            <a
              href="https://maps.google.com/?q=The+Hok+Jambi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-900/90 rounded-xl border border-amber-400/30 flex items-center justify-between text-xs text-slate-200 hover:text-amber-300 transition-colors block font-medium shadow-md"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-300" />
                <span>Buka Petunjuk Arah Google Maps Kantor Jambi</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-orange-400/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-amber-100/90 font-medium">
          <p>© {new Date().getFullYear()} PT. Light Water — Light Water Tour & Travel Jambi. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenPrivacy} className="hover:text-amber-200 transition-colors cursor-pointer">
              Kebijakan Privasi & UU PDP
            </button>
            <span>•</span>
            <button onClick={onOpenLegality} className="hover:text-amber-200 transition-colors cursor-pointer">
              Pernyataan Transparansi
            </button>
            <span>•</span>
            <Link href="/admin" className="text-amber-200 font-extrabold hover:text-amber-100 transition-colors">
              Portal Internal Admin
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
