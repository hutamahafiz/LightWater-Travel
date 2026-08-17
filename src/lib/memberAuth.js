"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// ============================================================================
// MODUL OTENTIKASI & MANAJEMEN SESI JAMAAH (PORTAL MEMBER)
// ----------------------------------------------------------------------------
// Menyediakan helper sesi login jemaah, proteksi rute halaman khusus,
// serta generator nomor registrasi / kode unik jemaah resmi.
// ============================================================================

// Membaca data sesi login jemaah aktif dari penyimpanan lokal (localStorage)
export function getMemberSession() {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem("lw_member_auth");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

// Hook kustom untuk memeriksa status login jemaah dan melakukan proteksi rute
// Jika jemaah belum terautentikasi, otomatis diarahkan ke halaman login
export function useMemberAuth(redirectTo) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = getMemberSession();
    if (session) {
      setUser(session);
    } else if (redirectTo) {
      router.push(`/member/login?redirect=${encodeURIComponent(redirectTo)}`);
    }
    setReady(true);
  }, [redirectTo, router]);

  return { user, ready };
}

// Generator nomor registrasi unik jemaah resmi (format: JMH + 5 digit angka urut)
// Sequence nomor akan bertambah secara otomatis untuk setiap pendaftaran baru
export function generateJamaahCode() {
  if (typeof window === "undefined") return `JMH${String(Date.now()).slice(-6)}`;
  let seq = parseInt(localStorage.getItem("lw_jamaah_seq") || "33611", 10);
  seq += 1;
  localStorage.setItem("lw_jamaah_seq", String(seq));
  return `JMH${seq}`;
}
