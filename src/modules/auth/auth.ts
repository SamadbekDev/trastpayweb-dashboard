import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { UserRole } from "@/modules/content/types";
import { getAuthLoginUrl } from "./endpoints";

declare module "next-auth" {
  interface User {
    role: UserRole;
    accessToken: string;
    mustChangePassword?: boolean;
  }
  interface Session {
    accessToken?: string;
    user: {
      name?: string | null;
      email?: string | null;
      role: UserRole;
      mustChangePassword?: boolean;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    accessToken?: string;
    mustChangePassword?: boolean;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        accessToken: { label: "Access Token", type: "text" },
        userId: { label: "User ID", type: "text" },
        role: { label: "Role", type: "text" },
        mustChangePassword: { label: "Must Change Password", type: "text" },
      },
      async authorize(credentials) {
        // Session after client already logged in via AUTH_LOGIN_PATH proxy
        if (
          credentials?.accessToken &&
          credentials?.email &&
          credentials?.userId &&
          credentials?.role
        ) {
          // Never open a CMS session while password change is still required
          if (
            credentials.mustChangePassword === "true" ||
            credentials.mustChangePassword === "1"
          ) {
            return null;
          }
          return {
            id: credentials.userId,
            email: credentials.email,
            name: credentials.email,
            role: credentials.role as UserRole,
            accessToken: credentials.accessToken,
            mustChangePassword: false,
          };
        }

        if (!credentials?.email || !credentials?.password) return null;

        try {
          const res = await fetch(getAuthLoginUrl(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email.trim(),
              password: credentials.password.trim(),
            }),
          });

          if (!res.ok) return null;

          const data = (await res.json()) as {
            accessToken: string;
            user: {
              id: string;
              email: string;
              role: UserRole;
              mustChangePassword?: boolean;
            };
          };

          // Password login must not bypass the forced change-password step
          if (data.user.mustChangePassword === true) {
            return null;
          }

          return {
            id: data.user.id,
            email: data.user.email,
            name: data.user.email,
            role: data.user.role,
            accessToken: data.accessToken,
            mustChangePassword: false,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.accessToken = user.accessToken;
        token.mustChangePassword = user.mustChangePassword ?? false;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as UserRole) ?? "admin";
        session.user.mustChangePassword = Boolean(token.mustChangePassword);
      }
      session.accessToken = token.accessToken as string | undefined;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
