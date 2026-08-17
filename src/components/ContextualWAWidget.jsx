"use client";

import { useState, useRef, useEffect } from "react";
import { useCompanyProfile } from "@/lib/contentStore";
import { FaWhatsapp } from "react-icons/fa";
import { MessageSquare, X, Send, Sparkles, ShieldCheck, Headphones, Bot, CheckCircle2, Phone, ArrowRight, CornerDownLeft, MessageCircle } from "lucide-react";

// ============================================================================
// WIDGET FLOATING KONSULTASI WHATSAPP (CONTEXTUAL WA WIDGET)
// ----------------------------------------------------------------------------
// Widget konsultasi responsif dengan template pertanyaan cepat,
// jawaban otomatis informasi paket/jadwal/syarat, dan koneksi langsung ke WhatsApp CS.
// ============================================================================

export default function ContextualWAWidget() {
  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();

  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef(null);

  // Riwayat percakapan konsultasi
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Assalamu'alaikum! Selamat datang di layanan konsultasi resmi Light Water Travel Jambi. Ada yang bisa kami bantu seputar jadwal keberangkatan, rincian biaya, atau persyaratan umroh & haji? 🕋",
      time: "Online 24/7"
    }
  ]);

  // Pilihan template pertanyaan cepat
  const templateOptions = [
    { label: "📦 Layanan & Paket", key: "paket", text: "Apa saja rincian pilihan paket umroh & haji yang tersedia?" },
    { label: "✈️ Jadwal Keberangkatan", key: "jadwal", text: "Kapan jadwal keberangkatan terdekat rombongan Jambi 2026?" },
    { label: "📜 Syarat Paspor & Visa", key: "syarat", text: "Apa saja persyaratan dokumen paspor & visa jemaah?" },
    { label: "💰 Estimasi Biaya & DP", key: "biaya", text: "Berapa DP pendaftaran dan bagaimana sistem pelunasannya?" }
  ];

  // Auto scroll ke pesan terbaru
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Fungsi pembuka tautan resmi WhatsApp CS
  const launchWhatsApp = (customQuery = "") => {
    const messageToSend = customQuery || inputText || "Assalamu'alaikum CS Light Water, saya ingin konsultasi paket umroh Jambi.";
    const waUrl = `https://wa.me/${companyInfo.waNumber}?text=${encodeURIComponent(messageToSend)}`;
    
    try {
      const opened = window.open(waUrl, "_blank");
      if (!opened) {
        window.location.href = waUrl;
      }
    } catch {
      window.location.href = waUrl;
    }
  };

  // Jawaban otomatis untuk pertanyaan umum seputar paket
  const getSmartResponse = (query) => {
    const lower = query.toLowerCase();
    if (lower.includes("paket") || lower.includes("layanan") || lower.includes("harga")) {
      return "Light Water Travel menyediakan 4 pilihan paket utama dari Kota Jambi:\n\n1) Umroh Reguler Direct Saudia (Rp 28.5 Jt)\n2) Umroh VIP Bintang 5 Pelataran Haram (Rp 34.9 Jt)\n3) Umroh Plus Turkey (Rp 38.9 Jt)\n4) Haji Plus Khusus Kemenag (Rp 185 Jt).\n\nSemua paket mencakup perlengkapan lengkap, paspor, visa, dan konsumsi 3x sehari. Ingin brosur PDF resminya?";
    }
    if (lower.includes("jadwal") || lower.includes("keberangkatan") || lower.includes("tanggal") || lower.includes("kapan")) {
      return "Jadwal Keberangkatan Rombongan Jambi 2026-2027:\n\n• 15 September 2026 (Saudia Direct)\n• 10 Oktober 2026 (Garuda Indonesia)\n• 12 November 2026 (Umroh Plus Turkey)\n• Ramadhan 1448 H (Lailatul Qadr Mubarak).\n\nPenerbangan aman tanpa transit lama.";
    }
    if (lower.includes("syarat") || lower.includes("paspor") || lower.includes("dokumen") || lower.includes("visa")) {
      return "Persyaratan Dokumen Pendaftaran:\n\n1) Paspor berlaku min. 7 bulan\n2) Kartu Keluarga & KTP Asli/Fotokopi\n3) Buku Nikah (suami-istri) / Akta Lahir (anak)\n4) Pasfoto 4x6 latar putih (4 lembar)\n5) Kartu Vaksin Meningitis.";
    }
    if (lower.includes("biaya") || lower.includes("dp") || lower.includes("bayar") || lower.includes("rekening")) {
      return "Ketentuan Pembayaran & DP:\n\n• DP Pendaftaran awal: Rp 5.000.000 / jemaah\n• Pelunasan: H-30 sebelum jadwal berangkat\n• Rekening Resmi: PT. Light Water Tour & Travel (Bank Syariah Indonesia / Bank Mandiri).\n\nKuitansi dan bukti bayar terverifikasi stempel resmi perusahaan.";
    }
    return "Terima kasih atas pertanyaan Anda! CS Light Water siap membantu 24/7. Anda juga dapat langsung berkonsultasi via WhatsApp Official kami untuk respon instan dalam 1 menit.";
  };

  // Mengirim pesan pengguna
  const handleUserSend = (textInput) => {
    const text = textInput || inputText;
    if (!text.trim()) return;

    const newMsgId = Date.now();
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg = {
      id: newMsgId,
      sender: "user",
      text: text,
      time: currentTime
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    setTimeout(() => {
      const botAnswer = getSmartResponse(text);
      const botMsg = {
        id: newMsgId + 1,
        sender: "bot",
        text: botAnswer,
        time: currentTime,
        showWaBtn: true
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      
      {/* Jendela Kotak Obrolan Responsif */}
      {isOpen && (
        <div className="mb-4 w-84 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-100/90 overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300 flex flex-col h-[520px]">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-4 text-white flex items-center justify-between border-b border-white/20 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white text-orange-950 font-serif font-extrabold flex items-center justify-center text-xs shadow border border-white">
                  LW
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-amber-300 border-2 border-orange-600 rounded-full animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-extrabold text-white tracking-wide">Customer Care Light Water</h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-white" />
                </div>
                <p className="text-[10px] text-orange-50 flex items-center gap-1 mt-0.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
                  PT. LIGHT WATER TOUR • ONLINE (24/7)
                </p>
              </div>
            </div>

            {/* Direct WhatsApp Action Button + Close Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => launchWhatsApp()}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer shadow-xs"
                title="Buka WhatsApp Official"
              >
                <FaWhatsapp className="w-4 h-4 text-white" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/30"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Chat Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Headphones className="w-4 h-4" />
                  </div>
                )}


                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed space-y-2 shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-tr-xs"
                      : "bg-white text-slate-900 border border-slate-100 rounded-tl-xs font-medium"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-black/10 text-[9px] opacity-75">
                    <span>{msg.time}</span>
                  </div>

                  {/* Direct WA Action Button in Bot Response */}
                  {msg.showWaBtn && (
                    <button
                      type="button"
                      onClick={() => launchWhatsApp(msg.text)}
                      className="w-full mt-2 py-1.5 px-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[11px] rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-papaya cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      <span>Chat CS via WhatsApp Official</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Preset Template Chips Bar */}
          <div className="px-3 py-2 bg-orange-50 border-t border-orange-200 overflow-x-auto no-scrollbar flex items-center gap-2 shrink-0">
            {templateOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleUserSend(opt.text)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-orange-100 text-slate-700 hover:text-orange-900 text-[11px] font-bold border border-orange-200 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {/* Bottom Interactive Input Bar */}
          <div className="p-3 bg-white border-t border-orange-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Tulis pertanyaan Anda..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-orange-50/50 text-slate-900 placeholder:text-slate-400 text-xs rounded-full px-4 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-inner font-medium"
              />

              {/* Direct Send Button */}
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white flex items-center justify-center shrink-0 cursor-pointer shadow-papaya hover:scale-105 transition-transform"
                title="Kirim Pesan"
              >
                <ArrowRight className="w-4 h-4 text-white font-bold" />
              </button>
            </form>
          </div>

          {/* Footer Security Badge */}
          <div className="bg-orange-50 py-1.5 px-3 text-center text-[10px] text-orange-900 font-bold flex items-center justify-center gap-1 border-t border-orange-200 shrink-0">
            <CheckCircle2 className="w-3 h-3 text-orange-600" />
            <span>Respon Cepat AI & WhatsApp Official PT. Light Water</span>
          </div>

        </div>
      )}

      {/* Floating Trigger Button */}
      <div className="relative group">
        {/* Pulse Glow Effect behind button */}
        <span className="absolute inset-0 rounded-full bg-orange-400 opacity-75 animate-ping group-hover:opacity-100 duration-1000" />
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 text-white shadow-papaya border-2 border-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="CS & AI Assistant Light Water"
        >
          <div className="relative flex items-center justify-center">
            <Headphones className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" />
            <MessageSquare className="w-3.5 h-3.5 text-orange-100 absolute -bottom-1 -right-1 fill-orange-600" />
          </div>

          {/* Notification Badge */}
          <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-amber-400 text-slate-950 text-[9px] font-extrabold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            1
          </span>
        </button>

        {/* Hover Tooltip Badge */}
        {!isOpen && (
          <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-orange-400/40 shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span>Tanya AI & CS Light Water</span>
          </div>
        )}
      </div>

    </div>
  );
}
