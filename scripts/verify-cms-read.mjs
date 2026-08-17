// scripts/verify-cms-read.mjs — verifikasi CMS data bisa dibaca dari Supabase
import fs from "node:fs";
const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].trim();
}
const { createClient } = await import("@supabase/supabase-js");
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const checks = [
  { table: "cms_packages", select: "id, title, remaining_seats, status" },
  { table: "cms_posts",    select: "id, title, status" },
  { table: "cms_galleries", select: "id, title, category" },
  { table: "cms_videos",   select: "id, title, category" },
  { table: "cms_testimonials", select: "id, name, rating" },
  { table: "cms_faqs",    select: "id, question, category" },
  { table: "company_settings", select: "key" },
  { table: "departures",  select: "id, label, status" },
];

let allOk = true;
console.log("\n✅ CMS Database Verification\n");
for (const { table, select } of checks) {
  // company_settings tidak punya deleted_at (singleton, no soft-delete)
  const query = supabase.from(table).select(select);
  if (table !== "company_settings") query.is("deleted_at", null);
  const { data, error } = await query;

  if (error) {
    console.error(`  ✗ ${table}: ${error.message}`);
    allOk = false;
  } else {
    console.log(`  ✓ ${table}: ${data.length} rows`);
    if (data.length > 0 && data[0]) {
      const preview = Object.values(data[0]).slice(0, 2).join(" | ");
      console.log(`    → ${preview}`);
    }
  }
}

if (!allOk) { console.error("\n❌ Ada tabel yang gagal dibaca"); process.exit(1); }
console.log("\n🟢 Semua tabel CMS OK!\n");
