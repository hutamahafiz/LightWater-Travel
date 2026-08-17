"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { packagesData as staticPackagesData } from "@/data/travelData";
import { usePublicPackages, useCompanyProfile } from "@/lib/contentStore";
import { generateJamaahCode, getMemberSession } from "@/lib/memberAuth";
import { useAccounts, useBookings, useManifests } from "@/lib/jamaahStore";
import confetti from "canvas-confetti";
import CustomSelect from "@/components/CustomSelect";
import {
  FileText, CheckCircle2, User, Phone, MapPin, Calendar, CalendarDays, ArrowRight, ArrowLeft,
  ShieldCheck, CreditCard, Printer, Share2, Check,
  Building2, QrCode, Mail, LogIn, Star, Hotel,
  Copy, CheckCheck, Plane
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

// ============================================================================
// HALAMAN FORMULIR PENDAFTARAN ONLINE JAMAAH (/daftar)
// ----------------------------------------------------------------------------
// Multi-step form pendaftaran Umroh & Haji Plus:
//   - Langkah 1: Pilihan Paket Ibadah & Alokasi Kamar
//   - Langkah 2: Identitas Lengkap & Data Paspor Calon Jamaah
//   - Langkah 3: Skema Pembayaran (DP / Pelunasan Penuh) & Konfirmasi
//   - Langkah 4: Bukti Registrasi Resmi, Nomor Registrasi (JMH) & Direct WA
// ============================================================================

function DaftarFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { save: saveAccount } = useAccounts();

  const { saveBooking } = useBookings();
  const { saveManifest } = useManifests();
  const companyInfo = useCompanyProfile();
  const publicPackages = usePublicPackages();
  const packagesList = publicPackages.length > 0 ? publicPackages : staticPackagesData;

  const [currentSession, setCurrentSession] = useState(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    nik: "",
    email: "",
    phone: "",
    gender: "Laki-laki",
    birthDate: "1980-01-01",
    province: "Jambi",
    city: "Kota Jambi",
    jemaahCount: "2",
    packageId: packagesList[0]?.id || "umroh-vip",
    departureMonth: "September 2026",
    roomType: "quad",
    notes: "",
    paymentOption: "dp",
    dpCustom: "",
    paymentMethod: "bca",
  });
  const [bookingId, setBookingId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedRek, setCopiedRek] = useState(false);

  // Pre-fill dari URL query parameters & existing session
  useEffect(() => {
    const session = getMemberSession();
    if (session) setCurrentSession(session);

    const nameParam = searchParams.get("name") || session?.name || "";
    const emailParam = searchParams.get("email") || session?.email || "";
    const phoneParam = searchParams.get("phone") || "";
    const pkgParam = searchParams.get("packageId") || searchParams.get("pkg") || "";
    const roomParam = searchParams.get("room") || "";

    setFormData((prev) => ({
      ...prev,
      fullName: nameParam || prev.fullName,
      email: emailParam || prev.email,
      phone: phoneParam || prev.phone,
      packageId: (pkgParam && packagesList.some((p) => p.id === pkgParam)) ? pkgParam : prev.packageId,
      roomType: roomParam || prev.roomType,
    }));
  }, [searchParams, packagesList]);

  const selectedPkg = packagesList.find((p) => p.id === formData.packageId) || packagesList[0] || staticPackagesData[0];
  const pricePerPerson = selectedPkg?.prices?.[formData.roomType] || selectedPkg?.prices?.quad || 38500000;
  const count = parseInt(formData.jemaahCount || "1", 10);
  const totalPrice = pricePerPerson * count;
  const dpPerPersonFixed = 5000000;
  const dpCustomVal = parseInt(formData.dpCustom || "0", 10) || 0;
  const dpPerPerson = formData.paymentOption === "dp"
    ? (dpCustomVal > 0 ? dpCustomVal : dpPerPersonFixed)
    : totalPrice;
  const paidAmount = formData.paymentOption === "dp" ? dpPerPerson * count : totalPrice;

  const formatRupiah = (val) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val || 0);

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
      { value: "Kota Palembang", label: "Kota Palembang" },
      { value: "Lubuklinggau", label: "Lubuklinggau" },
      { value: "Prabumulih", label: "Prabumulih" },
      { value: "Banyuasin", label: "Banyuasin" },
      { value: "Ogan Komering Ulu", label: "Ogan Komering Ulu" },
      { value: "Ogan Ilir", label: "Ogan Ilir" },
      { value: "Lahat", label: "Lahat" },
      { value: "Muara Enim", label: "Muara Enim" },
    ],
    "Riau": [
      { value: "Kota Pekanbaru", label: "Kota Pekanbaru" },
      { value: "Kota Dumai", label: "Kota Dumai" },
      { value: "Kampar", label: "Kampar" },
      { value: "Indragiri Hulu", label: "Indragiri Hulu" },
      { value: "Indragiri Hilir", label: "Indragiri Hilir" },
      { value: "Pelalawan", label: "Pelalawan" },
      { value: "Bengkalis", label: "Bengkalis" },
    ],
    "Sumatera Barat": [
      { value: "Kota Padang", label: "Kota Padang" },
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
      { value: "Kota Batam", label: "Kota Batam" },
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
      { value: "Kota Bandung", label: "Kota Bandung" },
      { value: "Kota Bekasi", label: "Kota Bekasi" },
      { value: "Kota Bogor", label: "Kota Bogor" },
      { value: "Kota Depok", label: "Kota Depok" },
      { value: "Kota Cirebon", label: "Kota Cirebon" },
    ],
    "Lainnya": [{ value: "Kota/Kabupaten Lainnya", label: "Kota/Kabupaten Lainnya" }],
  };

  const currentCityOptions = cityOptionsMap[formData.province] || cityOptionsMap["Jambi"];

  const jemaahCountOptions = [
    { value: "1", label: "1 Orang (Perorangan)" },
    { value: "2", label: "2 Orang (Pasutri / Berpasangan)" },
    { value: "3", label: "3 Orang (Keluarga Kecil)" },
    { value: "4", label: "4 Orang (Sekeluarga Ber-4)" },
    { value: "5", label: "5+ Orang (Rombongan)" },
  ];

  const genderOptions = [
    { value: "Laki-laki", label: "Laki-laki" },
    { value: "Perempuan", label: "Perempuan" },
  ];

  const packageOptions = packagesList.map((pkg) => ({
    value: pkg.id,
    label: `${pkg.title} (${pkg.duration || "12 Hari"}) - Mulai ${formatRupiah(pkg.prices?.quad || 38500000)}`,
  }));

  const roomTypeOptions = [
    { value: "quad", label: "Sekamar Ber-4 (Quad)", desc: "Paling hemat & nyaman berkelompok" },
    { value: "triple", label: "Sekamar Ber-3 (Triple)", desc: "Ideal untuk keluarga 3 orang" },
    { value: "double", label: "Sekamar Ber-2 (Double)", desc: "Privat untuk suami-istri" },
  ];

  const monthOptions = [
    { value: "September 2026", label: "September 2026 (Musim Awal Umroh)" },
    { value: "Oktober 2026", label: "Oktober 2026 (Cuaca Sejuk Madinah)" },
    { value: "November 2026", label: "November 2026 (Musim Liburan Sekolah)" },
    { value: "Desember 2026", label: "Desember 2026 (Akhir Tahun Spesial)" },
    { value: "Ramadhan 2027", label: "Ramadhan 2027 (Pahala Setara Haji)" },
    { value: "Musim Haji 2027", label: "Musim Haji 2027 (Haji Khusus Furoda)" },
  ];

  const paymentMethods = [
    { id: "bca", name: "Bank BCA", norek: "118-092-8888", an: "PT. Light Water Tour Jambi", icon: Building2, tag: "Verifikasi Otomatis" },
    { id: "mandiri", name: "Bank Mandiri", norek: "110-00-19283-888", an: "PT. Light Water Tour Jambi", icon: Building2, tag: "Virtual Account" },
    { id: "bsi", name: "Bank Syariah Indonesia (BSI)", norek: "718-888-0099", an: "PT. Light Water Tour Jambi", icon: Building2, tag: "100% Syariah" },
    { id: "qris", name: "Scan QRIS / Mobile Banking", norek: "ID1020304050607", an: "PT. Light Water Tour", icon: QrCode, tag: "Instant QR" },
  ];

  const selectedPaymentInfo = paymentMethods.find((m) => m.id === formData.paymentMethod) || paymentMethods[0];

  const handleCopyNorek = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedRek(true);
      setTimeout(() => setCopiedRek(false), 2000);
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    const generatedId = `LW-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const jamaahCode = generateJamaahCode();
    setBookingId(generatedId);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      confetti({ particleCount: 140, spread: 90, origin: { y: 0.4 } });
    } catch {}

    const leadRecord = {
      ...formData,
      bookingId: generatedId,
      jamaahCode,
      packageName: selectedPkg.title,
      totalPrice: String(totalPrice),
      paidAmount: String(paidAmount),
      createdAt: new Date().toISOString(),
      status: formData.paymentOption === "full" ? "LUNAS" : "DP_VERIFIED",
    };

    const existingLeads = JSON.parse(localStorage.getItem("lw_leads") || "[]");
    existingLeads.push(leadRecord);
    localStorage.setItem("lw_leads", JSON.stringify(existingLeads));

    // 1. Simpan Akun ke Store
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

    // 2. Simpan Booking ke Store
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

    // 3. Simpan Manifest Awal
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

    // 4. Buat sesi login jamaah
    const sessionObj = {
      email: formData.email,
      name: formData.fullName,
      method: "registration",
      jamaahCode,
      bookingId: generatedId,
    };
    localStorage.setItem("lw_member_auth", JSON.stringify(sessionObj));
    setCurrentSession(sessionObj);
  };

  const handlePrintPDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const invoiceHtml = `
      <!DOCTYPE html><html><head><title>Bukti Registrasi & Kuitansi - PT Light Water Tour Jambi</title><style>
        body{font-family:'Segoe UI',Arial,sans-serif;padding:40px;color:#0f172a;background:#fff;}
        .header{text-align:center;border-bottom:3px double #ea580c;padding-bottom:16px;margin-bottom:24px;}
        .logo-title{font-size:24px;font-weight:800;color:#ea580c;letter-spacing:1px;}
        .sub-title{font-size:11px;color:#d97706;text-transform:uppercase;font-weight:700;margin-top:4px;}
        .receipt-box{border:2px solid #fed7aa;border-radius:16px;padding:24px;margin-bottom:24px;background:#fff7ed;}
        .info-table{width:100%;border-collapse:collapse;margin-top:10px;}
        .info-table td{padding:10px 12px;border-bottom:1px solid #ffedd5;font-size:13px;}
        .info-table td.label{font-weight:600;color:#64748b;width:38%;}
        .info-table td.value{font-weight:700;color:#0f172a;}
        .badge{background:#dcfce7;color:#166534;padding:6px 14px;border-radius:8px;font-weight:bold;font-size:11px;display:inline-block;border:1px solid #86efac;}
        @media print{body{padding:0;}}
      </style></head><body>
        <div class="header"><div class="logo-title">PT. LIGHT WATER TOUR & TRAVEL</div>
        <div class="sub-title">Izin Resmi PPIU Kemenag RI No. 9120202871144 • Akreditasi A • Kota Jambi</div></div>
        <div style="text-align:center;margin-bottom:16px;"><h2 style="margin:0;font-size:18px;color:#9a3412;">BUKTI REGISTRASI & KUITANSI RESMI</h2>
        <p style="font-size:12px;color:#64748b;margin-top:4px;">No. Transaksi: <strong>${bookingId}</strong> | Tanggal: ${new Date().toLocaleDateString("id-ID")}</p></div>
        <div class="receipt-box"><table class="info-table">
          <tr><td class="label">Nama Calon Jemaah</td><td class="value">${formData.fullName}</td></tr>
          <tr><td class="label">NIK (KTP)</td><td class="value">${formData.nik}</td></tr>
          <tr><td class="label">Email</td><td class="value">${formData.email}</td></tr>
          <tr><td class="label">WhatsApp / HP</td><td class="value">${formData.phone}</td></tr>
          <tr><td class="label">Kota Asal / Domisili</td><td class="value">${formData.city}, ${formData.province}</td></tr>
          <tr><td class="label">Paket Ibadah Dipilih</td><td class="value">${selectedPkg.title} (${selectedPkg.duration || "12 Hari"})</td></tr>
          <tr><td class="label">Tipe Kamar Hotel</td><td class="value">Sekamar Ber-${formData.roomType === "quad" ? "4 (Quad)" : formData.roomType === "triple" ? "3 (Triple)" : "2 (Double)"}</td></tr>
          <tr><td class="label">Bulan Keberangkatan</td><td class="value">${formData.departureMonth}</td></tr>
          <tr><td class="label">Jumlah Jemaah</td><td class="value">${formData.jemaahCount} Orang</td></tr>
          <tr><td class="label">Metode Pembayaran</td><td class="value">${selectedPaymentInfo.name} (${selectedPaymentInfo.norek})</td></tr>
          <tr><td class="label">Nominal Terbayar (${formData.paymentOption === "dp" ? "DP Uang Muka" : "Pelunasan 100%"})</td><td class="value" style="font-size:16px;color:#ea580c;font-family:monospace;">${formatRupiah(paidAmount)}</td></tr>
          <tr><td class="label">Status Verifikasi</td><td class="value"><span class="badge">TERKUNCI & TERDAFTAR RESMI</span></td></tr>
        </table></div>
        <script>window.onload=function(){window.print();};</script>
      </body></html>`;
    printWindow.document.write(invoiceHtml);
    printWindow.document.close();
  };

  const handleShareReceipt = () => {
    const message = `*BUKTI PENDAFTARAN & KUITANSI RESMI LIGHT WATER TOUR*\n\nNo. Transaksi: ${bookingId}\nNama Jemaah: ${formData.fullName}\nNIK: ${formData.nik}\nWhatsApp: ${formData.phone}\nKota Asal: ${formData.city}\nPaket: ${selectedPkg.title} (${formData.departureMonth})\nMetode Bayar: ${selectedPaymentInfo.name}\nTotal Bayar: ${formatRupiah(paidAmount)} (${formData.paymentOption === "dp" ? "DP Uang Muka Seat" : "Pelunasan 100%"})\n\n_Terverifikasi Izin Resmi PPIU Kemenag RI No. 9120202871144_`;
    if (navigator.share) {
      navigator.share({ title: "Bukti Pendaftaran Light Water Tour", text: message }).catch(() => {});
    } else {
      window.open(`https://wa.me/6281377817623?text=${encodeURIComponent(message)}`, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-slate-800 selection:bg-orange-500 selection:text-white relative overflow-x-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-400/15 to-amber-300/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[30rem] h-[30rem] bg-gradient-to-bl from-amber-400/15 to-orange-300/10 rounded-full blur-3xl pointer-events-none" />

      {/* ── TOP NAVBAR HEADER ── */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] border-b border-orange-400/30 backdrop-blur-xl shadow-lg px-4 sm:px-6 lg:px-8 py-2.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative shrink-0">
              <img
                src={companyInfo.logoUrl || "/logo-transparent.png"}
                alt={companyInfo.brandName || "Light Water Tour"}
                className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)_drop-shadow(0_2px_4px_rgba(0,0,0,0.2))]"
              />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-black text-sm sm:text-base text-white tracking-tight drop-shadow-xs">
                  {companyInfo.brandName || "Light Water Tour"}
                </span>
                <span className="text-[9px] font-extrabold uppercase bg-amber-300 text-orange-950 px-1.5 py-0.2 rounded font-mono shadow-2xs">
                  PPIU RESMI
                </span>
              </div>
              <span className="text-[10px] text-orange-100 font-medium block">
                Izin Kemenag RI No. 9120202871144 • Akreditasi A
              </span>
            </div>
          </Link>

          {/* Right Navigation Controls */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <a
              href="https://wa.me/6281377817623?text=Halo%20Admin%20Light%20Water,%20saya%20butuh%20bantuan%20pendaftaran%20online"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/25 transition-all shadow-2xs cursor-pointer"
            >
              <FaWhatsapp className="w-3.5 h-3.5 text-amber-200" />
              <span>Bantuan CS WhatsApp</span>
            </a>

            <Link
              href="/"
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/25 transition-all flex items-center gap-1 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Beranda</span>
            </Link>

            {currentSession ? (
              <Link
                href="/member"
                className="flex items-center gap-2 bg-white/95 text-orange-950 px-3 py-1.5 rounded-xl shadow-md border border-amber-300/80 hover:bg-orange-50 transition-all"
                title="Akses Portal Jamaah"
              >
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white font-black text-xs flex items-center justify-center shadow-2xs shrink-0">
                  {currentSession.name ? currentSession.name.charAt(0) : "J"}
                </div>
                <div className="text-left hidden sm:block">
                  <span className="font-extrabold text-[11px] block truncate max-w-28 text-orange-950">{currentSession.name}</span>
                  <span className="text-[9px] text-emerald-700 font-bold block">✓ Portal Member</span>
                </div>
              </Link>
            ) : (
              <Link
                href="/member/login"
                className="px-3.5 py-1.5 rounded-xl bg-white text-orange-900 font-bold text-xs shadow-md border border-amber-200 hover:bg-orange-50 transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5 text-orange-600" />
                <span>Login Member</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ── MAIN WORKSPACE CONTENT ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* Page Banner */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100/90 text-orange-950 text-[11px] font-black border border-orange-300 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
            <span className="uppercase tracking-wider">FORMULIR PENDAFTARAN & KUNCI SEAT ONLINE RESMI</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-black text-orange-950 tracking-tight">
            Pendaftaran Umroh & Haji Khusus Light Water
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Lengkapi data jemaah untuk mengunci kuota seat penerbangan direct & hotel bintang 5 secara realtime. Terintegrasi langsung dengan database Kemenag RI.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-2 text-[11px] font-bold text-slate-700">
            <span className="px-3 py-1 bg-white/80 rounded-full border border-orange-200 shadow-2xs flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Hotel Bintang 5 Pelataran Haram
            </span>
            <span className="px-3 py-1 bg-white/80 rounded-full border border-orange-200 shadow-2xs flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-orange-600" /> Penerbangan Direct Saudia / Garuda
            </span>
            <span className="px-3 py-1 bg-white/80 rounded-full border border-orange-200 shadow-2xs flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Pasti Berangkat Bergaransi
            </span>
          </div>
        </div>

        {/* ── 3-STEP PROGRESS BAR ── */}
        {!submitted && (
          <div className="max-w-3xl mx-auto mb-8">
            <div className="liquid-glass-card rounded-3xl p-4 sm:p-5 border border-orange-300/80 shadow-lg">
              <div className="flex items-center justify-between relative">
                {[
                  { id: 1, label: "Data Diri & Identitas", desc: "NIK & Kontak Jemaah" },
                  { id: 2, label: "Pilihan Paket & Kamar", desc: "Paket & Tipe Hotel" },
                  { id: 3, label: "Pembayaran & Seat", desc: "Kunci Seat & Kuitansi" },
                ].map((item) => {
                  const isCurrent = step === item.id;
                  const isCompleted = step > item.id;
                  return (
                    <div key={item.id} className="flex-1 flex flex-col items-center text-center relative z-10">
                      <div className="flex items-center justify-center mb-2">
                        <div className="relative">
                          <div
                            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center font-serif font-black text-xs sm:text-sm transition-all shadow-md ${
                              isCurrent
                                ? "bg-gradient-to-tr from-orange-500 to-amber-500 text-white ring-4 ring-orange-200 scale-110"
                                : isCompleted
                                ? "bg-emerald-600 text-white"
                                : "bg-white text-slate-400 border border-orange-200"
                            }`}
                          >
                            {isCompleted ? <Check className="w-4 h-4 text-white stroke-[3]" /> : item.id}
                          </div>
                        </div>
                      </div>
                      <span className={`text-[11px] font-extrabold block truncate w-full ${isCurrent ? "text-orange-950" : isCompleted ? "text-emerald-700" : "text-slate-500"}`}>
                        {item.label}
                      </span>
                      <span className="text-[9px] text-slate-500 font-medium hidden sm:block">
                        {item.desc}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP FORMS ── */}
        {!submitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Inputs (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-xl">
                <form onSubmit={step === 3 ? handleSubmitPayment : handleNext} className="space-y-5">
                  
                  {/* STEP 1: DATA DIRI */}
                  {step === 1 && (
                    <div className="space-y-4 animate-in fade-in duration-300">
                      <div className="border-b border-orange-200/80 pb-3">
                        <h3 className="font-serif font-black text-base text-orange-950 flex items-center gap-2">
                          <User className="w-4 h-4 text-orange-600" />
                          <span>Langkah 1: Data Identitas Calon Jemaah</span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">Pastikan nama lengkap dan NIK sesuai e-KTP resmi.</p>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">Nama Lengkap Sesuai e-KTP *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Hj. Siti Rahmawati / H. Ahmad Fauzi"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 font-medium shadow-inner"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">NIK (16 Digit e-KTP) *</label>
                          <input
                            type="text"
                            required
                            maxLength={16}
                            placeholder="1502010101800001"
                            value={formData.nik}
                            onChange={(e) => setFormData({ ...formData, nik: e.target.value.replace(/\D/g, "") })}
                            className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 font-mono font-medium shadow-inner"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Jenis Kelamin *</label>
                          <CustomSelect
                            value={formData.gender}
                            onChange={(val) => setFormData({ ...formData, gender: val })}
                            options={genderOptions}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Email Aktif *</label>
                          <input
                            type="email"
                            required
                            placeholder="nama@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 font-medium shadow-inner"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Nomor WhatsApp Aktif *</label>
                          <input
                            type="tel"
                            required
                            placeholder="081377817623"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full text-xs sm:text-sm bg-orange-50/60 text-slate-900 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 font-mono font-medium shadow-inner"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Provinsi Asal *</label>
                          <CustomSelect
                            value={formData.province}
                            onChange={(val) => setFormData({ ...formData, province: val, city: cityOptionsMap[val]?.[0]?.value || "Kota Jambi" })}
                            options={provinceOptions}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Kota / Kabupaten *</label>
                          <CustomSelect
                            value={formData.city}
                            onChange={(val) => setFormData({ ...formData, city: val })}
                            options={currentCityOptions}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: PILIHAN PAKET */}
                  {step === 2 && (
                    <div className="space-y-4 animate-in fade-in duration-300">
                      <div className="border-b border-orange-200/80 pb-3">
                        <h3 className="font-serif font-black text-base text-orange-950 flex items-center gap-2">
                          <Plane className="w-4 h-4 text-orange-600" />
                          <span>Langkah 2: Paket Ibadah & Tipe Kamar Hotel</span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">Pilih paket umroh/haji dan konfigurasi kamar hotel di Tanah Suci.</p>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">Pilih Paket Haji / Umroh *</label>
                        <CustomSelect
                          value={formData.packageId}
                          onChange={(val) => setFormData({ ...formData, packageId: val })}
                          options={packageOptions}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Target Bulan Keberangkatan *</label>
                          <CustomSelect
                            value={formData.departureMonth}
                            onChange={(val) => setFormData({ ...formData, departureMonth: val })}
                            options={monthOptions}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">Jumlah Jemaah Berangkat *</label>
                          <CustomSelect
                            value={formData.jemaahCount}
                            onChange={(val) => setFormData({ ...formData, jemaahCount: val })}
                            options={jemaahCountOptions}
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <label className="text-xs font-bold text-slate-800 block">Pilihan Tipe Kamar Hotel Makkah & Madinah *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {roomTypeOptions.map((rt) => (
                            <button
                              key={rt.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, roomType: rt.value })}
                              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                                formData.roomType === rt.value
                                  ? "bg-orange-100 border-orange-500 shadow-md ring-2 ring-orange-400/30"
                                  : "bg-orange-50/50 border-orange-200/80 hover:bg-orange-100/50"
                              }`}
                            >
                              <span className="font-extrabold text-xs text-orange-950 block">{rt.label}</span>
                              <span className="text-[10px] text-slate-600 font-medium block mt-1 leading-snug">{rt.desc}</span>
                              <span className="text-xs font-mono font-black text-orange-700 block mt-2">
                                {formatRupiah(selectedPkg?.prices?.[rt.value] || selectedPkg?.prices?.quad || 38500000)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1 pt-1">
                        <label className="text-xs font-bold text-slate-800">Catatan Khusus (Kursi Roda / Menu Khusus / dsb.)</label>
                        <textarea
                          rows={2}
                          placeholder="Contoh: Membutuhkan pendampingan kursi roda saat Thawaf."
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full text-xs bg-orange-50/60 text-slate-900 rounded-xl px-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-medium"
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 3: PEMBAYARAN & KUNCI SEAT */}
                  {step === 3 && (
                    <div className="space-y-4 animate-in fade-in duration-300">
                      <div className="border-b border-orange-200/80 pb-3">
                        <h3 className="font-serif font-black text-base text-orange-950 flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-orange-600" />
                          <span>Langkah 3: Opsi Pembayaran & Kunci Seat</span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">Pilih skema DP pengunci seat atau pelunasan langsung.</p>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-800 block">Skema Pembayaran *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentOption: "dp" })}
                            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                              formData.paymentOption === "dp"
                                ? "bg-orange-100 border-orange-500 shadow-md ring-2 ring-orange-400/30"
                                : "bg-orange-50/50 border-orange-200/80"
                            }`}
                          >
                            <span className="font-black text-xs text-orange-950 block">DP Rp 5 Jt / Jemaah</span>
                            <span className="text-[10px] text-slate-600 font-medium block mt-0.5">Kunci seat tiket & hotel sekarang, pelunasan s/d H-30</span>
                            <span className="text-sm font-mono font-black text-orange-700 block mt-2">
                              Total: {formatRupiah(dpPerPerson * count)}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, paymentOption: "full" })}
                            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                              formData.paymentOption === "full"
                                ? "bg-orange-100 border-orange-500 shadow-md ring-2 ring-orange-400/30"
                                : "bg-orange-50/50 border-orange-200/80"
                            }`}
                          >
                            <span className="font-black text-xs text-orange-950 block">Pelunasan 100% (All-In)</span>
                            <span className="text-[10px] text-slate-600 font-medium block mt-0.5">Langsung lunas tanpa cicilan tambahan</span>
                            <span className="text-sm font-mono font-black text-emerald-700 block mt-2">
                              Total: {formatRupiah(totalPrice)}
                            </span>
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <label className="text-xs font-bold text-slate-800 block">Pilihan Bank & Metode Transfer *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {paymentMethods.map((pm) => {
                            const Icon = pm.icon;
                            return (
                              <button
                                key={pm.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                                  formData.paymentMethod === pm.id
                                    ? "bg-orange-100 border-orange-500 shadow-sm ring-2 ring-orange-400/30"
                                    : "bg-orange-50/50 border-orange-200/80"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-xl bg-orange-200/80 flex items-center justify-center text-orange-800">
                                    <Icon className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <span className="font-extrabold text-xs text-slate-900 block">{pm.name}</span>
                                    <span className="text-[10px] font-mono text-slate-500 block">{pm.norek}</span>
                                  </div>
                                </div>
                                <span className="text-[9px] font-bold text-orange-800 bg-white px-2 py-0.5 rounded-full border border-orange-200">
                                  {pm.tag}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Rekening Card Box */}
                      <div className="p-4.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg border border-slate-700 space-y-3 mt-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 block">REKENING RESMI PPIU KEMENAG</span>
                            <h4 className="font-extrabold text-sm text-white">PT. Light Water Tour & Travel</h4>
                          </div>
                          <span className="text-[10px] font-mono bg-amber-400/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-400/30 font-bold">
                            Akreditasi A
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-700">
                          <div>
                            <span className="text-xs text-slate-400 block font-medium">{selectedPaymentInfo.name}</span>
                            <span className="text-lg sm:text-xl font-mono font-black text-white tracking-wider block mt-0.5">
                              {selectedPaymentInfo.norek}
                            </span>
                            <span className="text-xs text-slate-300 block font-semibold mt-0.5">
                              a.n. <strong className="text-white">{selectedPaymentInfo.an}</strong>
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyNorek(selectedPaymentInfo.norek)}
                            className="px-4 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-papaya transition-all cursor-pointer shrink-0 border border-orange-400"
                          >
                            {copiedRek ? <CheckCheck className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4 text-white" />}
                            <span>{copiedRek ? "Tersalin ✓" : "Salin No. Rekening"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── ACTION NAVIGATION BUTTONS ── */}
                  <div className="pt-5 border-t border-orange-200/80 flex items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-5 py-3 border border-orange-300 text-slate-700 hover:bg-orange-100 font-extrabold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-2xs"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Kembali</span>
                      </button>
                    ) : <div />}

                    <button
                      type="submit"
                      className="px-7 sm:px-9 py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-black text-xs sm:text-sm rounded-xl shadow-papaya hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-orange-400 transition-all"
                    >
                      <span>
                        {step === 3 ? `Konfirmasi & Kunci Seat (${formatRupiah(paidAmount)})` : "Lanjut Langkah Berikutnya"}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* ── RIGHT COLUMN (5 COLS): STICKY LIVE SUMMARY ── */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
              <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                      <FileText className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif font-black text-sm text-orange-950">Ringkasan Pemesanan</h3>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-2xs">
                    Live Calculation
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200/80 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-orange-900 block">
                    Paket Terpilih
                  </span>
                  <h4 className="text-sm font-serif font-black text-slate-900">
                    {selectedPkg.title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-600 pt-1">
                    <span className="px-2 py-0.5 bg-white rounded-md border border-orange-200 inline-flex items-center gap-1">
                      <CalendarDays className="w-3.5 h-3.5 text-orange-500" /> {selectedPkg.duration || "12 Hari"}
                    </span>
                    <span className="px-2 py-0.5 bg-white rounded-md border border-orange-200 inline-flex items-center gap-1">
                      <Hotel className="w-3.5 h-3.5 text-orange-500" /> {selectedPkg.hotelMakkah ? selectedPkg.hotelMakkah.split(" ")[0] : "Hotel 5★"}
                    </span>
                    <span className="px-2 py-0.5 bg-white rounded-md border border-orange-200 inline-flex items-center gap-1">
                      <Plane className="w-3.5 h-3.5 text-orange-500" /> {selectedPkg.airline ? selectedPkg.airline.split(" ")[0] : "Saudia"} Direct
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-semibold text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Keberangkatan:</span>
                    <span className="font-bold text-slate-900">{formData.departureMonth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Tipe Kamar Hotel:</span>
                    <span className="font-bold text-slate-900">
                      Sekamar Ber-{formData.roomType === "quad" ? "4 (Quad)" : formData.roomType === "triple" ? "3 (Triple)" : "2 (Double)"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Jumlah Jemaah:</span>
                    <span className="font-bold text-slate-900">{count} Orang Jemaah</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Harga per Jemaah:</span>
                    <span className="font-mono font-bold text-slate-900">{formatRupiah(pricePerPerson)}</span>
                  </div>

                  <div className="border-t border-orange-200/80 pt-2 flex justify-between items-center text-sm">
                    <span className="font-black text-slate-900">Total Biaya Paket:</span>
                    <span className="font-serif font-black text-slate-950">{formatRupiah(totalPrice)}</span>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 rounded-2xl border border-orange-300 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-black text-orange-950 block">
                        Yang Dibayarkan ({formData.paymentOption === "dp" ? "DP Uang Muka" : "Lunas 100%"}):
                      </span>
                      <span className="text-base font-serif font-black text-orange-600 font-mono">
                        {formatRupiah(paidAmount)}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                      Seat Terkunci
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] font-semibold text-slate-600 pt-2 border-t border-orange-200/80">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Garansi 100% Berangkat Tanpa Transit Berbelit</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>Free 3x Bimbingan Manasik Intensif & Muthawwif</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>Perlengkapan Koper Fiber & Batik Eksklusif Lengkap</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ===== SUCCESS CONFIRMATION & RECEIPT ===== */
          <div className="max-w-2xl mx-auto space-y-6 animate-in zoom-in-95 duration-500">
            <div className="liquid-glass-card rounded-3xl p-8 border border-orange-300 shadow-2xl text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center mx-auto shadow-xl ring-8 ring-emerald-100">
                <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-100/90 px-3.5 py-1 rounded-full border border-emerald-300 shadow-2xs">
                  Transaksi & Pendaftaran Berhasil
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-orange-950 pt-2">
                  Alhamdulillah! Kuota Seat Anda Telah Terkunci
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
                  Pemesanan atas nama <strong className="text-slate-900">{formData.fullName}</strong> telah berhasil didaftarkan ke sistem PT Light Water Tour Jambi.
                </p>
              </div>

              <div className="bg-orange-50/80 p-5 rounded-2xl border border-orange-200 text-left text-xs space-y-2.5 font-medium shadow-inner">
                <div className="flex justify-between items-center border-b border-orange-200 pb-2">
                  <span className="text-slate-500 font-bold">Nomor Booking / Ref:</span>
                  <span className="font-mono font-black text-orange-700 text-sm">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Calon Jemaah:</span>
                  <span className="font-bold text-slate-900">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Paket Ibadah:</span>
                  <span className="font-bold text-slate-900">{selectedPkg.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Bulan Keberangkatan:</span>
                  <span className="font-bold text-slate-900">{formData.departureMonth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Metode Pembayaran:</span>
                  <span className="font-bold text-slate-900">{selectedPaymentInfo.name}</span>
                </div>
                <div className="flex justify-between border-t border-orange-200 pt-2.5 text-sm">
                  <span className="font-black text-slate-900">Total Nominal Terbayar:</span>
                  <span className="font-serif font-black text-orange-700 font-mono text-base">
                    {formatRupiah(paidAmount)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handlePrintPDF}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya flex items-center justify-center gap-2 cursor-pointer border border-orange-400 hover:scale-105 transition-all"
                >
                  <Printer className="w-4 h-4 text-white" />
                  <span>Cetak / Simpan PDF Kuitansi</span>
                </button>

                <button
                  onClick={handleShareReceipt}
                  className="w-full py-3.5 bg-orange-950 hover:bg-orange-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-105 transition-all border border-orange-900"
                >
                  <Share2 className="w-4 h-4 text-amber-300" />
                  <span>Kirim Bukti via WhatsApp</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => router.push("/member")}
                  className="inline-flex items-center gap-2 text-xs font-black text-white bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:to-amber-600 px-6 py-3 rounded-xl border border-orange-400 shadow-papaya transition-all cursor-pointer hover:scale-105"
                >
                  <span>Buka Portal Member & Kartu Digital Saya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function DaftarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center text-orange-600 font-bold text-xs">Menyiapkan Form Pendaftaran…</div>}>
      <DaftarFormInner />
    </Suspense>
  );
}
