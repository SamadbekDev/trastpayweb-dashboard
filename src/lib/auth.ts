import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { UserRole } from "@/types/content";

declare module "next-auth" {
  interface User {
    role: UserRole;
  }
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      role: UserRole;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
  }
}

const users: {
  email: string;
  password: string;
  role: UserRole;
  name: string;
}[] = [
  {
    email: process.env.CONTENT_MAKER_EMAIL ?? "maker@trastbank.local",
    password: process.env.CONTENT_MAKER_PASSWORD ?? "maker123",
    role: "content_maker",
    name: "Content Maker",
  },
  {
    email: process.env.PUBLISHER_EMAIL ?? "publisher@trastbank.local",
    password: process.env.PUBLISHER_PASSWORD ?? "publisher123",
    role: "publisher",
    name: "Publisher",
  },
];

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = users.find(
          (u) =>
            u.email.toLowerCase() === credentials.email.toLowerCase() &&
            u.password === credentials.password
        );
        if (!user) return null;
        return {
          id: user.email,
          email: user.email,
          name: user.name,
          role: user.role,
        };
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
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as UserRole) ?? "content_maker";
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
