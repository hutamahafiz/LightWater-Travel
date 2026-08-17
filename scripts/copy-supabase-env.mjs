// scripts/copy-supabase-env.mjs
// Menyalin konfigurasi koneksi Supabase ke .env.local
// Penggunaan: node scripts/copy-supabase-env.mjs [path-to-supabase-env]
import fs from "node:fs";

const envSourcePath = process.argv[2] || process.env.SUPABASE_ENV_PATH || "../supabase/.env";
const dest = new URL("../.env.local", import.meta.url);

if (!fs.existsSync(envSourcePath)) {
  console.log("ℹ️ File konfigurasi sumber tidak ditemukan di:", envSourcePath);
  console.log("Pastikan .env.local sudah diisi manual atau jalankan dengan path yang sesuai.");
  process.exit(0);
}

const text = fs.readFileSync(envSourcePath, "utf8");
const get = (k) => {
  const m = text.match(new RegExp("^" + k + "=(.*)$", "m"));
  return m ? m[1].trim() : "";
};

const out =
  `NEXT_PUBLIC_SUPABASE_URL=${get("SUPABASE_PUBLIC_URL") || "http://localhost:54321"}\n` +
  `NEXT_PUBLIC_SUPABASE_ANON_KEY=${get("ANON_KEY")}\n` +
  `SUPABASE_SERVICE_ROLE_KEY=${get("SERVICE_ROLE_KEY")}\n`;

fs.writeFileSync(dest, out);
const written = fs.readFileSync(dest, "utf8");
const keys = written.split("\n").filter(Boolean).map((l) => l.split("=")[0]);
console.log("✅ .env.local berhasil diperbarui dengan konfigurasi:", keys.join(", "));

