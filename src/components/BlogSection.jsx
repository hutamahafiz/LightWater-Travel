"use client";

import { useState } from "react";
import Link from "next/link";
import { usePublicPosts } from "@/lib/contentStore";
import { BookOpen, Clock, ArrowRight, Zap, Eye, X, CheckCircle2, User, MessageSquare, Share2 } from "lucide-react";

export default function BlogSection({ isPreview = false }) {
  const [quickReadPost, setQuickReadPost] = useState(null);
  const [fullDetailPost, setFullDetailPost] = useState(null);

  // Sumber data: CMS store (sinkron dengan /admin → Konten → Artikel Blog).
  const blogPosts = usePublicPosts();

  const postsToDisplay = isPreview ? blogPosts.slice(0, 3) : blogPosts;

  return (
    <section id="blog" className="py-20 bg-[#FFF7ED] border-b border-orange-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-orange-600" />
              <span>Pusat Edukasi & Artikel Umroh</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
              Tips & Panduan Ibadah untuk Warga Jambi
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              Informasi terpercaya seputar aturan Kemenag, persiapan fisik, tata cara manasik, dan tips ibadah di Tanah Suci.
            </p>
          </div>

          {isPreview && (
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-900 transition-colors shrink-0"
            >
              <span>Lihat Semua Artikel</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {postsToDisplay.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden border border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-sm"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-semibold">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-6 pt-0 space-y-2">
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-orange-100">
                  <button
                    type="button"
                    onClick={() => setQuickReadPost(post)}
                    className="text-orange-700 hover:text-orange-900 font-extrabold text-xs cursor-pointer hover:underline transition-colors px-1 py-2"
                  >
                    Baca Cepat
                  </button>

                  <Link
                    href={`/blog/${post.id}`}
                    className="py-2.5 px-6 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-papaya hover:scale-[1.02] text-center"
                  >
                    <Eye className="w-3.5 h-3.5 text-white" />
                    <span>Baca</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Button if preview mode */}
        {isPreview && (
          <div className="text-center pt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-serif font-extrabold text-xs shadow-papaya hover:scale-105 transition-all cursor-pointer"
            >
              <span>Kunjungi Blog & E-Book Panduan Manasik</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        )}

      </div>

      {/* 1. MODAL FRAME "BACA CEPAT" */}
      {quickReadPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border-2 border-orange-300 shadow-2xl relative animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-5 text-white flex items-center justify-between border-b border-orange-300">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-white/20 rounded-lg text-white">
                  <Zap className="w-4 h-4 fill-white" />
                </span>
                <span className="text-xs font-bold text-white uppercase tracking-widest">Ringkasan Baca Cepat</span>
              </div>
              <button
                onClick={() => setQuickReadPost(null)}
                className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 px-2.5 py-0.5 rounded border border-orange-200">
                  {quickReadPost.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-slate-900 leading-snug">
                  {quickReadPost.title}
                </h3>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed bg-orange-50/50 p-3.5 rounded-xl border border-orange-100 font-medium">
                {quickReadPost.summary}
              </p>

              {/* Quick Takeaways Bullets */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  <span>Poin-Poin Penting (Quick Takeaways):</span>
                </h4>
                <div className="space-y-2">
                  {quickReadPost.quickTakeaways ? (
                    quickReadPost.quickTakeaways.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-orange-50/60 p-2.5 rounded-xl border border-orange-200/60 font-medium">
                        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500">Persiapkan fisik dan administrasi dengan baik sebelum keberangkatan.</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-orange-100 flex items-center gap-3">
                <button
                  onClick={() => {
                    const post = quickReadPost;
                    setQuickReadPost(null);
                    setFullDetailPost(post);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs rounded-xl text-center flex items-center justify-center gap-1.5 shadow-papaya"
                >
                  <Eye className="w-4 h-4 text-white" />
                  <span>Baca Selengkapnya</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. MODAL "BACA DETAIL" */}
      {fullDetailPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-orange-300 shadow-2xl relative flex flex-col animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-5 z-10 flex items-center justify-between border-b border-orange-300">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white text-orange-950 px-2 py-0.5 rounded">
                  {fullDetailPost.category}
                </span>
                <h3 className="text-base font-serif font-bold text-white line-clamp-1">
                  {fullDetailPost.title}
                </h3>
              </div>
              <button
                onClick={() => setFullDetailPost(null)}
                className="w-8 h-8 rounded-full bg-orange-950 hover:bg-orange-900 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-slate-800">
              <div className="rounded-2xl overflow-hidden bg-slate-100/90 border border-slate-200 p-2 flex items-center justify-center">
                <img
                  src={fullDetailPost.image}
                  alt={fullDetailPost.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                />
              </div>

              {/* Author & Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 bg-orange-50/60 p-3 rounded-xl border border-orange-200 font-medium">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-orange-600" />
                  <span className="font-bold text-slate-700">{fullDetailPost.author || "Tim Redaksi Light Water"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>{fullDetailPost.date}</span>
                  <span>•</span>
                  <span>Waktu Baca {fullDetailPost.readTime}</span>
                </div>
              </div>

              <h2 className="text-xl font-serif font-bold text-slate-900 leading-snug">
                {fullDetailPost.title}
              </h2>

              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 whitespace-pre-line border-t border-orange-100 pt-3 font-medium">
                {fullDetailPost.fullContent ? fullDetailPost.fullContent : fullDetailPost.summary}
              </div>

              {/* Bottom WA Consultation Banner */}
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5 text-center sm:text-left">
                  <p className="font-bold text-orange-950">Punya Pertanyaan Seputar Artikel Ini?</p>
                  <p className="text-slate-600 text-[11px] font-medium">Konsultasikan gratis bersama ustaz pembimbing manasik Light Water Jambi.</p>
                </div>
                <a
                  href={`https://wa.me/6281378061188?text=Assalamu'alaikum,%20saya%20membaca%20artikel:%20${encodeURIComponent(fullDetailPost.title)}.%20Saya%20ingin%20bertanya.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-xl flex items-center gap-1.5 shrink-0 shadow-papaya"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Tanya via WA</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
