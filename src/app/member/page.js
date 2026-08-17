"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, Inbox, Plane, FileText, Package, CreditCard, MessageSquare,
  User, Bell, PanelLeftClose, PanelLeftOpen, Search, LogOut, Settings,
  ShieldCheck, CheckCircle2, Clock, AlertTriangle, ArrowRight, Wallet, MapPin,
  Calendar, Users, Sparkles, ChevronRight, Send, Upload, Download, Phone, IdCard, Ticket,
  CheckCheck, Eye, X, Copy, ExternalLink, Activity, Hotel, Check, Info,
  QrCode, Star, HelpCircle,
} from "lucide-react";
import {
  memberProfile as staticMemberProfile,
  activeBooking as staticActiveBooking,
  memberManifest as staticMemberManifest,
  memberDocuments as staticMemberDocuments,
  memberEquipment as staticMemberEquipment,
  memberPayments as staticMemberPayments,
  memberNotifications as staticMemberNotifications,
  memberActivity as staticMemberActivity,
} from "@/data/memberData";
import {
  useDocuments,
  useThreads,
  usePaymentsOps,
  useManasik,
  useBookings,
  useAccounts,
  useManifests,
  useNotifications,
  useOpsSlice,
} from "@/lib/jamaahStore";
import MemberDigitalCard from "@/components/MemberDigitalCard";

// ============================================================================
// DASBOR PORTAL MANDIRI JAMAAH (/member)

// ----------------------------------------------------------------------------
// Portal terintegrasi untuk jemaah:
//   - Ringkasan Status Keberangkatan & Countdown Hari
//   - Alokasi Kursi Pesawat, Hotel Makkah/Madinah & Grup Bus
//   - Upload & Verifikasi 7 Dokumen Wajib Kemenag
//   - Checklist Serah Terima Perlengkapan Ibadah (Koper, Kain Ihram, dll)
//   - Riwayat Pembayaran & Virtual Account
//   - Chat Konsultasi Langsung dengan Customer Service
//   - Kartu Identitas Digital Jamaah (ID Card)
// ============================================================================

// ----------------------------------------------------------------------------
// STATUS HELPERS & FORMATTERS
// ----------------------------------------------------------------------------

