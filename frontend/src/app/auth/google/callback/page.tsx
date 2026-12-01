"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function GoogleCallbackInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      router.replace("/login?error=no_code");
      return;
    }
    // Redirect to backend which handles the OAuth token exchange
    window.location.href = `${API_URL}/auth/google/callback?code=${encodeURIComponent(code)}`;
  }, [searchParams, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="text-center">
        <div className="text-4xl mb-4">🔐</div>
        <p className="text-zinc-400 text-sm">Completing Google sign-in…</p>
      </div>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <p className="text-zinc-400 text-sm">Loading…</p>
      </div>
    }>
      <GoogleCallbackInner />
    </Suspense>
  );
}
