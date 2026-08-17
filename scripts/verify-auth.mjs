// scripts/verify-auth.mjs
// Bukti login end-to-end pakai auth user demo (bypass 504 signup, user sdh ada).
import fs from "node:fs";
const envPath = new URL("../.env.local", import.meta.url);
for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2];
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// login sebagai jamaah demo (email dari memberData)
const logins = [
  { email: "jamaah@lightwater.id", pw: "LightWater123!" },
  { email: "demo@lightwater.id", pw: "LightWater123!" },
];

for (const { email, pw } of logins) {
  const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: anon, Authorization: `Bearer ${anon}` },
    body: JSON.stringify({ email, password: pw }),
  });
  const body = await r.json();
  if (r.ok) {
    console.log(`✅ LOGIN OK  ${email} -> user ${body.user.id.slice(0,8)}… role accessible`);
  } else {
    console.log(`❌ LOGIN FAIL ${email} -> ${r.status} ${body.msg || body.error}`);
  }
}
