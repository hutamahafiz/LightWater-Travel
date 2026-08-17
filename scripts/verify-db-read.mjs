// scripts/verify-db-read.mjs
// Bukti end-to-end: baca tabel dari app lewat Supabase client (anon key).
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

const { data, error } = await supabase
  .from("jamaah")
  .select("jamaah_code, full_name, email, status, bookings(booking_id, package_name, payment_status), documents(name, status)")
  .order("jamaah_code");

if (error) {
  console.error("READ error:", error.message, "(code:", error.code + ")");
  process.exit(1);
}
console.log("✅ READ via Supabase client —", data.length, "jamaah:\n");
for (const j of data) {
  const b = j.bookings?.[0];
  const docs = j.documents?.map((d) => `${d.name}:${d.status}`).join(", ") || "-";
  console.log(`• ${j.jamaah_code} | ${j.full_name} | ${j.status}`);
  console.log(`   booking: ${b?.booking_id} (${b?.payment_status})`);
  console.log(`   docs   : ${docs}`);
}
