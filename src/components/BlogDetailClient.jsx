"use client";

import { useState } from "react";
import Link from "next/link";
import { usePublicPosts, useCompanyProfile } from "@/lib/contentStore";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationFormModal from "@/components/RegistrationFormModal";
import LegalityModal from "@/components/LegalityModal";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";
import ContextualWAWidget from "@/components/ContextualWAWidget";
import ShareModal from "@/components/ShareModal";
import { ArrowLeft, Calendar, Clock, User, Share2, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";

export default function BlogDetailClient({ post: fallbackPost, postId }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [isLegalityOpen, setIsLegalityOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const companyInfo = useCompanyProfile();
  const allPosts = usePublicPosts();

  // Artikel dicari dari CMS store dulu (supaya artikel baru bisa dibuka),
  // baru jatuh ke seed statis kalau tidak ketemu.
  const post =
    allPosts.find((p) => p.id === postId || p.slug === postId) || fallbackPost || allPosts[0];

  const handleOpenBooking = (pkgId = null) => {
    setSelectedPackageId(pkgId);
    setIsBookingOpen(true);
  };

  const handleShare = () => {
    setIsShareOpen(true);
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FFF7ED] flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-serif font-bold text-slate-900">Artikel tidak ditemukan</h1>
          <p className="text-sm text-slate-600 font-medium">
            Artikel yang Anda cari mungkin sudah dihapus atau belum dipublikasikan.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs shadow-papaya"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Sticky Glass Navbar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenLegality={() => setIsLegalityOpen(true)}
      />

      <main className="pt-24 sm:pt-32 pb-16 sm:pb-20">
        {/* Top Back Navigation Buttons */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-orange-950 font-bold text-xs shadow-sm hover:shadow transition-all border border-orange-200 group"
          >
            <ArrowLeft className="w-4 h-4 text-orange-600 group-hover:-translate-x-1 transition-transform" />
            <span>Kembali ke Blog</span>
          </Link>

          <button
            onClick={handleShare}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-slate-700 text-xs font-bold border border-orange-200 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-orange-500" />
            <span>Bagikan</span>
          </button>
        </div>

        {/* Article Container */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          
          {/* Article Header */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-orange-200 shadow-md space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-extrabold uppercase tracking-wider bg-orange-500 text-white px-3 py-1 rounded-md shadow-sm">
                {post.category}
              </span>
              <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-orange-500" />
                {post.date}
              </span>
              <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                Waktu Baca {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 leading-snug">
              {post.title}
            </h1>

            {/* Author Badge */}
            <div className="flex items-center gap-3 pt-2 border-t border-orange-100 text-xs text-slate-600">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center border border-white shrink-0 shadow-sm">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-900">{post.author || "Tim Redaksi Light Water"}</p>
                <p className="text-[11px] text-slate-500 font-medium">PT. Light Water Tour & Travel Jambi</p>
              </div>
            </div>

            {/* Main Featured Image */}
            <div className="rounded-2xl overflow-hidden bg-slate-100/90 border border-orange-200/90 p-2 flex items-center justify-center shadow-xs">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
            </div>

            {/* Summary Highlight Box */}
            <div className="bg-orange-50/80 p-5 rounded-2xl border border-orange-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-orange-950">Ringkasan:</span> {post.summary}
              </div>
            </div>

            {/* Quick Takeaways Box */}
            {post.quickTakeaways && (
              <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80 space-y-3">
                <h3 className="text-xs font-extrabold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  <span>Poin-Poin Penting (Quick Takeaways):</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-800 font-medium">
                  {post.quickTakeaways.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-amber-200/60 shadow-xs">
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Article Full Content */}
            <div className="text-sm sm:text-base text-slate-800 leading-relaxed space-y-4 whitespace-pre-line pt-4 border-t border-orange-100 font-sans font-medium">
              {post.fullContent ? post.fullContent : post.summary}
            </div>

            {/* Bottom Action Banner */}
            <div className="pt-6 border-t border-orange-100 flex justify-end">
              <a
                href={`https://wa.me/${companyInfo.waNumber}?text=Assalamu'alaikum,%20saya%20membaca%20artikel:%20${encodeURIComponent(post.title)}.%20Saya%20ingin%20konsultasi.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-serif font-extrabold text-xs shadow-papaya transition-all text-center flex items-center justify-center gap-2 cursor-pointer hover:scale-105"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Konsultasi WA Penulis</span>
              </a>
            </div>

          </div>

        </article>
      </main>

      <Footer
        onOpenLegality={() => setIsLegalityOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* Modals & Floating Widgets */}
      <RegistrationFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialPackageId={selectedPackageId}
      />

      <LegalityModal
        isOpen={isLegalityOpen}
        onClose={() => setIsLegalityOpen(false)}
      />

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={post.title}
        summary={post.summary}
        image={post.image}
      />

      <ContextualWAWidget />
    </div>
  );
}
