"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function AmbientSpotlight() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  // Disable Spotlight completely on Admin pages (/admin)
  if (pathname?.startsWith("/admin")) return null;

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
      }}
      className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 z-30 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,_rgba(249,115,22,0.12)_0%,_rgba(245,158,11,0.06)_45%,_transparent_70%)] filter blur-xl transition-all duration-75 ease-out"
    />
  );
}
