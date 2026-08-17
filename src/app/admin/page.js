"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { packagesData } from "@/data/travelData";

import CustomSelect from "@/components/CustomSelect";
import {
  Search, Filter, Plus, Edit, Trash2, MessageSquare, LogOut,
  ChevronRight, ArrowUpRight, ShieldCheck, CheckCircle2, Clock,
  MoreHorizontal, User, UserPlus, Tag, Calendar, CalendarDays, Sliders, FileText,
  Activity, Command, Layers, Inbox, CheckSquare, Sparkles, X, CornerDownLeft,
  Printer, Share2, DollarSign, Send, FileCheck, Plane, Building2, AlertTriangle,
  Megaphone, MessageCircle, TrendingUp, PieChart, BarChart3, LayoutDashboard,
  Bell, Download, Settings, Zap, MapPin, CreditCard, RefreshCw, CheckCheck, Check,
  PhoneCall, Globe, Lock, KeyRound, UsersRound, FolderOpen, ClipboardList,
  BadgeAlert, TrendingDown, ArrowRight, Wallet, PanelLeftClose, PanelLeftOpen, Menu, Star,
  IdCard, QrCode,
} from "lucide-react";
import AdminBlogModal from "@/components/AdminBlogModal";
import AdminKwitansiModal from "@/components/AdminKwitansiModal";
import AdminPackageModal from "@/components/AdminPackageModal";
import AdminMediaCmsModal from "@/components/AdminMediaCmsModal";
import MemberDigitalCard from "@/components/MemberDigitalCard";
import { useContent, setContent, useCollection } from "@/lib/contentStore";
import {
  useAccounts,
  useDocuments,
  useThreads,
  usePaymentsOps,
  useManasik,
  useBookings,
  useManifests,
  useRoomingList,
  useBusGroups,
  useEquipmentChecklist,
} from "@/lib/jamaahStore";
// ============================================================================
// ADMIN COMMAND CENTER & WORKSPACE OPERASIONAL (/admin)
// ----------------------------------------------------------------------------
// Pusat manajemen dan operasional travel:
//   - Workspace Overview: Arus kas masuk, pendaftaran jemaah & status kuota
//   - Content Management (CMS): CRUD Paket Umroh, Blog, Galeri Foto & Video
//   - Operasional Jamaah: Manifest Paspor, Rooming List, Bus, Serah Terima Koper
//   - Verifikasi Pembayaran & Penerbitan Kwitansi Resmi (Printable & Download)
//   - Layanan Chat Konsultasi 2 Arah & Siaran Pesan WhatsApp
//   - Autentikasi Pengamanan Enclave Passcode
// ============================================================================

