import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const pathname = request.nextUrl.pathname;
      if (pathname.startsWith("/dashboard/admin")) {
        return isLoggedIn && auth?.user?.role === "admin";
      }
      if (pathname.startsWith("/dashboard")) {
        return isLoggedIn;
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.callsign = user.callsign;
        token.role = user.role;
        token.squad = user.squad;
        token.specialty = user.specialty;
        token.isSuperAdmin = user.isSuperAdmin;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.callsign = token.callsign as string;
        session.user.role = token.role as string;
        session.user.squad = token.squad as string;
        session.user.specialty = token.specialty as string;
        session.user.isSuperAdmin = !!token.isSuperAdmin;
      }
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
