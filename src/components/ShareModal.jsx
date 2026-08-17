"use client";

import { useState } from "react";
import { X, Copy, Check, Share2, Send, MessageSquare, Globe } from "lucide-react";

export default function ShareModal({ isOpen, onClose, title, summary, url, image }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");
  const shareTitle = title || "Light Water Tour & Travel Jambi";
  const shareSummary = summary || "Biro Perjalanan Umroh & Haji Plus Terpercaya di Jambi";
  const shareImage = image || "/images/BROSUR-UMMAT-TURKEY10.jpg";

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const sharePlatforms = [
    {
      name: "WhatsApp",
      color: "bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/30",
      href: `https://wa.me/?text=${encodeURIComponent(`*${shareTitle}*\n\n${shareSummary}\n\nBaca selengkapnya: ${shareUrl}`)}`,
      svgIcon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      )
    },
    {
      name: "Facebook",
      color: "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      svgIcon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    {
      name: "X / Twitter",
      color: "bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 shadow-slate-900/30",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
      svgIcon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    },
    {
      name: "Telegram",
      color: "bg-sky-500 hover:bg-sky-400 text-white shadow-sky-500/30",
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
      svgIcon: (
        <Send className="w-5 h-5 text-white translate-x-0.5 -translate-y-0.5" />
      )
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-950/95 border border-orange-500/40 w-full max-w-md rounded-3xl p-5 sm:p-6 shadow-2xl text-white relative overflow-hidden font-sans space-y-5">
        
        {/* Top Glow Decor */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-white/10 pb-3.5 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-md shrink-0">
              <Share2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Bagikan Konten</h3>
              <p className="text-[10px] text-amber-200/90 font-medium">PT. Light Water Tour & Travel</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer border border-white/15"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Card with Image on TOP of Title */}
        <div className="bg-slate-900/90 rounded-2xl border border-white/10 overflow-hidden relative z-10 shadow-inner">
          {/* Top Banner Image */}
          {shareImage && (
            <div className="w-full h-40 sm:h-48 overflow-hidden bg-slate-950 relative">
              <img
                src={shareImage}
                alt={shareTitle}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            </div>
          )}

          {/* Title & Summary below Image */}
          <div className="p-4 space-y-1">
            <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest block">
              JUDUL KONTEN:
            </span>
            <h4 className="text-xs sm:text-sm font-extrabold text-white line-clamp-2 leading-snug">
              {shareTitle}
            </h4>
          </div>
        </div>

        {/* Direct Link Input Box */}
        <div className="space-y-1.5 relative z-10">
          <label className="text-[11px] font-bold text-slate-300 block">Tautan Langsung (URL):</label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 select-all focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-md ${
                copied
                  ? "bg-emerald-500 text-white"
                  : "bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 hover:brightness-110"
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-slate-950" />}
              <span>{copied ? "Tersalin!" : "Salin Link"}</span>
            </button>
          </div>
        </div>

        {/* Circular Social Media Share Icon Row */}
        <div className="space-y-2 relative z-10 pt-1 border-t border-white/10">
          <label className="text-[11px] font-bold text-slate-300 block text-center">Bagikan via Media Sosial:</label>
          <div className="flex items-center justify-center gap-4 sm:gap-6 pt-1">
            {sharePlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
                title={`Bagikan ke ${platform.name}`}
              >
                <div className={`w-12 h-12 rounded-full ${platform.color} flex items-center justify-center transition-all duration-200 group-hover:scale-110 shadow-lg`}>
                  {platform.svgIcon}
                </div>
                <span className="text-[10px] font-bold text-slate-300 group-hover:text-amber-300 transition-colors">
                  {platform.name}
                </span>
              </a>
            ))}

            {/* Circular Copy Link Option */}
            <button
              type="button"
              onClick={handleCopy}
              className="flex flex-col items-center gap-1.5 group cursor-pointer"
              title="Salin Tautan"
            >
              <div className={`w-12 h-12 rounded-full ${copied ? "bg-emerald-500 text-white" : "bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950"} flex items-center justify-center transition-all duration-200 group-hover:scale-110 shadow-lg`}>
                {copied ? <Check className="w-5 h-5 text-white" /> : <Copy className="w-5 h-5 text-slate-950" />}
              </div>
              <span className="text-[10px] font-bold text-slate-300 group-hover:text-amber-300 transition-colors">
                {copied ? "Tersalin!" : "Salin Link"}
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
