"use client";

import { useState, useEffect } from "react";
import { X, Save, Sparkles, BookOpen, Plus, Trash2, CheckCircle2, CornerDownLeft, FileText } from "lucide-react";

export default function AdminBlogModal({ isOpen, onClose, onSaveArticle, editArticle }) {
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    category: "Tips & Panduan",
    author: "Tim Redaksi Light Water",
    date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
    readTime: "5 Menit",
    image: "/images/BROSUR-202646.jpg",
    summary: "",
    quickTakeaways: ["", "", ""],
    fullContent: "",
  });

  useEffect(() => {
    if (editArticle) {
      setFormData(editArticle);
    } else {
      setFormData({
        id: `post-${Date.now()}`,
        title: "",
        category: "Tips & Panduan",
        author: "Tim Redaksi Light Water",
        date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
        readTime: "5 Menit",
        image: "/images/BROSUR-202646.jpg",
        summary: "",
        quickTakeaways: ["Niat ihram sesuai miqat", "Persiapan fisik & doa thawaf", "Pemberkasan paspor jemaah Jambi"],
        fullContent: "",
      });
    }
  }, [editArticle, isOpen]);

  if (!isOpen) return null;

  const handleTakeawayChange = (index, val) => {
    const updated = [...formData.quickTakeaways];
    updated[index] = val;
    setFormData({ ...formData, quickTakeaways: updated });
  };

  const handleAddTakeaway = () => {
    setFormData({ ...formData, quickTakeaways: [...formData.quickTakeaways, ""] });
  };

  const handleRemoveTakeaway = (index) => {
    const updated = formData.quickTakeaways.filter((_, i) => i !== index);
    setFormData({ ...formData, quickTakeaways: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.summary) return;
    onSaveArticle(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto font-sans text-xs selection:bg-orange-100 animate-in fade-in duration-150">
      <div className="liquid-glass-card text-slate-900 border border-orange-300 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl relative my-auto animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-100/95 via-amber-100/80 to-orange-100/95 backdrop-blur-md p-4.5 flex items-center justify-between z-20 border-b border-orange-200/80 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-100/90 flex items-center justify-center border border-orange-300 shadow-2xs">
              <FileText className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-orange-950">
                {editArticle ? "Edit Artikel Blog" : "Tulis Artikel Blog Baru"}
              </h3>
              <p className="text-[10px] text-slate-500 font-medium">Publikasikan panduan ibadah atau berita travel resmi.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-orange-100/80 hover:bg-orange-200 rounded-xl text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border border-orange-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          
          {/* Judul & Kategori */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-800 mb-1">Judul Artikel Blog *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Panduan Lengkap Manasik Umroh untuk Jemaah Lansia"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2.5 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
                >
                  <option value="Tips & Panduan">Tips & Panduan</option>
                  <option value="Ziarah Suci">Ziarah Suci</option>
                  <option value="Berita Jambi">Berita Jambi</option>
                  <option value="Persiapan">Persiapan</option>
                  <option value="Haji Plus">Haji Plus</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Penulis / Ustaz</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Estimasi Waktu Baca</label>
                <input
                  type="text"
                  value={formData.readTime}
                  onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                  className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
                />
              </div>
            </div>
          </div>

          {/* URL Gambar */}
          <div>
            <label className="block text-[11px] font-bold text-slate-800 mb-1">URL Foto Sampul Image</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full text-xs font-mono bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
            />
          </div>

          {/* Ringkasan (Summary) */}
          <div>
            <label className="block text-[11px] font-bold text-slate-800 mb-1">Ringkasan Artikel (Baca Cepat) *</label>
            <textarea
              rows={2}
              required
              placeholder="Tulis ringkasan singkat 2-3 kalimat yang akan muncul di modal Baca Cepat..."
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
            />
          </div>

          {/* Quick Takeaways (Poin-Poin Penting) */}
          <div className="space-y-2 bg-orange-50/60 p-3.5 rounded-2xl border border-orange-200">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-orange-950">
                Poin-Poin Penting (Quick Takeaways):
              </label>
              <button
                type="button"
                onClick={handleAddTakeaway}
                className="text-[10px] font-bold text-orange-800 hover:text-orange-950 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Item</span>
              </button>
            </div>

            {formData.quickTakeaways.map((point, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-md bg-orange-200 text-orange-950 font-mono text-[9px] font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  placeholder={`Poin penting ke-${idx + 1}`}
                  value={point}
                  onChange={(e) => handleTakeawayChange(idx, e.target.value)}
                  className="flex-1 text-xs bg-white text-slate-900 rounded-lg px-3 py-1.5 border border-orange-200 focus:outline-none focus:border-orange-500 font-semibold"
                />
                {formData.quickTakeaways.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveTakeaway(idx)}
                    className="p-1 text-red-500 hover:bg-red-100 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Konten Penuh */}
          <div>
            <label className="block text-[11px] font-bold text-slate-800 mb-1">Isi Konten Artikel Lengkap</label>
            <textarea
              rows={5}
              placeholder="Tuliskan isi artikel selengkapnya..."
              value={formData.fullContent}
              onChange={(e) => setFormData({ ...formData, fullContent: e.target.value })}
              className="w-full text-xs font-semibold bg-orange-50/50 text-slate-900 rounded-xl px-3.5 py-2 border border-orange-200 focus:outline-none focus:border-orange-500 shadow-2xs"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-orange-100/80 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-orange-200 text-slate-700 hover:text-slate-950 font-bold text-xs rounded-xl hover:bg-orange-100/80 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-papaya border border-orange-400 flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5 text-white" />
              <span>{editArticle ? "Simpan Perubahan" : "Terbitkan Artikel"}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
