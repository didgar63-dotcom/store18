import type { NextAuthOptions } from 'next-auth';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials) return null;
        const demoEmail = process.env.DEMO_EMAIL;
        const demoPass = process.env.DEMO_PASSWORD;
        if (credentials.email === demoEmail && credentials.password === demoPass) {
          return { id: 'demo-user', name: 'Luxe Admin', email: demoEmail || 'demo@luxe.example' };
        }
        return null;
      },
    }),
  ],
  pages: { signIn: '/signin' },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
