"use client";
// src/components/SupabaseContentSync.jsx
// Komponen client-only yang memicu sinkronisasi contentStore dari Supabase
// saat pertama kali halaman dibuka. Tidak render apapun (invisible).
import { useSupabaseSync } from "@/lib/contentStore";

export default function SupabaseContentSync() {
  useSupabaseSync();
  return null;
}
