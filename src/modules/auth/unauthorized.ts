"use client";

import { signOut } from "next-auth/react";

let pending: Promise<void> | null = null;

/**
 * Clear NextAuth session and send the user to the login form.
 * Call when CMS/BFF returns 401 (expired or missing accessToken).
 *
 * Several requests usually fail with 401 at the same moment; calling
 * `signOut()` twice races on the CSRF token and lands the user on NextAuth's
 * built-in "Sign out?" page, so only the first call actually signs out.
 */
export function redirectToLoginOnUnauthorized(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  pending ??= signOut({ callbackUrl: "/login" }).catch(() => {
    pending = null;
    window.location.assign("/login");
  });
  return pending;
}
