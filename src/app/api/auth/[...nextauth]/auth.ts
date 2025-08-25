import NextAuth, { User } from "next-auth";
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { JWT, Session } from "@/type/auth";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(
        credentials: Record<"email" | "password", string> | undefined
      ) {
        if (!credentials) {
          throw new Error("資格情報が提供されていません");
        }
        const { email, password } = credentials;

        try {
          const query =
            "SELECT * FROM users WHERE email = $1 AND is_active = true";
          const result = await pool.query(query, [email]);

          if (result.rows.length === 0) {
            throw new Error("ユーザーが見つかりません");
          }

          const user = result.rows[0];
          const isValid = await bcrypt.compare(password, user.password);

          if (!isValid) {
            throw new Error("パスワードが間違っています");
          }

          return {
            id: String(user.id),
            email: user.email,
            role: String(user.role),
          };
        } catch (error) {
          console.error(error);
          throw new Error("認証に失敗しました");
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user && !token.id) {
        token.id = Number(user.id);
        token.role = Number(user.role);
      }

      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      session.user = {
        id: String(token.id),
        email: token.email!,
        role: String(token.role),
      };
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
