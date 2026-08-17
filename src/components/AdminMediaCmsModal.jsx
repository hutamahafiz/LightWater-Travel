"use client";

import React, { useState, useEffect } from "react";
import { X, Image as ImageIcon, Video, MessageSquare, HelpCircle, Save, Plus, Trash2, Star } from "lucide-react";

export default function AdminMediaCmsModal({ isOpen, onClose, modalType, itemData, onSave }) {
  const emptyForm = {
    id: "",
    title: "",
    category: "Dokumentasi Jamaah",
    url: "",
    // video
    embedUrl: "",
    youtubeUrl: "",
    poster: "",
    desc: "",
    // testimonial
    name: "",
    city: "Jambi",
    rating: 5,
    packageUsed: "Paket Umroh VIP Bintang 5",
    comment: "",
    date: "",
    // faq
    question: "",
    answer: "",
    status: "PUBLISHED",
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (itemData) {
      setFormData({ ...emptyForm, ...itemData });
    } else {
      setFormData({
        ...emptyForm,
        id: `${modalType || "media"}-${Date.now()}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemData, isOpen, modalType]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="liquid-glass-card text-slate-900 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-orange-300 my-8">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-orange-100/95 via-amber-100/80 to-orange-100/95 backdrop-blur-md text-slate-900 flex justify-between items-center border-b border-orange-200/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100/90 flex items-center justify-center border border-orange-300 shadow-2xs">
              {modalType === "gallery" && <ImageIcon className="w-4 h-4 text-orange-600" />}
              {modalType === "video" && <Video className="w-4 h-4 text-orange-600" />}
              {modalType === "testimonial" && <MessageSquare className="w-4 h-4 text-orange-600" />}
              {modalType === "faq" && <HelpCircle className="w-4 h-4 text-orange-600" />}
            </div>
            <h3 className="font-extrabold text-base text-orange-950 tracking-wide capitalize">
              {itemData ? `Edit CMS ${modalType}` : `Tambah ${modalType} Baru CMS`}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 bg-orange-100/80 hover:bg-orange-200 rounded-xl text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border border-orange-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* GALERI TYPE */}
          {modalType === "gallery" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Judul Media</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Dokumen Tawaf Jamaah Kloter 1"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">URL Gambar Foto</label>
                <input
                  type="text"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="/images/... atau https://..."
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kategori</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Contoh: Makkah / Madinah / Ibadah"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </>
          )}

          {/* VIDEO TYPE — field lengkap sesuai tampilan website (VideoSection) */}
          {modalType === "video" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Judul Video</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Testimoni Kebahagiaan Jamaah Umroh VIP 2026"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">URL Embed YouTube</label>
                <input
                  type="text"
                  required
                  value={formData.embedUrl}
                  onChange={(e) => setFormData({ ...formData, embedUrl: e.target.value })}
                  placeholder="https://www.youtube.com/embed/xxxxxxxx"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">URL Tonton di YouTube (tombol buka app)</label>
                <input
                  type="text"
                  value={formData.youtubeUrl}
                  onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=xxxxxxxx"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">URL Poster / Thumbnail</label>
                <input
                  type="text"
                  value={formData.poster}
                  onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                  placeholder="/images/... (opsional, tampil sebelum diputar)"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kategori</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Contoh: Testimoni / Dokumentasi / Manasik"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                  placeholder="Ringkasan isi video..."
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </>
          )}

          {/* TESTIMONIAL TYPE */}
          {modalType === "testimonial" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Jamaah</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: H. Ahmad Subagio & Keluarga"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Paket yang Diikuti</label>
                <input
                  type="text"
                  value={formData.packageUsed}
                  onChange={(e) => setFormData({ ...formData, packageUsed: e.target.value })}
                  placeholder="Contoh: Paket Umroh VIP Bintang 5 (2026)"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kota / Domisili</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Contoh: Kota Jambi"
                    className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tanggal / Periode</label>
                  <input
                    type="text"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    placeholder="Contoh: Feb 2026"
                    className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rating Bintang (1 - 5)</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="p-1 cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= formData.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Ulasan / Testimoni</label>
                <textarea
                  required
                  rows={3}
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  placeholder="Isi testimoni jamaah..."
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </>
          )}

          {/* FAQ TYPE */}
          {modalType === "faq" && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pertanyaan (FAQ)</label>
                <input
                  type="text"
                  required
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder="Contoh: Apakah bisa DP dulu untuk amankan kuota?"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Jawaban</label>
                <textarea
                  required
                  rows={4}
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  placeholder="Isi jawaban lengkap..."
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kategori FAQ</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Contoh: Pembayaran / Dokumen / Paket & Harga"
                  className="w-full px-3.5 py-2.5 bg-orange-50/50 border border-orange-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </>
          )}

          {/* Submit */}
          <div className="pt-4 border-t border-orange-100/80 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-orange-100/80 hover:bg-orange-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer border border-orange-300"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl cursor-pointer flex items-center gap-2 shadow-papaya border border-orange-400"
            >
              <Save className="w-4 h-4 text-white" />
              <span>Simpan CMS</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