const statusBadge = (status) => {
  const map = {
    DP_VERIFIED: { label: "DP Lunas", cls: "bg-emerald-100/90 text-emerald-800 border-emerald-300 shadow-2xs" },
    LUNAS: { label: "Lunas 100%", cls: "bg-emerald-100/90 text-emerald-800 border-emerald-300 shadow-2xs" },
    PENDING: { label: "Menunggu", cls: "bg-amber-100/90 text-amber-800 border-amber-300 shadow-2xs" },
    VERIFIED: { label: "Terverifikasi", cls: "bg-emerald-100/90 text-emerald-800 border-emerald-300 shadow-2xs" },
    RECEIVED: { label: "Diterima", cls: "bg-emerald-100/90 text-emerald-800 border-emerald-300 shadow-2xs" },
    NOT_YET: { label: "Menunggu Manasik", cls: "bg-orange-100/90 text-orange-800 border-orange-300 shadow-2xs" },
    EMPTY: { label: "Belum Diunggah", cls: "bg-slate-100 text-slate-600 border-slate-300 shadow-2xs" },
    REJECTED: { label: "Perlu Revisi", cls: "bg-red-100 text-red-800 border-red-300 shadow-2xs" },
  };
  const s = map[status] || { label: status, cls: "bg-slate-100 text-slate-700 border-slate-300" };
  return (
    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1 ${s.cls}`}>
      {status === "VERIFIED" || status === "RECEIVED" || status === "DP_VERIFIED" || status === "LUNAS" ? (
        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
      ) : null}
      {s.label}
    </span>
  );
};

const formatRupiah = (val) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val || 0);

export default function MemberPortalPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState(false);
  const [highlightedNotifId, setHighlightedNotifId] = useState(null);
  const notifRef = useRef(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [copiedVa, setCopiedVa] = useState("");
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("lw_member_auth");
    if (saved) {
      setIsAuth(true);
      setUser(JSON.parse(saved));
    }
    setReady(true);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setIsNotifDropdownOpen(false);
      }
    }
    if (isNotifDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isNotifDropdownOpen]);

  const memberCode = user?.jamaahCode || staticMemberProfile.code;

  // --------------------------------------------------------------------------
  // REACTIVE HOOKS DARI JAMAAH STORE
  // --------------------------------------------------------------------------
  const { items: accounts } = useAccounts();
  const { items: bookingList } = useBookings(memberCode);
  const { items: manifestList, saveManifest } = useManifests(memberCode);
  const { items: docItems, review: reviewDoc, upload: uploadDoc } = useDocuments(memberCode);
  const { items: memberThreads, sendMessage: sendThreadMsg, markRead: markThreadRead } = useThreads(memberCode);
  const { items: manasikList } = useManasik();
  const { items: paymentsOps, add: addPaymentOps } = usePaymentsOps(memberCode);
  const { items: notifList, markAllRead, remove: removeNotif } = useNotifications(memberCode);
  const equipmentOps = useOpsSlice("equipmentChecklist") || [];

  // Resolusi Profil Dinamis Berdasarkan Akun Aktif
  const profile = useMemo(() => {
    const acc = (accounts || []).find((a) => a.code === memberCode || (user?.email && a.email?.toLowerCase() === user?.email?.toLowerCase()));
    return {
      fullName: user?.name || acc?.fullName || staticMemberProfile.fullName,
      email: user?.email || acc?.email || staticMemberProfile.email,
      phone: acc?.phone || staticMemberProfile.phone,
      address: acc?.address || staticMemberProfile.address,
      ktp: acc?.nik || staticMemberProfile.ktp,
      nik: acc?.nik || staticMemberProfile.ktp,
      gender: acc?.gender || staticMemberProfile.gender,
      birthDate: acc?.birthDate || staticMemberProfile.birthDate,
      joinedAt: acc?.joinedAt || staticMemberProfile.joinedAt,
      code: memberCode,
    };
  }, [accounts, memberCode, user]);

  // Resolusi Booking Dinamis Berdasarkan Akun Aktif
  const booking = useMemo(() => {
    const matched = (bookingList || []).find((b) => b.id === user?.bookingId || b.jamaahCode === memberCode) || bookingList?.[0];
    if (matched) return matched;

    const acc = (accounts || []).find((a) => a.code === memberCode);
    return {
      ...staticActiveBooking,
      id: user?.bookingId || acc?.bookingId || staticActiveBooking.bookingId,
      bookingId: user?.bookingId || acc?.bookingId || staticActiveBooking.bookingId,
      packageName: acc?.packageName || staticActiveBooking.packageName,
      jamaahName: profile.fullName,
      jamaahCode: memberCode,
      totalPrice: staticActiveBooking.totalPrice,
      paidAmount: staticActiveBooking.paidAmount,
    };
  }, [bookingList, accounts, memberCode, user, profile]);

  // Resolusi Manifest Dinamis
  const activeManifest = useMemo(() => {
    const m = (manifestList || []).find((item) => item.jamaahCode === memberCode);
    if (m) return m;
    return {
      ...staticMemberManifest,
      fullName: profile.fullName,
      nik: profile.ktp,
      jamaahCode: memberCode,
      bookingId: booking.id || booking.bookingId,
    };
  }, [manifestList, memberCode, profile, booking]);

  const [manifestState, setManifestState] = useState(activeManifest);
  useEffect(() => {
    setManifestState(activeManifest);
  }, [activeManifest]);

  const documents = docItems;
  const activeThread = memberThreads[0];
  const messages = activeThread?.messages || [];

  const totalPriceVal = parseInt(booking.totalPrice) || 90000000;
  const paidAmountVal = parseInt(booking.paidAmount) || 0;
  const paidPercent = Math.min(100, Math.round((paidAmountVal / (totalPriceVal || 1)) * 100));

  const logout = () => {
    localStorage.removeItem("lw_member_auth");
    router.push("/member/login");
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedVa(key);
    setTimeout(() => setCopiedVa(""), 2000);
  };

  // ---------- AUTH GATE ----------
  if (!ready) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#FFF7ED]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-lg animate-bounce">
            <Plane className="w-6 h-6" />
          </div>
          <span className="text-xs font-extrabold text-orange-950 tracking-wider uppercase">Memuat Portal Jamaah…</span>
        </div>
      </div>
    );
  }
  if (!isAuth) {
    router.push("/member/login");
    return null;
  }

  // ---------- SIDEBAR MENU (Professional Order & Refined Labels) ----------
  const menuGroups = [
    {
      label: "AKUN & LAYANAN",
      items: [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        { id: "profil", label: "Profil", icon: User },
        { id: "diskusi", label: "Konsultasi", icon: MessageSquare, count: activeThread?.unreadByMember || 0 },
        { id: "notifikasi", label: "Pemberitahuan", icon: Bell, count: notifList.filter((n) => n.unread).length },
      ],
    },
    {
      label: "OPERASIONAL KEBERANGKATAN",
      items: [
        { id: "paket", label: "Paket & Penerbangan", icon: Inbox },
        { id: "manifest", label: "Manifest Paspor", icon: Plane },
        { id: "dokumen", label: "Dokumen", icon: FileText, count: documents.filter((d) => d.status === "VERIFIED").length + "/" + documents.length },
        { id: "perlengkapan", label: "Koper & Seragam", icon: Package },
        { id: "manasik", label: "Jadwal", icon: Calendar, count: manasikList.length },
      ],
    },
    {
      label: "KEUANGAN & SISTEM",
      items: [
        { id: "pembayaran", label: "Virtual Account & Tagihan", icon: CreditCard },
        { id: "pengaturan", label: "Pengaturan", icon: Settings },
      ],
    },
  ];

  // Helper for menu item active vs inactive styling (Identical to /admin)
  const getMenuItemClass = (tabId) => {
    const isActive = activeTab === tabId;
    return `w-full ${collapsed ? "px-2 justify-center" : "px-3 justify-between"} py-2 rounded-xl text-[11px] flex items-center transition-all cursor-pointer group ${
      isActive
        ? "bg-white/20 backdrop-blur-md text-white font-bold shadow-md border border-white/40"
        : "hover:bg-white/15 text-white/90 hover:text-amber-200 font-medium"
    }`;
  };

  const getMenuIconClass = (tabId) => {
    const isActive = activeTab === tabId;
    return `w-3.5 h-3.5 shrink-0 transition-colors ${
      isActive ? "text-white stroke-[2.2] drop-shadow-xs" : "text-amber-200/90 group-hover:text-amber-100"
    }`;
  };

  const tabTitles = {
    overview: "Overview",
    profil: "Profil",
    diskusi: "Konsultasi",
    notifikasi: "Pemberitahuan",
    paket: "Paket & Penerbangan",
    manifest: "Manifest Paspor",
    dokumen: "Dokumen",
    perlengkapan: "Koper & Seragam",
    manasik: "Jadwal",
    pembayaran: "Virtual Account & Tagihan",
    pengaturan: "Pengaturan",
  };

  return (
    <div className="h-screen bg-[#FFF7ED] text-slate-800 flex font-sans text-xs selection:bg-orange-500 selection:text-white overflow-hidden">
      {/* ── SIDEBAR (Identical to /admin with Rich Papaya Gradient) ── */}
      <aside
        className={`${collapsed ? "w-16" : "w-60"} bg-gradient-to-b from-[#EA580C] via-[#F97316] to-[#C2410C] border-r border-orange-400/30 flex flex-col shrink-0 select-none h-full shadow-2xl text-white transition-all duration-300 relative`}
      >
        {/* Sidebar Header - Exactly h-14 to match Topbar */}
        <div className={`h-14 px-3 flex items-center ${collapsed ? "justify-center" : "justify-between"} border-b border-orange-400/30 shrink-0 bg-[#C2410C]/90`}>
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2 overflow-hidden group">
              <img
                src="/logo-transparent.png"
                alt="Light Water"
                className="h-7 w-auto object-contain shrink-0 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-xs text-white truncate tracking-tight">
                  Light Water Tour
                </span>
                <span className="text-[9px] text-amber-200 font-bold uppercase tracking-wider block">
                  Portal Jamaah
                </span>
              </div>
            </Link>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded-lg hover:bg-white/20 text-amber-200 hover:text-white transition-colors cursor-pointer flex items-center justify-center shrink-0"
            title={collapsed ? "Tampilkan Sidebar" : "Sembunyikan Sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4 text-amber-200" /> : <PanelLeftClose className="w-4 h-4 text-amber-200" />}
          </button>
        </div>

        {/* User Quick Identity Pill */}
        {!collapsed ? (
          <div className="mx-3 my-2.5 p-2 rounded-xl bg-black/15 border border-white/20 flex items-center gap-2.5 shadow-inner">
            <div className="w-8 h-8 rounded-lg bg-white text-orange-950 font-serif font-black text-xs flex items-center justify-center shadow-md shrink-0">
              {profile.fullName ? profile.fullName.charAt(0) : "H"}
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-bold text-xs text-white block truncate">{profile.fullName}</span>
              <span className="text-[9px] font-mono text-amber-200 block">{profile.code}</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center my-2.5">
            <div
              className="w-8 h-8 rounded-lg bg-white text-orange-950 font-black text-xs flex items-center justify-center shadow-md border border-white/30"
              title={`${profile.fullName} (${profile.code})`}
            >
              {profile.fullName ? profile.fullName.charAt(0) : "H"}
            </div>
          </div>
        )}

        {/* Scrollable menu area — NO SCROLLBAR */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4 no-scrollbar">
          {menuGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              {!collapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  {group.label}
                </div>
              )}
              {group.items.map((it) => {
                const Icon = it.icon;
                const active = activeTab === it.id;
                return (
                  <button
                    key={it.id}
                    onClick={() => setActiveTab(it.id)}
                    className={getMenuItemClass(it.id)}
                    title={it.label}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className={getMenuIconClass(it.id)} />
                      {!collapsed && <span className="truncate whitespace-nowrap">{it.label}</span>}
                    </div>
                    {!collapsed && it.count !== undefined && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold shrink-0 ${
                        active ? "bg-amber-300 text-slate-950" : "bg-black/20 text-amber-200 border border-amber-200/30"
                      }`}>
                        {it.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Logout Button */}
        <div className="p-2.5 border-t border-orange-400/30 shrink-0 bg-[#C2410C]/90">
          <button
            onClick={logout}
            className={`w-full flex items-center ${collapsed ? "justify-center" : "gap-2"} p-2 rounded-xl text-xs font-bold text-amber-100 hover:bg-white/20 hover:text-white transition-colors cursor-pointer`}
            title="Keluar Akun"
          >
            <LogOut className="w-4 h-4 text-amber-200 shrink-0" />
            {!collapsed && <span>Keluar Akun</span>}
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT AREA (Scrollable, Clean & Fluid) ── */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto custom-scrollbar">
        
        {/* Topbar Header (Exactly h-14 matching Sidebar Header Height, Dynamic Title) */}
        <header className="h-14 bg-white/90 backdrop-blur-xl border-b border-orange-200/80 sticky top-0 z-20 px-4 sm:px-6 flex items-center justify-between shadow-xs shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <h1 className="font-serif font-black text-base sm:text-lg text-orange-950 tracking-tight">
                {tabTitles[activeTab] || "Portal Layanan Jamaah"}
              </h1>
              <span className="text-[10px] font-mono font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                ONLINE
              </span>
            </div>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <p className="text-xs text-slate-500 font-medium hidden md:block">
              Booking ID: <strong className="text-orange-600 font-mono">{booking.id || booking.bookingId}</strong> • Kloter {booking.departureDate}
            </p>
          </div>

          {/* Topbar Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              href="/"
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100/90 text-orange-950 text-xs font-bold border border-orange-300 hover:bg-orange-200 transition-all shadow-2xs"
            >
              <span>Lihat Website Utama</span>
              <ExternalLink className="w-3.5 h-3.5 text-orange-600" />
            </Link>

            {/* Notification Bell Dropdown Popover */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotifDropdownOpen(!isNotifDropdownOpen)}
                className={`relative p-2 rounded-xl border transition-all cursor-pointer shadow-2xs ${
                  isNotifDropdownOpen
                    ? "bg-orange-100/90 border-orange-400 text-orange-950 ring-2 ring-orange-300"
                    : "bg-orange-50 border-orange-200/90 hover:bg-orange-100 text-orange-900"
                }`}
                title="Pemberitahuan"
              >
                <Bell className="w-4 h-4" />
                {notifList.filter((n) => n.unread).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white font-mono text-[9px] font-black flex items-center justify-center animate-pulse shadow-xs">
                    {notifList.filter((n) => n.unread).length}
                  </span>
                )}
              </button>

              {/* Popover Dropdown Panel */}
              {isNotifDropdownOpen && (
                <div className="absolute right-0 top-12 w-80 sm:w-96 rounded-2xl bg-white/95 backdrop-blur-2xl border border-orange-200 shadow-2xl z-50 p-3.5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Dropdown Header */}
                  <div className="flex items-center justify-between border-b border-orange-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center shadow-xs">
                        <Bell className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-xs text-orange-950">Pemberitahuan</span>
                      {notifList.filter((n) => n.unread).length > 0 && (
                        <span className="text-[10px] font-mono font-black text-amber-900 bg-amber-100 px-2 py-0.2 rounded-full border border-amber-300">
                          {notifList.filter((n) => n.unread).length} Baru
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => markAllRead(memberCode)}
                      className="text-[10px] font-bold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
                    >
                      Tandai Semua Dibaca
                    </button>
                  </div>

                  {/* Notification List Scrollable */}
                  <div className="max-h-72 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {notifList.length > 0 ? (
                      notifList.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setHighlightedNotifId(n.id);
                            setIsNotifDropdownOpen(false);
                            setActiveTab("notifikasi");
                          }}
                          className={`p-3 rounded-xl border transition-all cursor-pointer group flex items-start gap-2.5 ${
                            n.unread
                              ? "bg-gradient-to-r from-orange-50/95 to-amber-50/80 border-orange-300 shadow-2xs hover:border-orange-400 hover:shadow-md"
                              : "bg-white hover:bg-orange-50/50 border-orange-100"
                          }`}
                        >
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            n.unread ? "bg-orange-500 text-white shadow-xs" : "bg-orange-100 text-orange-700"
                          }`}>
                            <Bell className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 leading-snug group-hover:text-orange-950 transition-colors line-clamp-2">
                              {n.text}
                            </p>
                            <span className="text-[10px] text-slate-500 font-medium block mt-1">
                              {n.time} {n.sentAt ? `• ${n.sentAt}` : ""}
                            </span>
                          </div>
                          {n.unread && (
                            <span className="w-2 h-2 rounded-full bg-orange-500 ring-2 ring-orange-200 shrink-0 mt-1.5 animate-pulse" />
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 text-slate-400 text-xs font-medium">
                        Tidak ada pemberitahuan baru.
                      </div>
                    )}
                  </div>

                  {/* Dropdown Footer */}
                  <div className="border-t border-orange-100 pt-2 text-center">
                    <button
                      onClick={() => {
                        setIsNotifDropdownOpen(false);
                        setActiveTab("notifikasi");
                      }}
                      className="w-full py-2 rounded-xl bg-orange-100/80 hover:bg-orange-200 text-orange-950 font-extrabold text-[11px] border border-orange-300 transition-all cursor-pointer shadow-2xs flex items-center justify-center gap-1.5"
                    >
                      <span>Buka Pusat Pemberitahuan Lengkap</span>
                      <ArrowRight className="w-3.5 h-3.5 text-orange-600" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Main Body Content Based on Active Tab */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <OverviewTab
              onNav={setActiveTab}
              profile={profile}
              booking={booking}
              documents={documents}
              manifest={manifestState}
              paidPercent={paidPercent}
              totalPriceVal={totalPriceVal}
              paidAmountVal={paidAmountVal}
              manasikList={manasikList}
              equipmentOps={equipmentOps}
              memberCode={memberCode}
            />
          )}

          {activeTab === "paket" && (
            <PaketTab onNav={setActiveTab} profile={profile} booking={booking} />
          )}

          {activeTab === "manifest" && (
            <ManifestTab
              manifest={manifestState}
              setManifest={setManifestState}
              saveManifest={saveManifest}
              profile={profile}
              booking={booking}
            />
          )}

          {activeTab === "dokumen" && (
            <DokumenTab
              documents={documents}
              uploadDoc={uploadDoc}
              memberCode={memberCode}
              profile={profile}
            />
          )}

          {activeTab === "perlengkapan" && (
            <PerlengkapanTab memberCode={memberCode} equipmentOps={equipmentOps} />
          )}

          {activeTab === "manasik" && (
            <ManasikTab manasikList={manasikList} />
          )}

          {activeTab === "pembayaran" && (
            <PembayaranTab
              copyToClipboard={copyToClipboard}
              copiedVa={copiedVa}
              memberCode={memberCode}
              booking={booking}
              profile={profile}
              paymentsOps={paymentsOps}
              addPaymentOps={addPaymentOps}
            />
          )}

          {activeTab === "diskusi" && (
            <DiskusiTab
              messages={messages}
              sendThreadMsg={sendThreadMsg}
              newMsg={newMsg}
              setNewMsg={setNewMsg}
              activeThread={activeThread}
              memberCode={memberCode}
              profile={profile}
              booking={booking}
            />
          )}

          {activeTab === "profil" && (
            <ProfilTab profile={profile} booking={booking} memberCode={memberCode} />
          )}

          {activeTab === "pengaturan" && (
            <PengaturanTab profile={profile} />
          )}

          {activeTab === "notifikasi" && (
            <NotifikasiTab
              notifList={notifList}
              markAllRead={markAllRead}
              removeNotif={removeNotif}
              memberCode={memberCode}
              highlightedId={highlightedNotifId}
            />
          )}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// HELPER COMPONENTS
// ============================================================================
function SectionTitle({ icon: Icon, children, action }) {
  return (
    <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-serif font-black text-sm text-orange-950">{children}</h3>
      </div>
      {action}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, badge }) {
  return (
    <div className="liquid-glass-card rounded-3xl p-5 border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 rounded-2xl bg-orange-100/90 text-orange-600 flex items-center justify-center border border-orange-200">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-bold text-orange-900 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-300 shadow-2xs">
          {badge}
        </span>
      </div>
      <div>
        <span className="text-[11px] text-slate-500 font-bold uppercase block tracking-wider">{label}</span>
        <span className="text-xl font-serif font-black text-orange-950 block mt-0.5 truncate">{value}</span>
        <span className="text-xs text-slate-600 font-medium block mt-0.5 truncate">{sub}</span>
      </div>
    </div>
  );
}

// ============================================================================
// 1. OVERVIEW TAB
// ============================================================================
function OverviewTab({
  onNav, profile, booking, documents, manifest, paidPercent, totalPriceVal, paidAmountVal, manasikList, equipmentOps, memberCode,
}) {
  const verifiedDocsCount = documents.filter(d => d.status === "VERIFIED").length;
  const memberEq = (equipmentOps || []).find((e) => e.jamaahCode === memberCode);
  const eqCount = memberEq
    ? (memberEq.koper ? 1 : 0) + (memberEq.ihramMukena ? 1 : 0) + (memberEq.batik ? 1 : 0) + (memberEq.idCard ? 1 : 0)
    : 3;

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      {/* ── Standardized Header (Matching Admin & Previous Design) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-orange-600" /> Portal Dashboard Overview Jamaah
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Selamat datang, pantau status keberangkatan, dokumen paspor, dan rincian paket umroh Anda.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Tahun Anggaran 2026</span>
          </span>
        </div>
      </div>

      {/* ── Welcome Banner + Card Nama Jamaah Widget ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (7 cols): Vibrant High-Contrast Welcome Banner */}
        <div className="lg:col-span-7 rounded-3xl p-6 sm:p-7 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white shadow-papaya border border-orange-400 relative overflow-hidden flex flex-col justify-between space-y-4">
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-extrabold uppercase border border-white/30 backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
              <span>Terdaftar Resmi PPIU Kemenag RI • SISKOHAT Valid</span>
            </div>
            <h2 className="font-serif font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight">
              Ahlan Wa Sahlan, {profile.fullName}!
            </h2>
            <p className="text-xs sm:text-sm text-orange-50 font-medium leading-relaxed max-w-xl">
              Paket: <strong className="text-amber-100 font-bold">{booking.packageName}</strong>. Pantau jadwal manasik, status visa paspor, dan kelengkapan ibadah Anda secara berkala.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 relative z-10 pt-2">
            <button
              onClick={() => onNav("dokumen")}
              className="px-4 py-2.5 rounded-xl bg-white text-orange-950 font-black text-xs shadow-md hover:bg-orange-50 transition-all cursor-pointer border border-amber-200"
            >
              Upload Syarat Dokumen
            </button>
            <button
              onClick={() => onNav("pembayaran")}
              className="px-4 py-2.5 rounded-xl bg-orange-950 hover:bg-orange-900 text-white font-bold text-xs shadow-md transition-all cursor-pointer border border-orange-900"
            >
              Lihat Virtual Account
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): Card Nama & Identitas Digital Jamaah */}
        <div className="lg:col-span-5 liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md flex flex-col justify-between space-y-3 linear-card-hover">
          <div className="flex items-center justify-between border-b border-orange-200/70 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-serif font-black text-sm flex items-center justify-center shadow-xs">
                {profile.fullName ? profile.fullName.charAt(0) : "H"}
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-slate-500 uppercase block">Kartu Digital Jamaah</span>
                <span className="font-mono font-black text-xs text-orange-950">{memberCode}</span>
              </div>
            </div>
            <span className="text-[9px] font-black text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
              TERVERIFIKASI
            </span>
          </div>

          <div className="space-y-1.5 py-1 text-xs">
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] text-slate-500 font-semibold">Nama Jamaah:</span>
              <span className="font-black text-slate-900 truncate max-w-[180px]">{profile.fullName}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] text-slate-500 font-semibold">Booking ID:</span>
              <span className="font-mono font-black text-orange-700">{booking.id || booking.bookingId}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] text-slate-500 font-semibold">Alokasi Seat:</span>
              <span className="font-bold text-slate-900 font-mono">Seat {booking.seatNo || "18A"}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[11px] text-slate-500 font-semibold">Jadwal Kloter:</span>
              <span className="font-bold text-slate-800">{booking.departureDate}</span>
            </div>
          </div>

          <button
            onClick={() => onNav("profil")}
            className="w-full py-2.5 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-extrabold text-xs rounded-xl border border-orange-300 shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <QrCode className="w-3.5 h-3.5 text-orange-600" />
            <span>Buka Kartu Digital &amp; QR Code →</span>
          </button>
        </div>
      </div>

      {/* ── Critical Alerts Banner ── */}
      <div className="liquid-glass-card rounded-3xl p-5 border border-orange-300/80 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-100/90 border border-amber-300 flex items-center justify-center text-amber-600 shadow-2xs shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-orange-950 text-xs block">2 Tindakan Diperlukan Sebelum Keberangkatan</span>
            <p className="text-[11px] text-slate-600 font-medium">Lengkapi dokumen vaksin meningitis &amp; verifikasi alokasi seat sebelum 30 Agustus 2026.</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => onNav("dokumen")}
            className="flex-1 sm:flex-initial text-[11px] font-extrabold text-orange-950 bg-orange-100/90 hover:bg-orange-200 px-4 py-2 rounded-xl border border-orange-300 shadow-2xs transition-all cursor-pointer"
          >
            Upload Vaksin →
          </button>
          <button
            onClick={() => onNav("pembayaran")}
            className="flex-1 sm:flex-initial text-[11px] font-extrabold text-white bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-4.5 py-2 rounded-xl shadow-papaya border border-orange-400 transition-all cursor-pointer"
          >
            Pelunasan →
          </button>
        </div>
      </div>

      {/* ── 4 Stat Metric Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Program Ibadah" value={booking.category || "VIP 5★"} sub={booking.packageName} badge="12 Hari" />
        <StatCard icon={Wallet} label="Status Pembayaran" value={`${paidPercent}%`} sub={`${formatRupiah(paidAmountVal)} Terbayar`} badge="DP Sah" />
        <StatCard icon={FileText} label="Dokumen Paspor" value={`${verifiedDocsCount}/${documents.length}`} sub="Dokumen Terverifikasi" badge="Siskohat" />
        <StatCard icon={Package} label="Perlengkapan" value={`${eqCount}/4`} sub="Koper & Seragam" badge="Serah Terima" />
      </div>

      {/* ── Milestone Timeline ── */}
      <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-5 linear-card-hover">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-orange-200/70 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
              <Plane className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-orange-950 block">Timeline Milestone Keberangkatan</h3>
              <span className="text-[11px] text-slate-500 font-medium">Jadwal resmi: {booking.departureDate} ({booking.airline || "Saudia Airlines Direct"})</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold">
            <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Kloter Terjadwal
            </span>
            <span className="text-xs font-mono font-extrabold text-orange-950 bg-orange-100/90 px-3 py-1 rounded-full border border-orange-300 shadow-2xs">
              ⏳ {booking.daysLeft || 45} Hari Lagi
            </span>
          </div>
        </div>

        {/* 12-Month Connected Loading Timeline */}
        <div className="px-3 sm:px-6 py-2">
          <div className="relative">
            <div className="absolute top-4 left-4 right-4 h-2 -translate-y-1/2 bg-orange-100/90 rounded-full border border-orange-200/80 pointer-events-none" />
            <div className="absolute top-4 left-4 h-2 -translate-y-1/2 bg-gradient-to-r from-emerald-500 via-orange-500 to-amber-400 rounded-full shadow-md transition-all duration-700 w-[75%] pointer-events-none" />

            <div className="flex justify-between items-start relative z-10">
              {[
                { m: "Januari", pct: "100%", status: "done" },
                { m: "Februari", pct: "100%", status: "done" },
                { m: "Maret", pct: "100%", status: "done" },
                { m: "April", pct: "100%", status: "done" },
                { m: "Mei", pct: "100%", status: "done" },
                { m: "Juni", pct: "100%", status: "done" },
                { m: "Juli", pct: "100%", status: "done" },
                { m: "Agustus", pct: "100%", status: "done" },
                { m: "September", pct: "75%", status: "active" },
                { m: "Oktober", pct: "75%", status: "active" },
                { m: "November", pct: "40%", status: "prep" },
                { m: "Desember", pct: "15%", status: "open" },
              ].map((node) => (
                <div key={node.m} className="flex flex-col items-center group cursor-pointer max-w-[54px]">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[9px] font-mono font-black shadow-md transition-all duration-300 group-hover:scale-110 shrink-0 ${
                      node.status === "done"
                        ? "bg-gradient-to-br from-emerald-500 to-emerald-600 border-emerald-200 text-white shadow-emerald-200"
                        : node.status === "active"
                        ? "bg-gradient-to-br from-orange-500 to-amber-500 border-white text-white ring-2 ring-orange-400 shadow-orange-300"
                        : node.status === "prep"
                        ? "bg-gradient-to-br from-amber-400 to-orange-500 border-amber-200 text-white shadow-amber-200"
                        : "bg-white border-orange-300 text-slate-600"
                    }`}
                  >
                    {node.pct}
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-slate-800 font-extrabold tracking-tight mt-1.5 text-center leading-tight truncate w-full">
                    {node.m}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Financial & Live Feed ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-5 linear-card-hover">
          <SectionTitle
            icon={CreditCard}
            action={
              <button onClick={() => onNav("pembayaran")} className="text-xs font-extrabold text-orange-900 hover:text-orange-950 flex items-center gap-1 bg-orange-100/90 px-3 py-1 rounded-full border border-orange-300 cursor-pointer shadow-2xs">
                Detail Tagihan <ArrowRight className="w-3.5 h-3.5" />
              </button>
            }
          >
            Rekapitulasi Pembayaran & Pelunasan
          </SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Biaya Paket</span>
              <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">{formatRupiah(totalPriceVal)}</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
              <span className="text-[10px] text-emerald-800 uppercase font-bold block">Sudah Dibayar (DP)</span>
              <span className="text-lg font-black text-emerald-700 font-mono mt-0.5 block">{formatRupiah(paidAmountVal)}</span>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
              <span className="text-[10px] text-amber-800 uppercase font-bold block">Sisa Tagihan</span>
              <span className="text-lg font-black text-orange-600 font-mono mt-0.5 block">{formatRupiah(Math.max(0, totalPriceVal - paidAmountVal))}</span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Progres Pelunasan Dana Jamaah</span>
              <span className="text-orange-950 font-mono">{paidPercent}% Terpenuhi</span>
            </div>
            <div className="w-full bg-orange-100/90 h-3.5 rounded-full overflow-hidden border border-orange-200/80 shadow-inner p-0.5">
              <div
                className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 h-full rounded-full shadow-xs relative overflow-hidden"
                style={{ width: `${paidPercent}%` }}
              >
                <div className="absolute inset-0 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Live Activity Feed */}
        <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <SectionTitle icon={Activity}>Aktivitas Terkini</SectionTitle>
          <div className="space-y-3">
            {staticMemberActivity.map((a) => (
              <div key={a.id} className="flex items-start gap-3 p-3 rounded-2xl bg-orange-50/50 hover:bg-orange-100/70 border border-orange-200/60 transition-all shadow-2xs">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500 ring-2 ring-orange-300 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 leading-snug">{a.text}</p>
                  <span className="text-[10px] text-slate-500 font-semibold">{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. PAKET SAYA TAB
// ============================================================================
function PaketTab({ onNav, profile, booking }) {
  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Inbox className="w-5 h-5 text-orange-600" /> Detail Paket Ibadah & Penerbangan
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Informasi akomodasi hotel bintang 5, maskapai penerbangan, dan fasilitas jamaah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Tahun Anggaran 2026</span>
          </span>
        </div>
      </div>

      <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-200/80 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                {booking.category || "VIP"} Program
              </span>
              <span className="text-xs font-mono font-bold text-slate-500">Booking ID: {booking.id || booking.bookingId}</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 mt-1 tracking-tight">{booking.packageName}</h2>
          </div>
          <div className="flex items-center gap-3">
            {statusBadge(booking.status)}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-medium">
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Keberangkatan</span>
            <span className="font-extrabold text-slate-900 text-sm block">{booking.departureDate}</span>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Kepulangan</span>
            <span className="font-extrabold text-slate-900 text-sm block">{booking.returnDate || "26 September 2026"}</span>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Maskapai</span>
            <span className="font-extrabold text-slate-900 text-sm block">{booking.airline || "Saudia Airlines (Direct)"}</span>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Tipe Kamar</span>
            <span className="font-extrabold text-slate-900 text-sm block">{booking.roomType || "Quad Room"}</span>
            <span className="text-[10px] text-orange-600 font-bold">No. Seat: {booking.seatNo || "18A"}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-amber-800">Hotel Makkah (⭐️5)</span>
            <h3 className="font-extrabold text-base text-slate-900">{booking.hotelMakkah || "Pullman Zamzam / Al Safwa Makkah"}</h3>
            <p className="text-xs text-slate-500">Jarak: 50 Meter ke Pelataran Masjidil Haram.</p>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/80 space-y-1">
            <span className="text-[10px] uppercase font-bold text-amber-800">Hotel Madinah (⭐️5)</span>
            <h3 className="font-extrabold text-base text-slate-900">{booking.hotelMadinah || "Grand Millennium Al Haram Madinah"}</h3>
            <p className="text-xs text-slate-500">Jarak: 100 Meter ke Pintu Utama Masjid Nabawi.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. MANIFEST TAB
// ============================================================================
function ManifestTab({ manifest, setManifest, saveManifest, profile, booking }) {
  const [edit, setEdit] = useState(false);

  const handleSave = () => {
    saveManifest(manifest);
    setEdit(false);
  };

  const fields = [
    { label: "Nama Lengkap Sesuai Paspor", key: "fullName" },
    { label: "Nomor Paspor", key: "passportNo" },
    { label: "Masa Berlaku Paspor", key: "passportExpiry" },
    { label: "NIK (KTP)", key: "nik" },
    { label: "Tempat Lahir", key: "birthPlace" },
    { label: "Tanggal Lahir", key: "birthDate" },
    { label: "Nama Ayah Kandung", key: "fatherName" },
    { label: "Golongan Darah", key: "bloodType" },
    { label: "Kontak Darurat", key: "emergencyContact" },
    { label: "Alokasi Seat Pesawat", key: "seatNo" },
  ];

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Plane className="w-5 h-5 text-orange-600" /> Data Paspor & Manifest Keberangkatan
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Data identitas resmi untuk penerbitan Visa Umroh Kemenag dan Boarding Pass maskapai.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={edit ? handleSave : () => setEdit(true)}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
          >
            {edit ? "Simpan Perubahan ke Admin" : "Edit Data Manifest"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-md space-y-6 linear-card-hover">
          <SectionTitle icon={Plane}>Data Manifest Resmi Jamaah</SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((f) => (
              <div key={f.key} className="space-y-1">
                <label className="text-[10px] uppercase font-extrabold text-slate-500 block">{f.label}</label>
                {edit ? (
                  <input
                    value={manifest[f.key] || ""}
                    onChange={(e) => setManifest({ ...manifest, [f.key]: e.target.value })}
                    className="w-full text-xs font-bold bg-orange-50/60 rounded-xl px-3.5 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs text-slate-900"
                  />
                ) : (
                  <div className="text-xs font-extrabold text-slate-900 bg-orange-50/40 rounded-xl px-3.5 py-2.5 border border-orange-200/80 shadow-2xs">
                    {manifest[f.key] || "-"}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-300 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="text-xs font-bold text-emerald-900">
              Data terhubung langsung dengan panel admin operasional. Perubahan data paspor akan otomatis diteruskan ke biro visa travel.
            </span>
          </div>
        </div>

        {/* Right 1 Col: Flight Boarding & Passport Card */}
        <div className="space-y-4">
          <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
            <SectionTitle icon={FileText}>Paspor & Boarding</SectionTitle>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-3 shadow-lg border border-slate-700">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400">PASPOR REPUBLIK INDONESIA</span>
                  <h4 className="font-extrabold text-sm text-white">{manifest.fullName || profile.fullName}</h4>
                </div>
                <span className="text-xs font-mono font-black text-amber-300">{manifest.passportNo || "-"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 pt-2 border-t border-slate-700">
                <div>
                  <span className="text-slate-400 block text-[9px]">Berlaku s/d</span>
                  <span className="font-bold text-white">{manifest.passportExpiry || "2031-05-12"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">Seat Pesawat</span>
                  <span className="font-bold text-amber-300 font-mono text-xs">{manifest.seatNo || booking.seatNo || "18A"}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
            <SectionTitle icon={Hotel}>Alokasi Kamar Hotel</SectionTitle>
            <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-200/80">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Makkah & Madinah</span>
              <span className="text-xs font-extrabold text-slate-900 block mt-0.5">{manifest.roomAlloc || booking.roomAlloc || "Kamar Quad (4 Bed)"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. DOKUMEN TAB (Auto-7-Document Provisioned)
// ============================================================================
function DokumenTab({ documents, uploadDoc, memberCode, profile }) {
  const fileInputRef = useRef(null);
  const [uploadingId, setUploadingId] = useState(null);

  const onFileChosen = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const docId = uploadingId;
    setUploadingId(null);
    if (!docId) return;

    const targetDoc = documents.find((d) => d.id === docId);
    uploadDoc({
      id: docId,
      jamaahCode: memberCode,
      jamaahName: profile.fullName,
      name: targetDoc?.name || "Dokumen",
      status: "PENDING",
      uploadedAt: new Date().toISOString().slice(0, 10),
      note: `Menunggu verifikasi admin (file: ${file.name})`,
      fileName: file.name,
      reviewNote: "",
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={onFileChosen}
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-orange-600" /> Kelengkapan Dokumen Syarat Ibadah
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Pastikan buku paspor, sertifikat vaksin meningitis, foto latar putih, dan kartu keluarga telah terunggah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-orange-950 bg-orange-100/90 px-3.5 py-1.5 rounded-xl border border-orange-300 shadow-2xs">
            {documents.filter(d => d.status === "VERIFIED").length}/{documents.length} Dokumen Sah
          </span>
        </div>
      </div>

      <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-md space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {documents.map((d) => (
            <div
              key={d.id}
              className="p-4.5 rounded-2xl bg-orange-50/50 hover:bg-orange-100/70 border border-orange-200/80 hover:border-orange-300 transition-all shadow-2xs flex items-center justify-between gap-3 linear-card-hover"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
                  d.status === "VERIFIED" ? "bg-emerald-100/90 text-emerald-700 border-emerald-300" :
                  d.status === "EMPTY" ? "bg-slate-100 text-slate-500 border-slate-300" :
                  "bg-amber-100/90 text-amber-700 border-amber-300"
                }`}>
                  {d.status === "VERIFIED" ? <CheckCircle2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate">{d.name}</p>
                  <span className="text-[10px] text-slate-500 font-medium block truncate">
                    {d.note} {d.uploadedAt ? `• ${d.uploadedAt}` : ""}
                  </span>
                  {d.reviewNote && (
                    <span className="text-[10px] text-red-600 font-bold block mt-0.5">
                      Catatan Admin: {d.reviewNote}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {statusBadge(d.status)}
                {d.status !== "VERIFIED" && (
                  <button
                    onClick={(e) => { e.stopPropagation(); setUploadingId(d.id); fileInputRef.current?.click(); }}
                    className="text-[10px] font-extrabold text-white bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-1.5 rounded-xl shadow-papaya border border-orange-400 flex items-center gap-1 cursor-pointer"
                  >
                    <Upload className="w-3 h-3" /> Upload
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. PERLENGKAPAN TAB
// ============================================================================
function PerlengkapanTab({ memberCode, equipmentOps }) {
  const memberEq = (equipmentOps || []).find((e) => e.jamaahCode === memberCode);
  const checklist = memberEq ? [
    { id: "eq-1", name: "Koper Bagasi Fiber 24 Inch (Resmi)", status: memberEq.koper ? "RECEIVED" : "NOT_YET" },
    { id: "eq-2", name: "Kain Ihram / Mukena Berlogo", status: memberEq.ihramMukena ? "RECEIVED" : "NOT_YET" },
    { id: "eq-3", name: "Seragam Batik Nasional Light Water", status: memberEq.batik ? "RECEIVED" : "NOT_YET" },
    { id: "eq-4", name: "ID Card & Tas Paspor Gantung", status: memberEq.idCard ? "RECEIVED" : "NOT_YET" },
    ...staticMemberEquipment.slice(4)
  ] : staticMemberEquipment;

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" /> Serah Terima Koper & Perlengkapan
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Daftar kelengkapan seragam batik, koper bagasi 24 inch, tas paspor, dan kain ihram / mukena.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-orange-950 bg-orange-100/90 px-3.5 py-1.5 rounded-xl border border-orange-300 shadow-2xs">
            {checklist.filter(e => e.status === "RECEIVED").length}/{checklist.length} Diterima
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-md space-y-6 linear-card-hover">
          <SectionTitle icon={Package}>Checklist Koper & Perlengkapan Jamaah</SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {checklist.map((e) => (
              <div key={e.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-orange-50/50 border border-orange-200/80 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">{e.name}</span>
                {statusBadge(e.status)}
              </div>
            ))}
          </div>
        </div>

        <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <SectionTitle icon={Info}>Panduan Pengambilan</SectionTitle>
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200/80 space-y-2 text-xs font-medium text-slate-700">
            <p className="font-extrabold text-orange-950">Serah Terima Batch Manasik:</p>
            <p>Seragam batik resmi, syal identitas rombongan, dan transmitter audio guide wireless akan diserahkan langsung pada sesi Manasik Akbar di Kantor Light Water Jambi.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5b. MANASIK TAB
// ============================================================================
function ManasikTab({ manasikList }) {
  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Calendar className="w-5 h-5 text-orange-600" /> Jadwal Bimbingan Manasik
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Kehadiran wajib bagi seluruh jamaah. Pastikan hadir tepat waktu sesuai jadwal berikut.
          </p>
        </div>
        <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-amber-700" />
          <span>{manasikList.length} Sesi</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {manasikList.map((m) => (
          <div key={m.id} className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${m.status === "TERBUKA" ? "bg-emerald-100/90 text-emerald-800 border-emerald-300" : "bg-slate-100 text-slate-500 border-slate-300"}`}>{m.status}</span>
              <span className="text-[10px] text-slate-400 font-medium">{m.attendees} peserta</span>
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">{m.title}</h3>
            <div className="space-y-1 text-xs text-slate-600">
              <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-orange-500" /> {m.date} • {m.time}</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-orange-500" /> {m.location}</p>
            </div>
            {m.note && <p className="text-[11px] text-slate-500 bg-orange-50/60 rounded-xl p-2.5 border border-orange-200/70">{m.note}</p>}
          </div>
        ))}
        {manasikList.length === 0 && <p className="text-center text-slate-400 text-xs col-span-2 p-6">Belum ada jadwal manasik.</p>}
      </div>
    </div>
  );
}

// ============================================================================
// 6. PEMBAYARAN TAB
// ============================================================================
function PembayaranTab({ copyToClipboard, copiedVa, memberCode, booking, profile, paymentsOps, addPaymentOps }) {
  const totalPrice = parseInt(booking.totalPrice) || 90000000;
  const paidAmount = parseInt(booking.paidAmount) || 0;
  const sisa = Math.max(0, totalPrice - paidAmount);

  const [cicilOpen, setCicilOpen] = useState(false);
  const [cicil, setCicil] = useState({ amount: sisa > 0 ? sisa : 5000000, method: "bni", proofName: "" });
  const fileRef = useRef(null);
  const history = paymentsOps?.length ? paymentsOps : staticMemberPayments;

  const submitCicil = (e) => {
    e.preventDefault();
    addPaymentOps({
      jamaahCode: memberCode,
      jamaahName: profile.fullName,
      bookingId: booking.id || booking.bookingId,
      type: "Cicilan Pelunasan",
      code: `TRX-${Date.now().toString().slice(-6)}`,
      amount: Number(cicil.amount) || 0,
      method: cicil.method.toUpperCase(),
      date: new Date().toISOString().slice(0, 10),
      status: "PENDING",
      note: cicil.proofName ? `Menunggu verifikasi admin (${cicil.proofName})` : "Menunggu verifikasi admin",
    });
    setCicilOpen(false);
    setCicil({ amount: sisa, method: "bni", proofName: "" });
  };

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-orange-600" /> Virtual Account & Riwayat Pembayaran
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Lakukan pelunasan otomatis melalui Bank BNI / BSI atau cek riwayat mutasi pembayaran sah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Tahun Anggaran 2026</span>
          </span>
        </div>
      </div>

      {/* 2 VA Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-orange-600">
              <CreditCard className="w-5 h-5" />
              <span className="text-xs font-black text-orange-950 uppercase">Virtual Account BNI</span>
            </div>
            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">Otomatis Terverifikasi</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/90 flex items-center justify-between">
            <span className="text-lg font-black text-slate-900 font-mono tracking-wider">{booking.vaBni || "9899 7701 2345 6789"}</span>
            <button
              onClick={() => copyToClipboard(booking.vaBni || "9899 7701 2345 6789", "bni")}
              className="p-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-950 font-bold transition-colors cursor-pointer border border-orange-300"
            >
              {copiedVa === "bni" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">Bisa dibayar dari ATM, Mobile Banking, atau Teller Bank BNI & Bank Lain.</p>
        </div>

        <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-orange-600">
              <CreditCard className="w-5 h-5" />
              <span className="text-xs font-black text-orange-950 uppercase">Virtual Account BSI</span>
            </div>
            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">Bank Syariah</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/90 flex items-center justify-between">
            <span className="text-lg font-black text-slate-900 font-mono tracking-wider">{booking.vaBsi || "7812 0099 8877 6655"}</span>
            <button
              onClick={() => copyToClipboard(booking.vaBsi || "7812 0099 8877 6655", "bsi")}
              className="p-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-950 font-bold transition-colors cursor-pointer border border-orange-300"
            >
              {copiedVa === "bsi" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">Khusus pembayaran syariah BSI Mobile dan jaringan ATM Bersama / Prima.</p>
        </div>
      </div>

      {/* Financial Summary & Payment History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <SectionTitle icon={Wallet}>Rincian Tagihan</SectionTitle>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between"><span className="text-slate-600 font-bold">Total Nilai Paket</span><span className="font-black text-slate-900 font-mono">{formatRupiah(totalPrice)}</span></div>
            <div className="flex justify-between"><span className="text-slate-600 font-bold">Total Terbayar</span><span className="font-black text-emerald-600 font-mono">{formatRupiah(paidAmount)}</span></div>
            <div className="flex justify-between border-t border-orange-200/80 pt-2"><span className="font-extrabold text-slate-900">Sisa Pelunasan</span><span className="font-black text-orange-600 font-mono text-base">{formatRupiah(sisa)}</span></div>
          </div>
          <button
            onClick={() => setCicilOpen(true)}
            className="w-full mt-4 py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 cursor-pointer"
          >
            Bayar Sisa Tagihan / Cicilan Sekarang
          </button>
        </div>

        <div className="lg:col-span-2 liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
          <SectionTitle icon={FileText}>Riwayat Pembayaran Sah</SectionTitle>
          <div className="space-y-3">
            {history.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-orange-50/50 border border-orange-200/80 shadow-2xs">
                <div>
                  <p className="text-xs font-black text-slate-900">{p.type}</p>
                  <span className="text-[10px] text-slate-500 font-semibold">{p.code} • {p.date} • {p.method}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900 font-mono">{formatRupiah(p.amount)}</p>
                  {statusBadge(p.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL CICILAN */}
      {cicilOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl border border-orange-300">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-black text-lg text-orange-950">Cicil / Lunasi Tagihan</h3>
              <button onClick={() => setCicilOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={submitCicil} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700">Jumlah Dibayar</label>
                <input type="number" min="1" value={cicil.amount} onChange={(e) => setCicil({ ...cicil, amount: e.target.value })} className="w-full text-xs bg-orange-50/60 rounded-xl px-4 py-3 border border-orange-200 font-mono" />
                <p className="text-[10px] text-slate-400 mt-1">Sisa pelunasan: {formatRupiah(sisa)}</p>
              </div>
              <select value={cicil.method} onChange={(e) => setCicil({ ...cicil, method: e.target.value })} className="w-full text-xs bg-orange-50/60 rounded-xl px-4 py-3 border border-orange-200 font-medium">
                <option value="bni">Bank BNI</option><option value="bsi">Bank Syariah Indonesia (BSI)</option><option value="bca">Bank BCA</option><option value="mandiri">Bank Mandiri</option><option value="qris">Scan QRIS</option>
              </select>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 cursor-pointer">
                Kirim Bukti Pembayaran ke Admin
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. DISKUSI TAB
// ============================================================================
function DiskusiTab({ messages, sendThreadMsg, newMsg, setNewMsg, activeThread, memberCode, profile, booking }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!newMsg.trim()) return;
    const threadId = activeThread?.id || `thr-${memberCode}`;
    sendThreadMsg(threadId, "member", newMsg, {
      jamaahCode: memberCode,
      jamaahName: profile.fullName,
      bookingId: booking.id || booking.bookingId,
    });
    setNewMsg("");
  };

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-600" /> Konsultasi Bimbingan & CS Travel
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Ruang komunikasi langsung dengan Customer Service resmi dan Ustadz Pembimbing Light Water Tour.
          </p>
        </div>
      </div>

      <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md h-[460px] flex flex-col justify-between">
        <div className="overflow-y-auto space-y-3.5 pr-2 custom-scrollbar flex-1">
          {messages.map((m) => {
            const isMe = m.from === "member";
            return (
              <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs space-y-1 ${
                  isMe
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya rounded-br-none"
                    : "bg-white border border-orange-200 text-slate-900 shadow-2xs rounded-bl-none"
                }`}>
                  <p className="font-medium leading-relaxed">{m.text}</p>
                  <span className={`text-[9px] block text-right ${isMe ? "text-orange-100" : "text-slate-400"}`}>{m.time}</span>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-orange-200/80">
          <input
            type="text"
            placeholder="Tulis pesan atau pertanyaan ke tim bimbingan…"
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }}
            className="flex-1 text-xs bg-orange-50/60 rounded-xl px-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 text-slate-900 font-medium"
          />
          <button
            type="button"
            onClick={handleSend}
            className="px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Kirim</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. PROFIL & KARTU DIGITAL TAB
// ============================================================================
function ProfilTab({ profile, booking, memberCode }) {
  const items = [
    { label: "Kode Jamaah", value: memberCode },
    { label: "Nama Lengkap", value: profile.fullName },
    { label: "Email Terdaftar", value: profile.email },
    { label: "Nomor WhatsApp", value: profile.phone },
    { label: "Alamat Domisili", value: profile.address },
    { label: "NIK (KTP)", value: profile.ktp || profile.nik },
    { label: "Jenis Kelamin", value: profile.gender },
    { label: "Tanggal Lahir", value: profile.birthDate },
    { label: "Tanggal Bergabung", value: profile.joinedAt },
  ];

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <User className="w-5 h-5 text-orange-600" /> Data Pribadi & Kartu Digital Jamaah
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Kartu digital e-KTP resmi jamaah Light Water untuk identitas check-in manasik dan keberangkatan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Tahun Anggaran 2026</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 w-full">
        {/* Left Column: Digital Card */}
        <div className="xl:col-span-6 liquid-glass-card rounded-3xl p-6 sm:p-7 border border-orange-300/80 shadow-md linear-card-hover flex flex-col justify-between">
          <div>
            <SectionTitle icon={QrCode}>Kartu Digital Jamaah (Format E-KTP)</SectionTitle>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-2">
              Tunjukkan kartu identitas digital dengan QR Code unik ini saat check-in manasik dan keberangkatan di bandara.
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center my-auto py-2">
            <MemberDigitalCard
              code={memberCode}
              name={profile.fullName}
              bookingId={booking.id || booking.bookingId}
              packageName={booking.packageName}
              departureDate={booking.departureDate}
              seatNo={booking.seatNo || "18A"}
              nik={profile.ktp || profile.nik}
            />
          </div>
        </div>

        {/* Right Column: Personal Data Grid */}
        <div className="xl:col-span-6 liquid-glass-card rounded-3xl p-6 sm:p-7 border border-orange-300/80 shadow-md space-y-6 linear-card-hover flex flex-col justify-between">
          <div className="space-y-4">
            <SectionTitle icon={User}>Data Pribadi Terverifikasi Siskohat</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((it) => (
                <div key={it.label} className="space-y-1">
                  <label className="text-[10px] uppercase font-extrabold text-slate-500 block">{it.label}</label>
                  <div className="text-xs font-extrabold text-slate-900 bg-orange-50/50 rounded-xl px-3.5 py-2.5 border border-orange-200/80 shadow-2xs">
                    {it.value || "-"}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-300 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="text-xs font-bold text-emerald-900">
              Identitas jamaah telah terverifikasi resmi di database PPIU Kemenag RI dan disinkronkan dengan visa umroh elektronik.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. PENGATURAN TAB
// ============================================================================
function PengaturanTab({ profile }) {
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-orange-600" /> Pengaturan Keamanan & Notifikasi
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Kelola preferensi akun, sandi masuk, dan saluran notifikasi WhatsApp keberangkatan.
          </p>
        </div>
      </div>

      <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-orange-300/80 shadow-md max-w-2xl space-y-5">
        <form onSubmit={handleSaveSettings} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">Email Akun</label>
            <input type="email" disabled value={profile.email} className="w-full text-xs bg-slate-100 rounded-xl px-4 py-2.5 border border-slate-200 text-slate-500 font-medium cursor-not-allowed" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">Nomor WhatsApp Notifikasi</label>
            <input type="tel" defaultValue={profile.phone} className="w-full text-xs bg-orange-50/60 rounded-xl px-4 py-2.5 border border-orange-200 font-medium" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">Ganti Kata Sandi (Opsional)</label>
            <input type="password" placeholder="Masukkan sandi baru…" className="w-full text-xs bg-orange-50/60 rounded-xl px-4 py-2.5 border border-orange-200 font-medium" />
          </div>

          {savedMsg && (
            <div className="p-3 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-300">
              Pengaturan berhasil diperbarui.
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 cursor-pointer"
          >
            Simpan Perubahan Pengaturan
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 10. NOTIFIKASI TAB
// ============================================================================
function NotifikasiTab({ notifList, markAllRead, removeNotif, memberCode, highlightedId }) {
  useEffect(() => {
    if (highlightedId) {
      const el = document.getElementById(`notif-item-${highlightedId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [highlightedId]);

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <Bell className="w-5 h-5 text-orange-600" /> Pusat Pemberitahuan & Broadcast Resmi
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Pengumuman jadwal manasik, instruksi visa, dan update status pembayaran dari admin travel.
          </p>
        </div>
        <button
          onClick={() => markAllRead(memberCode)}
          className="px-3.5 py-1.5 rounded-xl bg-orange-100/90 text-orange-950 font-bold text-xs border border-orange-300 hover:bg-orange-200 transition-all cursor-pointer shadow-2xs"
        >
          Tandai Semua Sudah Dibaca
        </button>
      </div>

      <div className="liquid-glass-card rounded-3xl p-6 border border-orange-300/80 shadow-md space-y-3">
        {notifList.map((n) => (
          <div
            key={n.id}
            id={`notif-item-${n.id}`}
            className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
              highlightedId === n.id
                ? "bg-gradient-to-r from-orange-100/95 via-amber-100/90 to-orange-100/95 border-orange-500 ring-2 ring-orange-400/80 shadow-papaya"
                : n.unread
                ? "bg-orange-100/70 border-orange-300 shadow-2xs"
                : "bg-orange-50/40 border-orange-200/70"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                highlightedId === n.id
                  ? "bg-orange-600 text-white shadow-md animate-pulse"
                  : n.unread
                  ? "bg-orange-500 text-white shadow-xs"
                  : "bg-orange-200/80 text-orange-800"
              }`}>
                <Bell className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-900">{n.text}</p>
                <span className="text-[10px] text-slate-500">{n.time} {n.sentAt ? `• ${n.sentAt}` : ""}</span>
              </div>
            </div>
            <button
              onClick={() => removeNotif(n.id)}
              className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        {notifList.length === 0 && (
          <p className="text-center text-slate-400 text-xs py-8">Tidak ada notifikasi baru.</p>
        )}
      </div>
    </div>
  );
}
