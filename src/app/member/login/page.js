"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import MemberLogin from "@/components/MemberLogin";

// ============================================================================
// HALAMAN LOGIN PORTAL JAMAAH MANDIRI (/member/login)
// ----------------------------------------------------------------------------
// Portal otentikasi calon jemaah untuk mengakses dasbor mandiri keberangkatan,
// pelacakan dokumen paspor/visa, jadwal manasik, dan rincian kamar hotel.
// ============================================================================

function MemberLoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/member";

  const [auth, setAuth] = useState(false);

  const handleLogin = (user) => {
    localStorage.setItem("lw_member_auth", JSON.stringify(user));
    setAuth(true);
    router.push(redirectTo);
  };

  return <MemberLogin onLogin={handleLogin} />;
}

export default function MemberLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FFF7ED]"><span className="text-xs font-bold text-orange-600 animate-pulse">Memuat…</span></div>}>
      <MemberLoginInner />
    </Suspense>
  );
}
