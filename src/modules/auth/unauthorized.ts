"use client";

import { signOut } from "next-auth/react";

/**
 * Clear NextAuth session and send the user to the login form.
 * Call when CMS/BFF returns 401 (expired or missing accessToken).
 */
export async function redirectToLoginOnUnauthorized(): Promise<void> {
  if (typeof window === "undefined") return;
  await signOut({ callbackUrl: "/login" });
}
