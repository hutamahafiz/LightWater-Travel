"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, BookOpen, Download, Share2, Sparkles, MessageSquare } from "lucide-react";
import { useCompanyProfile, useBrochures } from "@/lib/contentStore";

export default function DigitalFlipbookModal({ isOpen, onClose, initialPageIndex = 0 }) {
  // Profil perusahaan dari CMS store (/admin → Konten → Profil Perusahaan).
  const companyInfo = useCompanyProfile();
  // Brosur dari CMS store (/admin → Konten → Brosur Digital).
  const brochures = useBrochures();

  const [currentPage, setCurrentPage] = useState(initialPageIndex);
  const [zoomScale, setZoomScale] = useState(1);
  const [flipDirection, setFlipDirection] = useState("next"); // 'next' or 'prev'

  // (daftar brosur kini dikelola dari CMS — lihat useBrochures() di atas)

  if (!isOpen) return null;

  const currentBrochure = brochures[currentPage] || brochures[0];

  const handleNextPage = () => {
    if (currentPage < brochures.length - 1) {
      setFlipDirection("next");
      setZoomScale(1);
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setFlipDirection("prev");
      setZoomScale(1);
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.35, 2.5));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.35, 1));
  };

  const handleResetZoom = () => {
    setZoomScale(1);
  };

  const handleRequestWA = () => {
    const text = encodeURIComponent(
      `Assalamu'alaikum CS Light Water Travel, saya ingin meminta file cetak HD untuk: *${currentBrochure.title}*. Mohon dikirimkan rincian lengkapnya.`
    );
    window.open(`https://wa.me/${companyInfo.waNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-2 sm:p-4 font-sans animate-in fade-in duration-200">
      
      {/* Container Box */}
      <div className="relative w-full max-w-5xl h-[92vh] bg-slate-900 rounded-3xl border border-orange-500/40 shadow-2xl flex flex-col overflow-hidden text-white">
        
        {/* TOP BAR HEADER */}
        <div className="bg-slate-950/90 border-b border-white/10 px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center shadow">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-serif font-extrabold text-white tracking-wide">
                  Digital Flipbook Brosur Light Water
                </h3>
                <span className="bg-orange-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                  HD 3D READER
                </span>
              </div>
              <p className="text-[10px] text-amber-200/90 font-medium hidden sm:block">
                Mode Majalah Cetak Eksklusif (Halaman {currentPage + 1} dari {brochures.length})
              </p>
            </div>
          </div>

          {/* ZOOM & CLOSE CONTROLS */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Perbesar Brosur"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Perkecil Brosur"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              {zoomScale > 1 && (
                <button
                  type="button"
                  onClick={handleResetZoom}
                  className="p-1.5 hover:bg-slate-700 rounded-lg text-amber-400 transition-colors cursor-pointer"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Request via WA */}
            <button
              type="button"
              onClick={handleRequestWA}
              className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
              <span className="hidden sm:inline">Kirim ke WA</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-orange-500 text-white transition-colors cursor-pointer border border-white/15"
              title="Tutup Reader"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* FLIPBOOK VIEWPORT CANVAS WITH 3D PAGE TURN ANIMATION */}
        <div className="relative flex-1 bg-slate-950 flex items-center justify-center overflow-auto p-4 select-none">
          
          {/* Previous Page Button */}
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={handlePrevPage}
            className={`absolute left-3 z-30 p-3 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
              currentPage === 0
                ? "bg-slate-900/40 text-slate-600 border-slate-800 cursor-not-allowed"
                : "bg-slate-900/90 text-white hover:bg-orange-500 border-orange-400/50 shadow-2xl hover:scale-110"
            }`}
            title="Halaman Sebelumnya"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* 3D Animated Brochure Page Frame */}
          <div className="relative w-full h-full flex items-center justify-center perspective-[1200px]">
            <AnimatePresence mode="wait" custom={flipDirection}>
              <motion.div
                key={currentPage}
                custom={flipDirection}
                initial={{
                  rotateY: flipDirection === "next" ? 45 : -45,
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  rotateY: 0,
                  opacity: 1,
                  scale: zoomScale,
                }}
                exit={{
                  rotateY: flipDirection === "next" ? -45 : 45,
                  opacity: 0,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="max-h-full max-w-full flex items-center justify-center origin-center transition-transform duration-200"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-orange-400/30 bg-slate-900 max-h-[70vh] sm:max-h-[75vh]">
                  <img
                    src={currentBrochure.url}
                    alt={currentBrochure.title}
                    className="h-auto max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain rounded-xl"
                  />
                  {/* Subtle Magazine Page Gloss Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-black/20 pointer-events-none" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Page Button */}
          <button
            type="button"
            disabled={currentPage === brochures.length - 1}
            onClick={handleNextPage}
            className={`absolute right-3 z-30 p-3 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
              currentPage === brochures.length - 1
                ? "bg-slate-900/40 text-slate-600 border-slate-800 cursor-not-allowed"
                : "bg-slate-900/90 text-white hover:bg-orange-500 border-orange-400/50 shadow-2xl hover:scale-110"
            }`}
            title="Halaman Selanjutnya"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* BOTTOM THUMBNAIL SLIDER & PAGE TITLE BAR */}
        <div className="bg-slate-950/90 border-t border-white/10 p-3 shrink-0 flex flex-col gap-2">
          
          <div className="flex items-center justify-between text-xs px-2">
            <span className="font-extrabold text-amber-300 tracking-wide truncate max-w-md">
              {currentBrochure.title}
            </span>
            <span className="text-slate-400 font-bold">
              {currentPage + 1} / {brochures.length}
            </span>
          </div>

          {/* Thumbnails Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1">
            {brochures.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFlipDirection(idx > currentPage ? "next" : "prev");
                  setZoomScale(1);
                  setCurrentPage(idx);
                }}
                className={`relative shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  currentPage === idx
                    ? "border-orange-500 ring-2 ring-orange-500/50 scale-105"
                    : "border-slate-800 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={item.url} alt={item.category} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-950/30 flex items-end justify-center p-0.5">
                  <span className="text-[8px] font-extrabold text-white bg-slate-900/80 px-1 rounded truncate w-full text-center">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
