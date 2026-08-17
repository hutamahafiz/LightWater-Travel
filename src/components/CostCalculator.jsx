"use client";

import { useState } from "react";
import { usePublicPackages, useCompanyProfile } from "@/lib/contentStore";
import { Calculator, DollarSign, Users, Calendar, ArrowRight, Sparkles, CheckCircle2, MessageSquare, Coins, Target, Wallet, ShieldCheck } from "lucide-react";
import CustomSelect from "@/components/CustomSelect";

export default function CostCalculator({ onOpenBooking }) {
  // Paket & profil dari CMS store.
  const packagesData = usePublicPackages();
  const companyInfo = useCompanyProfile();

  const [selectedPkgId, setSelectedPkgId] = useState(packagesData?.[0]?.id || "umroh-vip");
  const [roomType, setRoomType] = useState("quad"); // quad, triple, double
  const [jemaahCount, setJemaahCount] = useState(2);
  const [savingsMonths, setSavingsMonths] = useState(12); // 6, 12, 24

  const formatRupiah = (val) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val || 0);
  };

  const packageOptions = (packagesData || []).map((pkg) => ({
    value: pkg.id,
    label: `${pkg.title} (${pkg.duration || "12 Hari"}) - Mulai ${formatRupiah(pkg.prices?.quad || 38500000)}`,
  }));

  const selectedPkg = packagesData?.find((p) => p.id === selectedPkgId) || packagesData?.[0] || {
    id: "umroh-vip",
    title: "Paket Umroh VIP Bintang 5",
    duration: "12 Hari",
    prices: { quad: 38500000, triple: 41500000, double: 45000000 },
  };
  const pricePerPerson = selectedPkg?.prices?.[roomType] || selectedPkg?.prices?.quad || 38500000;
  const totalPrice = pricePerPerson * jemaahCount;

  // DP Booking Lock Seat per Person (Standard Travel DP Rp 5.000.000)
  const dpPerPerson = 5000000;
  const totalDp = dpPerPerson * jemaahCount;
  const remainingBalance = Math.max(0, totalPrice - totalDp);
  const estMonthlyPayment = Math.ceil(remainingBalance / savingsMonths);

  const handleSendPlanWA = () => {
    const text = `*SIMULASI PERENCANAAN ANGGARAN UMROH/HAJI LIGHT WATER*\n\n` +
      `*Paket Selected:* ${selectedPkg.title} (${selectedPkg.duration})\n` +
      `*Jumlah Jemaah:* ${jemaahCount} Orang\n` +
      `*Tipe Kamar:* Sekamar Ber-${roomType === 'quad' ? '4 (Quad)' : roomType === 'triple' ? '3 (Triple)' : '2 (Double)'}\n` +
      `-----------------------------------\n` +
      `*Total Estimasi Biaya:* ${formatRupiah(totalPrice)}\n` +
      `*DP Lock Seat (${jemaahCount} Orang):* ${formatRupiah(totalDp)}\n` +
      `*Sisa Pelunasan (${savingsMonths} Bln):* ${formatRupiah(remainingBalance)}\n` +
      `*Est. Pelunasan Bertahap:* ${formatRupiah(estMonthlyPayment)} / Bulan\n\n` +
      `Mohon konfirmasi pendaftaran seat & informasi jadwal pelunasan resmi ke PT. Light Water Tour & Travel.`;

    window.open(`https://wa.me/${companyInfo.waNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="kalkulator" className="py-20 bg-[#FFF7ED] text-slate-900 relative overflow-hidden border-b border-orange-100">
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 border border-orange-200 text-orange-950 text-xs font-serif font-extrabold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-orange-600" />
            <span>FITUR TRANSPARANSI ESTIMASI DANA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-950">
            Kalkulator Biaya & Simulasi Angsuran Mandiri
          </h2>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Hitung estimasi total biaya ibadah untuk keluarga/rombongan Anda. Pembayaran DP langsung mengunci seat resmi ke PT. Light Water Tour & Travel tanpa keterikatan perantara bank.
          </p>
        </div>

        {/* Calculator Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Column (Left Panel) */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-orange-200/90 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Step 1: Package Choice */}
              <div>
                <label className="block text-xs font-serif font-extrabold text-orange-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-orange-500" />
                  <span>1. Pilih Paket Ibadah:</span>
                </label>
                <CustomSelect
                  options={packageOptions}
                  value={selectedPkgId}
                  onChange={(val) => setSelectedPkgId(val)}
                  dark={false}
                />
              </div>

              {/* Step 2: Room Type */}
              <div>
                <label className="block text-xs font-serif font-extrabold text-orange-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-orange-500" />
                  <span>2. Pilih Tipe Kamar Hotel:</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setRoomType("quad")}
                    className={`p-3.5 sm:p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      roomType === "quad"
                        ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white border-orange-300 font-extrabold shadow-papaya scale-[1.02]"
                        : "bg-slate-900 border-slate-800 text-white hover:bg-slate-800 font-bold"
                    }`}
                  >
                    <p className="text-sm sm:text-base font-serif font-extrabold text-white">Sekamar Ber-4</p>
                    <p className="text-[11px] text-amber-200/90 font-medium">(Quad Room)</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoomType("triple")}
                    className={`p-3.5 sm:p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      roomType === "triple"
                        ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white border-orange-300 font-extrabold shadow-papaya scale-[1.02]"
                        : "bg-slate-900 border-slate-800 text-white hover:bg-slate-800 font-bold"
                    }`}
                  >
                    <p className="text-sm sm:text-base font-serif font-extrabold text-white">Sekamar Ber-3</p>
                    <p className="text-[11px] text-amber-200/90 font-medium">(Triple Room)</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoomType("double")}
                    className={`p-3.5 sm:p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      roomType === "double"
                        ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white border-orange-300 font-extrabold shadow-papaya scale-[1.02]"
                        : "bg-slate-900 border-slate-800 text-white hover:bg-slate-800 font-bold"
                    }`}
                  >
                    <p className="text-sm sm:text-base font-serif font-extrabold text-white">Sekamar Ber-2</p>
                    <p className="text-[11px] text-amber-200/90 font-medium">(Double Room)</p>
                  </button>
                </div>
              </div>

              {/* Step 3: Jemaah Count Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-serif font-extrabold text-orange-950 uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-orange-500" />
                    <span>3. Tentukan Jumlah Jemaah:</span>
                  </label>
                  <span className="px-3 py-1 bg-orange-100 text-orange-950 font-bold text-xs rounded-full border border-orange-200">
                    {jemaahCount} Orang
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={jemaahCount}
                  onChange={(e) => setJemaahCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-orange-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>

              {/* Step 4: Self Installment Period Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-serif font-extrabold text-orange-950 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span>4. Rencana Target Pelunasan Bertahap:</span>
                  </label>
                  <span className="px-3 py-1 bg-orange-100 text-orange-950 font-bold text-xs rounded-full border border-orange-200">
                    {savingsMonths} Bulan
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 12, 24].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSavingsMonths(m)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        savingsMonths === m
                          ? "bg-slate-900 text-amber-300 border border-slate-700 shadow-md font-extrabold"
                          : "bg-orange-50 text-slate-700 hover:bg-orange-100 border border-orange-200"
                      }`}
                    >
                      {m} Bulan Lagi
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-orange-100 text-[11px] text-slate-600 font-medium">
              <span>Sistem bersifat kalkulasi mandiri: Pembayaran DP langsung ke travel untuk kunci seat, pelunasan fleksibel hingga H-30.</span>
            </div>
          </div>

          {/* Result Summary Invoice Column (Right Panel) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-orange-600 via-orange-500 to-amber-500 p-6 sm:p-8 rounded-3xl border border-orange-300 shadow-2xl text-white flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Background Light Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              
              <div className="border-b border-white/25 pb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-200 bg-white/15 px-2.5 py-0.5 rounded border border-white/20">
                  RINGKASAN ESTIMASI ANGGARAN
                </span>
                <h3 className="text-2xl font-serif font-bold text-white mt-2">{selectedPkg.title}</h3>
                <p className="text-xs text-orange-50 font-medium mt-0.5">{jemaahCount} Jemaah • Kamar Ber-{roomType === 'quad' ? '4 (Quad)' : roomType === 'triple' ? '3 (Triple)' : '2 (Double)'}</p>
              </div>

              {/* Price Breakdown Details */}
              <div className="space-y-2 text-xs text-orange-50 font-medium">
                <div className="flex justify-between items-center">
                  <span className="opacity-90">Biaya Per Jemaah:</span>
                  <span className="font-bold text-white">{formatRupiah(pricePerPerson)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-90">Uang Muka (DP Lock Seat):</span>
                  <span className="font-bold text-amber-200">{formatRupiah(totalDp)} <span className="text-[10px] text-white/80">({jemaahCount}x 5Jt)</span></span>
                </div>
              </div>

              {/* Total Price Main Display */}
              <div className="bg-slate-950/90 p-5 rounded-2xl border border-amber-400/40 space-y-1.5 text-center shadow-xl">
                <span className="text-[10px] text-amber-300 font-extrabold uppercase tracking-widest block">Total Estimasi Biaya ({jemaahCount} Jemaah)</span>
                <p className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
                  {formatRupiah(totalPrice)}
                </p>
                <p className="text-[10px] text-slate-300 font-medium">Garansi All-In Service (Termasuk Visa, Paspor, & Perlengkapan)</p>
              </div>

              {/* Monthly Self-Installment Simulation Box */}
              <div className="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/25 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-serif font-bold text-amber-200">
                  <Wallet className="w-4 h-4 text-amber-200" />
                  <span>Estimasi Pelunasan Bertahap Mandiri:</span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between items-center text-orange-50">
                    <span>Sisa Pelunasan Sesuai DP:</span>
                    <span className="font-bold text-white">{formatRupiah(remainingBalance)}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1 border-t border-white/15">
                    <span className="text-xs text-orange-100 font-medium">Est. Angsuran ({savingsMonths} Bln):</span>
                    <span className="text-lg font-mono font-bold text-amber-300">{formatRupiah(estMonthlyPayment)} <span className="text-xs font-normal text-white">/bulan</span></span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendPlanWA}
                  className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-amber-300 font-bold text-xs rounded-xl border border-amber-400/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer mt-2 shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-amber-300" />
                  <span>Konsultasi Rencana Pelunasan via WA</span>
                </button>
              </div>

              {/* Direct Travel Security Guarantees */}
              <div className="space-y-1.5 text-[11px] text-orange-50 font-medium pt-1">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Pembayaran resmi langsung ke rekening PT. Light Water Tour & Travel.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Mengunci kuota & seat resmi penerbangan saat DP diterima.</span>
                </div>
              </div>

            </div>

            {/* Action CTA Button */}
            <button
              type="button"
              onClick={() => onOpenBooking(selectedPkg.id)}
              className="w-full py-3.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-serif font-extrabold text-xs rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer relative z-10 border border-amber-200"
            >
              <span>Lanjut Pendaftaran Online dengan Estimasi Ini</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}
