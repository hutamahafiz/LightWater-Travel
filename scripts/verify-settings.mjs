// scripts/verify-settings.mjs
// Read-only proof: GET /auth/v1/settings (no DB write, no table needed).
import fs from "node:fs";
const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2];
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const res = await fetch(`${url}/auth/v1/settings`, {
  headers: { apikey: anon, Authorization: `Bearer ${anon}` },
});
const body = await res.text();
console.log("status:", res.status);
console.log("body  :", body.slice(0, 400));
process.exit(res.status === 200 ? 0 : 1);
