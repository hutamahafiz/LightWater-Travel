"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCompanyProfile } from "@/lib/contentStore";
import { Phone, ShieldCheck, Calendar, Menu, X, ChevronRight, Award, MapPin, LogIn } from "lucide-react";

// ============================================================================
// KOMPONEN NAVIGASI UTAMA (STICKY NAVBAR)
// ----------------------------------------------------------------------------
// Navigasi responsif dengan efek blur transparan saat scroll, menu mobile,
// tautan halaman utama, legalitas resmi, dan tombol pendaftaran online.
// ============================================================================

export default function Navbar({ onOpenLegality }) {

  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Gallery", href: "/galeri" },
    { name: "Blog", href: "/blog" },
    { name: "Price", href: "/paket" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Main Sticky Navbar - Rich Papaya Orange Gradient */}
      <nav
        className={`w-full transition-all duration-500 ease-out border-b ${
          isScrolled
            ? "bg-gradient-to-r from-[#EA580C]/95 via-[#F97316]/95 to-[#EA580C]/95 backdrop-blur-2xl border-orange-400/30 shadow-xl shadow-orange-950/20 py-2 sm:py-2.5"
            : "bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] backdrop-blur-md border-orange-400/30 py-2.5 shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between">
            
            {/* Brand Logo */}
            <Link href="/" className="flex items-center group">
              <img
                src={companyInfo.logoUrl}
                alt={companyInfo.brandName}
                className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center justify-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer relative py-1 ${
                      isActive
                        ? "text-amber-200 font-extrabold"
                        : "text-white/90 hover:text-amber-200"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-300 rounded-full shadow-md animate-in fade-in duration-300" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/member/login"
                className="px-4 py-2 rounded-xl text-xs font-serif font-extrabold text-white bg-white/20 hover:bg-white/30 border border-white/40 shadow-xs backdrop-blur-md hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 cursor-pointer group"
              >
                <LogIn className="w-4 h-4 text-amber-200 group-hover:rotate-6 transition-transform" />
                <span>Login / Register</span>
              </Link>

              <Link
                href="/daftar"
                className="px-4.5 py-2 rounded-xl text-xs font-serif font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 shadow-md shadow-amber-500/20 border border-amber-200 hover:scale-[1.03] transition-all duration-300 flex items-center gap-2 cursor-pointer group"
              >
                <Calendar className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
                <span>Daftar Online</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-xl bg-white/20 text-white hover:bg-white/30 focus:outline-none border border-white/30"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-gradient-to-b from-[#EA580C] to-[#C2410C] border-b border-orange-400/40 p-4 space-y-3 animate-in fade-in slide-in-from-top duration-200 shadow-xl text-white">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-slate-900 text-amber-300 font-bold"
                        : "text-white hover:bg-white/20"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/20 space-y-2">
              <Link
                href="/member/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl text-xs font-serif font-extrabold text-white bg-white/20 border border-white/40 flex items-center justify-center gap-2 shadow-xs"
              >
                <LogIn className="w-4 h-4 text-amber-200" />
                <span>Login / Register</span>
              </Link>

              <Link
                href="/daftar"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl text-xs font-serif font-extrabold text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 border border-amber-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4 text-slate-950" />
                <span>Daftar Umroh Online</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
