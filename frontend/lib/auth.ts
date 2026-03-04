import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
                role: { label: "Role", type: "text" }, // hidden field in form, but used here for logic
            },
            async authorize(credentials) {
                if (!credentials?.username || !credentials?.password) return null;

                const { username, password, role } = credentials;

                // Mock Student
                if (role === "student" && username === "student" && password === "password") {
                    return { id: "1", name: "Alex Johnson", email: "alex@example.com", role: "student" };
                }

                // Mock HR
                if (role === "hr" && username === "hr" && password === "password") {
                    return { id: "2", name: "Recruiter Admin", email: "hr@recruitpro.com", role: "hr" };
                }

                return null;
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login", // We will have custom login pages, this is a fallback
    },
    session: {
        strategy: "jwt",
    },
};
