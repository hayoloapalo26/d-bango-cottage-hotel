import NextAuth from "next-auth";
import { type Adapter } from "next-auth/adapters";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { isGoogleSignInConfigured } from "@/lib/booking-config";
import { checkAdminCredentials, isAdminPasswordConfigured } from "@/lib/admin-config";

const { auth: readSession, handlers, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma) as Adapter,
  providers: [
    ...(isGoogleSignInConfigured() ? [Google] : []),
    ...(isAdminPasswordConfigured() ? [Credentials({
      credentials: { email: {}, password: {} },
      async authorize({ email, password }) {
        if (!await checkAdminCredentials(email, password)) return null;
        return { id: "dbango-editor", email: String(email).trim().toLowerCase(), name: "Admin D’Bango", role: "admin" };
      },
    })] : []),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/signin",
  },
  callbacks: {
    // jwt callback
    jwt({ token, user, account }) {
      if (user) token.role = user.role;
      if (account?.provider === "credentials") token.editorVersion = process.env.DBANGO_ADMIN_PASSWORD_HASH?.split(":")[0];
      if (token.editorVersion && (!isAdminPasswordConfigured() || token.editorVersion !== process.env.DBANGO_ADMIN_PASSWORD_HASH?.split(":")[0])) return null;
      return token;
    },
    // session callback
    session({ session, token }) {
      if (session?.user) {
        session.user.id = token.editorVersion ? "" : (token.sub ?? "");
        session.user.role = token.role;
      }
      return session;
    },
  },
});

export { handlers, signIn, signOut };

export async function auth() {
  return isGoogleSignInConfigured() || isAdminPasswordConfigured() ? readSession() : null;
}
