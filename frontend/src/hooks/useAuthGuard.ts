"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

// Routes that require login
const PROTECTED = [
  "/dashboard",
  "/theme-select",
  "/coding",
  "/aptitude",
  "/mock-interview",
  "/prep-hub",
  "/resume-builder",
  "/skillmap",
  "/linkedin-optimizer",
  "/github-optimizer",
  "/jobs",
  "/admin",
];

// Routes only for guests (redirect logged-in users to dashboard)
const GUEST_ONLY = ["/login", "/register"];

/**
 * Client-side auth guard for Capacitor static export.
 * Uses localStorage for auth state (cookies don't work in file:// protocol).
 */
export function useAuthGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Support both cookie-based (web) and localStorage-based (app) auth
    const isLoggedInLocal = localStorage.getItem("skillora_auth") === "1";
    const isLoggedInCookie = document.cookie.includes("skillora_auth=1");
    const isLoggedIn = isLoggedInLocal || isLoggedInCookie;

    const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
    if (isProtected && !isLoggedIn) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    const isGuestOnly = GUEST_ONLY.some((p) => pathname.startsWith(p));
    if (isGuestOnly && isLoggedIn) {
      router.replace("/dashboard");
    }
  }, [pathname, router]);
}
