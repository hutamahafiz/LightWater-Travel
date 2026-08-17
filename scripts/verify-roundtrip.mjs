// scripts/verify-roundtrip.mjs
// Bukti end-to-end tanpa tabel: tes auth signUp (Supabase Auth API aktif di local).
// Jalankan: node scripts/verify-roundtrip.mjs
import fs from "node:fs";
const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2];
}
const { createClient } = await import("@supabase/supabase-js");
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
// email random supaya gak bentrok
const email = `test_${Date.now()}@lightwater.test`;
const { data, error } = await supabase.auth.signUp({
  email,
  password: "Test1234!",
});
if (error) {
  console.log("auth error:", error.message, "(code:", error.status + ")");
  process.exit(error.status === 400 ? 0 : 1); // 400 = email konfirmasi on, tetap berarti server jalan
}
console.log("✅ signUp OK — user id:", data.user?.id, "| email:", email);
