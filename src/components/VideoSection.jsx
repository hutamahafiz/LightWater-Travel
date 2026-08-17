"use client";

import { useState } from "react";
import { usePublicVideos } from "@/lib/contentStore";
import { Play, Film, Sparkles, ExternalLink, X } from "lucide-react";

export default function VideoSection() {
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);

  // Sumber data: CMS store (sinkron dengan /admin → Konten → Video).
  const youtubeVideos = usePublicVideos();

  return (
    <section className="py-20 bg-[#FFF7ED] text-slate-900 relative overflow-hidden border-b border-orange-100">
      {/* Decorative Glow Backgrounds */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title & Badge */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-900 text-xs font-bold uppercase tracking-wider">
            <Film className="w-4 h-4 text-orange-600" />
            <span>Kanal Video & Dokumentasi Resmi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Video Dokumentasi & Manasik Light Water
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-2xl mx-auto">
            Saksikan rekaman keagungan ibadah di Makkah & Madinah, bimbingan manasik bersama para ustaz, serta kesaksian kebahagiaan para jemaah dari Jambi.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {youtubeVideos.map((vid) => {
            const isPlaying = playingVideoId === vid.id;
            return (
              <div
                key={vid.id}
                className="bg-white rounded-2xl overflow-hidden border border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  {/* Interactive Video Preview Container */}
                  <div className="relative aspect-16/9 bg-black/90 overflow-hidden border-b border-orange-100 group">
                    {isPlaying ? (
                      <iframe
                        className="w-full h-full"
                        src={vid.embedUrl}
                        title={vid.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div
                        onClick={() => setPlayingVideoId(vid.id)}
                        className="w-full h-full relative cursor-pointer group/poster overflow-hidden"
                      >
                        <img
                          src={vid.poster || "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80"}
                          alt={vid.title}
                          className="w-full h-full object-cover group-hover/poster:scale-105 transition-transform duration-500 opacity-80 group-hover/poster:opacity-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                        
                        {/* Animated Glowing Papaya Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 flex items-center justify-center shadow-papaya group-hover/poster:scale-110 transition-transform duration-300 border-2 border-white/60 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-40" />
                            <Play className="w-6 h-6 fill-white text-white ml-0.5 relative z-10" />
                          </div>
                        </div>

                        {/* Top Category Badge */}
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider bg-orange-500 text-white px-2.5 py-1 rounded shadow">
                          {vid.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content Details */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="text-base font-serif font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {vid.desc}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-5 pt-0 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPlayingVideoId(isPlaying ? null : vid.id)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:brightness-105 text-white font-extrabold text-xs rounded-xl shadow-papaya flex items-center justify-center gap-1.5 cursor-pointer transition-all border border-orange-400/40"
                  >
                    <Play className="w-3.5 h-3.5 fill-white text-white" />
                    <span>{isPlaying ? "Tutup Video" : "Putar Video"}</span>
                  </button>

                  <a
                    href={vid.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 rounded-xl transition-colors cursor-pointer flex items-center justify-center shadow-xs"
                    title="Buka di YouTube App"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
