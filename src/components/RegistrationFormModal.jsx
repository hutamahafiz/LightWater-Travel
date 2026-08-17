"use client";

import { useState, useEffect } from "react";
import { usePublicPackages } from "@/lib/contentStore";
import { useAccounts, useBookings, useManifests } from "@/lib/jamaahStore";
import { generateJamaahCode } from "@/lib/memberAuth";
import { X, CheckCircle2, User, Phone, MapPin, Calendar, Users, ArrowRight, ShieldCheck, Sparkles, MessageSquare, CreditCard, Download, Share2, Printer, Check, Building2, QrCode } from "lucide-react";
import confetti from "canvas-confetti";
import CustomSelect from "@/components/CustomSelect";

// ============================================================================
// MODAL POPUP FORMULIR PENDAFTARAN JAMAAH (REGISTRATION FORM MODAL)
// ----------------------------------------------------------------------------
// Form registrasi instan dengan validasi input, kalkulasi DP & total harga,
// serta pembuatan tiket pendaftaran resmi jemaah secara otomatis.
// ============================================================================

export default function RegistrationFormModal({ isOpen, onClose, initialPackageId }) {
  // Data paket terdaftar dari CMS store
  const packagesData = usePublicPackages();
  // Sinkronisasi data akun jamaah ke operational store dan database
  const { save: saveAccount } = useAccounts();
  const { saveBooking } = useBookings();
  const { saveManifest } = useManifests();


  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    nik: "",
    email: "",
    gender: "male",
    birthDate: "",
    phone: "",
    province: "Jambi",
    city: "Kota Jambi",
    jemaahCount: "2",
    packageId: initialPackageId || packagesData?.[0]?.id || "umroh-vip",
    departureMonth: "September 2026",
    roomType: "quad",
    notes: "",
    paymentOption: "dp", // 'dp' or 'full'
    paymentMethod: "bca", // 'bca', 'mandiri', 'bsi', 'qris'
  });

  const [bookingId, setBookingId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPackageId) {
      setFormData((prev) => ({ ...prev, packageId: initialPackageId }));
    }
  }, [initialPackageId]);

  if (!isOpen) return null;

  const selectedPkg = packagesData?.find((p) => p.id === formData.packageId) || packagesData?.[0] || {
    id: "umroh-vip",
    title: "Paket Umroh VIP Bintang 5",
    prices: { quad: 38500000, triple: 41500000, double: 45000000 }
  };
  const pricePerPerson = selectedPkg?.prices?.[formData.roomType] || selectedPkg?.prices?.quad || 38500000;
  const count = parseInt(formData.jemaahCount || "1", 10);
  const totalPrice = pricePerPerson * count;
  const dpPerPerson = 5000000;
  const paidAmount = formData.paymentOption === "dp" ? dpPerPerson * count : totalPrice;

  const formatRupiah = (val) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  const provinceOptions = [
    { value: "Jambi", label: "Provinsi Jambi" },
    { value: "Sumatera Selatan", label: "Sumatera Selatan" },
    { value: "Riau", label: "Riau" },
    { value: "Sumatera Barat", label: "Sumatera Barat" },
    { value: "Bengkulu", label: "Bengkulu" },
    { value: "Kepulauan Riau", label: "Kepulauan Riau" },
    { value: "DKI Jakarta", label: "DKI Jakarta" },
    { value: "Jawa Barat", label: "Jawa Barat" },
    { value: "Lainnya", label: "Provinsi Lainnya" },
  ];

  const cityOptionsMap = {
    "Jambi": [
      { value: "Kota Jambi", label: "Kota Jambi" },
      { value: "Muaro Jambi", label: "Muaro Jambi" },
      { value: "Batanghari", label: "Batanghari" },
      { value: "Tanjung Jabung Barat", label: "Tanjung Jabung Barat" },
      { value: "Tanjung Jabung Timur", label: "Tanjung Jabung Timur" },
      { value: "Bungo", label: "Bungo" },
      { value: "Tebo", label: "Tebo" },
      { value: "Merangin", label: "Merangin" },
      { value: "Sarolangun", label: "Sarolangun" },
      { value: "Kerinci", label: "Kerinci" },
      { value: "Kota Sungai Penuh", label: "Kota Sungai Penuh" },
    ],
    "Sumatera Selatan": [
      { value: "Palembang", label: "Kota Palembang" },
      { value: "Lubuklinggau", label: "Lubuklinggau" },
      { value: "Prabumulih", label: "Prabumulih" },
      { value: "Banyuasin", label: "Banyuasin" },
      { value: "Ogan Komering Ulu", label: "Ogan Komering Ulu" },
      { value: "Ogan Ilir", label: "Ogan Ilir" },
      { value: "Lahat", label: "Lahat" },
      { value: "Muara Enim", label: "Muara Enim" },
    ],
    "Riau": [
      { value: "Pekanbaru", label: "Kota Pekanbaru" },
      { value: "Dumai", label: "Kota Dumai" },
      { value: "Kampar", label: "Kampar" },
      { value: "Indragiri Hulu", label: "Indragiri Hulu" },
      { value: "Indragiri Hilir", label: "Indragiri Hilir" },
      { value: "Pelalawan", label: "Pelalawan" },
      { value: "Bengkalis", label: "Bengkalis" },
    ],
    "Sumatera Barat": [
      { value: "Padang", label: "Kota Padang" },
      { value: "Bukittinggi", label: "Bukittinggi" },
      { value: "Payakumbuh", label: "Payakumbuh" },
      { value: "Solok", label: "Solok" },
      { value: "Padang Pariaman", label: "Padang Pariaman" },
      { value: "Agam", label: "Agam" },
    ],
    "Bengkulu": [
      { value: "Kota Bengkulu", label: "Kota Bengkulu" },
      { value: "Rejang Lebong", label: "Rejang Lebong" },
      { value: "Bengkulu Utara", label: "Bengkulu Utara" },
      { value: "Mukomuko", label: "Mukomuko" },
    ],
    "Kepulauan Riau": [
      { value: "Batam", label: "Kota Batam" },
      { value: "Tanjungpinang", label: "Tanjungpinang" },
      { value: "Karimun", label: "Karimun" },
    ],
    "DKI Jakarta": [
      { value: "Jakarta Selatan", label: "Jakarta Selatan" },
      { value: "Jakarta Timur", label: "Jakarta Timur" },
      { value: "Jakarta Pusat", label: "Jakarta Pusat" },
      { value: "Jakarta Barat", label: "Jakarta Barat" },
      { value: "Jakarta Utara", label: "Jakarta Utara" },
    ],
    "Jawa Barat": [
      { value: "Bandung", label: "Kota Bandung" },
      { value: "Bekasi", label: "Kota Bekasi" },
      { value: "Bogor", label: "Kota Bogor" },
      { value: "Depok", label: "Kota Depok" },
      { value: "Cirebon", label: "Kota Cirebon" },
    ],
    "Lainnya": [
      { value: "Kota/Kabupaten Lainnya", label: "Kota/Kabupaten Lainnya" },
    ],
  };

  const currentCityOptions = cityOptionsMap[formData.province] || cityOptionsMap["Jambi"];

  const jemaahCountOptions = [
    { value: "1", label: "1 Orang (Perorangan)" },
    { value: "2", label: "2 Orang (Pasutri / Berpasangan)" },
    { value: "3", label: "3 Orang (Keluarga Kecil)" },
    { value: "4", label: "4 Orang (Sekeluarga Ber-4)" },
    { value: "5", label: "5+ Orang (Rombongan)" },
  ];

  const packageOptions = packagesData.map((pkg) => ({
    value: pkg.id,
    label: `${pkg.title} (${pkg.duration}) - ${formatRupiah(pkg.prices.quad)}`,
  }));

  const roomTypeOptions = [
    { value: "quad", label: "Sekamar Ber-4 (Quad)" },
    { value: "triple", label: "Sekamar Ber-3 (Triple)" },
    { value: "double", label: "Sekamar Ber-2 (Double)" },
  ];

  const monthOptions = [
    { value: "September 2026", label: "September 2026" },
    { value: "Oktober 2026", label: "Oktober 2026" },
    { value: "November 2026", label: "November 2026" },
    { value: "Ramadhan 2027", label: "Ramadhan 2027" },
    { value: "Musim Haji 2027", label: "Musim Haji 2027" },
  ];

  const paymentMethods = [
    { id: "bca", name: "Bank BCA", norek: "118-092-8888", an: "PT. Light Water Tour Jambi", icon: Building2 },
    { id: "mandiri", name: "Bank Mandiri", norek: "110-00-19283-888", an: "PT. Light Water Tour Jambi", icon: Building2 },
    { id: "bsi", name: "Bank Syariah Indonesia (BSI)", norek: "718-888-0099", an: "PT. Light Water Tour Jambi", icon: Building2 },
    { id: "qris", name: "Scan QRIS / Mobile Banking", norek: "ID1020304050607", an: "PT. Light Water Tour", icon: QrCode },
  ];

  const selectedPaymentInfo = paymentMethods.find((m) => m.id === formData.paymentMethod) || paymentMethods[0];

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    const generatedId = `LW-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingId(generatedId);
    setSubmitted(true);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch (err) {}

    const jamaahCode = generateJamaahCode();

    // Simpan lead transaksi (sinkron dengan daftar orders & admin).
    const existingLeads = JSON.parse(localStorage.getItem("lw_leads") || "[]");
    existingLeads.push({
      ...formData,
      bookingId: generatedId,
      jamaahCode,
      totalPrice,
      paidAmount,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("lw_leads", JSON.stringify(existingLeads));

    // Buat akun jamaah di operational store (sinkron dengan /admin Akun Jamaah & /member).
    saveAccount({
      code: jamaahCode,
      fullName: formData.fullName,
      nik: formData.nik,
      email: formData.email,
      phone: formData.phone,
      gender: formData.gender,
      birthDate: formData.birthDate,
      address: `${formData.city}, ${formData.province}`,
      bookingId: generatedId,
      packageName: selectedPkg.title,
      status: "ACTIVE",
      joinedAt: new Date().toISOString().slice(0, 10),
      lastLogin: new Date().toISOString().slice(0, 16).replace("T", " "),
    });

    // Buat booking di operational store
    saveBooking({
      id: generatedId,
      jamaahCode,
      jamaahName: formData.fullName,
      packageName: selectedPkg.title,
      category: selectedPkg.category || "VIP",
      airline: selectedPkg.airline || "Saudia Airlines SV-817 (Direct)",
      hotelMakkah: selectedPkg.hotelMakkah || "Pullman Zamzam (⭐️5)",
      hotelMadinah: selectedPkg.hotelMadinah || "Grand Millennium (⭐️5)",
      departureDate: formData.departureMonth,
      returnDate: "26 September 2026",
      daysLeft: 45,
      roomType: formData.roomType === "quad" ? "Quad Room" : formData.roomType === "triple" ? "Triple Room" : "Double Room",
      jemaahCount: count,
      totalPrice,
      paidAmount,
      status: formData.paymentOption === "full" ? "LUNAS" : "DP_VERIFIED",
      paymentMethod: selectedPaymentInfo.name,
      seatNo: "18A",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      muthawwif: "Ustadz H. M. Ridwan, Lc.",
      bus: "Bus 1 Executive VIP",
      vaBni: `9899 ${jamaahCode.slice(-4)} 1234 5678`,
      vaBsi: `7812 ${jamaahCode.slice(-4)} 8877 6655`,
      createdAt: new Date().toISOString().slice(0, 10),
    });

    // Buat manifest di operational store
    saveManifest({
      id: `MAN-${jamaahCode}`,
      bookingId: generatedId,
      jamaahCode,
      fullName: formData.fullName,
      passportNo: "Menunggu Input",
      passportExpiry: "2031-08-15",
      nik: formData.nik,
      birthPlace: formData.city,
      birthDate: formData.birthDate,
      fatherName: "-",
      bloodType: "O",
      emergencyContact: formData.phone,
      flightCode: "Saudia SV-817",
      seatNo: "18A",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      status: "VERIFIED",
    });

    // Auto-login session member supaya user langsung ke portal.
    localStorage.setItem("lw_member_auth", JSON.stringify({
      name: formData.fullName,
      email: formData.email,
      method: "registration",
      jamaahCode,
      bookingId: generatedId,
    }));
  };

  const handlePrintPDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const invoiceHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bukti Pendaftaran & Kuitansi - PT Light Water Tour Jambi</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #0f172a; background: #fff; }
            .header { text-align: center; border-bottom: 3px double #064E3B; padding-bottom: 16px; margin-bottom: 24px; }
            .logo-title { font-size: 24px; font-weight: 800; color: #064E3B; letter-spacing: 1px; }
            .sub-title { font-size: 11px; color: #d97706; text-transform: uppercase; font-weight: 700; margin-top: 4px; }
            .receipt-box { border: 2px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px; background: #f8fafc; }
            .info-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            .info-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; font-size: 12px; }
            .info-table td.label { font-weight: 600; color: #475569; width: 40%; }
            .info-table td.value { font-weight: 700; color: #0f172a; }
            .badge { background: #dcfce7; color: #166534; padding: 4px 12px; border-radius: 6px; font-weight: bold; font-size: 11px; display: inline-block; border: 1px solid #86efac; }
            .footer-stamp { margin-top: 40px; display: flex; justify-content: space-between; align-items: flex-end; }
            .stamp-box { text-align: center; font-size: 11px; color: #475569; }
            .stamp-seal { border: 2px dashed #064E3B; padding: 10px 20px; border-radius: 50%; color: #064E3B; font-weight: bold; transform: rotate(-5deg); margin-top: 10px; display: inline-block; }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo-title">PT. LIGHT WATER TOUR & TRAVEL</div>
            <div class="sub-title">Izin Resmi PPIU Kemenag No. 9120202871144 | PIHK No. 415/2021 • Kota Jambi</div>
            <p style="font-size:10px; color:#64748b; margin-top:4px;">Jl. Dr. Abdul Rachman Saleh, The Hok, Kota Jambi | Telp: 0813-7806-1188</p>
          </div>

          <div style="text-align:center; margin-bottom:16px;">
            <h2 style="margin:0; font-size:16px; color:#064E3B;">BUKTI REGISTRASI & KUITANSI PEMBAYARAN</h2>
            <p style="font-size:11px; color:#64748b; margin-top:2px;">No. Transaksi: <strong>${bookingId}</strong> | Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
          </div>

          <div class="receipt-box">
            <table class="info-table">
              <tr>
                <td class="label">Nama Calon Jemaah</td>
                <td class="value">${formData.fullName}</td>
              </tr>
              <tr>
                <td class="label">Nomor WhatsApp / HP</td>
                <td class="value">${formData.phone}</td>
              </tr>
              <tr>
                <td class="label">Kota Domisili</td>
                <td class="value">${formData.city}</td>
              </tr>
              <tr>
                <td class="label">Paket Ibadah Dipilih</td>
                <td class="value">${selectedPkg.title} (${selectedPkg.duration})</td>
              </tr>
              <tr>
                <td class="label">Tipe Kamar Hotel</td>
                <td class="value">Sekamar Ber-${formData.roomType === 'quad' ? '4 (Quad)' : formData.roomType === 'triple' ? '3 (Triple)' : '2 (Double)'}</td>
              </tr>
              <tr>
                <td class="label">Target Keberangkatan</td>
                <td class="value">${formData.departureMonth}</td>
              </tr>
              <tr>
                <td class="label">Jumlah Jemaah Berangkat</td>
                <td class="value">${formData.jemaahCount} Orang</td>
              </tr>
              <tr>
                <td class="label">Metode Pembayaran</td>
                <td class="value">${selectedPaymentInfo.name} (${selectedPaymentInfo.norek})</td>
              </tr>
              <tr>
                <td class="label">Jumlah Dibayarkan (${formData.paymentOption === 'dp' ? 'DP Uang Muka' : 'Pelunasan 100%'})</td>
                <td class="value" style="font-size:15px; color:#064E3B;">${formatRupiah(paidAmount)}</td>
              </tr>
              <tr>
                <td class="label">Status Verifikasi Sistem</td>
                <td class="value"><span class="badge">TERVERIFIKASI AKTIF (SISA KUOTA TERKUNCI)</span></td>
              </tr>
            </table>
          </div>

          <div class="footer-stamp">
            <div class="stamp-box">
              <p>Jemaah Pendaftar,</p>
              <br/><br/>
              <p><strong>(${formData.fullName})</strong></p>
            </div>
            <div class="stamp-box">
              <p>Kota Jambi, ${new Date().toLocaleDateString('id-ID')}<br/>PT. Light Water Tour & Travel</p>
              <div class="stamp-seal">VERIFIED PAYMENT</div>
              <br/>
              <p><strong>( Tim Operasional Registrasi )</strong></p>
            </div>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `;
    printWindow.document.write(invoiceHtml);
    printWindow.document.close();
  };

  const handleShareReceipt = () => {
    const message = `*BUKTI PENDAFTARAN & TRANSAKSI LIGHT WATER TOUR*\n\n` +
      `*No. Transaksi:* ${bookingId}\n` +
      `*Nama Jemaah:* ${formData.fullName}\n` +
      `*WhatsApp:* ${formData.phone}\n` +
      `*Kota Asal:* ${formData.city}\n` +
      `*Paket:* ${selectedPkg.title} (${formData.departureMonth})\n` +
      `*Metode Bayar:* ${selectedPaymentInfo.name}\n` +
      `*Total Bayar:* ${formatRupiah(paidAmount)} (${formData.paymentOption === 'dp' ? 'DP Uang Muka' : 'Pelunasan 100%'})\n` +
      `*Status:* TERVERIFIKASI LUNAS / DP AKTIF\n\n` +
      `Mohon tim kantor Light Water Jambi memverifikasi pemesanan seat ini. Terima kasih!`;

    if (navigator.share) {
      navigator.share({
        title: "Bukti Pendaftaran Light Water Tour",
        text: message,
      }).catch(() => {});
    } else {
      window.open(`https://wa.me/6281377817623?text=${encodeURIComponent(message)}`, "_blank");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto no-scrollbar border border-slate-100/90 shadow-2xl relative animate-in fade-in zoom-in duration-200 my-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-6 z-20 flex items-center justify-between border-b border-white/20">
          <div>
            <div className="inline-flex items-center text-[10px] font-extrabold text-orange-950 uppercase tracking-widest bg-white/90 px-2.5 py-0.5 rounded border border-white/40">
              <span>Form Resmi Pendaftaran Online</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-white mt-1">
              Pendaftaran Umroh & Haji Light Water
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Progress */}
        {!submitted && (
          <div className="bg-orange-50/60 p-4 border-b border-orange-100 select-none">
            <div className="flex items-center justify-between max-w-md mx-auto text-xs font-bold text-slate-600">
              {[
                { id: 1, label: "Data Diri" },
                { id: 2, label: "Pilihan Paket" },
                { id: 3, label: "Pembayaran" },
              ].map((item, index) => {
                const isCurrent = step === item.id;
                const isCompleted = step > item.id;
                return (
                  <div key={item.id} className="flex items-center gap-2 sm:gap-3">
                    <div className={`flex items-center gap-2 ${isCurrent ? "text-orange-950 font-extrabold" : isCompleted ? "text-orange-900 font-bold" : "text-slate-400"}`}>
                      <div className="relative flex items-center justify-center">
                        {/* Active Step Loading Spinner & Pulse Aura */}
                        {isCurrent && (
                          <>
                            <span className="absolute -inset-1 rounded-full bg-orange-500/25 animate-ping" />
                            <svg className="absolute -inset-1 w-8 h-8 animate-spin text-orange-500" viewBox="0 0 32 32">
                              <circle
                                cx="16"
                                cy="16"
                                r="14"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeDasharray="50 30"
                                strokeLinecap="round"
                              />
                            </svg>
                          </>
                        )}

                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-extrabold relative z-10 transition-all ${
                            isCurrent
                              ? "bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white shadow-md scale-105"
                              : isCompleted
                              ? "bg-orange-500 text-white shadow-xs"
                              : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          {isCompleted ? <Check className="w-3.5 h-3.5 text-white stroke-[3]" /> : item.id}
                        </span>
                      </div>

                      <span className={`text-xs whitespace-nowrap ${isCurrent ? "text-orange-950 font-extrabold tracking-tight" : ""}`}>
                        {item.label}
                      </span>
                    </div>

                    {index < 2 && (
                      <div className={`w-6 sm:w-10 h-0.5 transition-all ${step > index + 1 ? "bg-orange-500" : "bg-orange-200"}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 pb-12">
          {!submitted ? (
            <form onSubmit={step === 3 ? handleSubmitPayment : handleNext} className="space-y-6">
              
              {/* STEP 1: Data Diri */}
              {step === 1 && (
                <div className="space-y-5 min-h-[360px]">
                  <h4 className="text-sm font-bold text-slate-900 font-serif flex items-center gap-2 border-b border-orange-100 pb-2">
                    <User className="w-4 h-4 text-orange-600" />
                    Langkah 1: Identitas Calon Jemaah
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap (Sesuai KTP/Paspor) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Hj. Siti Rahmawati"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Nomor WhatsApp Aktif *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081377817623"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">NIK (No. KTP) *</label>
                      <input
                        type="text"
                        required
                        placeholder="16 digit NIK"
                        value={formData.nik}
                        onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                        className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Aktif *</label>
                      <input
                        type="email"
                        required
                        placeholder="nama@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Jenis Kelamin</label>
                      <CustomSelect
                        options={[
                          { value: "male", label: "Laki-laki" },
                          { value: "female", label: "Perempuan" },
                        ]}
                        value={formData.gender}
                        onChange={(val) => setFormData({ ...formData, gender: val })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Tanggal Lahir</label>
                      <input
                        type="date"
                        value={formData.birthDate}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Provinsi Domisili *</label>
                      <CustomSelect
                        options={provinceOptions}
                        value={formData.province}
                        onChange={(val) => {
                          const newCities = cityOptionsMap[val] || cityOptionsMap["Jambi"];
                          setFormData({ ...formData, province: val, city: newCities[0].value });
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Kabupaten/Kota Domisili *</label>
                      <CustomSelect
                        options={currentCityOptions}
                        value={formData.city}
                        onChange={(val) => setFormData({ ...formData, city: val })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Jumlah Calon Jemaah Berangkat</label>
                    <CustomSelect
                      options={jemaahCountOptions}
                      value={formData.jemaahCount}
                      onChange={(val) => setFormData({ ...formData, jemaahCount: val })}
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Pilihan Paket */}
              {step === 2 && (
                <div className="space-y-5 min-h-[360px]">
                  <h4 className="text-sm font-bold text-slate-900 font-serif flex items-center gap-2 border-b border-orange-100 pb-2">
                    <Calendar className="w-4 h-4 text-orange-600" />
                    Langkah 2: Pilihan Paket & Tipe Kamar
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Pilih Paket Umroh / Haji</label>
                    <CustomSelect
                      options={packageOptions}
                      value={formData.packageId}
                      onChange={(val) => setFormData({ ...formData, packageId: val })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Pilihan Tipe Kamar Hotel</label>
                      <CustomSelect
                        options={roomTypeOptions}
                        value={formData.roomType}
                        onChange={(val) => setFormData({ ...formData, roomType: val })}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Bulan Keberangkatan</label>
                      <CustomSelect
                        options={monthOptions}
                        value={formData.departureMonth}
                        onChange={(val) => setFormData({ ...formData, departureMonth: val })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Catatan Khusus (Opsional)</label>
                    <textarea
                      rows={2}
                      placeholder="Contoh: Butuh kursi roda / kamar bersebelahan / request paspor dari Jambi"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full text-xs bg-orange-50/50 text-slate-900 rounded-xl px-4 py-2.5 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Pembayaran */}
              {step === 3 && (
                <div className="space-y-5 min-h-[360px]">
                  <h4 className="text-sm font-bold text-slate-900 font-serif flex items-center gap-2 border-b border-orange-100 pb-2">
                    <CreditCard className="w-4 h-4 text-orange-600" />
                    Langkah 3: Pembayaran & DP Booking Seat
                  </h4>

                  {/* Summary Box */}
                  <div className="bg-orange-50 p-4 rounded-2xl border border-orange-200 text-xs space-y-1.5 font-medium">
                    <div className="flex justify-between text-slate-600">
                      <span>Paket Dipilih:</span>
                      <span className="font-extrabold text-orange-950">{selectedPkg.title}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Jemaah & Kamar:</span>
                      <span className="font-bold text-slate-900">{formData.jemaahCount} Orang (Sekamar Ber-{formData.roomType === 'quad' ? '4' : formData.roomType === 'triple' ? '3' : '2'})</span>
                    </div>
                    <div className="flex justify-between text-slate-600 border-t border-orange-200 pt-1.5">
                      <span>Estimasi Total Biaya Paket:</span>
                      <span className="font-extrabold text-slate-900 font-serif">{formatRupiah(totalPrice)}</span>
                    </div>
                  </div>

                  {/* Skema Pembayaran Option */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Pilih Skema Pembayaran</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentOption: "dp" })}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          formData.paymentOption === "dp"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya ring-2 ring-orange-400/30 font-bold"
                            : "bg-white text-slate-800 border-orange-200 hover:bg-orange-50"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold">DP / Uang Muka Seat</span>
                            {formData.paymentOption === "dp" && <Check className="w-4 h-4 text-white" />}
                          </div>
                          <p className="text-[11px] opacity-90">Rp 5.000.000 / Jemaah</p>
                        </div>
                        <span className="text-base font-serif font-extrabold text-white mt-2">
                          {formatRupiah(dpPerPerson * count)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentOption: "full" })}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          formData.paymentOption === "full"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya ring-2 ring-orange-400/30 font-bold"
                            : "bg-white text-slate-800 border-orange-200 hover:bg-orange-50"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold">Pelunasan Penuh (100%)</span>
                            {formData.paymentOption === "full" && <Check className="w-4 h-4 text-white" />}
                          </div>
                          <p className="text-[11px] opacity-90">Bayar Lunas Langsung</p>
                        </div>
                        <span className="text-base font-serif font-extrabold text-white mt-2">
                          {formatRupiah(totalPrice)}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Pilih Metode Pembayaran Transfer (Dummy)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {paymentMethods.map((m) => {
                        const Icon = m.icon;
                        const isSelected = formData.paymentMethod === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentMethod: m.id })}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? "bg-orange-50 text-orange-950 border-orange-400 font-bold ring-1 ring-orange-400"
                                : "bg-white text-slate-700 border-orange-200 hover:bg-orange-50"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-orange-600 shrink-0" />
                              <div>
                                <p className="text-xs font-bold">{m.name}</p>
                                <p className="text-[10px] text-slate-500">{m.norek}</p>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-orange-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Transfer Details Card */}
                  <div className="bg-slate-900 text-white p-4 rounded-2xl border border-orange-400/40 space-y-1.5 text-xs">
                    <p className="text-[11px] text-orange-300 font-bold uppercase tracking-wider">Rekening Tujuan Pembayaran:</p>
                    <p className="text-base font-bold font-mono text-white">{selectedPaymentInfo.norek}</p>
                    <p className="text-xs text-slate-300">a.n. <span className="font-semibold text-white">{selectedPaymentInfo.an}</span></p>
                    <p className="text-[10px] text-orange-200 pt-1 border-t border-slate-800">
                      *Simulasi Pembayaran: Klik tombol di bawah untuk langsung menerbitkan kuitansi resmi.
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons Container - Vertically Centered & Enlarged */}
              <div className="mt-6 pt-5 pb-3 border-t border-orange-200/80 flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 border border-orange-300 text-slate-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-orange-50 transition-colors cursor-pointer"
                  >
                    Kembali
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="px-8 py-3.5 sm:py-4 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-black text-xs sm:text-sm rounded-xl shadow-papaya hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer transition-all ml-auto border border-orange-400"
                >
                  <span>{step === 3 ? `Konfirmasi & Bayar ${formatRupiah(paidAmount)}` : "Lanjut Langkah Berikutnya"}</span>
                  <ArrowRight className="w-4.5 h-4.5 text-white" />
                </button>
              </div>

            </form>
          ) : (
            /* STEP 4: Success Screen */
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto border-2 border-orange-400 shadow-md">
                <CheckCircle2 className="w-10 h-10 text-orange-600" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-extrabold text-orange-900 uppercase tracking-widest bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
                  Transaksi & Pendaftaran Sukses
                </span>
                <h3 className="text-2xl font-serif font-bold text-slate-900 pt-2">
                  Alhamdulillah! Seat Berhasil Terkunci
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto font-medium">
                  Pembayaran atas nama <span className="font-bold text-slate-900">{formData.fullName}</span> telah terverifikasi oleh sistem PT. Light Water Tour Jambi.
                </p>
              </div>

              {/* Transaction Summary Card */}
              <div className="bg-orange-50/60 p-4 rounded-2xl border border-orange-200 max-w-lg mx-auto text-left text-xs space-y-2 font-medium">
                <div className="flex justify-between items-center border-b border-orange-200 pb-2">
                  <span className="text-slate-500">Nomor Transaksi:</span>
                  <span className="font-mono font-bold text-orange-700 text-sm">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Paket Ibadah:</span>
                  <span className="font-bold text-slate-900">{selectedPkg.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Keberangkatan:</span>
                  <span className="font-bold text-slate-900">{formData.departureMonth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Metode Bayar:</span>
                  <span className="font-bold text-slate-900">{selectedPaymentInfo.name}</span>
                </div>
                <div className="flex justify-between border-t border-orange-200 pt-2 text-sm">
                  <span className="font-bold text-slate-900">Total Terbayar:</span>
                  <span className="font-extrabold text-orange-700 font-serif">{formatRupiah(paidAmount)}</span>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="pt-3 max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handlePrintPDF}
                  className="w-full py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-105"
                >
                  <Printer className="w-4 h-4 text-white" />
                  <span>Cetak Bukti (PDF / Download)</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareReceipt}
                  className="w-full py-3 bg-orange-950 hover:bg-orange-900 text-white font-bold text-xs rounded-xl shadow flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-105"
                >
                  <Share2 className="w-4 h-4 text-amber-300" />
                  <span>Bagikan Bukti (WhatsApp / Share)</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors"
                >
                  Tutup Jendela Pendaftaran
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
