import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import connectDB from '@/lib/db';
import User from '@/models/User';

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    session: {
        strategy: 'jwt',
    },
    callbacks: {
        async signIn({ user, account }) {
            if (account?.provider === 'google') {
                try {
                    await connectDB();
                    const existingUser = await User.findOne({ email: user.email });
                    if (!existingUser) {
                        if (!user.email) {
                            return false;
                        }
                        await User.create({
                            email: user.email,
                            name: user.name || 'Anonymous',
                            image: user.image || '',
                        });
                    }
                    return true;
                } catch (error) {
                    console.error('Error saving user to DB', error);
                    return false;
                }
            }
            return true;
        },
        async session({ session }) {
            return session;
        },
    },

};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
