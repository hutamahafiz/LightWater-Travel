// scripts/run-schema.mjs
// Buat tabel `jamaah` di Supabase lokal lewat SQL endpoint (service-role).
// Baca .env.local + supabase/schema.sql lalu POST ke /rest/v1/sql.
import fs from "node:fs";

const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2];
}
const sql = fs.readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Coba endpoint SQL (self-hosted Supabase mengekspos /rest/v1/sql via PostgREST db_sql)
const endpoints = [`${url}/rest/v1/sql`, `${url}/database/query`];
let lastErr;
for (const ep of endpoints) {
  try {
    const res = await fetch(ep, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: svc,
        Authorization: `Bearer ${svc}`,
        Prefer: "params=single-object",
      },
      body: JSON.stringify({ query: sql }),
    });
    const body = await res.text();
    if (res.ok) {
      console.log("✅ SQL executed via", ep);
      console.log(body.slice(0, 300));
      process.exit(0);
    } else {
      lastErr = `${ep} -> ${res.status}: ${body.slice(0, 200)}`;
      console.log("⚠️", lastErr);
    }
  } catch (e) {
    lastErr = `${ep} -> ${e.message}`;
    console.log("⚠️", lastErr);
  }
}
console.log("\n❌ Gagal via API. Buka Supabase Studio & jalankan supabase/schema.sql manual.");
process.exit(1);
