import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { db, auth } from "@/lib/firebase-admin"; // ✅ adjust path if needed

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        try {
          // ✅ 1. Authenticate with Firebase REST API
          const response = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
                returnSecureToken: true,
              }),
            }
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.error?.message || "Login failed");
          }

          // ✅ 2. Get user from Firebase Admin
          const userRecord = await auth.getUserByEmail(credentials.email);

          // ✅ 3. Get user data from Firestore
          const userDoc = await db
            .collection("users")
            .doc(userRecord.uid)
            .get();

          if (!userDoc.exists) {
            throw new Error("User not found");
          }

          const userData = userDoc.data();

          // ✅ 4. Check approval
          if (userData?.approved !== true) {
            throw new Error("User not approved");
          }

          // ✅ 5. Return user object
          return {
            id: userRecord.uid,
            name: userRecord.displayName || userRecord.email,
            email: userRecord.email,
            role: userData?.role || "user",
          };
        } catch (error) {
          console.error("Auth error:", error.message);
          throw new Error(error.message);
        }
      },
    }),
  ],

  pages: {
    signIn: "/login",
    error: "/login",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id;
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session?.user) {
        session.user.uid = token.uid;
        session.user.role = token.role;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };