"use client";

import { useState } from "react";
import Link from "next/link";
import { usePublicGalleries } from "@/lib/contentStore";
import { Camera, Image as ImageIcon, ArrowRight, Eye, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySection({ isPreview = false }) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Sumber data: CMS store (sinkron dengan /admin → Konten → Galeri Media).
  const galleryImages = usePublicGalleries();

  const ITEMS_PER_PAGE = 9; // 3 rows of 3 columns

  // Kategori dibangun dari data aktual supaya kategori baru dari CMS ikut muncul.
  const categories = ["Semua", ...Array.from(new Set(galleryImages.map((g) => g.category).filter(Boolean)))];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const filteredImages = galleryImages.filter((img) => {
    if (activeCategory !== "Semua" && img.category !== activeCategory) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);

  const displayedImages = isPreview
    ? galleryImages.slice(0, 6)
    : filteredImages.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      if (typeof window !== "undefined") {
        const el = document.getElementById("galeri-section");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <section id="galeri-section" className="py-20 bg-[#FFF7ED] border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-orange-600" />
            <span>Dokumentasi Keberangkatan</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-snug sm:leading-tight">
            Galeri Momen Suci Jemaah Light Water
          </h2>
          <p className="text-sm text-slate-600 font-medium">
            Kumpulan dokumentasi foto keberangkatan jemaah rombongan Jambi saat beribadah di Makkah, Madinah, dan wisata syariah Turkey.
          </p>
        </div>

        {/* Filter categories - only show if NOT preview mode */}
        {!isPreview && (
          <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-papaya border border-orange-300"
                    : "bg-white text-slate-700 hover:bg-orange-50 border border-orange-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Image Grid (Max 3 Rows = 9 Images per Page) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayedImages.map((img, idx) => (
            <div
              key={img.id || idx}
              className="group relative rounded-2xl overflow-hidden shadow-md bg-slate-900 aspect-4/3 border border-orange-200 hover:border-orange-400 transition-all duration-300 cursor-pointer"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* TOP RIGHT VIEW BUTTON */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImage(img);
                }}
                className="absolute top-3 right-3 bg-white/95 hover:bg-orange-500 text-slate-900 hover:text-white px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold backdrop-blur-md border border-orange-200 transition-all cursor-pointer shadow-md flex items-center gap-1.5 z-10 group-hover:scale-105"
                title="Lihat Foto Fullscreen"
              >
                <Eye className="w-3.5 h-3.5 text-orange-600 group-hover:text-white" />
                <span>View</span>
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-500 text-white px-2.5 py-0.5 rounded shadow">
                  {img.category}
                </span>
                <h3 className="text-sm font-bold text-white mt-1.5 group-hover:text-amber-200 transition-colors leading-snug">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Bar (If NOT Preview Mode and totalPages > 1) */}
        {!isPreview && totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-orange-200/60">
            <p className="text-xs font-medium text-slate-500">
              Menampilkan <span className="font-bold text-slate-900">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> - <span className="font-bold text-slate-900">{Math.min(currentPage * ITEMS_PER_PAGE, filteredImages.length)}</span> dari <span className="font-bold text-orange-600">{filteredImages.length}</span> Foto Dokumentasi
            </p>

            <div className="flex items-center gap-2">
              {/* Prev Page Button */}
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === 1
                    ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                    : "bg-white text-slate-700 hover:bg-orange-50 border-orange-200 shadow-2xs"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Halaman Sebelumnya</span>
              </button>

              {/* Number Buttons */}
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center justify-center ${
                      currentPage === pageNum
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya font-extrabold"
                        : "bg-white text-slate-700 hover:bg-orange-50 border-orange-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              {/* Next Page Button */}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === totalPages
                    ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                    : "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-papaya hover:scale-105"
                }`}
              >
                <span>Halaman Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* CTA Button if preview mode */}
        {isPreview && (
          <div className="text-center pt-2">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-extrabold text-xs shadow-papaya hover:scale-105 transition-all cursor-pointer"
            >
              <span>Lihat Seluruh Galeri & Video Dokumentasi</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        )}

      </div>

      {/* FULLSCREEN LIGHTBOX PHOTO MODAL */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center space-y-3">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-orange-400 bg-slate-800/90 hover:bg-slate-800 p-2 rounded-full transition-colors cursor-pointer border border-white/20 shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="bg-slate-900 rounded-3xl p-2.5 border border-orange-400/40 shadow-2xl overflow-hidden max-h-[80vh] flex items-center justify-center w-full">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
              />
            </div>
            <div className="text-center text-white space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-500 text-white px-3 py-1 rounded-full shadow">
                {lightboxImage.category}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">{lightboxImage.title}</h3>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
