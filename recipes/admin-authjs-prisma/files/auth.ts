import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      if (!user.id) return true;
      const admin = await prisma.adminAccount.findUnique({
        where: { userId: user.id },
        select: { status: true },
      });
      return admin?.status !== "DISABLED";
    },
    async session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
});
