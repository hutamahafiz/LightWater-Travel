"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { CheckCircle2, QrCode } from "lucide-react";

// ============================================================================
// KARTU DIGITAL JAMAAH LIGHT WATER — INDONESIAN E-KTP STANDARD RATIO (1.586 : 1)
// Logo Stroke Putih Murni (Tanpa Frame Box) & Tanpa Verifikasi Kemenag RI
// ============================================================================
export default function MemberDigitalCard({
  code = "JMH033611",
  name = "H. Ahmad Fauzi",
  bookingId = "LW-2701",
  packageName = "Paket Umroh VIP Bintang 5 (12 Hari)",
  photo,
  departureDate = "15 Sep 2026",
  seatNo = "14A",
}) {
  const [qr, setQr] = useState("");

  useEffect(() => {
    const payload = JSON.stringify({
      issuer: "PT. Light Water Tour & Travel",
      jamaahCode: code,
      name,
      bookingId: bookingId || "LW-2701",
      seatNo: seatNo || "14A",
      departure: departureDate || "15 Sep 2026",
    });
    QRCode.toDataURL(payload, {
      width: 240,
      margin: 1,
      color: { dark: "#7C2D12", light: "#FFFFFF" },
      errorCorrectionLevel: "H",
    })
      .then(setQr)
      .catch(() => setQr(""));
  }, [code, name, bookingId, seatNo, departureDate]);

  const initial = (name || "?").charAt(0).toUpperCase();

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-orange-300/80 ring-2 ring-white/80 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white p-4 sm:p-5 flex flex-col justify-between select-none space-y-4">
      {/* ── Background Security Guilloche & Glow Effects ── */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-amber-300/20 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* ── CARD HEADER (Logo Stroke Putih Murni Tanpa Frame Box) ── */}
      <div className="relative z-10 flex items-start justify-between border-b border-white/25 pb-3">
        <div className="flex items-center gap-3">
          {/* Logo Travel murni dengan White Stroke seperti di Sidebar — Tanpa Frame Box */}
          <img
            src="/logo-transparent.png"
            alt="Light Water Logo"
            className="h-10 w-auto object-contain shrink-0 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
          />
          <div>
            <div className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-amber-100 drop-shadow-2xs">
              KARTU IDENTITAS DIGITAL JAMAAH
            </div>
            <h3 className="text-xs sm:text-sm font-black tracking-wide uppercase text-white drop-shadow-xs">
              PT. LIGHT WATER TOUR & TRAVEL
            </h3>
            <span className="text-[8px] sm:text-[9px] text-amber-100/90 font-medium block">
              Biro Perjalanan Ibadah Umroh & Haji Khusus • Kota Jambi
            </span>
          </div>
        </div>

        {/* Top Right: ID Jamaah */}
        <div className="text-right shrink-0">
          <div className="text-[8px] uppercase tracking-widest text-amber-100 font-bold">ID JAMAAH</div>
          <div className="text-xs sm:text-sm font-mono font-black bg-slate-950/40 backdrop-blur-md px-2.5 py-0.5 rounded-lg border border-white/30 text-amber-300 shadow-inner">
            {code}
          </div>
        </div>
      </div>

      {/* ── CARD BODY (Landscape Horizontal E-KTP Layout) ── */}
      <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 items-center">
        {/* Left 3 cols: Photo & Gold Chip */}
        <div className="col-span-3 sm:col-span-3 flex flex-col items-center gap-1.5 shrink-0">
          {/* Photo Frame */}
          <div className="w-18 h-24 sm:w-20 sm:h-26 rounded-2xl bg-white/20 backdrop-blur-md ring-2 ring-white/50 p-1 flex items-center justify-center shadow-lg overflow-hidden relative">
            {photo ? (
              <img src={photo} alt={name} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-amber-400/90 to-orange-600 flex flex-col items-center justify-center font-black text-2xl text-white shadow-inner">
                <span>{initial}</span>
                <span className="text-[7px] tracking-widest font-mono uppercase opacity-80">JAMAAH</span>
              </div>
            )}
            {/* Hologram Corner Badge */}
            <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-yellow-300 via-amber-200 to-white/90 shadow-2xs border border-white/80" />
          </div>

          {/* Smart Card Chip Graphic */}
          <div className="w-9 h-6 rounded-md bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-500 border border-amber-600/60 shadow-2xs flex items-center justify-center p-0.5 opacity-90">
            <div className="w-full h-full border border-amber-700/40 rounded-[3px] grid grid-cols-2 gap-0.5 p-0.5">
              <div className="bg-amber-600/30 rounded-[1px]" />
              <div className="bg-amber-600/30 rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Center 6 cols: Clean Data (Tanpa NIK) */}
        <div className="col-span-5 sm:col-span-6 space-y-1.5 text-[10px] sm:text-[11px] leading-tight min-w-0">
          <div className="grid grid-cols-12 gap-1 items-baseline">
            <span className="col-span-4 font-bold text-amber-100/90 uppercase text-[9px]">Nama</span>
            <span className="col-span-1 font-bold text-amber-200">:</span>
            <span className="col-span-7 font-black text-white text-xs sm:text-sm truncate uppercase">{name}</span>
          </div>

          <div className="grid grid-cols-12 gap-1 items-baseline">
            <span className="col-span-4 font-bold text-amber-100/90 uppercase text-[9px]">Program</span>
            <span className="col-span-1 font-bold text-amber-200">:</span>
            <span className="col-span-7 font-extrabold text-white text-[10px] truncate">{packageName}</span>
          </div>

          <div className="grid grid-cols-12 gap-1 items-baseline">
            <span className="col-span-4 font-bold text-amber-100/90 uppercase text-[9px]">Booking/Seat</span>
            <span className="col-span-1 font-bold text-amber-200">:</span>
            <span className="col-span-7 font-mono font-bold text-amber-100 text-[10px]">
              {bookingId} • Seat <strong className="text-white font-black">{seatNo}</strong>
            </span>
          </div>

          <div className="grid grid-cols-12 gap-1 items-baseline">
            <span className="col-span-4 font-bold text-amber-100/90 uppercase text-[9px]">Kloter Berangkat</span>
            <span className="col-span-1 font-bold text-amber-200">:</span>
            <span className="col-span-7 font-bold text-white text-[10px] truncate">{departureDate}</span>
          </div>
        </div>

        {/* Right 4 cols: High-Res QR Code Scanner */}
        <div className="col-span-4 sm:col-span-3 flex flex-col items-center text-center gap-1.5 shrink-0">
          <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-white p-1.5 shadow-xl border-2 border-white/80 flex items-center justify-center">
            {qr ? (
              <img src={qr} alt="QR Code Jamaah" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full rounded-xl bg-slate-100 animate-pulse flex items-center justify-center text-slate-400">
                <QrCode className="w-6 h-6" />
              </div>
            )}
          </div>
          <span className="text-[8px] font-extrabold uppercase tracking-wider text-amber-100 leading-tight">
            SCAN CHECK-IN
          </span>
        </div>
      </div>

      {/* ── CARD FOOTER (MRZ / Machine Readable Strip + Active Status) ── */}
      <div className="relative z-10 pt-2 border-t border-white/20 flex items-center justify-between text-[8px] sm:text-[9px] text-amber-100">
        <div className="font-mono tracking-widest text-[8px] opacity-85 hidden sm:block truncate">
          ID-JAMAAH&lt;&lt;LIGHT&lt;WATER&lt;&lt;{code}&lt;&lt;&lt;&lt;&lt;2026&lt;&lt;&lt;&lt;&lt;
        </div>
        <div className="flex items-center gap-1 font-bold ml-auto text-amber-100 bg-black/25 px-2.5 py-0.5 rounded-md border border-white/30">
          <CheckCircle2 className="w-3 h-3 text-amber-300" />
          <span>STATUS: DIGITAL JAMAAH CARD AKTIF</span>
        </div>
      </div>
    </div>
  );
}
