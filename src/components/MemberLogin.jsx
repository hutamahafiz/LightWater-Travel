"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Lock, Sparkles, ShieldCheck, Zap, Building2, AlertTriangle,
  CornerDownLeft, Mail, Eye, EyeOff, ArrowRight, User,
} from "lucide-react";
import { DEMO_ACCOUNTS } from "@/data/memberData";
import { FcGoogle } from "react-icons/fc";
import { generateJamaahCode } from "@/lib/memberAuth";
import { OPS_KEY, buildDefaultOps, newOpsId } from "@/lib/jamaahStore";

export default function MemberLogin({ onLogin }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams?.get("redirect") || "/member";

  const [activeMode, setActiveMode] = useState("login"); // 'login' | 'register'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Register form state (quick registration)
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");

  const handleEmailLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      const normalizedEmail = email.trim().toLowerCase();
      
      // 1. Cek Akun Demo
      const foundDemo = DEMO_ACCOUNTS.find(
        (a) => a.email.toLowerCase() === normalizedEmail
      );
      if (foundDemo) {
        const jamaahCode = foundDemo.email.includes("demo") ? "JMH033612" : "JMH033611";
        const bookingId = foundDemo.email.includes("demo") ? "LW-2702" : "LW-2701";
        onLogin({
          name: foundDemo.name,
          email: foundDemo.email,
          method: foundDemo.method || "email",
          jamaahCode,
          bookingId,
        });
        return;
      }

      // 2. Cek Akun dari operational store / pendaftaran baru
      try {
        const rawOps = localStorage.getItem(OPS_KEY);
        const ops = rawOps ? JSON.parse(rawOps) : buildDefaultOps();
        const foundAcc = (ops.accounts || []).find(
          (a) => a.email && a.email.toLowerCase() === normalizedEmail
        );
        if (foundAcc) {
          onLogin({
            name: foundAcc.fullName || foundAcc.name,
            email: foundAcc.email,
            method: "email",
            jamaahCode: foundAcc.code || foundAcc.jamaahCode,
            bookingId: foundAcc.bookingId || "LW-2701",
          });
          return;
        }

        // 3. Cek Leads
        const leads = JSON.parse(localStorage.getItem("lw_leads") || "[]");
        const foundLead = leads.find(
          (l) => l.email && l.email.toLowerCase() === normalizedEmail
        );
        if (foundLead) {
          onLogin({
            name: foundLead.fullName || foundLead.name,
            email: foundLead.email,
            method: "email",
            jamaahCode: foundLead.jamaahCode || "JMH033611",
            bookingId: foundLead.bookingId || "LW-2701",
          });
          return;
        }
      } catch (err) {
        console.error("Login lookup error:", err);
      }

      setError("Email tidak terdaftar. Silakan gunakan salah satu akun demo di bawah atau daftar akun baru.");
      setLoading(false);
    }, 300);
  };

  const handleQuickRegister = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) return;

    // Generate kode jamaah & booking ID otomatis
    const jamaahCode = generateJamaahCode();
    const generatedBookingId = `LW-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Simpan ke operational store
    try {
      const rawOps = localStorage.getItem(OPS_KEY);
      const ops = rawOps ? JSON.parse(rawOps) : buildDefaultOps();
      const newAcc = {
        code: jamaahCode,
        fullName: regName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim() || "0812-3456-7890",
        bookingId: generatedBookingId,
        packageName: "Paket Umroh VIP Bintang 5 (12 Hari)",
        status: "ACTIVE",
        joinedAt: new Date().toISOString().slice(0, 10),
        lastLogin: new Date().toISOString().slice(0, 16).replace("T", " "),
      };
      ops.accounts = [newAcc, ...(ops.accounts || [])];
      localStorage.setItem(OPS_KEY, JSON.stringify(ops));
    } catch (err) {
      console.error("Quick reg ops error:", err);
    }

    // Auto login
    onLogin({
      name: regName.trim(),
      email: regEmail.trim(),
      method: "registration",
      jamaahCode,
      bookingId: generatedBookingId,
    });
  };

  const handleGoogle = () => {
    const acc = DEMO_ACCOUNTS[0];
    onLogin({
      name: acc.name,
      email: acc.email,
      method: "google",
      jamaahCode: "JMH033611",
      bookingId: "LW-2701",
    });
  };

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EA580C] via-[#F97316] to-[#F59E0B] text-slate-900 flex items-center justify-center p-4 sm:p-6 md:p-8 font-sans selection:bg-orange-500 selection:text-white relative overflow-y-auto">
      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-800/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Card Box */}
      <div className="max-w-4xl w-full bg-white/95 backdrop-blur-2xl border border-orange-200/90 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 text-slate-900 my-auto">
        
        {/* LEFT: BRAND SHOWCASE & AUTHORITY BANNER */}
        <div className="md:col-span-5 bg-gradient-to-b from-[#EA580C] via-[#F97316] to-[#C2410C] p-6 sm:p-8 flex flex-col justify-between text-white border-b md:border-b-0 md:border-r border-orange-400/40 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,rgba(255,255,255,0.15),rgba(0,0,0,0))] pointer-events-none" />
          
          <div className="space-y-5 relative z-10">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo-transparent.png"
                alt="Light Water"
                className="h-10 w-auto object-contain shrink-0 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
              />
              <div>
                <span className="font-extrabold text-sm text-white block tracking-tight">Light Water Tour</span>
                <span className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">Travel Haji & Umroh Resmi</span>
              </div>
            </Link>

            {/* Showcase Copy */}
            <div className="space-y-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 border border-white/30 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
                <span>Portal Resmi Jamaah</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-serif font-black text-white tracking-tight leading-snug">
                {activeMode === "login" ? "Selamat Datang di Portal Jamaah" : "Pendaftaran Akun Jamaah Baru"}
              </h1>
              <p className="text-xs text-orange-50 font-medium leading-relaxed">
                {activeMode === "login"
                  ? "Akses kartu digital e-KTP, pantau status verifikasi paspor, jadwal manasik, dan kuitansi pembayaran resmi Anda."
                  : "Daftar akun jamaah baru untuk mengunci kuota seat penerbangan direct & hotel bintang 5 sekarang."}
              </p>
            </div>
          </div>

          {/* Feature Badges */}
          <div className="space-y-2.5 pt-6 relative z-10 border-t border-orange-400/40 mt-6">
            <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
              <Lock className="w-3.5 h-3.5 text-amber-200 shrink-0" />
              <span>Sesi Terenkripsi & Terintegrasi</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
              <Zap className="w-3.5 h-3.5 text-amber-200 shrink-0" />
              <span>Update Status Operasional Real-Time</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
              <Building2 className="w-3.5 h-3.5 text-amber-200 shrink-0" />
              <span>PPIU Kemenag RI No. 9120202871144</span>
            </div>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE LOGIN / REGISTER FORM */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-5 bg-white/95 text-slate-900">
          
          {/* Header Mode Switcher (Login vs Register) */}
          <div className="flex items-center justify-between border-b border-orange-100 pb-3">
            <div className="flex bg-orange-100/80 p-1 rounded-2xl border border-orange-200">
              <button
                type="button"
                onClick={() => { setActiveMode("login"); setError(""); }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeMode === "login"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                    : "text-slate-700 hover:text-orange-950 font-bold"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => { setActiveMode("register"); setError(""); }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeMode === "register"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                    : "text-slate-700 hover:text-orange-950 font-bold"
                }`}
              >
                Register
              </button>
            </div>

            <span className="text-[10px] font-mono text-orange-900 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-300 font-extrabold shadow-2xs">
              Portal Member
            </span>
          </div>

          {/* Form Title Header */}
          <div className="space-y-1">
            <h2 className="text-lg font-serif font-black text-orange-950 tracking-tight">
              {activeMode === "login" ? "Login ke Akun Jamaah" : "Pendaftaran Akun Baru"}
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              {activeMode === "login"
                ? "Masuk dengan email & password terdaftar, atau klik akun demo di bawah."
                : "Isi data Anda untuk langsung masuk ke portal & memilih paket ibadah."}
            </p>
          </div>

          {/* MODE 1: LOGIN FORM */}
          {activeMode === "login" ? (
            <div className="space-y-4">
              <form onSubmit={handleEmailLogin} className="space-y-3">
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold text-slate-800">Email Jamaah</label>
                  <div className="relative">
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-xl pl-10 pr-3.5 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all shadow-inner font-medium"
                    />
                    <Mail className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="password" className="text-xs font-bold text-slate-800">Password</label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-xl pl-10 pr-10 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all shadow-inner font-medium"
                    />
                    <Lock className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-2.5 text-orange-400 hover:text-orange-600 p-0.5 cursor-pointer transition-colors"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-red-600 font-bold flex items-center gap-1.5 pt-0.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-black text-xs rounded-xl transition-all cursor-pointer shadow-papaya border border-orange-400 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                >
                  <span>{loading ? "Memeriksa Kredensial..." : "Login ke Portal"}</span>
                  <CornerDownLeft className="w-4 h-4 text-white" />
                </button>
              </form>

              {/* Google SSO Button */}
              <button
                type="button"
                onClick={handleGoogle}
                className="w-full py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-orange-50/60 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:border-orange-300"
              >
                <FcGoogle className="w-4 h-4" />
                <span>Masuk dengan Akun Google</span>
              </button>

              {/* Demo Accounts Quick Selection */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-orange-950 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-orange-500" /> Akun Demo (Klik untuk Auto-fill):
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">Klik & Masuk</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.email}
                      type="button"
                      onClick={() => fillDemo(acc)}
                      className="text-left p-2.5 rounded-xl bg-orange-50/70 hover:bg-orange-100/80 border border-orange-200/80 hover:border-orange-300 transition-all cursor-pointer group"
                    >
                      <span className="font-bold text-slate-900 group-hover:text-orange-950 block text-xs truncate">
                        {acc.name}
                      </span>
                      <span className="text-[10px] text-orange-700 font-medium block truncate">
                        {acc.email}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* MODE 2: REGISTER FORM / CALL TO ACTION */
            <div className="space-y-4 animate-in fade-in duration-300">
              <form onSubmit={handleQuickRegister} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Nama Lengkap Calon Jemaah *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Hj. Siti Rahmawati"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-xl pl-10 pr-3.5 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Email Aktif *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-xl pl-10 pr-3.5 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Nomor WhatsApp Aktif *</label>
                  <input
                    type="tel"
                    required
                    placeholder="081377817623"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-xl px-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 font-mono font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-black text-xs rounded-xl transition-all cursor-pointer shadow-papaya border border-orange-400 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <span>Daftar & Masuk ke Portal Jamaah</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </form>

              {/* Direct Link to Full Registration */}
              <div className="p-4 bg-orange-50/80 rounded-2xl border border-orange-200 space-y-2 text-xs">
                <span className="font-extrabold text-orange-950 block">Atau Langsung Buka Form Pendaftaran Lengkap:</span>
                <p className="text-[11px] text-slate-600">Pilih paket umroh/haji bintang 5, tentukan tipe kamar hotel, dan kunci seat langsung.</p>
                <Link
                  href="/daftar"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-700 hover:text-orange-900 font-serif pt-1"
                >
                  <span>Buka Form Registrasi Resmi 3 Langkah →</span>
                </Link>
              </div>
            </div>
          )}

          {/* Footer Link */}
          <div className="pt-2 border-t border-slate-100 text-center">
            <Link
              href="/"
              className="text-xs text-orange-600 hover:text-orange-700 font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <span>← Kembali ke Website Utama Light Water</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
