
import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import EmailProvider from "next-auth/providers/email";

type UserWithRole = {
	name?: string | null;
	email?: string | null;
	image?: string | null;
	role?: string;
};

export default NextAuth({
	providers: [
		GitHubProvider({
			clientId: process.env.GITHUB_ID!,
			clientSecret: process.env.GITHUB_SECRET!,
		}),
		EmailProvider({
			server: process.env.EMAIL_SERVER,
			from: process.env.EMAIL_FROM,
		}),
	],
	callbacks: {
		async jwt({ token, user }) {
			// Assign role on first sign in
			const u = (user ?? {}) as UserWithRole;
			if (user) {
				token.role = u.role || "user"; // Default role is 'user'
				// You can add logic here to assign 'verifier' or 'admin' based on email or other criteria
			}
			return token;
		},
		async session({ session, token }) {
			if (session.user) {
				(session.user as UserWithRole).role = token.role as string;
			}
			return session;
		},
	},
});
