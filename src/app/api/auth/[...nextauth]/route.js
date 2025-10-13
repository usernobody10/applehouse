import { dbConnect } from "@/db/db_config";
import User from "@/models/User";
import bcrypt from "bcrypt";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "test@test.com" },
        password: {
          label: "Password",
          type: "password",
          placeholder: "*********",
        },
      },
      async authorize(credentials) {
        try {
          await dbConnect();

          const existUser = await User.findOne({
            email: credentials?.email,
          }).select("+password");

          if (existUser === null) throw new Error("User not found");
          const isValidPassword = await bcrypt.compare(
            credentials.password,
            existUser.password
          );
          if (!isValidPassword) throw new Error("Invalid password");

          return {
            id: existUser._id.toString(), // Importante: NextAuth espera 'id', no '_id'
            createdAt: existUser.createdAt,
            email: existUser.email,
            admin: existUser.admin,
            _id: existUser._id,
          };
        } catch (error) {
          console.log({ error });
          throw new Error("Error authenticating");
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user };
    },
    async session({ session, token }) {
      try {
        session.user = token;
        return session;
      } catch (error) {
        return null;
      }
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
