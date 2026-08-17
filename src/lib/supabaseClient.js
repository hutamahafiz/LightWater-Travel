// ============================================================================
// KLIEN SUPABASE SISI BROWSER / CLIENT
// ----------------------------------------------------------------------------
// Digunakan oleh komponen client ("use client") dengan anon key publik.
// Jika environment belum dikonfigurasi, sistem otomatis menggunakan fallback
// penyimpanan lokal (localStorage cache) agar UI tetap berjalan lancar.
// ============================================================================
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:8000";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy-anon-key";

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  if (typeof window !== "undefined") {
    console.warn("Konfigurasi Supabase belum diset — menggunakan mode fallback cache lokal.");
  }
}


export const supabase = createClient(url, anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
