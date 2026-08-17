// ============================================================================
// KLIEN SUPABASE SISI SERVER (SERVICE ROLE)
// ----------------------------------------------------------------------------
// Digunakan khusus pada level server (API Route Handlers, Server Actions, 
// skrip background) menggunakan service_role key untuk melewati RLS jika diperlukan.
// PENTING: Jangan pernah diimpor langsung pada komponen sisi client!
// ============================================================================
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  throw new Error(
    "Konfigurasi Supabase Service Role belum diset — tambahkan SUPABASE_SERVICE_ROLE_KEY di file .env.local"
  );
}


export const supabaseAdmin = createClient(url, serviceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});
