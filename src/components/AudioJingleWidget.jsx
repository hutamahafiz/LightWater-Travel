"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Volume2, Volume1, VolumeX, Play, Pause, Disc, ChevronDown, ChevronUp, ChevronRight, Music, Sparkles } from "lucide-react";

// ============================================================================
// WIDGET FLOATING AUDIO JINGLE TRAVEL (AUDIO JINGLE WIDGET)
// ----------------------------------------------------------------------------
// Pemutar musik jingle resmi Light Water Tour dengan kontrol volume,
// penanganan autoplay policy browser modern, serta status minimalkan/maksimalkan.
// ============================================================================

export default function AudioJingleWidget() {
  const pathname = usePathname();

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5); // Default 50%
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  // Sinkronisasi level volume saat diubah pengguna
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Inisialisasi Audio & perilaku autoplay
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;


    // Helper to safely trigger play once audio data is ready
    const safePlay = async (unmute = false) => {
      try {
        if (unmute) audio.muted = false;
        await audio.play();
        setIsPlaying(true);
        setIsMuted(audio.muted);
      } catch (err) {
        // If unmuted fails due to browser autoplay policy, start muted first (100% allowed by browsers)
        try {
          audio.muted = true;
          await audio.play();
          setIsPlaying(true);
          setIsMuted(true);
        } catch (e) {
          setIsPlaying(false);
        }
      }
    };

    // 1. If audio data is buffered, play immediately; otherwise wait for 'canplay' event
    if (audio.readyState >= 2) {
      safePlay(false);
    } else {
      const handleCanPlay = () => safePlay(false);
      audio.addEventListener("canplay", handleCanPlay, { once: true });
    }

    // 2. Global gesture listener: Unmute and ensure active playback on ANY click, touch, scroll, or movement
    const handleUserGesture = async () => {
      if (audioRef.current) {
        try {
          audioRef.current.muted = false;
          await audioRef.current.play();
          setIsPlaying(true);
          setIsMuted(false);
          cleanupGestureListeners();
        } catch (e) {
          console.log("Waiting for user gesture to unmute:", e);
        }
      }
    };

    const cleanupGestureListeners = () => {
      window.removeEventListener("click", handleUserGesture, true);
      window.removeEventListener("touchstart", handleUserGesture, true);
      window.removeEventListener("pointerdown", handleUserGesture, true);
      window.removeEventListener("scroll", handleUserGesture, true);
      window.removeEventListener("mousemove", handleUserGesture, true);
      window.removeEventListener("keydown", handleUserGesture, true);
    };

    window.addEventListener("click", handleUserGesture, { capture: true });
    window.addEventListener("touchstart", handleUserGesture, { capture: true });
    window.addEventListener("pointerdown", handleUserGesture, { capture: true });
    window.addEventListener("scroll", handleUserGesture, { capture: true });
    window.addEventListener("mousemove", handleUserGesture, { capture: true });
    window.addEventListener("keydown", handleUserGesture, { capture: true });

    // Expose global window trigger so any click on the site can unmute/play jingle
    window.playLightWaterJingle = () => handleUserGesture();

    return () => {
      cleanupGestureListeners();
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  // Tidak render widget sama sekali di halaman /admin
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }

  // Update volume
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
      if (newVol > 0 && isMuted) {
        setIsMuted(false);
        audioRef.current.muted = false;
      }
    }
  };

  // Toggle Play / Pause
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = false;
      audio.volume = volume;
      audio.play().then(() => {
        setIsPlaying(true);
        setIsMuted(false);
      }).catch((err) => console.error(err));
    }
  };

  // Toggle Mute / Unmute
  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuteState = !isMuted;
    setIsMuted(nextMuteState);
    audio.muted = nextMuteState;
  };

  return (
    <div className="fixed bottom-[5.2rem] right-6 z-40 flex flex-col items-end transition-all duration-300">
      {/* Hidden HTML5 Audio Element with Loop & AutoPlay */}
      <audio
        ref={audioRef}
        src="/jingle-light-water.mpeg"
        loop
        autoPlay
        muted
        preload="auto"
      />

      {/* Expanded Widget Player Card */}
      {isExpanded ? (
        <div className="bg-slate-950/95 backdrop-blur-xl border border-orange-500/40 rounded-3xl p-4 shadow-2xl text-white w-80 sm:w-84 animate-in fade-in slide-in-from-bottom-4 duration-300 relative overflow-hidden font-sans">
          {/* Subtle Ambient Background Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/15 rounded-full blur-xl pointer-events-none" />

          {/* Top Bar Header (Title & Minimize Toggle Button) */}
          <div className="flex items-center justify-between gap-3 mb-3 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 flex items-center justify-center shadow-md ${isPlaying ? "animate-spin [animation-duration:8s]" : ""}`}>
                  <Disc className="w-5 h-5 text-white" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-serif font-extrabold text-white tracking-wide">Jingle Light Water</h4>
                </div>
                <p className="text-[10px] text-amber-200/90 font-medium">Lagu Resmi Tour & Travel Jambi</p>
              </div>
            </div>

            {/* Minimize / Hide Widget Button */}
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer border border-white/15"
              title="Sembunyikan Widget Musik"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Equalizer Visualizer */}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[10px] font-semibold text-slate-400">
              {isPlaying ? (isMuted ? "Mengaktifkan Suara... (Klik Layar)" : "Sedang Memutar (Looping)...") : "Musik Diberhentikan"}
            </span>

            {/* Animated Equalizer Bars */}
            {isPlaying && (
              <div className="flex items-end gap-1 h-3">
                <span className="w-1 bg-amber-400 rounded-full animate-bounce [animation-delay:0ms] h-full" />
                <span className="w-1 bg-orange-500 rounded-full animate-bounce [animation-delay:150ms] h-2/3" />
                <span className="w-1 bg-amber-300 rounded-full animate-bounce [animation-delay:300ms] h-full" />
                <span className="w-1 bg-orange-400 rounded-full animate-bounce [animation-delay:450ms] h-1/2" />
              </div>
            )}
          </div>

          {/* Controls: Play/Pause + Mute + Volume Slider */}
          <div className="flex items-center gap-3">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="w-10 h-10 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:brightness-110 text-white flex items-center justify-center shrink-0 shadow-papaya transition-all cursor-pointer border border-orange-400 hover:scale-105 active:scale-95"
              title={isPlaying ? "Jeda Lagu" : "Putar Lagu"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-white fill-white" />
              ) : (
                <Play className="w-4 h-4 text-white fill-white translate-x-0.5" />
              )}
            </button>

            {/* Mute Button */}
            <button
              type="button"
              onClick={toggleMute}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white shrink-0 transition-colors cursor-pointer border border-white/15"
              title={isMuted ? "Bunyikan Suara" : "Bisukan Suara"}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : volume < 0.5 ? (
                <Volume1 className="w-4 h-4 text-amber-300" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-300" />
              )}
            </button>

            {/* Volume Range Slider */}
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-center text-[10px] text-slate-300 font-bold px-0.5">
                <span>Volume</span>
                <span>{isMuted ? "0%" : `${Math.round(volume * 100)}%`}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
          </div>

        </div>
      ) : (
        /* Minimized Solid Floating Button Stacked Above Chatbot Button */
        <div className="relative group">
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="w-11 h-11 rounded-full bg-slate-950/95 backdrop-blur-md border-2 border-orange-400 text-white shadow-papaya flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            title="Tampilkan Pemutar Jingle Light Water"
          >
            <div className="relative flex items-center justify-center">
              <Music className={`w-5 h-5 text-amber-300 ${isPlaying ? "animate-pulse text-orange-400" : ""}`} />
            </div>
          </button>

          {/* Hover Tooltip Badge (Appears to the left) */}
          <div className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl border border-orange-400/40 shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Jingle Light Water ({isPlaying ? "Memutar" : "Diberhentikan"})</span>
          </div>
        </div>
      )}
    </div>
  );
}
