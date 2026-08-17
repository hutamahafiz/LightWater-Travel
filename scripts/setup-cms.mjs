// scripts/setup-cms.mjs — Menjalankan schema-cms.sql ke Supabase database
// Penggunaan: node scripts/setup-cms.mjs
import fs from "node:fs";
import pg from "pg";
const { Client } = pg;

// Baca dari env atau .env.local
const envLocalPath = new URL("../.env.local", import.meta.url);
if (fs.existsSync(envLocalPath)) {
  for (const line of fs.readFileSync(envLocalPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) process.env[m[1]] = m[2].trim();
  }
}

const PGPASSWORD = process.env.POSTGRES_PASSWORD || process.env.PGPASSWORD || "postgres";

const schemaCms = fs.readFileSync(new URL("../supabase/schema-cms.sql", import.meta.url), "utf8");


function splitSql(sql) {
  const stmts = []; let cur = ""; let i = 0;
  while (i < sql.length) {
    if (sql[i] === "$" && sql[i+1] === "$") {
      const end = sql.indexOf("$$", i+2);
      cur += sql.slice(i, end+2); i = end+2; continue;
    }
    if (sql[i] === ";") { if (cur.trim()) stmts.push(cur.trim()); cur = ""; i++; continue; }
    cur += sql[i]; i++;
  }
  if (cur.trim()) stmts.push(cur.trim());
  return stmts;
}

const ports = [6543, 5433, 5432];
let client; let ok = false;
for (const port of ports) {
  try {
    client = new Client({ host: "localhost", port, user: "postgres", password: PGPASSWORD, database: "postgres", connectionTimeoutMillis: 8000 });
    await client.connect();
    console.log("Connected on :" + port);
    ok = true; break;
  } catch(e) { console.log("port :" + port + " gagal — " + e.message); }
}
if (!ok) { console.error("Tidak bisa connect ke Postgres"); process.exit(1); }

const stmts = splitSql(schemaCms);
console.log("Running " + stmts.length + " statements...");
let done = 0;
for (let n = 0; n < stmts.length; n++) {
  try { await client.query(stmts[n]); done++; }
  catch(e) {
    const msg = e.message || "";
    if (/already exists|duplicate key|policy .* already exists/i.test(msg)) { done++; continue; }
    console.error("Error [" + n + "]: " + msg);
    console.error("SQL: " + stmts[n].slice(0, 140));
    await client.end(); process.exit(1);
  }
}
console.log("Done: " + done + "/" + stmts.length + " statements OK");
await client.end();
console.log("✅ CMS schema setup selesai!");
