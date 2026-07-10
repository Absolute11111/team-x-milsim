import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const account = await prisma.user.findUnique({
          where: { email: email.toLowerCase() },
        });
        if (!account) return null;
        if (account.banned) return null;

        const valid = await bcrypt.compare(password, account.passwordHash);
        if (!valid) return null;

        return {
          id: account.id,
          email: account.email,
          callsign: account.callsign,
          role: account.role,
          squad: account.squad,
          specialty: account.specialty,
          isSuperAdmin: account.isSuperAdmin,
        };
      },
    }),
  ],
});
