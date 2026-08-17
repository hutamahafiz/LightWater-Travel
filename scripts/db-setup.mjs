// scripts/db-setup.mjs
// Menjalankan schema.sql & seed.sql ke Supabase PostgreSQL database
// Penggunaan: node scripts/db-setup.mjs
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


const schema = fs.readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const seed = fs.readFileSync(new URL("../supabase/seed.sql", import.meta.url), "utf8");

// split SQL jadi statement (respect $$ dollar-quoting untuk function body)
function splitSql(sql) {
  const stmts = [];
  let cur = "";
  let i = 0;
  while (i < sql.length) {
    if (sql[i] === "$" && sql[i + 1] === "$") {
      const end = sql.indexOf("$$", i + 2);
      cur += sql.slice(i, end + 2);
      i = end + 2;
      continue;
    }
    if (sql[i] === ";") {
      if (cur.trim()) stmts.push(cur.trim());
      cur = "";
      i++;
      continue;
    }
    cur += sql[i];
    i++;
  }
  if (cur.trim()) stmts.push(cur.trim());
  return stmts;
}

// coba port pooler (session mode dulu untuk DDL)
const ports = [6543, 5433, 5432];
let client;
let ok = false;
for (const port of ports) {
  try {
    client = new Client({
      host: "localhost",
      port,
      user: "postgres",
      password: PGPASSWORD,
      database: "postgres",
      connectionTimeoutMillis: 8000,
    });
    await client.connect();
    console.log(`✅ connected to postgres on :${port}`);
    ok = true;
    break;
  } catch (e) {
    console.log(`⚠️ port :${port} gagal — ${e.message}`);
  }
}
if (!ok) {
  console.error("❌ tidak bisa connect ke Postgres lewat pooler manapun");
  process.exit(1);
}

async function runBatch(label, sql) {
  const stmts = splitSql(sql);
  console.log(`\n▶ ${label}: ${stmts.length} statement`);
  let done = 0;
  for (let n = 0; n < stmts.length; n++) {
    try {
      await client.query(stmts[n]);
      done++;
    } catch (e) {
      const msg = e.message || "";
      // toleransi re-run (sudah ada)
      if (/already exists|duplicate key|policy .* already exists/i.test(msg)) continue;
      console.error(`  ✗ [${n}] ${msg}`);
      console.error(`    SQL: ${stmts[n].slice(0, 140)}`);
      await client.end();
      process.exit(1);
    }
  }
  console.log(`  ✓ ${done}/${stmts.length} ok`);
}

await runBatch("SCHEMA", schema);
await runBatch("SEED", seed);
await client.end();
console.log("\n✅ Database setup selesai (schema + seed).");