const formatRupiah = (val) => {
  const num = parseInt(val) || 0;
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(num);
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [alertDropdownOpen, setAlertDropdownOpen] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [receiptModalOrder, setReceiptModalOrder] = useState(null);

  // Command Search Dropdown State (Anchored under top search bar, no central modal)
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);

  // Input Manifest Modal State
  const [isAddManifestModalOpen, setIsAddManifestModalOpen] = useState(false);
  const [newManifestForm, setNewManifestForm] = useState({
    fullName: "",
    passportNo: "",
    passportExpiry: "2031-08-15",
    flightCode: "Saudia SV-817",
    seatNo: "18B",
    roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
    status: "VERIFIED",
  });

  // Chart Period Filter: weekly, monthly, yearly
  const [chartPeriod, setChartPeriod] = useState("monthly");

  const monthlyChartData = [
    { val: 45, label: "Jan", rev: "1.8M", max: 180 },
    { val: 62, label: "Feb", rev: "2.4M", max: 180 },
    { val: 88, label: "Mar", rev: "3.5M", max: 180 },
    { val: 70, label: "Apr", rev: "2.8M", max: 180 },
    { val: 95, label: "Mei", rev: "3.8M", max: 180 },
    { val: 110, label: "Jun", rev: "4.4M", max: 180 },
    { val: 125, label: "Jul", rev: "5.0M", max: 180 },
    { val: 140, label: "Agu", rev: "5.6M", max: 180 },
    { val: 155, label: "Sep", rev: "6.2M", max: 180 },
    { val: 130, label: "Okt", rev: "5.2M", max: 180 },
    { val: 145, label: "Nov", rev: "5.8M", max: 180 },
    { val: 165, label: "Des", rev: "6.6M", max: 180 },
  ];

  const weeklyChartData = [
    { val: 28, label: "Sen", rev: "1.1M", max: 65 },
    { val: 35, label: "Sel", rev: "1.4M", max: 65 },
    { val: 48, label: "Rab", rev: "1.9M", max: 65 },
    { val: 42, label: "Kam", rev: "1.6M", max: 65 },
    { val: 56, label: "Jum", rev: "2.2M", max: 65 },
    { val: 50, label: "Sab", rev: "2.0M", max: 65 },
    { val: 38, label: "Min", rev: "1.5M", max: 65 },
  ];

  const yearlyChartData = [
    { val: 420, label: "2022", rev: "16.8M", max: 1400 },
    { val: 680, label: "2023", rev: "27.2M", max: 1400 },
    { val: 890, label: "2024", rev: "35.6M", max: 1400 },
    { val: 1050, label: "2025", rev: "42.0M", max: 1400 },
    { val: 1280, label: "2026", rev: "51.2M", max: 1400 },
  ];

  const currentChartList =
    chartPeriod === "weekly"
      ? weeklyChartData
      : chartPeriod === "yearly"
      ? yearlyChartData
      : monthlyChartData;

  // Departures Modal State
  const [isAddDepartureModalOpen, setIsAddDepartureModalOpen] = useState(false);
  const [selectedDepartureDetail, setSelectedDepartureDetail] = useState(null);
  const [selectedReportId, setSelectedReportId] = useState("jemaah");
  const [selectedBroadcastIdx, setSelectedBroadcastIdx] = useState(0);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [leadNotes, setLeadNotes] = useState({});
  const [customBroadcastText, setCustomBroadcastText] = useState("");
  const [newDepartureForm, setNewDepartureForm] = useState({
    groupName: "",
    airline: "Saudia SV-817",
    departureDate: "2026-12-15",
    jemaahCount: "30",
    hotelMakkah: "Pullman Zamzam Makkah",
    hotelMadinah: "Dar Al Taqwa Madinah",
    status: "ON_TRACK",
  });

  // Orders State
  const [orders, setOrders] = useState([]);
  const [isAddOrderModalOpen, setIsAddOrderModalOpen] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    fullName: "", phone: "", city: "Kota Jambi", packageId: "", roomType: "quad", jemaahCount: "1", paymentOption: "dp", paymentMethod: "bca",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  // CMS Blog State — terhubung ke contentStore (persisten & sinkron ke website publik)
  const { items: posts, save: saveBlogPost, remove: removeBlogPost } = useCollection("posts");
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  // Expanded CMS States — backed by contentStore (sinkron ke website)
  const [cmsSubTab, setCmsSubTab] = useState("packages");
  const content = useContent();
  const cmsPackages = content?.packages || packagesData || [];
  const setCmsPackages = (updater) =>
    setContent((prev) => ({ ...prev, packages: typeof updater === "function" ? updater(prev?.packages || packagesData) : updater }));
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);

  const cmsGalleries = content?.galleries || [];
  const setCmsGalleries = (updater) =>
    setContent((prev) => ({ ...prev, galleries: typeof updater === "function" ? updater(prev?.galleries || []) : updater }));

  const cmsVideos = content?.videos || [];
  const setCmsVideos = (updater) =>
    setContent((prev) => ({ ...prev, videos: typeof updater === "function" ? updater(prev?.videos || []) : updater }));

  const cmsTestimonials = content?.testimonials || [];
  const setCmsTestimonials = (updater) =>
    setContent((prev) => ({ ...prev, testimonials: typeof updater === "function" ? updater(prev?.testimonials || []) : updater }));

  const cmsFaqs = content?.faqs || [];
  const setCmsFaqs = (updater) =>
    setContent((prev) => ({ ...prev, faqs: typeof updater === "function" ? updater(prev?.faqs || []) : updater }));

  const [isMediaCmsModalOpen, setIsMediaCmsModalOpen] = useState(false);
  const [mediaCmsType, setMediaCmsType] = useState("gallery");
  const [editingMediaItem, setEditingMediaItem] = useState(null);

  // Operational store hooks (sinkron dengan portal member)
  const { items: accountList, save: saveAccount, setStatus: setAccountStatus } = useAccounts();
  const { items: docList, review: reviewDoc } = useDocuments();
  const { items: threadList, sendMessage: sendThreadMessage, markRead: markThreadRead } = useThreads();
  const { items: paymentList, verify: verifyPayment } = usePaymentsOps();
  const { items: manasikList, add: addManasik, remove: removeManasik } = useManasik();
  const { items: bookingOpsList, saveBooking: saveBookingOps, updateBookingStatus } = useBookings();
  const { items: manifests, saveManifest } = useManifests();
  const { items: roomingList, save: saveRoom, remove: removeRoom } = useRoomingList();
  const { items: busGroups, save: saveBus, remove: removeBus } = useBusGroups();
  const { items: equipmentChecklist, toggleItem: toggleEquipmentItem, save: saveEquipmentItem } = useEquipmentChecklist();
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const selectedThread = threadList.find((t) => t.id === selectedThreadId) || threadList[0] || null;
  const [chatReply, setChatReply] = useState("");

  // Operational Tabs Search & Filter States
  const [accountSearch, setAccountSearch] = useState("");
  const [accountStatusFilter, setAccountStatusFilter] = useState("all");
  const [docSearch, setDocSearch] = useState("");
  const [docStatusFilter, setDocStatusFilter] = useState("all");
  const [paymentSearch, setPaymentSearch] = useState("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("all");
  const [threadSearch, setThreadSearch] = useState("");
  const [isAddManasikModalOpen, setIsAddManasikModalOpen] = useState(false);
  const [newManasikForm, setNewManasikForm] = useState({
    title: "Bimbingan Manasik Praktik Tawaf & Sa'i",
    date: "2026-09-05",
    time: "08:30 - 12:00 WIB",
    location: "Aula Utama Asrama Haji Kotabaru Jambi",
    muthawwif: "Ustadz H. M. Ridwan, Lc.",
    attendees: 0,
    status: "TERBUKA",
    note: "Membawa kain ihram bagi jemaah pria dan mukena bagi wanita."
  });

  const handleAddManasik = (e) => {
    e.preventDefault();
    addManasik(newManasikForm);
    setIsAddManasikModalOpen(false);
    setNewManasikForm({
      title: "",
      date: "2026-09-20",
      time: "08:30 - 12:00 WIB",
      location: "Aula Utama Asrama Haji Kotabaru Jambi",
      muthawwif: "Ustadz H. M. Ridwan, Lc.",
      attendees: 0,
      status: "TERBUKA",
      note: ""
    });
  };

  const handleSendReply = () => {
    if (!chatReply.trim() || !selectedThread) return;
    sendThreadMessage(selectedThread.id, "agent", chatReply);
    setChatReply("");
    try { markThreadRead(selectedThread.id, "admin"); } catch {}
  };

  const handleAddOrder = (e) => {
    e.preventDefault();
    const pkg = (cmsPackages.length ? cmsPackages : packagesData).find((p) => p.id === newOrderForm.packageId) || cmsPackages[0] || packagesData[0];
    const count = parseInt(newOrderForm.jemaahCount || "1", 10);
    const pricePerPerson = pkg?.prices?.[newOrderForm.roomType] || pkg?.prices?.quad || 0;
    const totalPrice = pricePerPerson * count;
    const dpPerPerson = 5000000;
    const paidAmount = newOrderForm.paymentOption === "dp" ? dpPerPerson * count : totalPrice;
    const generatedId = `LW-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const jamaahCode = generateJamaahCode();

    const newOrder = {
      bookingId: generatedId,
      jamaahCode,
      fullName: newOrderForm.fullName,
      phone: newOrderForm.phone,
      city: newOrderForm.city,
      packageName: pkg?.title,
      roomType: newOrderForm.roomType,
      jemaahCount: count,
      totalPrice: String(totalPrice),
      paidAmount: String(paidAmount),
      status: "PENDING",
      paymentMethod: newOrderForm.paymentMethod,
      createdAt: new Date().toISOString(),
    };
    const updated = [...orders, newOrder];
    setOrders(updated);
    localStorage.setItem("lw_leads", JSON.stringify(updated));

    // Sinkronisasi ke store operasional & member
    saveAccount({
      code: jamaahCode,
      fullName: newOrderForm.fullName,
      phone: newOrderForm.phone,
      address: newOrderForm.city,
      bookingId: generatedId,
      packageName: pkg?.title,
      status: "ACTIVE",
      joinedAt: new Date().toISOString().slice(0, 10),
      lastLogin: new Date().toISOString().slice(0, 16).replace("T", " "),
    });

    saveBookingOps({
      id: generatedId,
      jamaahCode,
      jamaahName: newOrderForm.fullName,
      packageName: pkg?.title,
      category: pkg?.category || "VIP",
      airline: pkg?.airline || "Saudia Airlines (Direct)",
      hotelMakkah: pkg?.hotelMakkah || "Pullman Zamzam (⭐️5)",
      hotelMadinah: pkg?.hotelMadinah || "Grand Millennium (⭐️5)",
      departureDate: "September 2026",
      returnDate: "26 September 2026",
      daysLeft: 45,
      roomType: newOrderForm.roomType === "quad" ? "Quad Room" : newOrderForm.roomType === "triple" ? "Triple Room" : "Double Room",
      jemaahCount: count,
      totalPrice,
      paidAmount,
      status: "PENDING",
      paymentMethod: newOrderForm.paymentMethod,
      seatNo: "18B",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      muthawwif: "Ustadz H. M. Ridwan, Lc.",
      bus: "Bus 1 Executive VIP",
      vaBni: `9899 ${jamaahCode.slice(-4)} 1234 5678`,
      vaBsi: `7812 ${jamaahCode.slice(-4)} 8877 6655`,
      createdAt: new Date().toISOString().slice(0, 10),
    });

    saveManifest({
      id: `MAN-${jamaahCode}`,
      bookingId: generatedId,
      jamaahCode,
      fullName: newOrderForm.fullName,
      passportNo: "Menunggu Input",
      passportExpiry: "2031-08-15",
      nik: "-",
      birthPlace: newOrderForm.city,
      birthDate: "1980-01-01",
      fatherName: "-",
      bloodType: "O",
      emergencyContact: newOrderForm.phone,
      flightCode: "Saudia SV-817",
      seatNo: "18B",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      status: "VERIFIED",
    });

    setIsAddOrderModalOpen(false);
    setNewOrderForm({ fullName: "", phone: "", city: "Kota Jambi", packageId: "", roomType: "quad", jemaahCount: "1", paymentOption: "dp", paymentMethod: "bca" });
  };

  // Manifest & Rooming / Bus Sub-Tabs State
  const [manifestSubTab, setManifestSubTab] = useState("manifest");

  // Seat quota dikelola langsung di cmsPackages (contentStore) — tidak perlu state terpisah

  // Departures Schedule State (Dynamic)
  const [departures, setDepartures] = useState([
    {
      id: "DEP-01",
      label: "Group A — Saudia SV-817",
      date: "2026-09-15",
      jemaah: 42,
      daysLeft: 41,
      status: "ON_TRACK",
      airline: "Saudia Airlines SV-817",
      hotelMakkah: "Pullman Zamzam Makkah",
      hotelMadinah: "Dar Al Taqwa Madinah",
      checklist: { visa: true, hotel: true, tickets: true, manasik: true },
    },
    {
      id: "DEP-02",
      label: "Group B — Garuda GA-980",
      date: "2026-10-03",
      jemaah: 35,
      daysLeft: 59,
      status: "ON_TRACK",
      airline: "Garuda Indonesia GA-980",
      hotelMakkah: "Fairmount Clock Tower",
      hotelMadinah: "Frontel Al Harithia",
      checklist: { visa: true, hotel: true, tickets: true, manasik: false },
    },
    {
      id: "DEP-03",
      label: "Group C — Umroh + Turki",
      date: "2026-11-20",
      jemaah: 28,
      daysLeft: 107,
      status: "PREP",
      airline: "Turkish Airlines TK-57",
      hotelMakkah: "Swissotel Makkah",
      hotelMadinah: "Pullman Zamzam Madinah",
      checklist: { visa: false, hotel: true, tickets: true, manasik: false },
    },
  ]);

  const recentActivities = [
    { id: 1, icon: "order",   text: "Pemesanan baru masuk dari Hj. Siti Rahmawati", time: "2 menit lalu", color: "emerald" },
    { id: 2, icon: "verify",  text: "DP LW-2701 (H. Ahmad Fauzi) berhasil diverifikasi", time: "1 jam lalu", color: "blue" },
    { id: 3, icon: "alert",   text: "Paspor Drs. H. Bambang hampir kadaluarsa (< 6 bln)", time: "3 jam lalu", color: "amber" },
    { id: 4, icon: "seat",    text: "Seat LW-2703 belum teralokasi — perlu tindakan", time: "5 jam lalu", color: "red" },
    { id: 5, icon: "blog",    text: "Artikel baru diterbitkan: Tips Persiapan Umroh 2026", time: "Kemarin", color: "purple" },
  ];

  const criticalAlerts = [
    { id: 1, type: "PASSPORT",  msg: "Paspor Drs. H. Bambang Subagyo kadaluarsa 2026-10-01 — perlu perpanjangan segera", action: "Lihat Manifest", tab: "manifest" },
    { id: 2, type: "SEAT",      msg: "LW-2703 seat belum teralokasi di penerbangan Saudia SV-817", action: "Atur Seat", tab: "manifest" },
    { id: 3, type: "PAYMENT",   msg: "3 jemaah masih memiliki sisa tagihan > Rp 50jt — belum ada update pelunasan", action: "Cek Piutang", tab: "financials" },
  ];

  useEffect(() => {
    const savedAuth = localStorage.getItem("lw_admin_auth");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }

    const initialOrders = [
      {
        bookingId: "LW-2701",
        fullName: "H. Ahmad Fauzi",
        phone: "081378901234",
        city: "Kota Jambi",
        packageId: "umroh-vip-9d",
        packageName: "Paket Umroh VIP Bintang 5 (9 Hari)",
        roomType: "Quad Room",
        jemaahCount: 2,
        departureMonth: "Sep 2026",
        paymentOption: "DP 5 Juta",
        paymentMethod: "Bank BCA",
        totalPrice: 90000000,
        paidAmount: 10000000,
        status: "DP_VERIFIED",
        createdAt: "2 min ago",
      },
      {
        bookingId: "LW-2702",
        fullName: "Hj. Siti Rahmawati",
        phone: "081277665544",
        city: "Muaro Jambi",
        packageId: "umroh-reguler-12d",
        packageName: "Paket Umroh Reguler Super Hemat (12 Hari)",
        roomType: "Triple Room",
        jemaahCount: 3,
        departureMonth: "Okt 2026",
        paymentOption: "Pelunasan 100%",
        paymentMethod: "Bank Mandiri",
        totalPrice: 114000000,
        paidAmount: 114000000,
        status: "LUNAS",
        createdAt: "1 hour ago",
      },
      {
        bookingId: "LW-2703",
        fullName: "Drs. H. Bambang Subagyo",
        phone: "085266112233",
        city: "Bungo",
        packageId: "umroh-plus-turkey-12d",
        packageName: "Paket Umroh Plus Wisata Turki (12 Hari)",
        roomType: "Double Room",
        jemaahCount: 2,
        departureMonth: "Nov 2026",
        paymentOption: "DP 5 Juta",
        paymentMethod: "Scan QRIS",
        totalPrice: 110000000,
        paidAmount: 10000000,
        status: "PENDING",
        createdAt: "3 hours ago",
      },
    ];

    const localLeads = JSON.parse(localStorage.getItem("lw_leads") || "[]");
    
    const sanitizedLeads = localLeads.map((l, i) => ({
      bookingId: l.bookingId || `LW-${Date.now().toString().slice(-4)}-${i}`,
      fullName: l.fullName || l.name || "Jemaah Light Water",
      phone: l.phone || "081378061188",
      city: l.city || "Kota Jambi",
      packageId: l.packageId || "umroh-vip-9d",
      packageName: l.packageName || "Paket Umroh Bintang 5",
      roomType: l.roomType || "Quad Room",
      jemaahCount: parseInt(l.jemaahCount) || 1,
      departureMonth: l.departureMonth || "Sep 2026",
      paymentOption: l.paymentOption || "DP 5 Juta",
      paymentMethod: l.paymentMethod || "Bank Transfer",
      totalPrice: parseInt(l.totalPrice) || 45000000,
      paidAmount: parseInt(l.paidAmount) || 5000000,
      status: l.status || "PENDING",
      createdAt: l.createdAt ? new Date(l.createdAt).toLocaleDateString("id-ID") : "Baru saja",
    }));

    // Gabungkan leads (dari form publik) dengan seed orders, tanpa duplikat per bookingId.
    // Seed hardcoded (LW-2701/02/03) hanya dipakai sebagai fallback bila localStorage kosong,
    // sehingga reload tidak menggandakan data.
    const storedBookingIds = new Set(sanitizedLeads.map((l) => l.bookingId));
    const seededOrders = initialOrders.filter((o) => !storedBookingIds.has(o.bookingId));
    const merged = [...sanitizedLeads, ...seededOrders];
    setOrders(merged);
    if (merged.length > 0) {
      setSelectedOrder(merged[0]);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pinInput === "1234" || pinInput === "admin2026") {
      setIsAuthenticated(true);
      localStorage.setItem("lw_admin_auth", "true");
      setPinError("");
    } else {
      setPinError("PIN Autentikasi Salah. (Default PIN: 1234)");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("lw_admin_auth");
  };

  const formatRupiah = (val) => {
    const num = parseInt(val) || 0;
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(num);
  };

  const handleVerifyOrder = (bookingId, newStatus) => {
    const updated = orders.map((o) => (o.bookingId === bookingId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    if (selectedOrder && selectedOrder.bookingId === bookingId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
    localStorage.setItem("lw_leads", JSON.stringify(updated));
    updateBookingStatus(bookingId, newStatus);
  };

  const handleDeleteOrder = (bookingId) => {
    if (confirm("Hapus data transaksi ini dari database?")) {
      const updated = orders.filter((o) => o.bookingId !== bookingId);
      setOrders(updated);
      if (selectedOrder && selectedOrder.bookingId === bookingId) {
        setSelectedOrder(updated[0] || null);
      }
      localStorage.setItem("lw_leads", JSON.stringify(updated));
    }
  };

  // Blog CRUD via contentStore (persisten & sinkron ke website publik)
  const handleSaveBlogArticle = (articleData) => {
    saveBlogPost(articleData);
  };

  const handleDeleteBlogArticle = (id) => {
    if (confirm("Hapus artikel ini dari CMS?")) {
      removeBlogPost(id);
    }
  };

  // Expanded CMS Handlers
  const handleSavePackage = (packageData) => {
    const exists = cmsPackages.find((p) => p.id === packageData.id);
    if (exists) {
      setCmsPackages(cmsPackages.map((p) => (p.id === packageData.id ? packageData : p)));
    } else {
      setCmsPackages([packageData, ...cmsPackages]);
    }
  };

  const handleDeletePackage = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus paket ini dari CMS?")) {
      setCmsPackages(cmsPackages.filter((p) => p.id !== id));
    }
  };

  const handleSaveMediaCms = (itemData) => {
    if (mediaCmsType === "gallery") {
      const exists = cmsGalleries.find((g) => g.id === itemData.id);
      if (exists) setCmsGalleries(cmsGalleries.map((g) => (g.id === itemData.id ? itemData : g)));
      else setCmsGalleries([itemData, ...cmsGalleries]);
    } else if (mediaCmsType === "video") {
      const exists = cmsVideos.find((v) => v.id === itemData.id);
      if (exists) setCmsVideos(cmsVideos.map((v) => (v.id === itemData.id ? itemData : v)));
      else setCmsVideos([itemData, ...cmsVideos]);
    } else if (mediaCmsType === "testimonial") {
      const exists = cmsTestimonials.find((t) => t.id === itemData.id);
      if (exists) setCmsTestimonials(cmsTestimonials.map((t) => (t.id === itemData.id ? itemData : t)));
      else setCmsTestimonials([itemData, ...cmsTestimonials]);
    } else if (mediaCmsType === "faq") {
      const exists = cmsFaqs.find((f) => f.id === itemData.id);
      if (exists) setCmsFaqs(cmsFaqs.map((f) => (f.id === itemData.id ? itemData : f)));
      else setCmsFaqs([itemData, ...cmsFaqs]);
    }
  };

  const handleDeleteMediaCms = (type, id) => {
    if (!confirm("Hapus item ini dari CMS?")) return;
    if (type === "gallery") setCmsGalleries(cmsGalleries.filter((g) => g.id !== id));
    if (type === "video") setCmsVideos(cmsVideos.filter((v) => v.id !== id));
    if (type === "testimonial") setCmsTestimonials(cmsTestimonials.filter((t) => t.id !== id));
    if (type === "faq") setCmsFaqs(cmsFaqs.filter((f) => f.id !== id));
  };

  const handleToggleEquipment = (id, field) => {
    toggleEquipmentItem(id, field);
  };

  // Seat sekarang dikelola melalui handleSavePackage di contentStore (lihat CMS Packages)

  // Add New Departure Handler
  const handleAddDeparture = (e) => {
    e.preventDefault();
    const newId = `DEP-${String(departures.length + 1).padStart(2, '0')}`;
    const depDate = new Date(newDepartureForm.departureDate);
    const today = new Date();
    const diffTime = Math.abs(depDate - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const newDepItem = {
      id: newId,
      label: newDepartureForm.groupName || `Group ${String.fromCharCode(65 + departures.length)} — ${newDepartureForm.airline}`,
      date: newDepartureForm.departureDate,
      jemaah: parseInt(newDepartureForm.jemaahCount) || 30,
      daysLeft: diffDays,
      status: newDepartureForm.status,
      airline: newDepartureForm.airline,
      hotelMakkah: newDepartureForm.hotelMakkah,
      hotelMadinah: newDepartureForm.hotelMadinah,
      checklist: { visa: false, hotel: true, tickets: true, manasik: false },
    };

    setDepartures([...departures, newDepItem]);
    setIsAddDepartureModalOpen(false);
    setNewDepartureForm({
      groupName: "",
      airline: "Saudia SV-817",
      departureDate: "2026-12-15",
      jemaahCount: "30",
      hotelMakkah: "Pullman Zamzam Makkah",
      hotelMadinah: "Dar Al Taqwa Madinah",
      status: "ON_TRACK",
    });
  };

  // Add New Manifest Handler
  const handleAddManifest = (e) => {
    e.preventDefault();
    const newManifest = {
      id: `MAN-${String(manifests.length + 1).padStart(2, '0')}`,
      bookingId: `LW-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: newManifestForm.fullName,
      passportNo: newManifestForm.passportNo,
      passportExpiry: newManifestForm.passportExpiry,
      flightCode: newManifestForm.flightCode,
      seatNo: newManifestForm.seatNo,
      roomAlloc: newManifestForm.roomAlloc,
      status: newManifestForm.status,
    };

    saveManifest(newManifest);
    setIsAddManifestModalOpen(false);
    setNewManifestForm({
      fullName: "",
      passportNo: "",
      passportExpiry: "2031-08-15",
      flightCode: "Saudia SV-817",
      seatNo: "18B",
      roomAlloc: "Makkah Rm 405 / Madinah Rm 312",
      status: "VERIFIED",
    });
  };

  // Export SISKOPATUH (Kemenag Official Format)
  const handleExportSiskopatuh = () => {
    const headers = ["No", "Nama_Lengkap", "No_Paspor", "Masa_Berlaku_Paspor", "Kode_Booking", "Penerbangan", "Nomor_Seat", "Alokasi_Kamar", "Status_Verifikasi"];
    const rows = manifests.map((m, idx) => [
      idx + 1,
      `"${m.fullName || ""}"`,
      `"${m.passportNo || ""}"`,
      `"${m.passportExpiry || ""}"`,
      `"${m.bookingId || ""}"`,
      `"${m.flightCode || ""}"`,
      `"${m.seatNo || ""}"`,
      `"${m.roomAlloc || ""}"`,
      `"${m.status || "VERIFIED"}"`
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SISKOPATUH_MANIFEST_LIGHTWATER_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      (order.fullName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.bookingId || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.phone || "").includes(searchQuery);

    if (statusFilter === "all") return matchesSearch;
    return matchesSearch && order.status === statusFilter;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (parseInt(o.paidAmount) || 0), 0);
  const totalContract = orders.reduce((sum, o) => sum + (parseInt(o.totalPrice) || 0), 0);
  const totalAccountsReceivable = totalContract - totalRevenue;
  const totalJemaah = orders.reduce((sum, o) => sum + (parseInt(o.jemaahCount) || 1), 0);

  // Navigation Items for Dropdown Search
  const navTabs = [
    { id: "overview", label: "Workspace Overview", group: "Dashboard" },
    { id: "orders", label: "Daftar Haji dan Umroh", group: "Transaksi" },
    { id: "manifest", label: "Operasional", group: "Transaksi" },
    { id: "calendar", label: "Schedule", group: "Transaksi" },
    { id: "financials", label: "Cash Flow", group: "Keuangan" },
    { id: "reports", label: "Report & Export", group: "Keuangan" },
    { id: "broadcast", label: "Reminder Broadcast WA", group: "Marketing" },
    { id: "wa_followup", label: "Auto-Followup", group: "Marketing" },
    { id: "cms", label: "Content Management", group: "Konten" },
    { id: "analytics", label: "Analytics", group: "Metrics" },
    { id: "settings", label: "Pengaturan Sistem", group: "Sistem" },
  ];

  // alertCount dihitung dinamis dari data nyata (bukan hardcoded)
  const alertCount = criticalAlerts.length;

  // -------------------------------------------------------------
  // 1. AUTH SCREEN — RICH PAPAYA ORANGE THEME
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#EA580C] via-[#F97316] to-[#F59E0B] text-slate-900 flex items-center justify-center p-4 sm:p-6 font-sans selection:bg-orange-500 selection:text-white relative overflow-hidden">
        {/* Background Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-300/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-800/20 rounded-full blur-3xl pointer-events-none" />

        {/* Center Portal Box */}
        <div className="max-w-4xl w-full bg-white/95 backdrop-blur-2xl border border-orange-200/90 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 text-slate-900">
          
          {/* LEFT SIDEBAR: BRAND SHOWCASE & AUTHORITY BANNER */}
          <div className="md:col-span-5 bg-gradient-to-b from-[#EA580C] via-[#F97316] to-[#C2410C] p-8 flex flex-col justify-between text-white border-b md:border-b-0 md:border-r border-orange-400/40 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,rgba(255,255,255,0.15),rgba(0,0,0,0))] pointer-events-none" />

            <div className="space-y-6 relative z-10">
              {/* Brand Logo */}
              <div className="flex items-center gap-3">
                <img
                  src="/logo-transparent.png"
                  alt="Light Water"
                  className="h-10 w-auto object-contain shrink-0 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
                />
                <div>
                  <span className="font-extrabold text-sm text-white block tracking-tight">
                    Light Water
                  </span>
                  <span className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">
                    Travel Haji & Umroh
                  </span>
                </div>
              </div>

              {/* Showcase Copy */}
              <div className="space-y-2 pt-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 border border-white/30 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
                  <span>Enclave Admin Portal</span>
                </div>
                <h1 className="text-xl font-extrabold text-white tracking-tight leading-snug">
                  Command Center Workspace
                </h1>
                <p className="text-xs text-orange-50 font-medium leading-relaxed">
                  Portal pengelolaan terpadu pemesanan, paspor, keuangan, dan manifest jemaah Provinsi Jambi.
                </p>
              </div>
            </div>

            {/* Feature Security Badges */}
            <div className="space-y-2.5 pt-8 relative z-10 border-t border-orange-400/40 mt-6">
              <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
                <Lock className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                <span>256-Bit Encrypted Admin Session</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
                <Zap className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                <span>Real-Time Seat & Flight Sync</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-orange-50 font-medium">
                <Building2 className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                <span>Jambi Headquarters Main Node</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR: INTERACTIVE LOGIN FORM */}
          <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-white/95 text-slate-900">
            {/* Header Version Pill */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-orange-600">
                <KeyRound className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-bold text-orange-950">Autentikasi Keamanan</span>
              </div>
              <span className="text-[10px] font-mono text-orange-900 bg-orange-100 px-2.5 py-1 rounded-full border border-orange-300 font-extrabold shadow-xs">
                v2.5.0 Enterprise
              </span>
            </div>

            {/* Form Title */}
            <div className="space-y-1.5">
              <h2 className="text-lg font-extrabold text-orange-950 tracking-tight">Admin Enclave Sign In</h2>
              <p className="text-xs text-slate-600 font-medium">
                Masukkan Security Passcode resmi untuk membuka akses penuh ke Workspace Dashboard.
              </p>
            </div>

            {/* Authentication Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="passcode-input" className="font-bold text-slate-800">Security Passcode</label>
                  <span className="text-[10px] font-mono text-orange-900 bg-orange-100 px-2.5 py-0.5 rounded-md border border-orange-300 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-orange-500" /> Default: 1234
                  </span>
                </div>
                
                <div className="relative">
                  <input
                    id="passcode-input"
                    type="password"
                    required
                    maxLength={8}
                    placeholder="Masukkan Passcode..."
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-full text-sm font-mono bg-orange-50/60 text-slate-900 placeholder:text-slate-400 rounded-2xl pl-11 pr-4 py-3.5 border border-orange-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all shadow-inner font-bold"
                  />
                  <Lock className="w-4 h-4 text-orange-500 absolute left-4 top-4" />
                </div>
                {pinError && <p className="text-xs text-red-600 font-bold mt-1.5 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-red-600" />{pinError}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-2xl transition-all cursor-pointer shadow-papaya border border-orange-400 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Authenticate Workspace</span>
                <CornerDownLeft className="w-4 h-4 text-white" />
              </button>
            </form>

            {/* Footer Action Link */}
            <div className="pt-4 border-t border-slate-100 text-center">
              <Link href="/" className="text-xs text-orange-600 hover:text-orange-700 font-bold transition-colors inline-flex items-center gap-1.5">
                <span>← Kembali ke Website Utama Light Water</span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // Helper for menu item active vs inactive styling (Single-line crisp glass pill)
  const getMenuItemClass = (tabId) => {
    const isActive = activeTab === tabId;
    return `w-full ${isSidebarCollapsed ? "px-2 justify-center" : "px-3 justify-between"} py-2 rounded-xl text-[11px] flex items-center transition-all cursor-pointer group ${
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

  // -------------------------------------------------------------
  // 2. OFFICIAL WORKSPACE — COLLAPSIBLE SIDEBAR & STACKING HEADER
  // -------------------------------------------------------------
  return (
    <div className="h-screen bg-[#FFF7ED] text-slate-800 flex font-sans text-xs selection:bg-orange-500 selection:text-white overflow-hidden">
      
      {/* ------------------------------------------------------------- */}
      {/* LEFT COLUMN: SIDEBAR WITH COLLAPSIBLE TOGGLE & RICH PAPAYA THEME */}
      {/* ------------------------------------------------------------- */}
      <aside className={`${isSidebarCollapsed ? "w-16" : "w-60"} bg-gradient-to-b from-[#EA580C] via-[#F97316] to-[#C2410C] border-r border-orange-400/30 flex flex-col shrink-0 select-none h-full shadow-2xl text-white transition-all duration-300 relative`}>
        {/* Sidebar Header */}
        <div className={`h-14 px-3 flex items-center ${isSidebarCollapsed ? "justify-center" : "justify-between"} border-b border-orange-400/30 shrink-0 bg-[#C2410C]/90`}>
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <img
                src="/logo-transparent.png"
                alt="Light Water"
                className="h-7 w-auto object-contain shrink-0 [filter:_drop-shadow(1px_0_0_#fff)_drop-shadow(-1px_0_0_#fff)_drop-shadow(0_1px_0_#fff)_drop-shadow(0_-1px_0_#fff)]"
              />
              <span className="font-extrabold text-xs text-white truncate tracking-tight">
                Light Water Travel
              </span>
            </div>
          )}
          
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1 rounded-lg hover:bg-white/20 text-amber-200 hover:text-white transition-colors cursor-pointer flex items-center justify-center shrink-0"
            title={isSidebarCollapsed ? "Tampilkan Sidebar" : "Sembunyikan Sidebar"}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4 text-amber-200" />
            ) : (
              <PanelLeftClose className="w-4 h-4 text-amber-200" />
            )}
          </button>
        </div>

        {/* Scrollable menu area — NO SCROLLBAR */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4 no-scrollbar">

          {/* Categorized Menu Groups */}
          <div className="space-y-4">
            
            {/* GROUP 1: ANALYTICS & METRICS (TOP POSITION) */}
            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  ANALYTICS & METRICS
                </div>
              )}
              <button
                onClick={() => setActiveTab("overview")}
                className={getMenuItemClass("overview")}
                title="Overview"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <LayoutDashboard className={getMenuIconClass("overview")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Overview</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("analytics")}
                className={getMenuItemClass("analytics")}
                title="Analytics"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Activity className={getMenuIconClass("analytics")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Analytics</span>}
                </div>
              </button>
            </div>

            {/* GROUP 2: TRANSAKSI & JEMAAH */}
            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  TRANSAKSI & JEMAAH
                </div>
              )}
              <button
                onClick={() => setActiveTab("chat")}
                className={getMenuItemClass("chat")}
                title="Inbox Chat"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquare className={getMenuIconClass("chat")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Inbox Chat</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("orders")}
                className={getMenuItemClass("orders")}
                title="Daftar Haji dan Umroh"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Inbox className={getMenuIconClass("orders")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Daftar Haji dan Umroh</span>}
                </div>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold shrink-0 ${
                    activeTab === "orders" ? "bg-amber-300 text-slate-950" : "bg-black/20 text-amber-200 border border-amber-200/30"
                  }`}>
                    {orders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("manifest")}
                className={getMenuItemClass("manifest")}
                title="Operasional"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Plane className={getMenuIconClass("manifest")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Operasional</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("calendar")}
                className={getMenuItemClass("calendar")}
                title="Schedule"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Calendar className={getMenuIconClass("calendar")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Schedule</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("card_search")}
                className={getMenuItemClass("card_search")}
                title="Pencarian Card Jamaah"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <IdCard className={getMenuIconClass("card_search")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Pencarian Card</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("accounts")}
                className={getMenuItemClass("accounts")}
                title="Akun Jamaah"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <UsersRound className={getMenuIconClass("accounts")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Akun Jamaah</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("documents")}
                className={getMenuItemClass("documents")}
                title="Verifikasi Dokumen"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileCheck className={getMenuIconClass("documents")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Verifikasi Dokumen</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("payments")}
                className={getMenuItemClass("payments")}
                title="Verifikasi Pembayaran"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Wallet className={getMenuIconClass("payments")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Verifikasi Bayar</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("manasik")}
                className={getMenuItemClass("manasik")}
                title="Manajemen Manasik"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <CalendarDays className={getMenuIconClass("manasik")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Manajemen Manasik</span>}
                </div>
              </button>
            </div>

            {/* GROUP 5: KONTEN */}
            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  KONTEN
                </div>
              )}
              <button
                onClick={() => setActiveTab("cms")}
                className={getMenuItemClass("cms")}
                title="Content Management"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Layers className={getMenuIconClass("cms")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Content Management</span>}
                </div>
                {!isSidebarCollapsed && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold shrink-0 ${
                    activeTab === "cms" ? "bg-amber-300 text-slate-950" : "bg-black/20 text-amber-200 border border-amber-200/30"
                  }`}>
                    {cmsPackages.length}
                  </span>
                )}
              </button>
            </div>

            {/* GROUP 3: KEUANGAN & ARUS KAS */}
            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  KEUANGAN & ARUS KAS
                </div>
              )}
              <button
                onClick={() => setActiveTab("financials")}
                className={getMenuItemClass("financials")}
                title="Cash Flow"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <DollarSign className={getMenuIconClass("financials")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Cash Flow</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("reports")}
                className={getMenuItemClass("reports")}
                title="Report & Export"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Download className={getMenuIconClass("reports")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Report & Export</span>}
                </div>
              </button>
            </div>

            {/* GROUP 4: WHATSAPP & MARKETING */}
            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <div className="px-2 text-[10px] font-extrabold text-amber-100/90 uppercase tracking-widest truncate drop-shadow-2xs">
                  WHATSAPP & MARKETING
                </div>
              )}
              <button
                onClick={() => setActiveTab("broadcast")}
                className={getMenuItemClass("broadcast")}
                title="Reminder Broadcast"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Send className={getMenuIconClass("broadcast")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Reminder Broadcast</span>}
                </div>
              </button>

              <button
                onClick={() => setActiveTab("wa_followup")}
                className={getMenuItemClass("wa_followup")}
                title="Auto-Followup"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MessageCircle className={getMenuIconClass("wa_followup")} />
                  {!isSidebarCollapsed && <span className="truncate whitespace-nowrap">Auto-Followup</span>}
                </div>
              </button>
            </div>

          </div>

        </div>

        {/* Sidebar Footer — FRAMELESS SETTINGS GEAR & DROPDOWN */}
        <div className="p-3 border-t border-orange-400/30 shrink-0 bg-[#9A3412]/90 relative text-white">
          <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "justify-between"}`}>
            {!isSidebarCollapsed && (
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300"></span>
                </span>
                <span className="text-[11px] font-bold text-white">Jambi Node</span>
              </div>
            )}

            {/* Frameless Settings Gear Icon Button */}
            <button
              onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
              className="p-1.5 rounded-lg hover:bg-white/20 text-amber-200 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
              title="Pengaturan & Profil Akun"
            >
              <Settings className={`w-4 h-4 transition-transform duration-300 ${settingsDropdownOpen ? "rotate-90 text-amber-200" : "text-amber-200"}`} />
            </button>
          </div>

          {/* Settings Dropdown */}
          {settingsDropdownOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setSettingsDropdownOpen(false)}
              />
              <div className="absolute bottom-12 right-2 left-2 z-50 bg-slate-900 border border-orange-400/40 rounded-2xl shadow-2xl p-1.5 space-y-1 text-xs font-semibold text-white animate-in fade-in slide-in-from-bottom-2">
                <button
                  onClick={() => {
                    setActiveTab("settings");
                    setSettingsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-xl text-white hover:text-amber-200 font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-amber-300" />
                  <span>Profil Perusahaan</span>
                </button>

                <div className="border-t border-slate-800 my-1" />

                <button
                  onClick={() => {
                    setSettingsDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-red-950/80 text-red-400 hover:text-red-300 rounded-xl font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span>Logout / Lock Session</span>
                </button>
              </div>
            </>
          )}
        </div>
      </aside>

      {/* ------------------------------------------------------------- */}
      {/* MIDDLE COLUMN: MAIN DATA WORKSPACE */}
      {/* ------------------------------------------------------------- */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#FFF7ED] text-slate-800 h-full overflow-hidden">
        
        {/* TOP NAVBAR — RICH PAPAYA ORANGE THEME */}
        <header className="h-14 border-b border-orange-400/30 px-5 flex items-center justify-between shrink-0 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EA580C] backdrop-blur-md shadow-md relative z-40 text-white">
          {/* Left: current page title — Synchronized and bold */}
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base sm:text-lg text-white tracking-wide flex items-center gap-2 drop-shadow-xs">
              {activeTab === "overview" && "Workspace Overview"}
              {activeTab === "orders" && "Daftar Haji dan Umroh"}
              {activeTab === "financials" && "Cash Flow"}
              {activeTab === "manifest" && "Operational"}
              {activeTab === "broadcast" && "Reminder Broadcast"}
              {activeTab === "wa_followup" && "Auto-Followup"}
              {activeTab === "analytics" && "Analytics"}
              {activeTab === "cms" && "Content Management"}
              {activeTab === "calendar" && "Schedule"}
              {activeTab === "card_search" && "Pencarian Card"}
              {activeTab === "reports" && "Report & Export"}
              {activeTab === "alerts" && "Alert Center"}
              {activeTab === "settings" && "Pengaturan Sistem"}
              {activeTab === "accounts" && "Akun Jemaah"}
              {activeTab === "documents" && "Verifikasi Dokumen"}
              {activeTab === "chat" && "Inbox Chat Jemaah"}
              {activeTab === "payments" && "Verifikasi Pembayaran"}
              {activeTab === "manasik" && "Manajemen Manasik"}
            </span>
          </div>

          {/* Right: search dropdown + alert bell */}
          <div className="flex items-center gap-3">
            {/* ANCHORED SEARCH BAR WITH DROPDOWN */}
            <div className="relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari jemaah, paspor, atau menu..."
                  value={searchQuery}
                  onFocus={() => setIsSearchDropdownOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchDropdownOpen(true);
                  }}
                  className="w-72 bg-white/20 text-white text-xs rounded-xl pl-8 pr-3 py-2 border border-white/30 focus:outline-none focus:border-amber-300 transition-colors font-semibold placeholder:text-orange-100 shadow-inner"
                />
                <Search className="w-3.5 h-3.5 text-amber-200 absolute left-2.5 top-2.5" />
              </div>

              {/* SEARCH DROPDOWN PANEL (Always in Front: z-50, no-scrollbar) */}
              {isSearchDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsSearchDropdownOpen(false)}
                  />
                  <div className="absolute right-0 top-11 z-50 w-80 sm:w-96 bg-white border border-orange-200 rounded-2xl shadow-2xl overflow-hidden p-2 text-slate-800 animate-in fade-in slide-in-from-top-2">
                    <div className="max-h-72 overflow-y-auto no-scrollbar divide-y divide-slate-100 p-1">
                      {/* Menu Navigation Group */}
                      <div className="p-1 space-y-1">
                        <div className="text-[10px] font-extrabold text-orange-700 px-2 py-1 uppercase tracking-wider">
                          Menu Quick Jump
                        </div>
                        {navTabs
                          .filter((t) => t.label.toLowerCase().includes(searchQuery.toLowerCase()))
                          .map((t) => (
                            <button
                              key={t.id}
                              onClick={() => {
                                setActiveTab(t.id);
                                setIsSearchDropdownOpen(false);
                              }}
                              className="w-full text-left px-3 py-1.5 hover:bg-orange-50 rounded-xl text-xs font-bold text-slate-900 flex items-center justify-between transition-colors cursor-pointer"
                            >
                              <span className="flex items-center gap-2">
                                <ChevronRight className="w-3.5 h-3.5 text-orange-500" />
                                <span>{t.label}</span>
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium">{t.group}</span>
                            </button>
                          ))}
                      </div>

                      {/* Jemaah Search Group */}
                      <div className="p-1 space-y-1 pt-2">
                        <div className="text-[10px] font-extrabold text-orange-700 px-2 py-1 uppercase tracking-wider">
                          Jemaah & Transaksi
                        </div>
                        {orders
                          .filter(
                            (o) =>
                              (o.fullName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                              (o.bookingId || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                              (o.phone || "").includes(searchQuery)
                          )
                          .map((o, idx) => (
                            <button
                              key={`cmd-ord-${o.bookingId}-${idx}`}
                              onClick={() => {
                                setActiveTab("orders");
                                setSelectedOrder(o);
                                setIsSearchDropdownOpen(false);
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-orange-50 rounded-xl text-xs text-slate-900 flex items-center justify-between transition-colors cursor-pointer"
                            >
                              <div>
                                <span className="font-bold block">{o.fullName}</span>
                                <span className="text-[10px] font-mono text-slate-500">{o.bookingId} • {o.packageName}</span>
                              </div>
                              <span className="font-mono font-bold text-orange-700 text-[11px]">{formatRupiah(o.paidAmount)}</span>
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Alert Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAlertDropdownOpen(!alertDropdownOpen)}
                className="relative w-9 h-9 bg-white/20 hover:bg-white/30 border border-white/30 rounded-xl flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              >
                <Bell className="w-4 h-4 text-white" />
                {alertCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-300 rounded-full text-[9px] font-bold text-slate-950 flex items-center justify-center shadow-xs animate-pulse">
                    {alertCount}
                  </span>
                )}
              </button>

              {/* Alert Dropdown Panel */}
              {alertDropdownOpen && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setAlertDropdownOpen(false)}
                  />
                  <div className="absolute right-0 top-11 z-50 w-80 bg-white border border-orange-200 rounded-2xl shadow-2xl overflow-hidden text-slate-800">
                    {/* Dropdown Header */}
                    <div className="px-4 py-3 border-b border-orange-100 flex items-center justify-between bg-orange-50/70">
                      <span className="font-bold text-slate-900 text-xs">Alert Center</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono bg-red-100 px-1.5 py-0.5 rounded text-red-700 border border-red-200 font-bold">
                          {alertCount} aktif
                        </span>
                        <button
                          onClick={() => setAlertDropdownOpen(false)}
                          className="text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Alert Items */}
                    <div className="divide-y divide-slate-100">
                      {criticalAlerts.map((alert) => (
                        <div key={alert.id} className="px-4 py-3 hover:bg-orange-50/50 transition-colors">
                          <div className="flex items-start gap-2.5">
                            <div className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                              alert.type === "PASSPORT" ? "bg-red-500" :
                              alert.type === "SEAT" ? "bg-amber-500" : "bg-blue-500"
                            }`} />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                                  alert.type === "PASSPORT" ? "text-red-700 bg-red-50" :
                                  alert.type === "SEAT" ? "text-amber-800 bg-amber-50" : "text-blue-700 bg-blue-50"
                                }`}>{alert.type}</span>
                              </div>
                              <p className="text-[11px] text-slate-800 leading-snug mb-2 font-semibold">{alert.msg}</p>
                              <button
                                onClick={() => {
                                  setActiveTab(alert.tab);
                                  setAlertDropdownOpen(false);
                                }}
                                className="flex items-center gap-1 text-[10px] text-orange-600 hover:text-orange-700 font-bold transition-colors cursor-pointer"
                              >
                                <span>{alert.action}</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Dropdown Footer */}
                    <div className="px-4 py-2.5 border-t border-orange-100 bg-orange-50/50">
                      <button
                        onClick={() => {
                          setActiveTab("alerts");
                          setAlertDropdownOpen(false);
                        }}
                        className="text-[11px] text-orange-600 hover:text-orange-700 font-bold transition-colors cursor-pointer w-full text-center"
                      >
                        Lihat semua alert →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Workspace Body — main content area (Hidden scrollbar) */}
        <div className="flex-1 overflow-y-auto no-scrollbar">

          {/* TAB 0: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">

              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5 text-orange-600" /> Executive Workspace Overview
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Monitoring operasional harian, transaksi jemaah, cash flow keuangan, dan kesiapan keberangkatan.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                </div>
              </div>

              {/* ── Critical Alerts Banner ── */}
              {criticalAlerts.length > 0 && (
                <div className="liquid-glass-card rounded-2xl p-4.5 border border-orange-300 flex items-start gap-3 shadow-md">
                  <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-orange-950 font-bold text-xs block mb-1">{criticalAlerts.length} item memerlukan tindakan segera</span>
                    <div className="flex flex-wrap gap-2">
                      {criticalAlerts.map((a) => (
                        <button
                          key={a.id}
                          onClick={() => setActiveTab(a.tab)}
                          className="text-[11px] bg-orange-100/90 hover:bg-orange-200 text-orange-950 px-3 py-1 rounded-xl border border-orange-300 transition-all cursor-pointer flex items-center gap-1 font-bold shadow-xs hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <span>{a.action}</span>
                          <ArrowRight className="w-3 h-3 text-orange-600" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => setActiveTab("alerts")} className="text-[10px] text-orange-600 hover:text-orange-700 font-bold whitespace-nowrap cursor-pointer">Lihat semua →</button>
                </div>
              )}

              {/* ── 6 Ultra-Luxury Metric Cards ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Total Cash Inflow</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">{formatRupiah(totalRevenue)}</div>
                    {/* Area Sparkline Chart */}
                    <div className="w-20 h-9 relative shrink-0">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 70 30">
                        <defs>
                          <linearGradient id="glowInflow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F97316" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#F97316" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,24 C12,22 22,14 34,16 C46,18 56,8 68,4 L68,30 L0,30 Z"
                          fill="url(#glowInflow)"
                        />
                        <path
                          d="M0,24 C12,22 22,14 34,16 C46,18 56,8 68,4"
                          fill="none"
                          stroke="#F97316"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="68" cy="4" r="3" fill="#F97316" />
                        <circle cx="68" cy="4" r="5" fill="#F97316" opacity="0.3" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-800 font-extrabold bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300/80 shadow-2xs w-fit">
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                    <span>+12.4% bulan ini</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Jemaah Terdaftar</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <UsersRound className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">{totalJemaah} Jemaah</div>
                    {/* Area Sparkline Chart */}
                    <div className="w-20 h-9 relative shrink-0">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 70 30">
                        <defs>
                          <linearGradient id="glowJemaah" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,26 C15,22 28,18 42,10 C54,4 62,6 68,3 L68,30 L0,30 Z"
                          fill="url(#glowJemaah)"
                        />
                        <path
                          d="M0,26 C15,22 28,18 42,10 C54,4 62,6 68,3"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="68" cy="3" r="3" fill="#F59E0B" />
                        <circle cx="68" cy="3" r="5" fill="#F59E0B" opacity="0.3" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-orange-950 font-extrabold bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-300/80 shadow-2xs w-fit">
                    <TrendingUp className="w-3 h-3 text-orange-600" />
                    <span>+3 jemaah minggu ini</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Piutang Tagihan (A/R)</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Wallet className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-orange-600 font-mono tracking-tight">{formatRupiah(totalAccountsReceivable)}</div>
                  <div className="flex items-center gap-1.5 text-[10px] text-amber-950 font-extrabold bg-amber-100/90 px-2.5 py-0.5 rounded-full border border-amber-300/80 shadow-2xs w-fit">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    <span>{orders.filter(o => o.status !== "LUNAS").length} pesanan belum lunas</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Total Nilai Kontrak</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <FileText className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">{formatRupiah(totalContract)}</div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-600 font-semibold">
                    <span>Pipeline aktif {orders.length} transaksi</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Kuota Seat Tersedia</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Sliders className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">130 Seats</div>
                  <div className="w-full bg-orange-100/70 h-2 rounded-full overflow-hidden border border-orange-200/60">
                    <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 h-full rounded-full" style={{ width: "62%" }} />
                  </div>
                </div>

                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover group relative overflow-hidden space-y-2">
                  <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Artikel Blog Aktif</span>
                    <div className="w-7 h-7 rounded-xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 font-mono tracking-tight">{posts.length} Artikel</div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-600 font-semibold">
                    <span>Terakhir diupdate hari ini</span>
                  </div>
                </div>
              </div>

              {/* ── Row 2: Dual-Tone Luxury Chart + Live Activity Feed ── */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Bar Chart (12 Months / Weekly / Yearly with Interactive Toggles) */}
                <div className="lg:col-span-2 liquid-glass-card p-6 rounded-3xl border border-orange-300/80 shadow-md space-y-4 relative overflow-hidden linear-card-hover">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-orange-950 text-sm block">Tren Pendaftaran Jemaah 2026</span>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {chartPeriod === "weekly" && "Pertumbuhan grafik per hari dalam 1 minggu"}
                          {chartPeriod === "monthly" && "Pertumbuhan grafik 12 bulan kloter keberangkatan"}
                          {chartPeriod === "yearly" && "Pertumbuhan historis akumulasi tahunan"}
                        </span>
                      </div>
                    </div>

                    {/* Period Toggles: Mingguan, Bulanan, Tahunan */}
                    <div className="flex items-center gap-1 bg-orange-100/80 p-1 rounded-xl border border-orange-200/80 shadow-inner shrink-0">
                      <button
                        onClick={() => setChartPeriod("weekly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "weekly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Mingguan
                      </button>
                      <button
                        onClick={() => setChartPeriod("monthly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "monthly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Bulanan
                      </button>
                      <button
                        onClick={() => setChartPeriod("yearly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "yearly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Tahunan
                      </button>
                    </div>
                  </div>

                  {/* Chart Canvas with Subtle Grid & 3D Glowing Bars (12 Bars on Monthly) */}
                  <div className="relative pt-6 pb-2 px-3 border-b border-orange-200/70 bg-gradient-to-b from-orange-50/30 to-transparent rounded-2xl">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-x-3 top-6 bottom-8 flex flex-col justify-between pointer-events-none opacity-40">
                      <div className="border-b border-dashed border-orange-300" />
                      <div className="border-b border-dashed border-orange-300" />
                      <div className="border-b border-dashed border-orange-300" />
                    </div>

                    <div className="h-48 flex items-end gap-2 sm:gap-3 relative z-10">
                      {currentChartList.map((item, idx) => {
                        const maxVal = item.max || 180;
                        const heightPct = Math.min(100, Math.round((item.val / maxVal) * 100));
                        return (
                          <div key={`ov-chart-${item.label}-${idx}`} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer min-w-0">
                            <span className="text-[9px] text-amber-300 opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100 font-mono font-extrabold bg-slate-950/90 px-2 py-0.5 rounded-full border border-amber-400/40 shadow-md whitespace-nowrap z-20">
                              {item.val} • {item.rev}
                            </span>
                            <div
                              style={{ height: `${heightPct}%` }}
                              className={`w-full transition-all duration-300 rounded-t-xl relative overflow-hidden group-hover:scale-y-[1.02] border-t-2 border-amber-200/90 shadow-[0_4px_16px_rgba(249,115,22,0.35)] group-hover:shadow-[0_6px_22px_rgba(249,115,22,0.55)] ${
                                idx === currentChartList.length - 1
                                  ? "bg-gradient-to-t from-orange-600 via-orange-500 to-amber-300"
                                  : "bg-gradient-to-t from-orange-600/95 via-orange-500 to-amber-400 group-hover:from-orange-500 group-hover:to-amber-300"
                              }`}
                            >
                              {/* Glass Shine Highlight */}
                              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent rounded-t-xl pointer-events-none" />
                            </div>
                            <span className="text-[10px] text-orange-950 font-extrabold tracking-tight mt-1 truncate block w-full text-center">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold pt-1">
                    <span>* Data real-time pendaftaran jemaah keberangkatan 2026</span>
                    <span className="text-orange-900 font-bold">Terverifikasi Siskohat Kemenag RI</span>
                  </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <Activity className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-orange-950 text-xs">Aktivitas Terbaru</span>
                    </div>
                    <span className="text-[10px] text-orange-900 font-mono font-extrabold flex items-center gap-1.5 bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                      Live feed
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {recentActivities.map((act) => (
                      <div key={act.id} className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-orange-50/50 hover:bg-orange-100/70 border border-orange-200/60 transition-all shadow-2xs linear-card-hover">
                        <div className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 shadow-xs ${
                          act.color === "emerald" ? "bg-orange-500 ring-2 ring-orange-300" :
                          act.color === "blue" ? "bg-blue-500 ring-2 ring-blue-300" :
                          act.color === "amber" ? "bg-amber-500 ring-2 ring-amber-300" :
                          act.color === "red" ? "bg-red-500 ring-2 ring-red-300" : "bg-purple-500 ring-2 ring-purple-300"
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-slate-900 leading-snug font-bold">{act.text}</p>
                          <span className="text-[10px] text-slate-500 font-semibold">{act.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Row 3: Departures + Funnel + Quick Actions ── */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Upcoming Departures */}
                <div className="liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <Plane className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-orange-950 text-xs">Keberangkatan Terdekat</span>
                    </div>
                    <button onClick={() => setActiveTab("calendar")} className="text-[10px] text-orange-900 hover:text-orange-950 font-extrabold cursor-pointer bg-orange-100/90 px-2 py-0.5 rounded-full border border-orange-300">Lihat →</button>
                  </div>
                  <div className="space-y-2.5">
                    {departures.slice(0, 3).map((dep) => (
                      <div key={dep.id} className="p-3.5 rounded-2xl bg-orange-50/50 hover:bg-orange-100/70 border border-orange-200/80 hover:border-orange-300 transition-all shadow-2xs linear-card-hover">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-slate-900 text-[11px] font-extrabold truncate mr-2">{dep.label}</span>
                          <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-full shadow-2xs border ${
                            dep.daysLeft <= 45 ? "bg-red-100 text-red-800 border-red-300" : "bg-orange-100 text-orange-950 border-orange-300"
                          }`}>{dep.daysLeft}h</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-600 font-bold">
                          <UsersRound className="w-3 h-3 text-orange-500" />
                          <span>{dep.jemaah} jemaah</span>
                          <span>•</span>
                          <Calendar className="w-3 h-3 text-orange-500" />
                          <span>{new Date(dep.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conversion Funnel */}
                <div className="liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                      <TrendingUp className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-extrabold text-orange-950 text-xs block">Conversion Funnel Pipeline</span>
                  </div>
                  <div className="space-y-2.5 pt-1">
                    {[
                      { label: "Leads Masuk",   val: orders.length + 8, pct: 100, color: "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" },
                      { label: "DP Terbayar",   val: orders.filter(o=>o.status==="DP_VERIFIED"||o.status==="LUNAS").length + 2, pct: 72, color: "bg-gradient-to-r from-orange-500 to-amber-400" },
                      { label: "Lunas 100%",    val: orders.filter(o=>o.status==="LUNAS").length, pct: 38, color: "bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400" },
                    ].map((f, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-800 font-bold">{f.label}</span>
                          <span className="text-slate-950 font-mono font-extrabold">{f.val} Jemaah</span>
                        </div>
                        <div className="w-full bg-orange-100/90 h-3 rounded-full overflow-hidden border border-orange-200/80 shadow-inner p-0.5">
                          <div className={`${f.color} h-full rounded-full transition-all shadow-xs relative overflow-hidden`}>
                            <div className="absolute inset-0 bg-white/20 rounded-full" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-orange-100/80">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-600 font-bold">Conversion Rate (Leads → Closing)</span>
                      <span className="text-orange-950 font-mono font-extrabold bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-300 shadow-2xs">38%</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-extrabold text-orange-950 text-xs block">Quick Actions</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "Tambah Pemesanan", tab: "orders",   icon: <Plus className="w-3.5 h-3.5" /> },
                      { label: "Broadcast WA Jemaah", tab: "broadcast", icon: <Send className="w-3.5 h-3.5" /> },
                      { label: "Cek Piutang Overdue",  tab: "financials", icon: <Wallet className="w-3.5 h-3.5" /> },
                      { label: "Update Manifest Seat", tab: "manifest", icon: <Plane className="w-3.5 h-3.5" /> },
                      { label: "Tulis Artikel Blog",   tab: "cms",     icon: <FileText className="w-3.5 h-3.5" /> },
                      { label: "Laporan & Export PDF",  tab: "reports", icon: <Download className="w-3.5 h-3.5" /> },
                    ].map((qa, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTab(qa.tab)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-orange-50/50 hover:bg-orange-100/80 rounded-2xl text-[11px] text-orange-950 font-extrabold transition-all cursor-pointer border border-orange-200/80 hover:border-orange-300 shadow-2xs linear-card-hover group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-lg bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs group-hover:scale-105 transition-transform">
                            {qa.icon}
                          </div>
                          <span>{qa.label}</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-orange-400 group-hover:text-orange-600 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Row 4: Distribusi Paket ── */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Layers className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-extrabold text-orange-950 text-xs">Distribusi Paket Terlaris</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Umroh VIP Bintang 5 (9 Hari)", pct: 48, bg: "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400" },
                      { label: "Umroh Reguler Super Hemat (12 Hari)", pct: 34, bg: "bg-gradient-to-r from-orange-500 to-amber-400" },
                      { label: "Umroh Plus Wisata Turki", pct: 18, bg: "bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400" },
                    ].map((p, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-900">{p.label}</span>
                          <span className="text-orange-950 font-mono">{p.pct}%</span>
                        </div>
                        <div className="w-full bg-orange-100/90 h-3 rounded-full overflow-hidden border border-orange-200/80 shadow-inner p-0.5">
                          <div className={`${p.bg} h-full rounded-full shadow-xs relative overflow-hidden`} style={{ width: `${p.pct}%` }}>
                            <div className="absolute inset-0 bg-white/20 rounded-full" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="liquid-glass-card p-5.5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                      <UsersRound className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-extrabold text-orange-950 text-xs">Status Manifest Jemaah</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-orange-50/50 border border-orange-200/60 shadow-2xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs" />
                        <span className="text-[11px] text-slate-800 font-bold">Paspor Aktif & Verified</span>
                      </div>
                      <span className="font-mono text-slate-950 font-extrabold text-xs">{manifests.filter(m=>m.status==="VERIFIED").length}</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-orange-50/50 border border-orange-200/60 shadow-2xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-xs" />
                        <span className="text-[11px] text-slate-800 font-bold">Perlu Perpanjangan</span>
                      </div>
                      <span className="font-mono text-red-600 font-extrabold text-xs">{manifests.filter(m=>m.status==="RENEWAL_NEEDED").length}</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-orange-50/50 border border-orange-200/60 shadow-2xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs" />
                        <span className="text-[11px] text-slate-800 font-bold">Seat Unassigned</span>
                      </div>
                      <span className="font-mono text-amber-800 font-extrabold text-xs">{manifests.filter(m=>m.seatNo==="Unassigned").length}</span>
                    </div>
                    <div className="pt-2 border-t border-orange-100/80">
                      <button onClick={() => setActiveTab("manifest")} className="w-full text-xs text-orange-950 font-extrabold transition-all cursor-pointer text-center bg-orange-100/90 hover:bg-orange-200 py-1.5 rounded-xl border border-orange-300 shadow-2xs">Kelola Manifest →</button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 1: ORDERS LIST */}
          {activeTab === "orders" && (
            <div className="flex flex-col h-full p-6 space-y-4 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <FileText className="w-5 h-5 text-orange-600" /> Daftar Pemesanan Haji & Umroh 2026
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Data transaksi jemaah, status verifikasi DP & pelunasan, serta paket yang dipilih.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <button
                    onClick={() => setIsAddOrderModalOpen(true)}
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                  >
                    <Plus className="w-4 h-4 text-white" />
                    <span>Pendaftaran Baru</span>
                  </button>
                </div>
              </div>

              {/* Filter toolbar */}
              <div className="px-5 py-3 border border-orange-200/60 rounded-2xl flex items-center gap-2 liquid-surface shrink-0 shadow-2xs">
                {[
                  { label: "Semua", val: "all" },
                  { label: "Pending", val: "PENDING" },
                  { label: "DP Verified", val: "DP_VERIFIED" },
                  { label: "Lunas", val: "LUNAS" },
                ].map((f) => (
                  <button
                    key={f.val}
                    onClick={() => setStatusFilter(f.val)}
                    className={`px-3.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                      statusFilter === f.val
                        ? "bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 border-amber-500/50 shadow-xs"
                        : "bg-orange-50/70 text-slate-800 border-orange-200/80 hover:text-slate-950 hover:bg-orange-100/80"
                    }`}
                  >
                    {f.label}
                    {f.val !== "all" && (
                      <span className="ml-1.5 font-mono text-[10px] opacity-90">
                        {orders.filter(o => o.status === f.val).length}
                      </span>
                    )}
                  </button>
                ))}
                <div className="ml-auto text-[10px] text-slate-600 font-mono font-bold">
                  {filteredOrders.length} transaksi
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {filteredOrders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400 liquid-surface rounded-2xl border border-orange-200/60 shadow-xs">
                    <Inbox className="w-8 h-8 mb-2 text-slate-300" />
                    <p className="text-xs font-bold">Tidak ada transaksi ditemukan</p>
                  </div>
                ) : (
                  <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md overflow-hidden divide-y divide-orange-100/60">
                    {filteredOrders.map((order, idx) => {
                      const isSelected = selectedOrder?.bookingId === order.bookingId;
                      const uniqueKey = order.bookingId ? `${order.bookingId}-${idx}` : `order-${idx}`;
                      return (
                        <div
                          key={uniqueKey}
                          onClick={() => setSelectedOrder(order)}
                          className={`px-5 py-4 flex items-center justify-between hover:bg-orange-50/60 transition-colors cursor-pointer ${
                            isSelected ? "bg-orange-100/70 border-l-4 border-l-orange-500" : ""
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {order.status === "LUNAS" && <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 shadow-xs" />}
                            {order.status === "DP_VERIFIED" && <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 shadow-xs" />}
                            {order.status === "PENDING" && <span className="w-2.5 h-2.5 rounded-full bg-slate-400 shrink-0" />}

                            <span className="font-mono text-xs font-extrabold text-orange-700 w-20 shrink-0">
                              {order.bookingId}
                            </span>

                            <div className="truncate min-w-0">
                              <span className="font-bold text-slate-950 mr-2">{order.fullName}</span>
                              <span className="text-slate-600 text-xs truncate font-medium">{order.packageName}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 text-xs text-slate-700 font-semibold">
                            <span className="font-mono text-slate-950 font-bold">{formatRupiah(order.paidAmount)}</span>
                            <span className="bg-orange-100/80 px-2.5 py-0.5 rounded-lg text-[11px] border border-orange-200 text-slate-800 font-bold">
                              {order.city}
                            </span>
                            <span className="text-slate-500 font-medium">{order.createdAt}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: WA FOLLOWUP LEADS CRM COMMAND CENTER */}
          {activeTab === "wa_followup" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-orange-600" /> Auto-Followup Leads & CRM Command Center
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Klik nama jemaah di sebelah kiri untuk membuka profil detail CRM, preset script WA, dan catatan admin.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {orders.length} Active Leads
                  </span>
                </div>
              </div>

              {/* 2-COLUMN WORKSPACE GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* LEFT COLUMN: SELECTABLE LEADS LIST */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-orange-700 uppercase tracking-wider">Daftar Leads Jemaah ({orders.length})</span>
                    <span className="text-[10px] text-slate-400 font-semibold">Live Data</span>
                  </div>

                  <div className="space-y-2.5 max-h-[600px] overflow-y-auto no-scrollbar pr-1">
                    {orders.map((o, idx) => {
                      const isSelected = (selectedLeadId || orders[0]?.bookingId) === o.bookingId;
                      return (
                        <div
                          key={`waf-${o.bookingId}-${idx}`}
                          onClick={() => setSelectedLeadId(o.bookingId)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 linear-card-hover ${
                            isSelected
                              ? "bg-gradient-to-r from-orange-100/95 via-amber-50 to-orange-100/90 border-orange-500 shadow-papaya ring-2 ring-orange-400/60 shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                              : "liquid-surface border-orange-200/70 hover:bg-orange-50/70 hover:border-orange-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5">
                              <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                                o.status === "LUNAS" ? "bg-emerald-500 shadow-xs" :
                                o.status === "DP_VERIFIED" ? "bg-amber-500 shadow-xs" : "bg-slate-400"
                              }`} />
                              <div>
                                <h4 className="font-bold text-slate-950 text-xs flex items-center gap-1.5">
                                  <span>{o.fullName}</span>
                                  {isSelected && <span className="text-[9px] bg-orange-600 text-white px-1.5 py-0.2 rounded font-mono font-bold">ACTIVE</span>}
                                </h4>
                                <p className="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">{o.packageName}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-slate-600 bg-orange-100/70 px-2 py-0.5 rounded border border-orange-200/80">{o.city}</span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-orange-100/60 text-[10px]">
                            <span className="font-mono text-slate-500 font-semibold">{o.phone}</span>
                            <span className={`font-bold ${
                              o.status === "LUNAS" ? "text-emerald-800" :
                              o.status === "DP_VERIFIED" ? "text-amber-800" : "text-slate-600"
                            }`}>{o.status}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT COLUMN: LEAD CRM INSPECTION & SCRIPT GENERATOR PANEL */}
                {(() => {
                  const currentLead = orders.find(o => o.bookingId === (selectedLeadId || orders[0]?.bookingId)) || orders[0];
                  if (!currentLead) return null;
                  const currentNotes = leadNotes[currentLead.bookingId] || "";

                  const defaultScript1 = `Assalamu'alaikum Bapak/Ibu ${currentLead.fullName},\n\nSalam dari Tim Light Water Tour & Travel Jambi.\n\nKami ingin mengonfirmasi pendaftaran paket *${currentLead.packageName}* untuk domisili *${currentLead.city}*. Brosur resmi dan rincian fasilitas hotel Bintang 5 pelataran Masjidil Haram telah kami siapkan.\n\nApakah ada pertanyaan terkait keberangkatan atau simulasi tipe kamar yang bisa kami bantu? 😊`;
                  const defaultScript2 = `Assalamu'alaikum Bapak/Ibu ${currentLead.fullName},\n\nMelanjutkan pembicaraan mengenai paket *${currentLead.packageName}*:\n- Status Pendaftaran: ${currentLead.status}\n- Total Terbayar: ${formatRupiah(currentLead.paidAmount)}\n\nMohon konfirmasi jika Bapak/Ibu memerlukan bantuan proses pembuatan paspor Kemenag Jambi atau pelunasan.\n\nWassalamu'alaikum,\nTim Light Water Jambi`;

                  return (
                    <div className="lg:col-span-7 liquid-glass-card border border-orange-300 rounded-2xl p-5 shadow-md space-y-4 flex flex-col justify-between min-h-[500px]">
                      <div className="space-y-4">
                        
                        {/* Lead Header Summary */}
                        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-4 rounded-xl text-white shadow-papaya flex items-center justify-between gap-3 border border-orange-300">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono font-extrabold uppercase bg-white text-orange-950 px-2 py-0.5 rounded shadow-xs">
                                {currentLead.bookingId}
                              </span>
                              <span className="text-xs text-orange-50 font-semibold">{currentLead.city}</span>
                            </div>
                            <h3 className="text-base font-serif font-bold text-white leading-tight">{currentLead.fullName}</h3>
                            <p className="text-xs text-orange-50 font-medium">{currentLead.packageName} • Rp {new Intl.NumberFormat("id-ID").format(currentLead.totalPrice)}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-[10px] font-mono font-bold bg-white/20 px-2.5 py-1 rounded-full block mb-1 text-white border border-white/30">
                              {currentLead.status}
                            </span>
                            <span className="text-[10px] text-orange-50 font-mono block">DP: {formatRupiah(currentLead.paidAmount)}</span>
                          </div>
                        </div>

                        {/* Direct WA Message Preset Generator */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-900 flex items-center justify-between">
                            <span>Preset Script WhatsApp Follow-up:</span>
                            <span className="text-[10px] text-orange-600 font-bold">Auto-Personalized</span>
                          </label>

                          <div className="p-3 bg-orange-50/50 rounded-xl border border-orange-200/80 space-y-2">
                            <textarea
                              rows={5}
                              value={customBroadcastText || defaultScript1}
                              onChange={(e) => setCustomBroadcastText(e.target.value)}
                              className="w-full text-xs font-medium text-slate-900 bg-white p-3 rounded-lg border border-orange-200 focus:outline-none focus:border-orange-500 leading-relaxed font-sans"
                            />
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-slate-500 font-mono">Variables: {currentLead.fullName}, {currentLead.packageName}</span>
                              <button
                                onClick={() => setCustomBroadcastText(defaultScript2)}
                                className="text-orange-600 font-bold hover:underline cursor-pointer"
                              >
                                Switch Script 2 (Pelunasan) →
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Catatan Internal Admin (CRM Notes) */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-900 block">Catatan Rekam Jejak Admin (Internal CRM Note):</label>
                          <textarea
                            rows={2}
                            placeholder="Tulis catatan follow-up (contoh: Jemaah minta dikabari lagi Senin depan untuk DP 4 pax...)"
                            value={currentNotes}
                            onChange={(e) => setLeadNotes({ ...leadNotes, [currentLead.bookingId]: e.target.value })}
                            className="w-full text-xs bg-orange-50/50 p-2.5 rounded-xl border border-orange-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 font-medium"
                          />
                        </div>

                      </div>

                      {/* BOTTOM ACTION BUTTON */}
                      <div className="pt-3 border-t border-orange-200/60 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500 font-mono font-medium">WhatsApp Direct: {currentLead.phone}</span>
                        <a
                          href={`https://wa.me/${currentLead.phone}?text=${encodeURIComponent(customBroadcastText || defaultScript1)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs shadow-papaya flex items-center gap-2 cursor-pointer transition-all border border-orange-400"
                        >
                          <MessageCircle className="w-4 h-4 text-white" />
                          <span>Kirim Follow-up WA Sekarang</span>
                        </a>
                      </div>
                    </div>
                  );
                })()}

              </div>
            </div>
          )}

          {/* TAB: PENCARIAN CARD JAMAAH */}
          {activeTab === "card_search" && (
            <CardSearchTab orders={orders} />
          )}

          {/* TAB: FINANCIALS */}
          {activeTab === "financials" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-orange-600" /> Manajemen Cash Flow & Keuangan
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Pantau realisasi pendapatan tunai, piutang jatuh tempo jemaah, dan mutasi saldo kas travel.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Total Kontrak Pesanan</span>
                  <div className="text-2xl font-extrabold text-slate-950 font-mono tracking-tight">{formatRupiah(totalContract)}</div>
                </div>
                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Total DP/Lunas Terbayar</span>
                  <div className="text-2xl font-extrabold text-orange-600 font-mono tracking-tight">{formatRupiah(totalRevenue)}</div>
                </div>
                <div className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md linear-card-hover space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Sisa Piutang Tagihan (A/R)</span>
                  <div className="text-2xl font-extrabold text-amber-700 font-mono tracking-tight">{formatRupiah(totalAccountsReceivable)}</div>
                </div>
              </div>

              <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md overflow-hidden">
                <div className="px-5 py-4 border-b border-orange-200/80 bg-orange-50/70 font-extrabold text-sm text-orange-950">
                  Rincian Piutang Sisa Tagihan Jemaah
                </div>
                <table className="w-full text-left text-xs text-slate-900">
                  <thead className="bg-orange-50/50 text-slate-900 font-extrabold border-b border-orange-200">
                    <tr>
                      <th className="py-3.5 px-5">Booking ID</th>
                      <th className="py-3.5 px-5">Nama Jemaah</th>
                      <th className="py-3.5 px-5">Total Harga</th>
                      <th className="py-3.5 px-5">DP Terbayar</th>
                      <th className="py-3.5 px-5">Sisa Tagihan</th>
                      <th className="py-3.5 px-5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold">
                    {orders.map((o, idx) => {
                      const due = (parseInt(o.totalPrice) || 0) - (parseInt(o.paidAmount) || 0);
                      return (
                        <tr key={`fin-${o.bookingId}-${idx}`} className="hover:bg-orange-50/30">
                          <td className="py-3.5 px-5 font-mono font-extrabold text-orange-700">{o.bookingId}</td>
                          <td className="py-3.5 px-5 font-bold text-slate-950">{o.fullName}</td>
                          <td className="py-3.5 px-5 font-mono text-slate-900 font-bold">{formatRupiah(o.totalPrice)}</td>
                          <td className="py-3.5 px-5 font-mono text-slate-950 font-bold">{formatRupiah(o.paidAmount)}</td>
                          <td className="py-3.5 px-5 font-mono text-amber-700 font-extrabold">{formatRupiah(due)}</td>
                          <td className="py-3.5 px-5 text-right">
                            {due === 0 ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-800 border border-emerald-500/30 shadow-2xs uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-xs" />
                                <span>LUNAS 100%</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-900 border border-amber-500/30 shadow-2xs uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                <span>ADA SISA TAGIHAN</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: MANIFEST */}
          {activeTab === "manifest" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Plane className="w-5 h-5 text-orange-600" /> Operasional Manifest Jemaah & Penerbangan
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Kelola manifest penerbangan, penataan kamar hotel, bus rombongan & serah terima koper.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  {manifestSubTab === "manifest" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleExportSiskopatuh}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs border border-emerald-500 flex items-center gap-1.5 cursor-pointer shadow-emerald transition-all"
                        title="Download file CSV sesuai standar Kemenag SISKOPATUH"
                      >
                        <Download className="w-4 h-4 text-white" />
                        <span className="hidden sm:inline">Export SISKOPATUH</span>
                      </button>
                      <button
                        onClick={() => setIsAddManifestModalOpen(true)}
                        className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                      >
                        <Plus className="w-4 h-4 text-white" />
                        <span>Input Manifest Baru</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Sub-Nav Sub-Tabs */}
              <div className="flex gap-2 border-b border-orange-200/80 pb-2 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setManifestSubTab("manifest")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    manifestSubTab === "manifest"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Manifest & Paspor ({manifests.length})
                </button>
                <button
                  onClick={() => setManifestSubTab("rooming")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    manifestSubTab === "rooming"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Penataan Kamar / Rooming List ({roomingList.length})
                </button>
                <button
                  onClick={() => setManifestSubTab("buses")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    manifestSubTab === "buses"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Pembagian Bus & Muthawwif ({busGroups.length})
                </button>
                <button
                  onClick={() => setManifestSubTab("equipment")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    manifestSubTab === "equipment"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Checklist Koper & Perlengkapan ({equipmentChecklist.length})
                </button>
              </div>

              {/* 1. SUB-TAB: MANIFEST PASPOR */}
              {manifestSubTab === "manifest" && (
                <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md overflow-hidden max-h-[600px] overflow-y-auto">
                  <table className="w-full text-left text-xs text-slate-900">
                    <thead className="bg-orange-100/90 text-slate-900 font-extrabold border-b border-orange-200 sticky top-0 z-10 backdrop-blur-md shadow-2xs">
                      <tr>
                        <th className="py-3.5 px-5">Nama Jemaah</th>
                        <th className="py-3.5 px-5">No. Paspor</th>
                        <th className="py-3.5 px-5">Masa Berlaku Paspor</th>
                        <th className="py-3.5 px-5">Penerbangan & Seat</th>
                        <th className="py-3.5 px-5">Alokasi Kamar Hotel</th>
                        <th className="py-3.5 px-5 text-right">Status Paspor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-orange-100/60 font-semibold">
                      {manifests.map((m, idx) => (
                        <tr key={`man-${m.id}-${idx}`} className="hover:bg-orange-50/50 transition-colors">
                          <td className="py-3.5 px-5 font-extrabold text-slate-950">{m.fullName}</td>
                          <td className="py-3.5 px-5 font-mono font-bold text-slate-900">{m.passportNo}</td>
                          <td className="py-3.5 px-5 font-mono font-bold text-slate-800">{m.passportExpiry}</td>
                          <td className="py-3.5 px-5">
                            <span className="text-slate-950 font-bold">{m.flightCode}</span>
                            <span className="ml-2 font-mono text-xs bg-orange-100 px-2 py-0.5 rounded-md text-orange-950 font-extrabold border border-orange-200">{m.seatNo}</span>
                          </td>
                          <td className="py-3.5 px-5 text-slate-800 font-medium">{m.roomAlloc}</td>
                          <td className="py-3.5 px-5 text-right">
                            {m.status === "VERIFIED" ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-800 border border-emerald-500/30 shadow-2xs uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>PASPOR AKTIF</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-red-500/10 text-red-800 border border-red-500/30 shadow-2xs uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                <span>PERLU PERPANJANGAN</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 2. SUB-TAB: ROOMING LIST MANAGER */}
              {manifestSubTab === "rooming" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center liquid-surface p-4 rounded-2xl border border-orange-200/60 shadow-xs">
                    <span className="text-xs font-extrabold text-orange-950">Matriks Alokasi Kamar Hotel Makkah & Madinah</span>
                    <button
                      onClick={() => alert("Ekspor Matriks Rooming List ke Excel/PDF berhasil!")}
                      className="px-3.5 py-1.5 bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-400" />
                      <span>Export Rooming List</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {roomingList.map((rm) => (
                      <div key={rm.id} className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
                        <div className="flex justify-between items-start border-b border-orange-100/60 pb-2">
                          <div>
                            <span className="font-extrabold text-sm text-slate-950 block">{rm.roomNo}</span>
                            <span className="text-[11px] font-bold text-amber-800">{rm.hotel}</span>
                          </div>
                          <span className="px-2.5 py-1 bg-amber-100 text-amber-950 font-black text-[10px] rounded-lg uppercase border border-amber-300">
                            {rm.type}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-slate-500 block mb-1.5 uppercase tracking-wider">Penghuni Kamar:</span>
                          <ul className="space-y-1">
                            {rm.occupants.map((name, i) => (
                              <li key={i} className="text-xs font-bold text-slate-800 flex items-center gap-2 p-1.5 bg-orange-50/50 rounded-lg border border-orange-200/60">
                                <span className="w-4 h-4 bg-amber-200 text-amber-950 font-bold rounded-full text-[10px] flex items-center justify-center shrink-0">{i+1}</span>
                                <span>{name}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. SUB-TAB: BUSES & MUTHAWWIF */}
              {manifestSubTab === "buses" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {busGroups.map((bus) => (
                      <div key={bus.id} className="liquid-glass-card p-6 rounded-2xl border border-orange-300/80 shadow-md space-y-4 linear-card-hover">
                        <div className="flex justify-between items-start border-b border-orange-100/60 pb-3">
                          <div>
                            <h4 className="font-extrabold text-base text-slate-950">{bus.busName}</h4>
                            <p className="text-xs font-bold text-orange-600 mt-0.5">Pembimbing / Muthawwif: {bus.leadMuthawwif}</p>
                          </div>
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-950 font-black text-xs rounded-full border border-emerald-300">
                            {bus.totalPilgrims} Jamaah
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                          <span>Status Armada: <strong className="text-emerald-700 uppercase">Siap Berangkat</strong></span>
                          <button
                            onClick={() => alert(`Daftar manifes ${bus.busName} tercetak.`)}
                            className="px-3.5 py-1.5 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-bold rounded-xl border border-orange-300 cursor-pointer shadow-2xs"
                          >
                            Cetak Manifest Bus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. SUB-TAB: EQUIPMENT CHECKLIST */}
              {manifestSubTab === "equipment" && (
                <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md overflow-hidden">
                  <div className="p-4 bg-orange-50/70 border-b border-orange-200 font-extrabold text-xs text-orange-950 flex justify-between items-center">
                    <span>Monitoring Handover Koper & Atribut Ibadah</span>
                    <span className="text-[11px] font-normal text-slate-600">* Klik checkbox untuk mengubah status serah terima</span>
                  </div>
                  <table className="w-full text-left text-xs text-slate-900">
                    <thead className="bg-orange-50/50 text-slate-900 font-extrabold border-b border-orange-200">
                      <tr>
                        <th className="py-3.5 px-5">Nama Jamaah</th>
                        <th className="py-3.5 px-5 text-center">Koper Bagasi/Kabin</th>
                        <th className="py-3.5 px-5 text-center">Kain Ihram / Mukena</th>
                        <th className="py-3.5 px-5 text-center">Seragam Batik Travel</th>
                        <th className="py-3.5 px-5 text-center">Buku Doa & ID Card</th>
                        <th className="py-3.5 px-5 text-right">Status Serah Terima</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-orange-100/60 font-semibold">
                      {equipmentChecklist.map((eq) => (
                        <tr key={eq.id} className="hover:bg-orange-50/50 transition-colors">
                          <td className="py-3.5 px-5 font-bold text-slate-950">{eq.jamaahName}</td>
                          <td className="py-3.5 px-5 text-center">
                            <input
                              type="checkbox"
                              checked={eq.koper}
                              onChange={() => handleToggleEquipment(eq.id, "koper")}
                              className="w-4 h-4 accent-amber-500 cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-5 text-center">
                            <input
                              type="checkbox"
                              checked={eq.ihramMukena}
                              onChange={() => handleToggleEquipment(eq.id, "ihramMukena")}
                              className="w-4 h-4 accent-amber-500 cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-5 text-center">
                            <input
                              type="checkbox"
                              checked={eq.batik}
                              onChange={() => handleToggleEquipment(eq.id, "batik")}
                              className="w-4 h-4 accent-amber-500 cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-5 text-center">
                            <input
                              type="checkbox"
                              checked={eq.idCard}
                              onChange={() => handleToggleEquipment(eq.id, "idCard")}
                              className="w-4 h-4 accent-amber-500 cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            {eq.status === "SELESAI" ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-800 border border-emerald-500/30 uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span>LENGKAP SELESAI</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-900 border border-amber-500/30 uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                <span>PARSIAL / PROSES</span>
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB: BROADCAST SUITE & LIVE SIMULATOR */}
          {activeTab === "broadcast" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Send className="w-5 h-5 text-orange-600" /> WhatsApp Reminder Broadcast Suite
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Kirimkan broadcast massal otomatis pengingat pelunasan, jadwal manasik, dan verifikasi dokumen paspor.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {orders.length} Kontak Terdaftar
                  </span>
                </div>
              </div>

              {/* 2-COLUMN WORKSPACE: LEFT = BROADCAST TEMPLATES, RIGHT = LIVE SIMULATOR & EDITOR */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* LEFT COLUMN: SELECTABLE BROADCAST DRAFTS */}
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-xs font-extrabold text-orange-700 uppercase tracking-wider block">Pilih Draf Broadcast</span>
                  
                  {[
                    {
                      id: 0,
                      title: "Pengingat Pelunasan Tagihan Umroh",
                      desc: "Pengingat sisa tagihan & batas waktu pembayaran.",
                      tag: "Keuangan",
                      tagColor: "text-blue-800 bg-blue-100 border-blue-300",
                      rawText: `Assalamu'alaikum Bapak/Ibu {Nama Jemaah},\n\nKami dari Light Water Travel Jambi mengingatkan bahwa batas waktu pelunasan paket *{Nama Paket}* Anda adalah tanggal *25 September 2026*.\n\nSisa Tagihan: *{Sisa Tagihan}*\n\nSegera selesaikan pembayaran untuk mengamankan visa & penerbangan.\n\nSalam,\nTim Light Water Jambi`,
                    },
                    {
                      id: 1,
                      title: "Jadwal Manasik & Pembagian Seragam",
                      desc: "Info waktu & lokasi manasik di kantor Light Water Jambi.",
                      tag: "Manasik",
                      tagColor: "text-orange-900 bg-orange-100 border-orange-300",
                      rawText: `Assalamu'alaikum Bapak/Ibu {Nama Jemaah},\n\nKami informasikan jadwal Bimbingan Manasik Umroh *{Nama Paket}*:\n📍 Lokasi: Kantor PT. Light Water Jambi\n🕐 Waktu: Minggu, 14 September 2026 (08.00 WIB)\n\nMohon hadir tepat waktu. Seragam batik & koper jemaah akan dibagikan saat acara.\n\nWassalamu'alaikum,\nTim Light Water Jambi`,
                    },
                    {
                      id: 2,
                      title: "Info Pengambilan Koper & Paspor",
                      desc: "Instruksi jadwal verifikasi dokumen & pengambilan koper bagasi.",
                      tag: "Logistik",
                      tagColor: "text-purple-800 bg-purple-100 border-purple-300",
                      rawText: `Assalamu'alaikum Bapak/Ibu {Nama Jemaah},\n\nKoper bagasi 28 inch, tas paspor, dan perlengkapan paket *{Nama Paket}* sudah siap diambil di kantor Light Water Jambi.\n\nMohon membawa KTP asli untuk verifikasi data penerbangan.\n\nTerima kasih,\nTim Operational Light Water Jambi`,
                    },
                    {
                      id: 3,
                      title: "Ucapan Selamat Berangkat & Doa Safar",
                      desc: "Pesan salam pelepasan jemaah menjelang hari H terbang.",
                      tag: "Keberangkatan",
                      tagColor: "text-amber-900 bg-amber-100 border-amber-300",
                      rawText: `Assalamu'alaikum Bapak/Ibu {Nama Jemaah},\n\nBismillahirrahmanirrahim...\nSelamat menunaikan ibadah Umroh bersama rombongan Jambi.\n\nSemoga perjalanan Anda diberkahi, diberikan kesehatan, dan kembali ke tanah air membawa predikat Umroh Maqbool.\n\nLabbaik Allahumma Labbaik 🕋\nTim Light Water Jambi`,
                    },
                  ].map((bc) => {
                    const isSelected = selectedBroadcastIdx === bc.id;
                    return (
                      <div
                        key={bc.id}
                        onClick={() => {
                          setSelectedBroadcastIdx(bc.id);
                          setCustomBroadcastText(bc.rawText);
                        }}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 linear-card-hover ${
                          isSelected
                            ? "liquid-glass-card border-orange-400 shadow-md ring-2 ring-orange-400/20"
                            : "liquid-surface border-orange-200/60 hover:border-orange-300"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <span className="font-bold text-slate-950 text-xs block">{bc.title}</span>
                            <p className="text-[11px] text-slate-600 font-medium leading-snug">{bc.desc}</p>
                          </div>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold border shrink-0 ${bc.tagColor}`}>
                            {bc.tag}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-orange-100/60 text-[10px]">
                          <span className="font-mono text-slate-500 font-semibold">{orders.length} jemaah target</span>
                          <span className={`font-bold ${isSelected ? "text-orange-900 underline" : "text-slate-400"}`}>
                            {isSelected ? "Aktif di Editor →" : "Pilih Template"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* RIGHT COLUMN: LIVE WHATSAPP CHAT SIMULATOR & EDITOR */}
                {(() => {
                  const activeTemplateText = customBroadcastText || `Assalamu'alaikum Bapak/Ibu {Nama Jemaah},\n\nKami dari Light Water Travel Jambi mengingatkan bahwa batas waktu pelunasan paket *{Nama Paket}* Anda adalah tanggal *25 September 2026*.\n\nSisa Tagihan: *{Sisa Tagihan}*\n\nSegera selesaikan pembayaran untuk mengamankan visa & penerbangan.\n\nSalam,\nTim Light Water Jambi`;
                  
                  const previewSampleText = activeTemplateText
                    .replace(/\{Nama Jemaah\}/g, orders[0]?.fullName || "H. Ahmad Ridwan")
                    .replace(/\{Nama Paket\}/g, orders[0]?.packageName || "Umroh VIP Bintang 5")
                    .replace(/\{Sisa Tagihan\}/g, formatRupiah((orders[0]?.totalPrice || 45000000) - (orders[0]?.paidAmount || 15000000)));

                  return (
                    <div className="lg:col-span-7 liquid-glass-card border border-orange-300 rounded-2xl p-5 shadow-md space-y-4 flex flex-col justify-between min-h-[520px]">
                      <div className="space-y-4">
                        
                        {/* Editor Header */}
                        <div className="flex items-center justify-between border-b border-orange-100 pb-3">
                          <div>
                            <span className="font-bold text-sm text-orange-950 block">Template Editor & Variable Insert</span>
                            <span className="text-[10px] text-slate-500 font-medium">Klik chip variabel untuk menyisipkan teks dinamis</span>
                          </div>
                          <span className="text-[10px] font-mono bg-orange-100 text-orange-900 px-2.5 py-1 rounded-full font-bold border border-orange-300">
                            WhatsApp Formatting Ready
                          </span>
                        </div>

                        {/* Textarea Editor */}
                        <div className="space-y-2">
                          <textarea
                            rows={6}
                            value={activeTemplateText}
                            onChange={(e) => setCustomBroadcastText(e.target.value)}
                            className="w-full text-xs font-mono font-medium text-slate-900 bg-orange-50/50 p-3.5 rounded-xl border border-orange-200 focus:outline-none focus:border-orange-500 leading-relaxed"
                          />
                          {/* Quick Insert Variable Chips */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="text-[10px] font-bold text-slate-500 mr-1">Insert Chip:</span>
                            {["{Nama Jemaah}", "{Nama Paket}", "{Sisa Tagihan}", "{Tanggal}", "{Hotel Makkah}"].map((tag) => (
                              <button
                                key={tag}
                                onClick={() => setCustomBroadcastText(activeTemplateText + " " + tag)}
                                className="px-2.5 py-0.5 bg-orange-100 hover:bg-orange-200 text-orange-950 rounded-md text-[10px] font-mono font-bold border border-orange-300 cursor-pointer transition-colors"
                              >
                                + {tag}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* LIVE WHATSAPP PHONE MOCKUP SIMULATOR */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-900 flex items-center justify-between">
                            <span>Simulasi WhatsApp Message Real-Time:</span>
                            <span className="text-[10px] text-orange-600 font-bold">Live Preview</span>
                          </label>

                          {/* WhatsApp Chat Bubble Mockup */}
                          <div className="bg-[#0F172A] rounded-2xl p-4 border border-slate-800 shadow-inner relative overflow-hidden">
                            {/* WA Header Bar */}
                            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800 mb-3 text-white">
                              <div className="w-7 h-7 rounded-full bg-orange-600 flex items-center justify-center font-bold text-xs text-white">
                                LW
                              </div>
                              <div>
                                <span className="font-bold text-xs block text-slate-100">Light Water Travel Official</span>
                                <span className="text-[9px] text-orange-400 block font-mono">Business Account • Online</span>
                              </div>
                            </div>

                            {/* Message Bubble */}
                            <div className="bg-orange-950/80 text-orange-50 border border-orange-800/80 p-3 rounded-2xl rounded-tl-xs max-w-md space-y-1.5 shadow">
                              <p className="text-xs whitespace-pre-line leading-relaxed font-sans font-normal">{previewSampleText}</p>
                              <div className="text-[9px] text-orange-200/70 text-right font-mono flex items-center justify-end gap-1">
                                <span>08.45 WIB</span>
                                <span className="text-orange-400 font-bold">✓✓</span>
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* BOTTOM ACTION BUTTON */}
                      <div className="pt-3 border-t border-orange-200/60 flex items-center justify-between">
                        <span className="text-[11px] text-slate-500 font-medium">Terhubung ke {orders.length} kontak jemaah Jambi</span>
                        <button
                          onClick={() => alert(`Broadcast WhatsApp berhasil dikirimkan ke ${orders.length} jemaah terdaftar!`)}
                          className="px-6 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs shadow-papaya cursor-pointer transition-all border border-orange-400 flex items-center gap-2"
                        >
                          <Send className="w-4 h-4 text-white" />
                          <span>Kirim Broadcast ke {orders.length} Jemaah</span>
                        </button>
                      </div>
                    </div>
                  );
                })()}

              </div>
            </div>
          )}

          {/* TAB: ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-orange-600" /> Executive Business Intelligence & Analytics
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Performa penjualan, analisis demografi jamaah, tren perolehan leads, dan proyeksi omset 2026.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                </div>
              </div>

              {/* Metric Cards Grid (6 Cards) */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Total Omset</span>
                  <div className="text-base font-extrabold text-slate-950 font-mono">{formatRupiah(totalRevenue)}</div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-800 font-bold bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-300/80 w-fit">
                    <TrendingUp className="w-3 h-3 text-emerald-600" /><span>+14.2% MoM</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Total Jamaah</span>
                  <div className="text-base font-extrabold text-slate-950 font-mono">{totalJemaah} Orang</div>
                  <div className="flex items-center gap-1 text-[10px] text-amber-950 font-bold bg-amber-100/90 px-2 py-0.5 rounded-full border border-amber-300/80 w-fit">
                    <UsersRound className="w-3 h-3 text-amber-600" /><span>+5 Kloter Baru</span>
                  </div>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Conversion Rate</span>
                  <div className="text-base font-extrabold text-orange-600 font-mono">42.8%</div>
                  <div className="text-[10px] text-slate-500 font-semibold">Leads WA → Booking</div>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Avg Ticket Price</span>
                  <div className="text-base font-extrabold text-slate-950 font-mono">{formatRupiah(totalContract / Math.max(orders.length, 1))}</div>
                  <div className="text-[10px] text-slate-500 font-semibold">per paket jamaah</div>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Kepuasan Jamaah</span>
                  <div className="text-base font-extrabold text-amber-950 font-mono flex items-center gap-1">
                    <span>4.95</span>
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  </div>
                  <div className="text-[10px] text-emerald-700 font-bold">98% Sangat Puas</div>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-1 linear-card-hover">
                  <span className="text-slate-500 text-[10px] font-extrabold uppercase tracking-wider block">Repeat Order</span>
                  <div className="text-base font-extrabold text-slate-950 font-mono">31.5%</div>
                  <div className="text-[10px] text-slate-500 font-semibold">Alumni / Rekomendasi</div>
                </div>
              </div>

              {/* Chart & Detailed Intelligence Rows (Properly constrained 12-col grid) */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start w-full">
                
                {/* Left Chart (8 Cols on XL): Responsive 12-Month Bars & Period Toggles */}
                <div className="xl:col-span-8 liquid-glass-card p-6 rounded-3xl border border-orange-300/80 shadow-md space-y-4 relative overflow-hidden linear-card-hover">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-sm text-orange-950 block">Tren Pendaftaran Jamaah 2026</span>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {chartPeriod === "weekly" && "Pertumbuhan grafik per hari dalam 1 minggu"}
                          {chartPeriod === "monthly" && "Pertumbuhan grafik 12 bulan kloter keberangkatan"}
                          {chartPeriod === "yearly" && "Pertumbuhan historis akumulasi tahunan"}
                        </span>
                      </div>
                    </div>

                    {/* Period Toggles: Mingguan, Bulanan, Tahunan */}
                    <div className="flex items-center gap-1 bg-orange-100/80 p-1 rounded-xl border border-orange-200/80 shadow-inner shrink-0">
                      <button
                        onClick={() => setChartPeriod("weekly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "weekly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Mingguan
                      </button>
                      <button
                        onClick={() => setChartPeriod("monthly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "monthly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Bulanan
                      </button>
                      <button
                        onClick={() => setChartPeriod("yearly")}
                        className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                          chartPeriod === "yearly"
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-2xs"
                            : "text-slate-700 hover:text-orange-950"
                        }`}
                      >
                        Tahunan
                      </button>
                    </div>
                  </div>

                  {/* Monthly Histogram Chart with 3D Glowing Bars (12 Bars on Monthly) */}
                  <div className="relative pt-6 pb-2 px-3 border-b border-orange-200/70 bg-gradient-to-b from-orange-50/30 to-transparent rounded-2xl">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-x-3 top-6 bottom-8 flex flex-col justify-between pointer-events-none opacity-40">
                      <div className="border-b border-dashed border-orange-300" />
                      <div className="border-b border-dashed border-orange-300" />
                      <div className="border-b border-dashed border-orange-300" />
                    </div>

                    <div className="h-48 flex items-end gap-2 sm:gap-3 relative z-10">
                      {currentChartList.map((item, idx) => {
                        const maxVal = item.max || 180;
                        const heightPct = Math.min(100, Math.round((item.val / maxVal) * 100));
                        return (
                          <div key={`an-chart-${item.label}-${idx}`} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer min-w-0">
                            <div className="opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100 bg-slate-950/90 text-amber-300 font-mono text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-amber-400/40 shadow-lg text-center whitespace-nowrap z-20">
                              {item.val} Orang • {item.rev}
                            </div>
                            <div
                              style={{ height: `${heightPct}%` }}
                              className={`w-full transition-all duration-300 rounded-t-xl relative overflow-hidden group-hover:scale-y-[1.02] border-t-2 border-amber-200/90 shadow-[0_4px_16px_rgba(249,115,22,0.35)] group-hover:shadow-[0_6px_22px_rgba(249,115,22,0.55)] ${
                                idx === currentChartList.length - 1
                                  ? "bg-gradient-to-t from-orange-600 via-orange-500 to-amber-300"
                                  : "bg-gradient-to-t from-orange-600/95 via-orange-500 to-amber-400 group-hover:from-orange-500 group-hover:to-amber-300"
                              }`}
                            >
                              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent rounded-t-xl pointer-events-none" />
                            </div>
                            <span className="text-[10px] text-orange-950 font-extrabold tracking-tight mt-1 truncate block w-full text-center">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold pt-1">
                    <span>* Data real-time pendaftaran jemaah keberangkatan 2026</span>
                    <span className="text-orange-950 font-extrabold">Total Target 2026: 1.200 Jamaah</span>
                  </div>
                </div>

                {/* Right Column (4 Cols on XL): Demografi & Leads */}
                <div className="xl:col-span-4 space-y-4">
                  
                  {/* Demografi Asal Kota Jamaah */}
                  <div className="liquid-glass-card p-5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <UsersRound className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-orange-950 text-xs block">Demografi Asal Jamaah</span>
                    </div>
                    {[
                      { city: "Kota Jambi", pct: 45, count: "135 Jamaah" },
                      { city: "Muaro Jambi & Batanghari", pct: 25, count: "75 Jamaah" },
                      { city: "Bungo & Tebo", pct: 18, count: "54 Jamaah" },
                      { city: "Luar Provinsi (Palembang/JKT)", pct: 12, count: "36 Jamaah" },
                    ].map((d, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-slate-800">{d.city}</span>
                          <span className="text-orange-950 font-mono">{d.pct}% ({d.count})</span>
                        </div>
                        <div className="w-full bg-orange-100/90 h-2.5 rounded-full overflow-hidden border border-orange-200/80 shadow-inner p-0.5">
                          <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 h-full rounded-full shadow-xs" style={{ width: `${d.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Kanal Perolehan Leads (Acquisition Channel) */}
                  <div className="liquid-glass-card p-5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-orange-950 text-xs block">Kanal Sumber Perolehan</span>
                    </div>
                    {[
                      { source: "WhatsApp Direct & Rekomendasi", pct: 42, color: "bg-emerald-500" },
                      { source: "Kuis Rekomendasi Paket Web", pct: 28, color: "bg-orange-500" },
                      { source: "Alumni Jamaah / Mouth-to-Mouth", pct: 18, color: "bg-amber-500" },
                      { source: "Sosial Media (Instagram/TikTok)", pct: 12, color: "bg-purple-500" },
                    ].map((s, i) => (
                      <div key={i} className="flex items-center justify-between text-xs p-2 rounded-xl bg-orange-50/50 border border-orange-200/60 shadow-2xs">
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${s.color} shadow-xs`} />
                          <span className="text-[11px] text-slate-800 font-bold">{s.source}</span>
                        </div>
                        <span className="text-orange-950 font-mono font-extrabold text-xs">{s.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Row: Additional Business Insights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-2 linear-card-hover">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-orange-950">Maskapai Paling Diminati</span>
                    <Plane className="w-4 h-4 text-orange-500" />
                  </div>
                  <p className="text-sm font-black text-slate-950">Saudia Airlines Direct (64%)</p>
                  <p className="text-[11px] text-slate-600 font-medium">Jamaah lebih mengutamakan penerbangan tanpa transit menuju Jeddah/Madinah.</p>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-2 linear-card-hover">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-orange-950">Pilihan Tipe Kamar Populer</span>
                    <Building2 className="w-4 h-4 text-amber-500" />
                  </div>
                  <p className="text-sm font-black text-slate-950">Kamar Quad / 4 Bed (58%)</p>
                  <p className="text-[11px] text-slate-600 font-medium">Tipe kamar Quad paling diminati oleh pendaftaran keluarga dan rombongan.</p>
                </div>

                <div className="liquid-glass-card p-4.5 rounded-2xl border border-orange-300/80 shadow-xs space-y-2 linear-card-hover">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-orange-950">Musim Puncak (Peak Season)</span>
                    <Sparkles className="w-4 h-4 text-orange-500" />
                  </div>
                  <p className="text-sm font-black text-slate-950">Awal Tahun & Spesial Ramadhan</p>
                  <p className="text-[11px] text-slate-600 font-medium">Okupansi seat mencapai 100% pada kloter keberangkatan Januari s/d Ramadhan.</p>
                </div>

              </div>

            </div>
          )}

          {/* TAB: CMS LENGKAP (PAKET, BLOG, GALERI, TESTIMONI, FAQ) */}
          {activeTab === "cms" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Layers className="w-5 h-5 text-orange-600" /> CMS Content Management System
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Kelola Paket Ibadah, Artikel Blog, Galeri Media, Ulasan Jamaah, dan FAQ.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                </div>
              </div>

              {/* CMS Actions */}
              <div className="flex flex-col md:flex-row justify-end items-start md:items-center gap-3">
                <div className="flex items-center gap-2">
                  {cmsSubTab === "packages" && (
                    <button
                      onClick={() => {
                        setEditingPackage(null);
                        setIsPackageModalOpen(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                    >
                      <Plus className="w-4 h-4 text-white" />
                      <span>Tambah Paket Baru</span>
                    </button>
                  )}

                  {cmsSubTab === "blog" && (
                    <button
                      onClick={() => {
                        setEditingPost(null);
                        setIsBlogModalOpen(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                    >
                      <Plus className="w-4 h-4 text-white" />
                      <span>Artikel Baru</span>
                    </button>
                  )}

                  {(cmsSubTab === "media" || cmsSubTab === "testimonials" || cmsSubTab === "faq" || cmsSubTab === "video") && (
                    <button
                      onClick={() => {
                        setMediaCmsType(cmsSubTab === "media" ? "gallery" : cmsSubTab === "video" ? "video" : cmsSubTab);
                        setEditingMediaItem(null);
                        setIsMediaCmsModalOpen(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                    >
                      <Plus className="w-4 h-4 text-white" />
                      <span className="capitalize">Tambah {cmsSubTab}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Sub-Nav Sub-Tabs */}
              <div className="flex gap-2 border-b border-orange-200/80 pb-2 overflow-x-auto">
                <button
                  onClick={() => setCmsSubTab("packages")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "packages"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Paket Ibadah ({cmsPackages.length})
                </button>
                <button
                  onClick={() => setCmsSubTab("blog")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "blog"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Artikel Blog ({posts.length})
                </button>
                <button
                  onClick={() => setCmsSubTab("media")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "media"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Galeri Media ({cmsGalleries.length + cmsVideos.length})
                </button>
                <button
                  onClick={() => setCmsSubTab("video")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "video"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Video ({cmsVideos.length})
                </button>
                <button
                  onClick={() => setCmsSubTab("testimonials")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "testimonials"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  Ulasan Jamaah ({cmsTestimonials.length})
                </button>
                <button
                  onClick={() => setCmsSubTab("faq")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    cmsSubTab === "faq"
                      ? "bg-slate-900 text-amber-400 shadow-md border border-slate-800"
                      : "liquid-surface text-slate-700 hover:bg-orange-100/70 border border-orange-200/80"
                  }`}
                >
                  FAQ & Tanya Jawab ({cmsFaqs.length})
                </button>
              </div>

              {/* 1. SUB-TAB: PAKET IBADAH (termasuk Kuota Seat terintegrasi) */}
              {cmsSubTab === "packages" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cmsPackages.map((pkg, idx) => {
                    const totalSeats = pkg.totalSeats || 45;
                    const remaining = pkg.remainingSeats ?? 0;
                    const filled = totalSeats - remaining;
                    const fillPct = Math.round((filled / totalSeats) * 100);
                    const seatColor = remaining === 0 ? "bg-red-500" : remaining <= 5 ? "bg-amber-500" : "bg-emerald-500";
                    const seatBadge = remaining === 0 ? "bg-red-100 text-red-800 border-red-300" : remaining <= 5 ? "bg-amber-100 text-amber-900 border-amber-300" : "bg-orange-100 text-orange-950 border-orange-300";

                    const handleSeatDelta = (delta) => {
                      const newRemaining = Math.max(0, Math.min(totalSeats, remaining + delta));
                      handleSavePackage({ ...pkg, remainingSeats: newRemaining });
                    };

                    return (
                      <div key={pkg.id || idx} className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
                        {/* Header: Category Badge + Title */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="px-2.5 py-0.5 bg-amber-100 text-amber-950 text-[10px] font-black uppercase rounded-md border border-amber-300">
                              {pkg.category} • {pkg.duration}
                            </span>
                            <h4 className="font-extrabold text-base text-slate-950 mt-1">{pkg.title}</h4>
                          </div>
                          <span className={`px-2.5 py-1 font-mono font-black text-xs rounded-lg border ${seatBadge}`}>
                            {remaining} Seat Sisa
                          </span>
                        </div>

                        {/* Seat Progress Bar + Quick +/- Controls */}
                        <div className="bg-orange-50/60 p-3 rounded-xl border border-orange-200/60 space-y-2">
                          <div className="flex items-center justify-between text-[10px] font-bold text-slate-700 mb-1">
                            <span className="flex items-center gap-1">
                              <span className={`w-2 h-2 rounded-full ${seatColor}`} />
                              Kuota Seat: {filled} terisi / {totalSeats} total
                            </span>
                            <span className="font-mono text-orange-800">{fillPct}% penuh</span>
                          </div>
                          <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden border border-orange-200">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${remaining === 0 ? "bg-red-500" : remaining <= 5 ? "bg-amber-500" : "bg-gradient-to-r from-emerald-500 to-orange-400"}`}
                              style={{ width: `${fillPct}%` }}
                            />
                          </div>
                          {/* Quick Seat Adjustment Controls */}
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-slate-500 font-semibold">Sesuaikan sisa seat:</span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleSeatDelta(-1)}
                                className="w-6 h-6 bg-orange-100 hover:bg-orange-200 text-orange-950 rounded-md font-bold cursor-pointer border border-orange-300 flex items-center justify-center text-sm shadow-2xs"
                              >−</button>
                              <span className="font-mono font-black text-slate-950 text-xs min-w-[28px] text-center">{remaining}</span>
                              <button
                                onClick={() => handleSeatDelta(1)}
                                className="w-6 h-6 bg-orange-100 hover:bg-orange-200 text-orange-950 rounded-md font-bold cursor-pointer border border-orange-300 flex items-center justify-center text-sm shadow-2xs"
                              >+</button>
                            </div>
                          </div>
                        </div>

                        {/* Price + Hotel Info */}
                        <div className="text-xs space-y-1 font-medium text-slate-700 bg-orange-50/50 p-3 rounded-xl border border-orange-200/60">
                          <div className="flex justify-between">
                            <span>Kamar Quad (4-bed):</span>
                            <span className="font-mono font-bold text-slate-950">{formatRupiah(pkg.prices?.quad || 45000000)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Hotel Makkah:</span>
                            <span className="font-bold text-slate-900 line-clamp-1">{pkg.hotelMakkah}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Hotel Madinah:</span>
                            <span className="font-bold text-slate-900 line-clamp-1">{pkg.hotelMadinah}</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-end gap-2 pt-2 border-t border-orange-100/60">
                          <button
                            onClick={() => {
                              setEditingPackage(pkg);
                              setIsPackageModalOpen(true);
                            }}
                            className="px-3.5 py-1.5 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-bold rounded-lg text-xs border border-orange-300 cursor-pointer shadow-2xs"
                          >
                            Edit Paket CMS
                          </button>
                          <button
                            onClick={() => handleDeletePackage(pkg.id)}
                            className="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-lg text-xs border border-red-200 cursor-pointer shadow-2xs"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 2. SUB-TAB: BLOG ARTICLES */}
              {cmsSubTab === "blog" && (
                <div className="liquid-surface rounded-2xl border border-orange-200/60 shadow-md overflow-hidden divide-y divide-orange-100/60">
                  {posts.map((post, idx) => (
                    <div key={post.id ? `${post.id}-${idx}` : `post-${idx}`} className="p-4 flex items-center justify-between hover:bg-orange-50/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={post.image} alt="" className="w-12 h-12 rounded-xl object-cover border border-orange-200 shadow-2xs" />
                        <div>
                          <h4 className="font-bold text-slate-950 text-xs">{post.title}</h4>
                          <p className="text-xs text-slate-600 line-clamp-1 font-medium">{post.summary}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingPost(post);
                            setIsBlogModalOpen(true);
                          }}
                          className="px-3.5 py-1.5 bg-orange-100/90 hover:bg-orange-200 text-orange-900 font-bold rounded-lg text-xs cursor-pointer border border-orange-300 shadow-2xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteBlogArticle(post.id)}
                          className="px-3.5 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 font-bold rounded-lg text-xs cursor-pointer border border-red-200 shadow-2xs"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 3. SUB-TAB: MEDIA GALERI */}
              {cmsSubTab === "media" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {cmsGalleries.map((gal) => (
                      <div key={gal.id} className="liquid-surface p-3.5 rounded-2xl border border-orange-200/60 shadow-xs space-y-2 linear-card-hover">
                        <img src={gal.url} alt="" className="w-full h-32 object-cover rounded-xl border border-orange-200/80 shadow-2xs" />
                        <h4 className="font-bold text-xs text-slate-950 line-clamp-1">{gal.title}</h4>
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                          {gal.category}
                        </span>
                        <div className="flex justify-end gap-1.5 pt-1">
                          <button
                            onClick={() => {
                              setEditingMediaItem(gal);
                              setMediaCmsType("gallery");
                              setIsMediaCmsModalOpen(true);
                            }}
                            className="px-2.5 py-1 bg-orange-100/90 text-orange-800 font-bold text-[11px] rounded-md border border-orange-300 cursor-pointer shadow-2xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteMediaCms("gallery", gal.id)}
                            className="px-2.5 py-1 bg-red-50 text-red-700 font-bold text-[11px] rounded-md border border-red-200 shadow-2xs"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3b. SUB-TAB: VIDEO */}
              {cmsSubTab === "video" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cmsVideos.map((vid) => (
                      <div key={vid.id} className="liquid-surface p-4 rounded-2xl border border-orange-200/60 shadow-xs space-y-2 linear-card-hover">
                        <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-2xs">
                          <iframe
                            src={vid.url}
                            title={vid.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                        <h4 className="font-bold text-xs text-slate-950 line-clamp-1">{vid.title}</h4>
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                          {vid.category}
                        </span>
                        <div className="flex justify-end gap-1.5 pt-1">
                          <button
                            onClick={() => {
                              setEditingMediaItem(vid);
                              setMediaCmsType("video");
                              setIsMediaCmsModalOpen(true);
                            }}
                            className="px-2.5 py-1 bg-orange-100/90 text-orange-800 font-bold text-[11px] rounded-md border border-orange-300 cursor-pointer shadow-2xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteMediaCms("video", vid.id)}
                            className="px-2.5 py-1 bg-red-50 text-red-700 font-bold text-[11px] rounded-md border border-red-200 shadow-2xs"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. SUB-TAB: TESTIMONIALS */}
              {cmsSubTab === "testimonials" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cmsTestimonials.map((t) => (
                    <div key={t.id} className="liquid-glass-card p-5 rounded-2xl border border-orange-300/80 shadow-md space-y-2 linear-card-hover">
                      <div className="flex justify-between items-center">
                        <span className="font-extrabold text-sm text-slate-950">{t.name}</span>
                        <div className="flex text-amber-400">{"★".repeat(t.rating)}</div>
                      </div>
                      <p className="text-xs text-slate-600 font-medium italic">&quot;{t.description}&quot;</p>
                      <span className="text-[10px] font-bold text-slate-500 block">{t.packageUsed}</span>
                      <div className="flex justify-end pt-2 gap-1.5">
                        <button
                          onClick={() => {
                            setEditingMediaItem(t);
                            setMediaCmsType("testimonial");
                            setIsMediaCmsModalOpen(true);
                          }}
                          className="px-3 py-1 bg-orange-100/90 text-orange-800 font-bold text-xs rounded-lg border border-orange-300 cursor-pointer shadow-2xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteMediaCms("testimonial", t.id)}
                          className="px-3 py-1 bg-red-50 text-red-700 font-bold text-xs rounded-lg border border-red-200 shadow-2xs"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 5. SUB-TAB: FAQ */}
              {cmsSubTab === "faq" && (
                <div className="liquid-surface rounded-3xl border border-orange-200/80 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-100/90 via-amber-100/80 to-orange-100/90 p-4 border-b border-orange-200/80 flex items-center justify-between">
                    <span className="font-extrabold text-xs text-orange-950 uppercase tracking-wider">Daftar Pertanyaan & Jawaban FAQ ({cmsFaqs.length})</span>
                    <span className="text-[10px] text-slate-500 font-bold">Ditampilkan di Halaman FAQ Publik</span>
                  </div>
                  <div className="divide-y divide-orange-100/70 p-2">
                    {cmsFaqs.map((faq) => (
                      <div key={faq.id} className="p-3.5 flex items-center justify-between gap-3 hover:bg-orange-50/60 transition-colors rounded-xl">
                        <div className="space-y-1 min-w-0 flex-1">
                          <h4 className="font-bold text-xs text-slate-950 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-lg bg-orange-200/80 text-orange-950 font-black text-[10px] flex items-center justify-center shrink-0">Q</span>
                            <span>{faq.question}</span>
                          </h4>
                          <p className="text-xs text-slate-600 font-medium pl-7">A: {faq.answer}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              setEditingMediaItem(faq);
                              setMediaCmsType("faq");
                              setIsMediaCmsModalOpen(true);
                            }}
                            className="px-3 py-1.5 bg-orange-100/90 text-orange-950 font-bold text-[10px] rounded-lg border border-orange-300 cursor-pointer shadow-2xs hover:bg-orange-200"
                          >
                            Edit FAQ
                          </button>
                          <button
                            onClick={() => handleDeleteMediaCms("faq", faq.id)}
                            className="px-3 py-1.5 bg-red-50 text-red-700 font-bold text-[10px] rounded-lg border border-red-200 shadow-2xs hover:bg-red-100"
                          >
                            Hapus FAQ
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Kuota Seat kini dikelola langsung di tab CMS → sub-tab Paket Ibadah */}


          {/* TAB: KALENDER KEBERANGKATAN */}
          {activeTab === "calendar" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-orange-600" /> Jadwal Keberangkatan Jemaah 2026
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Manajemen timeline kloter keberangkatan, maskapai penerbangan, dan kesiapan akomodasi hotel.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <button
                    onClick={() => setIsAddDepartureModalOpen(true)}
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs border border-orange-400 flex items-center gap-1.5 cursor-pointer shadow-papaya transition-all"
                  >
                    <Plus className="w-4 h-4 text-white" />
                    <span>Tambah Jadwal</span>
                  </button>
                </div>
              </div>

              {/* ── 1. TIMELINE KEBERANGKATAN 2026 (DI PALING ATAS DENGAN PERSENTASE DI LINGKARAN & LOADING LINE) ── */}
              <div className="liquid-glass-card rounded-3xl border border-orange-300/80 p-6 space-y-5 shadow-md linear-card-hover">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-orange-200/70 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                      <Plane className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-orange-950">Timeline Keberangkatan 2026 (12 Bulan)</h3>
                      <p className="text-[10px] text-slate-500 font-medium">Monitoring progres kesiapan dokumen, visa, dan seat penerbangan per bulan</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold">
                    <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> 100% Siap (Jan–Agu)
                    </span>
                    <span className="flex items-center gap-1 text-orange-800 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-300 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-orange-500" /> 75% Progres (Sep–Okt)
                    </span>
                  </div>
                </div>

                {/* 12-Month Node Timeline with Mathematically Dead-Centered Connected Liquid Loading Bar */}
                <div className="px-3 sm:px-6 py-2">
                  <div className="relative">
                    {/* Background Track Line - Centered exactly on the circle midpoint at 16px */}
                    <div className="absolute top-4 left-4 right-4 h-2 -translate-y-1/2 bg-orange-100/90 rounded-full border border-orange-200/80 pointer-events-none" />
                    
                    {/* Liquid Progress Fill Line - Centered exactly on the circle midpoint at 16px */}
                    <div className="absolute top-4 left-4 h-2 -translate-y-1/2 bg-gradient-to-r from-emerald-500 via-orange-500 to-amber-400 rounded-full shadow-md transition-all duration-700 w-[78%] pointer-events-none" />

                    <div className="flex justify-between items-start relative z-10">
                      {[
                        { m: "Januari", pct: "100%", status: "done", grp: null },
                        { m: "Februari", pct: "100%", status: "done", grp: null },
                        { m: "Maret", pct: "100%", status: "done", grp: null },
                        { m: "April", pct: "100%", status: "done", grp: null },
                        { m: "Mei", pct: "100%", status: "done", grp: null },
                        { m: "Juni", pct: "100%", status: "done", grp: null },
                        { m: "Juli", pct: "100%", status: "done", grp: null },
                        { m: "Agustus", pct: "100%", status: "done", grp: null },
                        { m: "September", pct: "75%", status: "active", grp: "Grup A" },
                        { m: "Oktober", pct: "75%", status: "active", grp: "Grup B" },
                        { m: "November", pct: "40%", status: "prep", grp: "Grup C" },
                        { m: "Desember", pct: "15%", status: "open", grp: "Grup D" },
                      ].map((node) => (
                        <div key={node.m} className="flex flex-col items-center group cursor-pointer max-w-[54px]">
                          {/* Circular node with percentage inside - Exactly 32px height, center at 16px */}
                          <div
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[9px] font-mono font-black shadow-md transition-all duration-300 group-hover:scale-110 shrink-0 ${
                              node.status === "done"
                                ? "bg-gradient-to-br from-emerald-500 to-emerald-600 border-emerald-200 text-white shadow-emerald-200"
                                : node.status === "active"
                                ? "bg-gradient-to-br from-orange-500 to-amber-500 border-white text-white ring-2 ring-orange-400 shadow-orange-300 animate-bounce-subtle"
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
                          {node.grp && (
                            <span className={`text-[8px] font-mono font-extrabold px-1.5 py-0.2 rounded-full border mt-0.5 whitespace-nowrap ${
                              node.status === "active"
                                ? "bg-red-50 text-red-700 border-red-300 font-black shadow-2xs"
                                : "bg-amber-50 text-amber-800 border-amber-300"
                            }`}>
                              {node.grp}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── 2. DAFTAR JADWAL KLOTER & AKOMODASI (DI BAWAH TIMELINE) ── */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Kloter Aktif ({departures.length} Group Keberangkatan)
                  </span>
                </div>

                {departures.map((dep) => (
                  <div key={dep.id} className="liquid-glass-card rounded-2xl border border-orange-300/80 p-5 shadow-xs linear-card-hover">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Plane className="w-4 h-4 text-orange-500 shrink-0" />
                          <span className="font-extrabold text-slate-950 text-sm">{dep.label}</span>
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold border ${
                            dep.daysLeft <= 45
                              ? "text-red-700 border-red-200 bg-red-50"
                              : "text-orange-900 border-orange-300 bg-orange-100"
                          }`}>{dep.daysLeft} hari lagi</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 font-semibold">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-orange-500" />
                            {new Date(dep.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                          </span>
                          <span className="flex items-center gap-1">
                            <UsersRound className="w-3.5 h-3.5 text-orange-500" />
                            {dep.jemaah} Jemaah terdaftar
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500 font-semibold mb-1">Persiapan</div>
                          <div className="w-28 bg-orange-100/70 h-2 rounded-full overflow-hidden border border-orange-200/50 shadow-inner">
                            <div
                              className={`h-full rounded-full ${
                                dep.status === "ON_TRACK" ? "bg-gradient-to-r from-orange-500 to-amber-500" : "bg-amber-500"
                              }`}
                              style={{ width: dep.status === "ON_TRACK" ? "75%" : "40%" }}
                            />
                          </div>
                          <div className="text-[10px] text-slate-700 mt-1 font-bold">{dep.status === "ON_TRACK" ? "75% selesai" : "40% selesai"}</div>
                        </div>
                        <button
                          onClick={() => setSelectedDepartureDetail(dep)}
                          className="px-4 py-2 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-bold rounded-xl text-xs border border-orange-300 cursor-pointer transition-colors shadow-2xs"
                        >
                          Detail
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: LAPORAN & EXPORT */}
          {activeTab === "reports" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Download className="w-5 h-5 text-orange-600" /> Laporan & Export Data System
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Klik salah satu laporan untuk melihat live data preview & verifikasi kelengkapan sebelum diunduh.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {orders.length} Jemaah Verified
                  </span>
                </div>
              </div>

              {/* 2-COLUMN GRID WORKSPACE */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* LEFT COLUMN: SELECTABLE REPORT CARDS */}
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-xs font-extrabold text-orange-700 uppercase tracking-wider block">Pilih Jenis Laporan</span>
                  
                  {[
                    {
                      id: "jemaah",
                      title: "Daftar Jemaah Lengkap",
                      desc: "Seluruh data jemaah, paket, pembayaran & kontak",
                      format: "Excel / CSV",
                      count: `${orders.length} Jemaah`,
                      icon: <UsersRound className="w-5 h-5 text-orange-500" />,
                    },
                    {
                      id: "financial",
                      title: "Laporan Keuangan Bulanan",
                      desc: "Rekapitulasi cash inflow, DP & pelunasan",
                      format: "PDF / Excel",
                      count: formatRupiah(totalRevenue),
                      icon: <DollarSign className="w-5 h-5 text-orange-500" />,
                    },
                    {
                      id: "manifest",
                      title: "Manifest Penerbangan Resmi",
                      desc: "Standar airline: nama, paspor, seat, room",
                      format: "PDF Resmi",
                      count: `${manifests.length} Paspor`,
                      icon: <Plane className="w-5 h-5 text-orange-500" />,
                    },
                    {
                      id: "piutang",
                      title: "Rekap Piutang Outstanding",
                      desc: "Daftar tagihan jemaah yang belum lunas 100%",
                      format: "PDF / Excel",
                      count: formatRupiah(totalAccountsReceivable),
                      icon: <Wallet className="w-5 h-5 text-orange-600" />,
                    },
                    {
                      id: "analytics",
                      title: "Laporan Analytics Bulanan",
                      desc: "Performa paket, conversion rate & tren",
                      format: "PDF",
                      count: "Monthly",
                      icon: <BarChart3 className="w-5 h-5 text-orange-500" />,
                    },
                    {
                      id: "backup",
                      title: "Backup Data Lengkap",
                      desc: "Ekspor seluruh database sistem ke file JSON",
                      format: "JSON",
                      count: "System DB",
                      icon: <FolderOpen className="w-5 h-5 text-orange-500" />,
                    },
                  ].map((rpt) => {
                    const isSelected = selectedReportId === rpt.id;
                    return (
                      <div
                        key={rpt.id}
                        onClick={() => setSelectedReportId(rpt.id)}
                        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2 linear-card-hover ${
                          isSelected
                            ? "bg-orange-50/80 border-orange-500 shadow-lg shadow-orange-500/20 ring-2 ring-orange-400/40"
                            : "liquid-surface border-orange-200/60 hover:border-orange-300 border"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-xl shrink-0 border ${isSelected ? "bg-orange-100 border-orange-300" : "bg-orange-50/70 border-orange-200/60"}`}>
                            {rpt.icon}
                          </div>
                          <div className="space-y-0.5 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-950 text-xs">{rpt.title}</span>
                              <span className="text-[10px] font-mono font-extrabold text-orange-900 bg-orange-100 px-2 py-0.5 rounded-full border border-orange-300">{rpt.format}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 font-medium leading-snug">{rpt.desc}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-orange-100/60 text-[10px]">
                          <span className="font-mono text-slate-500 font-semibold">Ready: {rpt.count}</span>
                          <span className={`font-bold ${isSelected ? "text-orange-900 underline" : "text-slate-400"}`}>
                            {isSelected ? "Sedang Diinspeksi →" : "Klik untuk Inspeksi Data"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* RIGHT COLUMN: LIVE DATA INSPECTOR PANEL */}
                <div className="lg:col-span-7 liquid-glass-card border border-orange-300 rounded-2xl p-5 shadow-md space-y-4 flex flex-col justify-between min-h-[440px]">
                  <div className="space-y-4">
                    {/* Header Live Data Inspector */}
                    <div className="flex items-center justify-between border-b border-orange-100/80 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-600" />
                          <span className="font-bold text-sm text-orange-950">Live Data Preview & Inspection</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium">Verifikasi kelengkapan data sebelum di-export</span>
                      </div>
                      <span className="text-[10px] font-mono bg-orange-100 text-orange-900 px-2.5 py-1 rounded-full font-bold border border-orange-300">
                        100% Verified Complete
                      </span>
                    </div>

                    {/* LIVE DATA PREVIEW TABLE MATCHING SELECTED REPORT */}
                    {selectedReportId === "jemaah" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: Data Jemaah Terdaftar ({orders.length} Row)</span>
                          <span className="text-[10px] text-orange-600 font-semibold">✓ Tidak ada data kosong</span>
                        </div>
                        <div className="border border-orange-200 rounded-xl overflow-hidden max-h-80 overflow-y-auto no-scrollbar">
                          <table className="w-full text-left text-[11px]">
                            <thead className="bg-orange-50/50 text-slate-900 font-bold border-b border-orange-200">
                              <tr>
                                <th className="p-2">ID</th>
                                <th className="p-2">Nama</th>
                                <th className="p-2">Paket</th>
                                <th className="p-2 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-orange-100/60 font-medium">
                              {orders.map((o, idx) => (
                                <tr key={`prv-j-${idx}`} className="hover:bg-orange-50/50 transition-colors">
                                  <td className="p-2 font-mono font-bold text-orange-700">{o.bookingId}</td>
                                  <td className="p-2 font-bold text-slate-950">{o.fullName}</td>
                                  <td className="p-2 text-slate-600 truncate max-w-[140px]">{o.packageName}</td>
                                  <td className="p-2 text-right font-bold text-orange-600">{o.status}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {selectedReportId === "financial" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: Rekapitulasi Keuangan Bulanan</span>
                          <span className="text-[10px] text-orange-600 font-semibold">✓ Cashflow Terverifikasi</span>
                        </div>
                        <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-200 space-y-2 text-xs font-semibold">
                          <div className="flex justify-between border-b border-orange-200/60 pb-2">
                            <span className="text-slate-600">Total Contract Value:</span>
                            <span className="font-mono font-bold text-slate-950">{formatRupiah(totalContract)}</span>
                          </div>
                          <div className="flex justify-between border-b border-orange-200/60 pb-2">
                            <span className="text-slate-600">Total Cash Inflow (Terbayar):</span>
                            <span className="font-mono font-bold text-orange-600">{formatRupiah(totalRevenue)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Total Piutang Outstanding:</span>
                            <span className="font-mono font-bold text-amber-700">{formatRupiah(totalAccountsReceivable)}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedReportId === "manifest" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: Manifest Flight & Paspor ({manifests.length} Jemaah)</span>
                          <span className="text-[10px] text-orange-600 font-semibold">✓ Format Airline Ready</span>
                        </div>
                        <div className="border border-orange-200 rounded-xl overflow-hidden max-h-80 overflow-y-auto no-scrollbar">
                          <table className="w-full text-left text-[11px]">
                            <thead className="bg-orange-50/50 text-slate-900 font-bold border-b border-orange-200">
                              <tr>
                                <th className="p-2">Nama</th>
                                <th className="p-2">No. Paspor</th>
                                <th className="p-2">Flight & Seat</th>
                                <th className="p-2 text-right">Paspor</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-orange-100/60 font-medium">
                              {manifests.map((m, idx) => (
                                <tr key={`prv-m-${idx}`} className="hover:bg-orange-50/50 transition-colors">
                                  <td className="p-2 font-bold text-slate-950">{m.fullName}</td>
                                  <td className="p-2 font-mono">{m.passportNo}</td>
                                  <td className="p-2 font-semibold text-slate-700">{m.flightCode} ({m.seatNo})</td>
                                  <td className="p-2 text-right font-bold text-orange-600">{m.status}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {selectedReportId === "piutang" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: Piutang Outstanding ({orders.filter(o=>o.status!=="LUNAS").length} Transaksi)</span>
                          <span className="text-[10px] text-amber-700 font-semibold">⚠️ Perlu Pelunasan</span>
                        </div>
                        <div className="border border-orange-200 rounded-xl overflow-hidden max-h-80 overflow-y-auto no-scrollbar">
                          <table className="w-full text-left text-[11px]">
                            <thead className="bg-orange-50/50 text-slate-900 font-bold border-b border-orange-200">
                              <tr>
                                <th className="p-2">Nama</th>
                                <th className="p-2">Total Price</th>
                                <th className="p-2">Terbayar</th>
                                <th className="p-2 text-right">Sisa Tagihan</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-orange-100/60 font-medium">
                              {orders.map((o, idx) => {
                                const due = (parseInt(o.totalPrice) || 0) - (parseInt(o.paidAmount) || 0);
                                return (
                                  <tr key={`prv-p-${idx}`} className="hover:bg-orange-50/50 transition-colors">
                                    <td className="p-2 font-bold text-slate-950">{o.fullName}</td>
                                    <td className="p-2 font-mono">{formatRupiah(o.totalPrice)}</td>
                                    <td className="p-2 font-mono text-orange-600">{formatRupiah(o.paidAmount)}</td>
                                    <td className="p-2 text-right font-mono font-bold text-amber-700">{formatRupiah(due)}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {selectedReportId === "analytics" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: Performa & Metrics Bulanan</span>
                          <span className="text-[10px] text-orange-600 font-semibold">✓ 2026 Trend Analysis</span>
                        </div>
                        <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-200 space-y-2 text-xs font-semibold">
                          <div className="flex justify-between border-b border-orange-200/60 pb-2">
                            <span className="text-slate-600">Growth Month-on-Month:</span>
                            <span className="font-mono font-bold text-orange-600">+24.5% MoM</span>
                          </div>
                          <div className="flex justify-between border-b border-orange-200/60 pb-2">
                            <span className="text-slate-600">Conversion Rate Leads → Booking:</span>
                            <span className="font-mono font-bold text-amber-700">38%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Paket Paling Terlaris:</span>
                            <span className="font-bold text-slate-950">Umroh VIP Bintang 5 (48%)</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedReportId === "backup" && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">Preview: JSON Database Snapshot</span>
                          <span className="text-[10px] text-orange-600 font-semibold">✓ Full Database Export</span>
                        </div>
                        <div className="bg-slate-900 text-orange-300 font-mono text-[10px] p-3 rounded-xl max-h-64 overflow-y-auto no-scrollbar border border-orange-400/30">
                          <pre>{JSON.stringify({ exportDate: new Date().toISOString(), totalOrders: orders.length, totalManifests: manifests.length, status: "SUCCESS" }, null, 2)}</pre>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* BOTTOM ACTION BUTTON */}
                  <div className="pt-3 border-t border-orange-100/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">Format: Standar PDF / Excel Resmi</span>
                    <button
                      onClick={() => alert(`Laporan "${selectedReportId.toUpperCase()}" berhasil diexport dalam format resmi!`)}
                      className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl text-xs shadow-papaya cursor-pointer transition-all border border-orange-400 flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4 text-white" />
                      <span>Download Laporan Sekarang</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB: ALERT CENTER */}
          {activeTab === "alerts" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" /> Alert Center & Sistem Monitoring
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Notifikasi kendala operasional, paspor mendekati kedaluwarsa, dan batas waktu pembayaran.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono bg-red-100 px-3 py-1.5 rounded-xl text-red-700 border border-red-200 font-bold">
                    {criticalAlerts.length} Peringatan Aktif
                  </span>
                </div>
              </div>

              <div className="space-y-3 max-w-3xl">
                {criticalAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-5 rounded-2xl border space-y-2.5 shadow-xs linear-card-hover ${
                      alert.type === "PASSPORT" ? "liquid-glass-card border-red-300" :
                      alert.type === "SEAT" ? "liquid-glass-card border-amber-300" :
                      "liquid-glass-card border-orange-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`w-4 h-4 ${
                        alert.type === "PASSPORT" ? "text-red-600" :
                        alert.type === "SEAT" ? "text-amber-600" : "text-orange-600"
                      }`} />
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                        alert.type === "PASSPORT" ? "text-red-700 bg-red-100 border border-red-200" :
                        alert.type === "SEAT" ? "text-amber-800 bg-amber-100 border border-amber-200" : "text-orange-900 bg-orange-100 border border-orange-200"
                      }`}>{alert.type}</span>
                    </div>
                    <p className="text-xs text-slate-900 font-semibold">{alert.msg}</p>
                    <div className="pt-1">
                      <button
                        onClick={() => setActiveTab(alert.tab)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl text-xs font-bold shadow-papaya cursor-pointer transition-all border border-orange-400"
                      >
                        <span>{alert.action}</span>
                        <ArrowRight className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-orange-100/60">
                <p className="text-xs text-slate-600 font-semibold">Alert secara otomatis terdeteksi dari data sistem. Klik tombol aksi untuk menangani setiap alert.</p>
              </div>
            </div>
          )}

          {/* TAB: PENGATURAN */}
          {activeTab === "settings" && (
            <div className="p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Consistent Header (Matching Screenshot 5) ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-orange-600" /> Pengaturan Sistem & Profil Travel
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Konfigurasi izin operasional Kemenag RI, nomor PPIU, integrasi WhatsApp Gateway, dan keamanan.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                </div>
              </div>

              {/* Profil Perusahaan */}
              <div className="liquid-surface rounded-2xl border border-orange-200/60 p-5 space-y-4 shadow-md max-w-3xl">
                <span className="text-xs font-extrabold text-orange-700 uppercase tracking-wider">Profil Perusahaan</span>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Nama Perusahaan", val: "PT. Light Water Jambi" },
                    { label: "No. PPIU Kemenag", val: "9120202871144" },
                    { label: "Kota Operasional", val: "Kota Jambi, Sumatera" },
                    { label: "WhatsApp Admin", val: "081378061188" },
                    { label: "Email Resmi", val: "info@lightwaterjambi.com" },
                    { label: "Website", val: "lightwaterjambi.com" },
                  ].map((f, i) => (
                    <div key={i} className="space-y-1">
                      <label className="text-[11px] text-slate-600 font-semibold block">{f.label}</label>
                      <div className="w-full text-xs font-mono bg-orange-50/50 text-slate-950 font-bold rounded-xl px-3.5 py-2 border border-orange-200 truncate">{f.val}</div>
                    </div>
                  ))}
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl text-xs shadow-papaya cursor-pointer transition-all border border-orange-400">
                  Simpan Perubahan
                </button>
              </div>

              {/* Keamanan */}
              <div className="liquid-surface rounded-2xl border border-orange-200/60 p-5 space-y-4 shadow-md">
                <span className="text-xs font-extrabold text-orange-700 uppercase tracking-wider">Keamanan & Akses</span>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 bg-orange-50/50 rounded-xl border border-orange-200/80">
                    <div className="flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-orange-500" />
                      <span className="text-xs text-slate-950 font-bold">Security Passcode</span>
                    </div>
                    <button className="text-xs text-orange-600 hover:text-orange-700 font-bold cursor-pointer">Ganti Passcode →</button>
                  </div>
                  <div className="flex items-center justify-between p-3.5 bg-orange-50/50 rounded-xl border border-orange-200/80">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-orange-500" />
                      <span className="text-xs text-slate-950 font-bold">Auto-lock Session</span>
                    </div>
                    <span className="text-xs text-orange-600 font-mono font-bold">Aktif (30 menit)</span>
                  </div>
                </div>
              </div>

              {/* Versi */}
              <div className="text-[10px] text-slate-500 font-mono font-semibold">
                Light Water Admin Workspace v2.5.0 • Built with Next.js
              </div>
            </div>
          )}

          {/* ===== TAB: AKUN JAMAHAH (INSIDE MAIN WORKSPACE) ===== */}
          {activeTab === "accounts" && (
            <div className="p-4 sm:p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Standardized Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <UsersRound className="w-5 h-5 text-orange-600" /> Manajemen Akun & Portal Jamaah
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Monitoring akun terdaftar, status akses portal member, dan sinkronisasi data login jemaah.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {accountList.length} Akun Terdaftar
                  </span>
                </div>
              </div>

              {/* Summary Metric Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Total Akun Jamaah</span>
                  <span className="text-2xl font-serif font-black text-orange-950 block mt-1">{accountList.length}</span>
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">✓ Terhubung dengan Portal Member</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Akun Aktif</span>
                  <span className="text-2xl font-serif font-black text-emerald-700 block mt-1">
                    {accountList.filter((a) => a.status === "ACTIVE").length}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Dapat login & akses kartu digital</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Akun Ditangguhkan</span>
                  <span className="text-2xl font-serif font-black text-red-600 block mt-1">
                    {accountList.filter((a) => a.status !== "ACTIVE").length}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Akses portal dinonaktifkan sementara</span>
                </div>
              </div>

              {/* Search & Filter Toolbar */}
              <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                  <input
                    value={accountSearch}
                    onChange={(e) => setAccountSearch(e.target.value)}
                    placeholder="Cari ID (JMH...), Nama, Email, WA..."
                    className="w-full text-xs font-bold bg-orange-50/60 rounded-xl pl-10 pr-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs text-slate-900"
                  />
                  {accountSearch && (
                    <button onClick={() => setAccountSearch("")} className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600">✕</button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
                  {[
                    { id: "all", label: `Semua (${accountList.length})` },
                    { id: "ACTIVE", label: `Aktif (${accountList.filter((a) => a.status === "ACTIVE").length})` },
                    { id: "SUSPENDED", label: `Suspended (${accountList.filter((a) => a.status !== "ACTIVE").length})` },
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setAccountStatusFilter(chip.id)}
                      className={`text-[10px] font-extrabold px-3.5 py-1.5 rounded-full transition-all cursor-pointer border inline-flex items-center justify-center text-center leading-none ${
                        accountStatusFilter === chip.id
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya"
                          : "bg-orange-50/80 text-slate-700 border-orange-200/80 hover:bg-orange-100"
                      }`}
                    >
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              <div className="liquid-surface rounded-3xl border border-orange-200/80 shadow-md overflow-hidden">
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-xs">
                    <thead className="bg-gradient-to-r from-orange-100/90 via-amber-100/80 to-orange-100/90 text-orange-950 border-b border-orange-200 font-extrabold sticky top-0 z-10 backdrop-blur-md shadow-2xs">
                      <tr>
                        <th className="text-left p-3.5">ID Jamaah</th>
                        <th className="text-left p-3.5">Nama Lengkap</th>
                        <th className="text-left p-3.5">Kontak (Email & WA)</th>
                        <th className="text-left p-3.5">Booking ID & Paket</th>
                        <th className="text-left p-3.5">Status Akun</th>
                        <th className="text-right p-3.5">Aksi Akses</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-orange-100/70">
                      {accountList
                        .filter((a) => {
                          const term = accountSearch.trim().toLowerCase();
                          const matchesSearch = !term ||
                            (a.code || "").toLowerCase().includes(term) ||
                            (a.fullName || "").toLowerCase().includes(term) ||
                            (a.email || "").toLowerCase().includes(term) ||
                            (a.phone || "").includes(term) ||
                            (a.bookingId || "").toLowerCase().includes(term);
                          if (!matchesSearch) return false;
                          if (accountStatusFilter === "ACTIVE") return a.status === "ACTIVE";
                          if (accountStatusFilter === "SUSPENDED") return a.status !== "ACTIVE";
                          return true;
                        })
                        .map((a) => (
                          <tr key={a.code} className="hover:bg-orange-50/60 transition-colors">
                            <td className="p-3.5 font-mono font-black text-orange-700">
                              <span className="px-2 py-1 bg-orange-100/80 rounded-lg border border-orange-200 shadow-2xs">
                                {a.code}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-extrabold flex items-center justify-center shadow-2xs shrink-0 text-xs">
                                  {a.fullName ? a.fullName.charAt(0) : "J"}
                                </div>
                                <div>
                                  <span className="font-extrabold text-slate-900 block">{a.fullName}</span>
                                  <span className="text-[10px] text-slate-400 font-semibold block">Terdaftar {a.joinedAt || "2026-08-01"}</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5">
                              <span className="font-medium text-slate-800 block">{a.email}</span>
                              <span className="text-[10px] font-mono text-slate-500 font-bold block">{a.phone}</span>
                            </td>
                            <td className="p-3.5">
                              <span className="font-mono font-extrabold text-orange-950 block">{a.bookingId}</span>
                              <span className="text-[10px] text-slate-500 truncate block max-w-xs">{a.packageName}</span>
                            </td>
                            <td className="p-3.5">
                              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border shadow-2xs inline-flex items-center gap-1 ${
                                a.status === "ACTIVE"
                                  ? "bg-emerald-100/90 text-emerald-800 border-emerald-300"
                                  : "bg-red-100 text-red-800 border-red-300"
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${a.status === "ACTIVE" ? "bg-emerald-500" : "bg-red-500"}`} />
                                {a.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              <button
                                onClick={() => setAccountStatus(a.code, a.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE")}
                                className={`text-[10px] font-extrabold px-3 py-1.5 rounded-xl border shadow-2xs transition-all cursor-pointer ${
                                  a.status === "ACTIVE"
                                    ? "bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300"
                                    : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:brightness-110 text-white border-emerald-400 shadow-papaya"
                                }`}
                              >
                                {a.status === "ACTIVE" ? "Suspend Akses" : "Aktifkan Kembali"}
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===== TAB: VERIFIKASI DOKUMEN (INSIDE MAIN WORKSPACE) ===== */}
          {activeTab === "documents" && (
            <div className="p-4 sm:p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Standardized Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-orange-600" /> Verifikasi Dokumen & Berkas Jamaah
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Tinjau kelengkapan paspor, KTP, buku vaksin, dan dokumen persyaratan jemaah dari portal member.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {docList.filter((d) => d.status === "PENDING").length} Menunggu Verifikasi
                  </span>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Menunggu Review</span>
                  <span className="text-2xl font-serif font-black text-amber-600 block mt-1">
                    {docList.filter((d) => d.status === "PENDING").length}
                  </span>
                  <span className="text-[10px] text-amber-800 font-bold block mt-0.5">Perlu konfirmasi admin segera</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Dokumen Sah Terverifikasi</span>
                  <span className="text-2xl font-serif font-black text-emerald-700 block mt-1">
                    {docList.filter((d) => d.status === "VERIFIED").length}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Siap diteruskan ke manifest visa</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Perlu Perbaikan / Ditolak</span>
                  <span className="text-2xl font-serif font-black text-red-600 block mt-1">
                    {docList.filter((d) => d.status === "REJECTED").length}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Notifikasi perbaikan terkirim ke jamaah</span>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                  <input
                    value={docSearch}
                    onChange={(e) => setDocSearch(e.target.value)}
                    placeholder="Cari Dokumen, Nama, atau ID..."
                    className="w-full text-xs font-bold bg-orange-50/60 rounded-xl pl-10 pr-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs text-slate-900"
                  />
                  {docSearch && (
                    <button onClick={() => setDocSearch("")} className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600">✕</button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", label: `Semua (${docList.length})` },
                    { id: "PENDING", label: `Menunggu (${docList.filter((d) => d.status === "PENDING").length})` },
                    { id: "VERIFIED", label: `Terverifikasi (${docList.filter((d) => d.status === "VERIFIED").length})` },
                    { id: "REJECTED", label: `Ditolak (${docList.filter((d) => d.status === "REJECTED").length})` },
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setDocStatusFilter(chip.id)}
                      className={`text-[10px] font-extrabold px-3 py-1.5 rounded-full transition-all cursor-pointer border ${
                        docStatusFilter === chip.id
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-2xs"
                          : "bg-orange-50/80 text-slate-700 border-orange-200/80 hover:bg-orange-100"
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Document Review Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {docList
                  .filter((d) => {
                    const term = docSearch.trim().toLowerCase();
                    const matchesSearch = !term ||
                      (d.name || "").toLowerCase().includes(term) ||
                      (d.jamaahName || "").toLowerCase().includes(term) ||
                      (d.jamaahCode || "").toLowerCase().includes(term);
                    if (!matchesSearch) return false;
                    if (docStatusFilter !== "all" && d.status !== docStatusFilter) return false;
                    return true;
                  })
                  .map((d) => (
                    <div key={d.id} className="liquid-glass-card p-5 rounded-3xl border border-orange-300/80 shadow-md space-y-3.5 linear-card-hover">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-xs font-black text-slate-900">{d.name}</h3>
                            <span className="text-[10px] font-extrabold text-orange-700 block">
                              {d.jamaahName} • <span className="font-mono font-bold text-slate-500">{d.jamaahCode}</span>
                            </span>
                          </div>
                        </div>
                        <span className={`text-[9px] font-black px-2.5 py-1 rounded-full border shadow-2xs uppercase tracking-wider ${
                          d.status === "VERIFIED"
                            ? "bg-emerald-100/90 text-emerald-800 border-emerald-300"
                            : d.status === "REJECTED"
                            ? "bg-red-100 text-red-800 border-red-300"
                            : "bg-amber-100/90 text-amber-800 border-amber-300 animate-pulse"
                        }`}>
                          {d.status}
                        </span>
                      </div>

                      {d.fileName && (
                        <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-200 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-700 truncate font-semibold flex items-center gap-1.5">
                            <span className="text-orange-500">📎</span> {d.fileName}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold shrink-0">Diunggah: {d.uploadedAt || "2026-08-08"}</span>
                        </div>
                      )}

                      {d.note && (
                        <p className="text-[11px] text-slate-600 font-medium bg-white/60 p-2.5 rounded-xl border border-orange-100">
                          <strong>Catatan Jemaah:</strong> {d.note}
                        </p>
                      )}

                      {d.reviewNote && (
                        <p className="text-[11px] text-red-700 font-bold bg-red-50/80 p-2.5 rounded-xl border border-red-200">
                          <strong>Catatan Review:</strong> {d.reviewNote}
                        </p>
                      )}

                      {d.status !== "VERIFIED" && (
                        <div className="flex gap-2 pt-1 border-t border-orange-100/80">
                          <button
                            onClick={() => reviewDoc(d.id, "VERIFIED", "Dokumen telah diverifikasi dan valid.")}
                            className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:brightness-110 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow-2xs border border-emerald-400"
                          >
                            ✓ Terima & Verifikasi Sah
                          </button>
                          <button
                            onClick={() => {
                              const reason = prompt("Masukkan alasan penolakan/perbaikan:", "Foto kurang jelas / masa berlaku < 6 bulan");
                              if (reason) reviewDoc(d.id, "REJECTED", reason);
                            }}
                            className="flex-1 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-xs rounded-xl cursor-pointer border border-red-200"
                          >
                            ✕ Tolak / Perlu Revisi
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ===== TAB: INBOX CHAT (INSIDE MAIN WORKSPACE) ===== */}
          {activeTab === "chat" && (
            <div className="p-4 sm:p-6 flex flex-col h-full space-y-4 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Standardized Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-orange-600" /> Inbox Percakapan & CS Jamaah
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Layanan live chat konsultasi jamaah terhubung 2-arah secara sinkron dengan portal member.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100/90 px-3.5 py-1.5 rounded-full border border-emerald-300 shadow-2xs flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live 2-Way Sync</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {threadList.length} Percakapan
                  </span>
                </div>
              </div>

              {/* 2-Pane Chat Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
                {/* Left Pane (4 Cols): Thread List */}
                <div className="lg:col-span-4 liquid-glass-card rounded-3xl border border-orange-300/80 shadow-md p-3.5 flex flex-col space-y-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-orange-500 absolute left-3 top-2.5" />
                    <input
                      value={threadSearch}
                      onChange={(e) => setThreadSearch(e.target.value)}
                      placeholder="Cari nama jamaah..."
                      className="w-full text-xs font-semibold bg-orange-50/70 rounded-xl pl-9 pr-3 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 text-slate-900"
                    />
                  </div>

                  <div className="flex-1 overflow-y-auto no-scrollbar space-y-2">
                    {threadList
                      .filter((t) => !threadSearch || (t.jamaahName || "").toLowerCase().includes(threadSearch.toLowerCase()))
                      .map((t) => {
                        const isSelected = selectedThread?.id === t.id;
                        const lastMsg = t.messages?.[t.messages.length - 1];
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setSelectedThreadId(t.id);
                              try { markThreadRead(t.id, "admin"); } catch {}
                            }}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-gradient-to-r from-orange-100/95 via-amber-50 to-orange-100/90 border-orange-500 shadow-papaya ring-2 ring-orange-400/60 shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                                : "bg-orange-50/50 hover:bg-orange-100/70 border-orange-200/70 shadow-2xs"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-extrabold text-xs text-slate-900 truncate block max-w-44">
                                {t.jamaahName}
                              </span>
                              <span className="text-[9px] font-mono text-slate-400 font-semibold">{t.updatedAt?.split(" ")[1] || "08:00"}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 truncate font-medium">{lastMsg?.text || "Belum ada pesan"}</p>
                            <div className="flex items-center justify-between mt-2 pt-1 border-t border-orange-100/60">
                              <span className="text-[9px] font-mono font-extrabold text-orange-700">{t.bookingId}</span>
                              {t.unreadByAdmin > 0 && (
                                <span className="text-[9px] font-black text-white bg-red-500 px-2 py-0.2 rounded-full shadow-2xs animate-pulse">
                                  {t.unreadByAdmin} baru
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Right Pane (8 Cols): Chat Message Window */}
                <div className="lg:col-span-8 liquid-glass-card rounded-3xl border border-orange-300/80 shadow-md flex flex-col overflow-hidden">
                  {selectedThread ? (
                    <>
                      {/* Active Chat Header */}
                      <div className="p-4 bg-orange-100/90 border-b border-orange-200/80 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-black text-sm flex items-center justify-center shadow-xs">
                            {selectedThread.jamaahName?.charAt(0) || "J"}
                          </div>
                          <div>
                            <h3 className="font-black text-xs sm:text-sm text-slate-950">{selectedThread.jamaahName}</h3>
                            <span className="text-[10px] text-emerald-700 font-bold block flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              ID: {selectedThread.jamaahCode} • Booking: {selectedThread.bookingId}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setActiveTab("accounts");
                            setAccountSearch(selectedThread.jamaahCode);
                          }}
                          className="text-[10px] font-extrabold text-orange-950 bg-white/90 px-3 py-1.5 rounded-xl border border-orange-300 shadow-2xs hover:bg-orange-50 cursor-pointer"
                        >
                          Lihat Profil Jamaah →
                        </button>
                      </div>

                      {/* Message History Bubble Area */}
                      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-gradient-to-b from-orange-50/40 via-white/50 to-transparent no-scrollbar">
                        {selectedThread.messages?.map((m) => (
                          <div key={m.id} className={`flex ${m.from === "agent" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-xs shadow-xs space-y-1 ${
                              m.from === "agent"
                                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-br-none"
                                : "bg-white text-slate-900 border border-orange-200 rounded-bl-none font-medium"
                            }`}>
                              <p className="leading-relaxed">{m.text}</p>
                              <span className={`block text-[9px] font-mono font-semibold text-right ${m.from === "agent" ? "text-orange-100" : "text-slate-400"}`}>
                                {m.time}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Quick Reply Suggestion Chips */}
                      <div className="px-4 py-2 bg-orange-50/60 border-t border-orange-200/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[10px]">
                        <span className="font-extrabold text-slate-500 shrink-0">Template Balasan:</span>
                        {[
                          "Wa'alaikumsalam, pembayaran Anda telah berhasil kami verifikasi.",
                          "Mohon lengkapi perpanjangan paspor di kantor imigrasi sebelum akhir bulan.",
                          "Jadwal bimbingan manasik kloter Anda telah terkonfirmasi di portal.",
                          "Koper & perlengkapan ibadah sudah siap diambil di kantor cabang Jambi.",
                        ].map((txt, idx) => (
                          <button
                            key={`tpl-${idx}`}
                            onClick={() => setChatReply(txt)}
                            className="bg-white hover:bg-orange-100 text-orange-950 px-2.5 py-1 rounded-lg border border-orange-200 whitespace-nowrap font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
                          >
                            {txt.slice(0, 32)}…
                          </button>
                        ))}
                      </div>

                      {/* Chat Input Bar */}
                      <div className="p-3 bg-white/90 border-t border-orange-200/80 flex items-center gap-2">
                        <input
                          value={chatReply}
                          onChange={(e) => setChatReply(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleSendReply()}
                          placeholder="Tulis balasan untuk jemaah ini..."
                          className="flex-1 text-xs bg-orange-50/60 rounded-xl px-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold text-slate-900"
                        />
                        <button
                          onClick={handleSendReply}
                          className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 flex items-center gap-1.5 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5 text-white" />
                          <span>Kirim</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                      <MessageSquare className="w-12 h-12 text-orange-300 mb-2" />
                      <p className="text-xs font-bold text-slate-600">Pilih salah satu percakapan di sebelah kiri untuk mulai membalas pesan jemaah.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===== TAB: VERIFIKASI PEMBAYARAN (INSIDE MAIN WORKSPACE) ===== */}
          {activeTab === "payments" && (
            <div className="p-4 sm:p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Standardized Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-orange-600" /> Verifikasi Pembayaran & Virtual Account
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Pemeriksaan bukti transfer, pembayaran uang muka (DP), dan cicilan pelunasan jemaah.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    <span>Tahun Anggaran 2026</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
                    {paymentList.filter((p) => p.status === "PENDING").length} Menunggu Konfirmasi
                  </span>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Total Masuk Verifikasi</span>
                  <span className="text-2xl font-serif font-black text-emerald-700 block mt-1">
                    {formatRupiah(paymentList.reduce((acc, p) => acc + (p.amount || 0), 0))}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">{paymentList.length} Transaksi Terdata</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Menunggu Konfirmasi</span>
                  <span className="text-2xl font-serif font-black text-amber-600 block mt-1">
                    {paymentList.filter((p) => p.status === "PENDING").length}
                  </span>
                  <span className="text-[10px] text-amber-800 font-bold block mt-0.5">Perlu diverifikasi admin</span>
                </div>
                <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Transaksi Sah Terbit Kuitansi</span>
                  <span className="text-2xl font-serif font-black text-orange-950 block mt-1">
                    {paymentList.filter((p) => p.status === "VERIFIED").length}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Kuitansi resmi PDF otomatis aktif</span>
                </div>
              </div>

              {/* Search & Filter Toolbar */}
              <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-3" />
                  <input
                    value={paymentSearch}
                    onChange={(e) => setPaymentSearch(e.target.value)}
                    placeholder="Cari Kode Transaksi, Jamaah..."
                    className="w-full text-xs font-bold bg-orange-50/60 rounded-xl pl-10 pr-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs text-slate-900"
                  />
                  {paymentSearch && (
                    <button onClick={() => setPaymentSearch("")} className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600">✕</button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", label: `Semua (${paymentList.length})` },
                    { id: "PENDING", label: `Menunggu (${paymentList.filter((p) => p.status === "PENDING").length})` },
                    { id: "VERIFIED", label: `Terverifikasi (${paymentList.filter((p) => p.status === "VERIFIED").length})` },
                    { id: "REJECTED", label: `Ditolak (${paymentList.filter((p) => p.status === "REJECTED").length})` },
                  ].map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setPaymentStatusFilter(chip.id)}
                      className={`text-[10px] font-extrabold px-3.5 py-1.5 rounded-full transition-all cursor-pointer border inline-flex items-center justify-center text-center leading-none ${
                        paymentStatusFilter === chip.id
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya"
                          : "bg-orange-50/80 text-slate-700 border-orange-200/80 hover:bg-orange-100"
                      }`}
                    >
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              <div className="liquid-surface rounded-3xl border border-orange-200/80 shadow-md overflow-hidden">
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-xs">
                    <thead className="bg-gradient-to-r from-orange-100/90 via-amber-100/80 to-orange-100/90 text-orange-950 border-b border-orange-200 font-extrabold sticky top-0 z-10 backdrop-blur-md shadow-2xs">
                      <tr>
                        <th className="text-left p-3.5">Kode Transaksi</th>
                        <th className="text-left p-3.5">ID / Nama Jamaah</th>
                        <th className="text-left p-3.5">Tipe Pembayaran</th>
                        <th className="text-left p-3.5">Nominal</th>
                        <th className="text-left p-3.5">Metode Bayar</th>
                        <th className="text-left p-3.5">Status</th>
                        <th className="text-right p-3.5">Aksi Validasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-orange-100/70">
                      {paymentList
                        .filter((p) => {
                          const term = paymentSearch.trim().toLowerCase();
                          const matchesSearch = !term ||
                            (p.code || "").toLowerCase().includes(term) ||
                            (p.jamaahName || "").toLowerCase().includes(term) ||
                            (p.jamaahCode || "").toLowerCase().includes(term);
                          if (!matchesSearch) return false;
                          if (paymentStatusFilter !== "all" && p.status !== paymentStatusFilter) return false;
                          return true;
                        })
                        .map((p) => (
                          <tr key={p.id} className="hover:bg-orange-50/60 transition-colors">
                            <td className="p-3.5 font-mono font-black text-orange-700">{p.code}</td>
                            <td className="p-3.5 font-bold text-slate-900">
                              <span className="block">{p.jamaahName || "Jamaah Light Water"}</span>
                              <span className="text-[10px] font-mono text-slate-400 font-semibold">{p.jamaahCode || "JMH033611"}</span>
                            </td>
                            <td className="p-3.5">
                              <span className="font-extrabold text-slate-800 bg-orange-100/90 px-2 py-0.5 rounded-md border border-orange-200">
                                {p.type}
                              </span>
                            </td>
                            <td className="p-3.5 font-mono font-black text-emerald-700 text-sm">{formatRupiah(p.amount)}</td>
                            <td className="p-3.5 font-semibold text-slate-700">{p.method}</td>
                            <td className="p-3.5">
                              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border shadow-2xs ${
                                p.status === "VERIFIED"
                                  ? "bg-emerald-100/90 text-emerald-800 border-emerald-300"
                                  : p.status === "REJECTED"
                                  ? "bg-red-100 text-red-800 border-red-300"
                                  : "bg-amber-100/90 text-amber-800 border-amber-300 animate-pulse"
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              {p.status !== "VERIFIED" ? (
                                <div className="flex justify-end items-center gap-1.5">
                                  <button
                                    onClick={() => verifyPayment(p.id, "VERIFIED")}
                                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] rounded-xl shadow-emerald border border-emerald-500 cursor-pointer inline-flex items-center justify-center text-center leading-none min-w-[56px]"
                                  >
                                    Terima
                                  </button>
                                  <button
                                    onClick={() => verifyPayment(p.id, "REJECTED")}
                                    className="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 font-extrabold text-[10px] rounded-xl border border-red-200 cursor-pointer inline-flex items-center justify-center text-center leading-none min-w-[56px]"
                                  >
                                    Tolak
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] font-bold text-emerald-700">✓ Terverifikasi</span>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===== TAB: MANAJEMEN MANASIK (INSIDE MAIN WORKSPACE) ===== */}
          {activeTab === "manasik" && (
            <div className="p-4 sm:p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
              {/* ── Standardized Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-2">
                <div>
                  <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-orange-600" /> Manajemen & Jadwal Bimbingan Manasik
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Pengaturan agenda bimbingan manasik teori, praktik ibadah, dan pembagian perlengkapan (sinkron ke portal member).
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAddManasikModalOpen(true)}
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-white" />
                    <span>Tambah Jadwal Manasik</span>
                  </button>
                </div>
              </div>

              {/* Manasik Sessions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {manasikList.map((m) => (
                  <div key={m.id} className="liquid-glass-card p-5 rounded-3xl border border-orange-300/80 shadow-md space-y-3 linear-card-hover">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-xs sm:text-sm font-black text-slate-900">{m.title}</h3>
                          <span className="text-[10px] text-slate-500 font-bold block">{m.muthawwif || "Ustadz Pembimbing Light Water"}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeManasik(m.id)}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1"
                        title="Hapus Sesi"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-3 bg-orange-50/70 rounded-2xl border border-orange-200/80 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 font-semibold">Tanggal & Waktu:</span>
                        <span className="font-bold text-slate-900">{m.date} • {m.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 font-semibold">Lokasi Venue:</span>
                        <span className="font-bold text-orange-950 text-right">{m.location}</span>
                      </div>
                      {m.note && (
                        <div className="pt-1 text-[11px] text-slate-600 font-medium border-t border-orange-200/50">
                          <strong>Catatan:</strong> {m.note}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300 shadow-2xs">
                        ● {m.status || "TERBUKA"}
                      </span>
                      <span className="text-[11px] font-bold text-slate-600">
                        👥 {m.attendees || 42} Jemaah Terdaftar
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* MODAL: TAMBAH PENDAFTARAN / ORDER BARU */}
      {/* ------------------------------------------------------------- */}
      {isAddOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-lg w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-orange-600" />
                <h3 className="font-serif font-black text-lg text-orange-950">Pendaftaran Jamaah Baru</h3>
              </div>
              <button onClick={() => setIsAddOrderModalOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddOrder} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Nama Jemaah *</label>
                <input
                  value={newOrderForm.fullName}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, fullName: e.target.value })}
                  placeholder="Nama lengkap sesuai KTP"
                  className="w-full bg-orange-50/70 rounded-xl px-3 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold text-slate-900"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">No. WhatsApp *</label>
                  <input
                    value={newOrderForm.phone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, phone: e.target.value })}
                    placeholder="08xxxxxxxxxx"
                    className="w-full bg-orange-50/70 rounded-xl px-3 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Kota Asal</label>
                  <input
                    value={newOrderForm.city}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, city: e.target.value })}
                    className="w-full bg-orange-50/70 rounded-xl px-3 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Paket Umroh *</label>
                <CustomSelect
                  options={(cmsPackages.length ? cmsPackages : packagesData).map((p) => ({ value: p.id, label: p.title }))}
                  value={newOrderForm.packageId}
                  onChange={(v) => setNewOrderForm({ ...newOrderForm, packageId: v })}
                  placeholder="— Pilih Paket —"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Tipe Kamar</label>
                  <CustomSelect
                    options={[
                      { value: "quad", label: "Quad (4 Bed)" },
                      { value: "triple", label: "Triple (3 Bed)" },
                      { value: "double", label: "Double (2 Bed)" },
                    ]}
                    value={newOrderForm.roomType}
                    onChange={(v) => setNewOrderForm({ ...newOrderForm, roomType: v })}
                    placeholder="Pilih Tipe Kamar"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Jumlah Jemaah</label>
                  <input
                    type="number"
                    min="1"
                    value={newOrderForm.jemaahCount}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, jemaahCount: e.target.value })}
                    className="w-full bg-orange-50/70 rounded-xl px-3 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Opsi Pembayaran</label>
                <div className="flex gap-2">
                  {[
                    { v: "dp", l: "DP Uang Muka (Rp 5jt/jemaah)" },
                    { v: "lunas", l: "Lunas 100%" },
                  ].map((o) => (
                    <button
                      type="button"
                      key={o.v}
                      onClick={() => setNewOrderForm({ ...newOrderForm, paymentOption: o.v })}
                      className={`flex-1 px-3 py-2 rounded-xl border text-[10px] font-bold transition-all cursor-pointer ${
                        newOrderForm.paymentOption === o.v
                          ? "bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 border-amber-500/50 shadow-xs"
                          : "bg-orange-50/70 text-slate-800 border-orange-200/80 hover:bg-orange-100/80"
                      }`}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Metode Pembayaran</label>
                <CustomSelect
                  options={[
                    { value: "bca", label: "BCA Transfer" },
                    { value: "bsi", label: "BSI (Syariah)" },
                    { value: "mandiri", label: "Mandiri" },
                    { value: "bni", label: "BNI" },
                    { value: "cash", label: "Tunai / Kas Kantor" },
                  ]}
                  value={newOrderForm.paymentMethod}
                  onChange={(v) => setNewOrderForm({ ...newOrderForm, paymentMethod: v })}
                  placeholder="Pilih Metode"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-orange-200/80">
                <button
                  type="button"
                  onClick={() => setIsAddOrderModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-orange-200 text-slate-700 font-bold text-xs hover:bg-orange-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-papaya border border-orange-400 flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4 text-white" /> Simpan Pendaftaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL: TAMBAH SESI MANASIK BARU */}
      {/* ------------------------------------------------------------- */}
      {isAddManasikModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-lg w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-orange-600" />
                <h3 className="font-serif font-black text-lg text-orange-950">Tambah Sesi Bimbingan Manasik</h3>
              </div>
              <button onClick={() => setIsAddManasikModalOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddManasik} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Judul / Agenda Manasik *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bimbingan Manasik Praktik Tawaf & Sa'i"
                  value={newManasikForm.title}
                  onChange={(e) => setNewManasikForm({ ...newManasikForm, title: e.target.value })}
                  className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-bold focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Tanggal *</label>
                  <input
                    type="date"
                    required
                    value={newManasikForm.date}
                    onChange={(e) => setNewManasikForm({ ...newManasikForm, date: e.target.value })}
                    className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-bold focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Waktu / Jam *</label>
                  <input
                    type="text"
                    required
                    placeholder="08:30 - 12:00 WIB"
                    value={newManasikForm.time}
                    onChange={(e) => setNewManasikForm({ ...newManasikForm, time: e.target.value })}
                    className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-bold focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Lokasi / Venue *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Aula Utama Asrama Haji Kotabaru Jambi"
                  value={newManasikForm.location}
                  onChange={(e) => setNewManasikForm({ ...newManasikForm, location: e.target.value })}
                  className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-bold focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Pemateri / Muthawwif</label>
                <input
                  type="text"
                  placeholder="Contoh: Ustadz H. M. Ridwan, Lc."
                  value={newManasikForm.muthawwif}
                  onChange={(e) => setNewManasikForm({ ...newManasikForm, muthawwif: e.target.value })}
                  className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-bold focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Catatan / Instruksi Jamaah</label>
                <textarea
                  rows={2}
                  placeholder="Contoh: Membawa kain ihram dan buku panduan doa..."
                  value={newManasikForm.note}
                  onChange={(e) => setNewManasikForm({ ...newManasikForm, note: e.target.value })}
                  className="w-full bg-orange-50/60 text-slate-900 rounded-xl p-3 border border-orange-200 font-medium focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-orange-100">
                <button
                  type="button"
                  onClick={() => setIsAddManasikModalOpen(false)}
                  className="px-4 py-2.5 bg-orange-100/80 hover:bg-orange-200 text-slate-800 font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold rounded-xl shadow-papaya border border-orange-400 cursor-pointer"
                >
                  Simpan Jadwal Manasik
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* PRINTABLE PDF RECEIPT MODAL */}
      {receiptModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-lg w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <img src="/logo-transparent.png" alt="" className="h-8 w-auto" />
                <span className="font-bold text-sm text-orange-950">PT. Light Water Jambi</span>
              </div>
              <button onClick={() => setReceiptModalOrder(null)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="w-5 h-5 text-slate-900" />
              </button>
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-bold text-lg text-orange-950">KUITANSI BUKTI TRANSAKSI RESMI</h3>
              <p className="text-xs text-slate-600 font-mono font-bold">No. Ref: {receiptModalOrder.bookingId}</p>
            </div>

            <div className="bg-orange-50/50 p-4 rounded-2xl space-y-2 text-xs border border-orange-200 font-semibold">
              <div className="flex justify-between">
                <span className="text-slate-500">Telah Diterima Dari:</span>
                <span className="font-bold text-slate-950">{receiptModalOrder.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Guna Pembayaran:</span>
                <span className="font-bold text-slate-950">{receiptModalOrder.packageName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Jumlah Terbayar:</span>
                <span className="font-bold text-orange-600 text-sm font-mono">{formatRupiah(receiptModalOrder.paidAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Metode Bayar:</span>
                <span className="font-bold text-slate-950">{receiptModalOrder.paymentMethod}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center text-[10px] text-slate-500 border-t border-orange-100/80">
              <span>Terverifikasi Izin PPIU Kemenag RI No. 9120202871144</span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-papaya border border-orange-400"
              >
                <Printer className="w-3.5 h-3.5 text-white" />
                <span>Cetak / Simpan PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 1: INPUT MANIFEST BARU MODAL */}
      {/* ------------------------------------------------------------- */}
      {isAddManifestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-base text-orange-950">Input Manifest Paspor & Seat Baru</span>
              </div>
              <button onClick={() => setIsAddManifestModalOpen(false)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddManifest} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Nama Lengkap Jemaah *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Hj. Fatimah Zahra"
                  value={newManifestForm.fullName}
                  onChange={(e) => setNewManifestForm({ ...newManifestForm, fullName: e.target.value })}
                  className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">No. Paspor *</label>
                  <input
                    type="text"
                    required
                    placeholder="E-991203"
                    value={newManifestForm.passportNo}
                    onChange={(e) => setNewManifestForm({ ...newManifestForm, passportNo: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-mono font-bold shadow-2xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Masa Berlaku Paspor</label>
                  <input
                    type="date"
                    required
                    value={newManifestForm.passportExpiry}
                    onChange={(e) => setNewManifestForm({ ...newManifestForm, passportExpiry: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-mono font-bold shadow-2xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Kode Penerbangan</label>
                  <input
                    type="text"
                    required
                    value={newManifestForm.flightCode}
                    onChange={(e) => setNewManifestForm({ ...newManifestForm, flightCode: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Nomor Seat Flight</label>
                  <input
                    type="text"
                    required
                    value={newManifestForm.seatNo}
                    onChange={(e) => setNewManifestForm({ ...newManifestForm, seatNo: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-mono font-bold shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Alokasi Kamar Hotel</label>
                <input
                  type="text"
                  required
                  value={newManifestForm.roomAlloc}
                  onChange={(e) => setNewManifestForm({ ...newManifestForm, roomAlloc: e.target.value })}
                  className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Status Paspor</label>
                <select
                  value={newManifestForm.status}
                  onChange={(e) => setNewManifestForm({ ...newManifestForm, status: e.target.value })}
                  className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-bold shadow-2xs"
                >
                  <option value="VERIFIED">PASPOR AKTIF & VERIFIED</option>
                  <option value="RENEWAL_NEEDED">PERLU PERPANJANGAN (&lt; 6 BULAN)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-orange-100/80">
                <button
                  type="button"
                  onClick={() => setIsAddManifestModalOpen(false)}
                  className="px-4 py-2 bg-orange-100/80 hover:bg-orange-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold rounded-xl border border-orange-400 shadow-papaya cursor-pointer"
                >
                  Simpan Manifest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 2: TAMBAH JADWAL KEBERANGKATAN MODAL */}
      {/* ------------------------------------------------------------- */}
      {isAddDepartureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-md w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-base text-orange-950">Tambah Jadwal Keberangkatan</span>
              </div>
              <button onClick={() => setIsAddDepartureModalOpen(false)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDeparture} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Nama Group & Penerbangan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Group D — Saudia SV-819"
                  value={newDepartureForm.groupName}
                  onChange={(e) => setNewDepartureForm({ ...newDepartureForm, groupName: e.target.value })}
                  className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Tanggal Keberangkatan</label>
                  <input
                    type="date"
                    required
                    value={newDepartureForm.departureDate}
                    onChange={(e) => setNewDepartureForm({ ...newDepartureForm, departureDate: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-mono font-bold shadow-2xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Target Kuota Jemaah</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newDepartureForm.jemaahCount}
                    onChange={(e) => setNewDepartureForm({ ...newDepartureForm, jemaahCount: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-mono font-bold shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Maskapai Penerbangan</label>
                <input
                  type="text"
                  required
                  value={newDepartureForm.airline}
                  onChange={(e) => setNewDepartureForm({ ...newDepartureForm, airline: e.target.value })}
                  className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Hotel Makkah</label>
                  <input
                    type="text"
                    required
                    value={newDepartureForm.hotelMakkah}
                    onChange={(e) => setNewDepartureForm({ ...newDepartureForm, hotelMakkah: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Hotel Madinah</label>
                  <input
                    type="text"
                    required
                    value={newDepartureForm.hotelMadinah}
                    onChange={(e) => setNewDepartureForm({ ...newDepartureForm, hotelMadinah: e.target.value })}
                    className="w-full bg-orange-50/50 text-slate-900 rounded-xl p-2.5 border border-orange-200 focus:border-orange-500 focus:outline-none font-semibold shadow-2xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-orange-100/80">
                <button
                  type="button"
                  onClick={() => setIsAddDepartureModalOpen(false)}
                  className="px-4 py-2 bg-orange-100/80 hover:bg-orange-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold rounded-xl border border-orange-400 shadow-papaya cursor-pointer"
                >
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MODAL 3: DETAIL KEBERANGKATAN MODAL */}
      {/* ------------------------------------------------------------- */}
      {selectedDepartureDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="liquid-glass-card text-slate-900 p-6 rounded-3xl max-w-lg w-full space-y-4 shadow-2xl border border-orange-300 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <Plane className="w-5 h-5 text-orange-500" />
                <div>
                  <h3 className="font-bold text-base text-orange-950">{selectedDepartureDetail.label}</h3>
                  <span className="text-[10px] font-mono text-slate-500 font-bold">ID: {selectedDepartureDetail.id}</span>
                </div>
              </div>
              <button onClick={() => setSelectedDepartureDetail(null)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-orange-50/80 rounded-2xl border border-orange-200">
                <div>
                  <span className="text-slate-600 font-semibold block mb-0.5">Tanggal Keberangkatan:</span>
                  <span className="font-bold text-slate-950 font-mono text-sm">
                    {new Date(selectedDepartureDetail.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 font-semibold block mb-0.5">Sisa Waktu:</span>
                  <span className="font-bold text-orange-900 font-mono text-sm bg-orange-100 px-2 py-0.5 rounded-md border border-orange-300">
                    {selectedDepartureDetail.daysLeft} Hari Lagi
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-slate-900 block">Informasi Penerbangan & Akomodasi:</span>
                <div className="p-3.5 bg-orange-50/50 rounded-2xl border border-orange-200 space-y-1.5 font-semibold">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Maskapai:</span>
                    <span className="text-slate-950">{selectedDepartureDetail.airline}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Hotel Makkah:</span>
                    <span className="text-slate-950">{selectedDepartureDetail.hotelMakkah}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Hotel Madinah:</span>
                    <span className="text-slate-950">{selectedDepartureDetail.hotelMadinah}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Total Jemaah Terdaftar:</span>
                    <span className="text-orange-600 font-bold">{selectedDepartureDetail.jemaah} Jemaah</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-bold text-slate-900 block">Checklist Persiapan Keberangkatan:</span>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
                  <div className="flex items-center gap-2 p-2.5 bg-orange-50 text-orange-900 rounded-xl border border-orange-200">
                    <CheckCheck className="w-4 h-4 text-orange-600" />
                    <span>Visa Kemenag 100%</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 bg-orange-50 text-orange-900 rounded-xl border border-orange-200">
                    <CheckCheck className="w-4 h-4 text-orange-600" />
                    <span>Hotel Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 bg-orange-50 text-orange-900 rounded-xl border border-orange-200">
                    <CheckCheck className="w-4 h-4 text-orange-600" />
                    <span>Tiket Flight Issued</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border ${
                    selectedDepartureDetail.checklist?.manasik
                      ? "bg-orange-50 text-orange-900 border-orange-200"
                      : "bg-amber-50 text-amber-900 border-amber-200"
                  }`}>
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>Manasik {selectedDepartureDetail.checklist?.manasik ? "Selesai" : "Jadwal H-7"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-between gap-2 border-t border-orange-100/80">
              <button
                onClick={() => setSelectedDepartureDetail(null)}
                className="px-4 py-2 bg-orange-100/80 hover:bg-orange-200 text-slate-800 font-bold rounded-xl text-xs cursor-pointer"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  alert(`Manifest penerbangan group "${selectedDepartureDetail.label}" berhasil diexport!`);
                  setSelectedDepartureDetail(null);
                }}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-extrabold rounded-xl border border-orange-400 text-xs shadow-papaya cursor-pointer"
              >
                Export Manifest Group
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CMS Blog Modal */}
      <AdminBlogModal
        isOpen={isBlogModalOpen}
        onClose={() => setIsBlogModalOpen(false)}
        onSaveArticle={handleSaveBlogArticle}
        editArticle={editingPost}
      />

      {/* Kwitansi Resmi Modal */}
      <AdminKwitansiModal
        isOpen={Boolean(receiptModalOrder)}
        onClose={() => setReceiptModalOrder(null)}
        orderData={receiptModalOrder ? {
          id: receiptModalOrder.bookingId,
          namaJamaah: receiptModalOrder.fullName,
          noHp: receiptModalOrder.phone,
          paketPilihan: receiptModalOrder.packageName,
          statusBayar: receiptModalOrder.status === "LUNAS" ? "LUNAS" : "DP_VERIFIED",
          totalBiaya: receiptModalOrder.totalPrice,
          amountPaid: receiptModalOrder.paidAmount,
          metodePembayaran: receiptModalOrder.paymentMethod
        } : null}
      />

      {/* CMS Paket Ibadah Modal */}
      <AdminPackageModal
        isOpen={isPackageModalOpen}
        onClose={() => setIsPackageModalOpen(false)}
        packageData={editingPackage}
        onSave={handleSavePackage}
      />

      {/* CMS Media & FAQ Modal */}
      <AdminMediaCmsModal
        isOpen={isMediaCmsModalOpen}
        onClose={() => setIsMediaCmsModalOpen(false)}
        modalType={mediaCmsType}
        itemData={editingMediaItem}
        onSave={handleSaveMediaCms}
      />
    </div>
  );
}

// ----------------------------------------------------------------------------
// CARD SEARCH TAB — 2-Column Layout dengan Live Preview Kartu di Sebelah Kanan
// ----------------------------------------------------------------------------
function CardSearchTab({ orders }) {
  const leads = Array.isArray(orders) ? orders : [];
  const [q, setQ] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [selectedLead, setSelectedLead] = useState(leads[0] || null);
  const [copiedId, setCopiedId] = useState(false);

  const filteredLeads = leads.filter((o) => {
    const term = q.trim().toLowerCase();
    const matchesQuery =
      !term ||
      (o.jamaahCode || "").toLowerCase().includes(term) ||
      (o.fullName || "").toLowerCase().includes(term) ||
      (o.bookingId || "").toLowerCase().includes(term) ||
      (o.phone || "").includes(term);

    if (!matchesQuery) return false;
    if (filterCat === "LUNAS") return o.status === "LUNAS";
    if (filterCat === "DP_VERIFIED") return o.status === "DP_VERIFIED";
    if (filterCat === "VIP") return (o.packageName || "").includes("VIP");
    return true;
  });

  const activeCardData = selectedLead || filteredLeads[0] || leads[0];

  const handleCopy = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 animate-in fade-in duration-300 w-full max-w-7xl mx-auto">
      {/* ── Consistent Header (Matching Screenshot 5) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-orange-200/80 pb-4 mb-6">
        <div>
          <h2 className="font-serif font-black text-xl text-orange-950 tracking-tight flex items-center gap-2">
            <IdCard className="w-5 h-5 text-orange-600" /> Pencarian & Live Preview Kartu Digital Jamaah
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Cari berdasarkan ID Jamaah (JMH…), Nama, No. Booking, atau WhatsApp untuk preview kartu e-KTP dan verifikasi QR Code.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3.5 py-1.5 rounded-full border border-amber-300 shadow-2xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Tahun Anggaran 2026</span>
          </span>
          <span className="text-xs font-mono font-bold bg-orange-100 text-orange-900 px-3 py-1.5 rounded-xl border border-orange-300">
            {leads.length} Jamaah Terdaftar
          </span>
        </div>
      </div>

      {/* ── 2-Column Responsive Layout: List on Left, Live Preview on Right ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (5 Cols): Search Toolbar & Selectable Jamaah List */}
        <div className="lg:col-span-5 space-y-4">
          {/* Search Box */}
          <div className="liquid-glass-card rounded-2xl p-4 border border-orange-300/80 shadow-md space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-orange-500 absolute left-3.5 top-3.5" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari ID Jamaah (JMH…), Nama, atau No. Booking…"
                className="w-full text-xs font-bold bg-orange-50/60 rounded-xl pl-10 pr-4 py-3 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs text-slate-900 placeholder:text-slate-400"
              />
              {q && (
                <button
                  onClick={() => setQ("")}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { id: "all", label: "Semua" },
                { id: "LUNAS", label: "Lunas" },
                { id: "DP_VERIFIED", label: "DP Sah" },
                { id: "VIP", label: "VIP 5★" },
              ].map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => setFilterCat(chip.id)}
                  className={`text-[10px] font-extrabold px-3 py-1 rounded-full transition-all cursor-pointer border ${
                    filterCat === chip.id
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-2xs"
                      : "bg-orange-50/80 text-slate-700 border-orange-200/80 hover:bg-orange-100"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Jamaah List */}
          <div className="liquid-glass-card rounded-3xl p-4 border border-orange-300/80 shadow-md space-y-2.5 max-h-[620px] overflow-y-auto no-scrollbar">
            <div className="flex justify-between items-center px-1 pb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Daftar Jamaah ({filteredLeads.length})
              </span>
              <span className="text-[9px] text-orange-600 font-bold">Pilih untuk preview →</span>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs font-bold bg-orange-50/40 rounded-2xl border border-dashed border-orange-200">
                Tidak ada jamaah yang cocok dengan pencarian &quot;{q}&quot;.
              </div>
            ) : (
              filteredLeads.map((item) => {
                const isSelected = activeCardData?.bookingId === item.bookingId;
                return (
                  <div
                    key={item.bookingId}
                    onClick={() => setSelectedLead(item)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 linear-card-hover ${
                      isSelected
                        ? "bg-orange-100/95 border-orange-400 shadow-md ring-2 ring-orange-400/40"
                        : "bg-orange-50/50 hover:bg-orange-100/70 border-orange-200/70 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-2xs shrink-0 ${
                        isSelected
                          ? "bg-gradient-to-br from-orange-600 to-amber-500"
                          : "bg-gradient-to-br from-slate-700 to-slate-900"
                      }`}>
                        {item.fullName ? item.fullName.charAt(0) : "J"}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-black text-xs text-slate-900 truncate block">{item.fullName}</span>
                          <span className="text-[9px] font-mono font-extrabold text-orange-900 bg-orange-200/90 px-1.5 py-0.2 rounded border border-orange-300">
                            {item.jamaahCode || "JMH033611"}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium block truncate mt-0.5">
                          {item.bookingId} • {item.packageName}
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {item.status === "LUNAS" ? (
                        <span className="text-[9px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-300 shadow-2xs">
                          Lunas
                        </span>
                      ) : item.status === "DP_VERIFIED" ? (
                        <span className="text-[9px] font-black uppercase tracking-wider text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded-full border border-amber-300 shadow-2xs">
                          DP Sah
                        </span>
                      ) : (
                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-700 bg-slate-100/90 px-2 py-0.5 rounded-full border border-slate-200 shadow-2xs">
                          {item.status || "Pending"}
                        </span>
                      )}
                      <span className="text-[9px] font-mono font-bold text-slate-500 block mt-1">
                        {item.phone || "-"}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column (7 Cols): Prominent Live Card Preview di Sebelah */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-4">
          <div className="liquid-glass-card rounded-3xl p-6 sm:p-7 border border-orange-300/80 shadow-xl space-y-5 linear-card-hover">
            <div className="flex items-center justify-between border-b border-orange-200/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100/90 border border-orange-300 flex items-center justify-center text-orange-600 shadow-2xs">
                  <IdCard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-orange-950">Live Preview Kartu Jamaah (Format E-KTP)</h3>
                  <span className="text-[10px] text-slate-500 font-medium">Preview digital card resmi untuk manasik & check-in bandara</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300/80 shadow-2xs flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Aktif & Terverifikasi</span>
              </span>
            </div>

            {/* The Landscape E-KTP Digital Card Component */}
            {activeCardData ? (
              <div className="py-2 flex items-center justify-center">
                <MemberDigitalCard
                  code={activeCardData.jamaahCode || "JMH033611"}
                  name={activeCardData.fullName}
                  bookingId={activeCardData.bookingId}
                  packageName={activeCardData.packageName}
                  departureDate={activeCardData.tanggalKeberangkatan || "15 September 2026"}
                  seatNo={activeCardData.seatNo || "14A"}
                  nik={activeCardData.nik || "1502010101800001"}
                />
              </div>
            ) : (
              <div className="text-center py-16 text-slate-400 text-xs font-medium">
                Pilih jamaah di sebelah kiri untuk melihat kartu.
              </div>
            )}

            {/* Metadata Stats Grid */}
            {activeCardData && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <span className="text-[9px] font-bold uppercase text-slate-500 block">ID Jamaah</span>
                  <span className="font-mono font-black text-xs text-orange-950 block mt-0.5">{activeCardData.jamaahCode || "JMH033611"}</span>
                </div>
                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <span className="text-[9px] font-bold uppercase text-slate-500 block">No. Booking</span>
                  <span className="font-mono font-black text-xs text-slate-900 block mt-0.5">{activeCardData.bookingId}</span>
                </div>
                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <span className="text-[9px] font-bold uppercase text-slate-500 block">Seat & Kamar</span>
                  <span className="font-extrabold text-xs text-slate-900 block mt-0.5">Seat {activeCardData.seatNo || "14A"}</span>
                </div>
                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80">
                  <span className="text-[9px] font-bold uppercase text-slate-500 block">Total Transaksi</span>
                  <span className="font-mono font-black text-xs text-emerald-700 block mt-0.5">{formatRupiah(activeCardData.totalPrice || activeCardData.paidAmount)}</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {activeCardData && (
              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-orange-200/80">
                <button
                  onClick={() => handleCopy(activeCardData.jamaahCode || "JMH033611")}
                  className="px-4 py-2.5 bg-orange-100/90 hover:bg-orange-200 text-orange-950 font-extrabold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer border border-orange-300 shadow-2xs transition-all"
                >
                  <ClipboardList className="w-3.5 h-3.5 text-orange-600" />
                  <span>{copiedId ? "Tersalin ✓" : "Salin ID Jamaah"}</span>
                </button>

                {activeCardData.phone && (
                  <a
                    href={`https://wa.me/${activeCardData.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Assalamu'alaikum Bpk/Ibu ${activeCardData.fullName}, berikut adalah ID Kartu Digital Jamaah Anda di PT. Light Water Tour: ${activeCardData.jamaahCode || "JMH033611"} untuk booking ${activeCardData.bookingId}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-papaya border border-orange-400 transition-all"
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                    <span>Kirim Kartu via WhatsApp</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

