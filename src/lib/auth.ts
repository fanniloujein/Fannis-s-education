import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login"
  },
  providers: [
    CredentialsProvider({
      name: "Identifiants",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: { parent: true, teacher: true, admin: true, student: true }
        });
        if (!user) return null;

        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) return null;

        if (!user.emailVerified) {
          throw new Error("EMAIL_NON_VERIFIE");
        }

        const displayName =
          user.parent
            ? `${user.parent.firstName} ${user.parent.lastName}`
            : user.teacher
            ? `${user.teacher.firstName} ${user.teacher.lastName}`
            : user.admin
            ? `${user.admin.firstName} ${user.admin.lastName}`
            : user.student
            ? `${user.student.firstName} ${user.student.lastName}`
            : user.email;

        return {
          id: user.id,
          email: user.email,
          name: displayName,
          role: user.role
        } as any;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.id = (user as any).id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
        (session.user as any).id = token.id;
      }
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET
};

/** Redirige chaque rôle vers son tableau de bord dédié. */
export function dashboardPathForRole(role: string) {
  switch (role) {
    case "ADMIN":
      return "/dashboard/admin";
    case "TEACHER":
      return "/dashboard/teacher";
    case "STUDENT":
      return "/dashboard/student";
    case "PARENT":
    default:
      return "/dashboard/parent";
  }
}
