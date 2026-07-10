import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    callsign: string;
    role: string;
    squad: string;
    specialty: string;
    isSuperAdmin: boolean;
  }

  interface Session {
    user: {
      id: string;
      callsign: string;
      role: string;
      squad: string;
      specialty: string;
      isSuperAdmin: boolean;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    callsign?: string;
    role?: string;
    squad?: string;
    specialty?: string;
    isSuperAdmin?: boolean;
  }
}
