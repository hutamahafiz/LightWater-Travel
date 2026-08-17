// scripts/verify-supabase.mjs
// Cek koneksi project -> Supabase lokal (tanpa perlu tabel dibuat dulu).
// Jalankan:  node scripts/verify-supabase.mjs
import fs from "node:fs";

// Baca .env.local secara manual (Node tidak auto-load .env.local)
const envPath = new URL("../.env.local", import.meta.url);
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) process.env[m[1]] = m[2];
  }
}

const { createClient } = await import("@supabase/supabase-js");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error("ENV missing — pastikan .env.local ada & berisi URL + anon key");
  process.exit(1);
}

console.log("URL :", url);
console.log("ANON:", anonKey.slice(0, 18) + "…");

// 1) Network reachability — fetch REST root (OpenAPI JSON)
const res = await fetch(`${url}/rest/v1/`, {
  headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
});
console.log("REST root status:", res.status, res.status === 200 ? "✅ reachable" : "⚠️");

// 2) End-to-end data test (tabel `jamaah` dari schema.sql)
const supabase = createClient(url, anonKey);
const { data, error } = await supabase.from("jamaah").select("id").limit(1);
if (error) {
  if (error.message.includes("does not exist") || error.code === "42P01") {
    console.log("DATA test: tabel `jamaah` BELUM ada — jalankan supabase/schema.sql dulu ✅(koneksi OK)");
  } else {
    console.log("DATA test: server reachable tapi error ->", error.message, "(code:", error.code + ")");
  }
} else {
  console.log("DATA test: ✅ tabel `jamaah` terbaca, rows =", data?.length);
}
