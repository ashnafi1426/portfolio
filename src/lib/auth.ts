import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { authenticator } from 'otplib';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validations';
import { checkRateLimit, resetRateLimit } from '@/lib/rate-limit';

import { authConfig } from '@/lib/auth.config';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'Admin Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        totpCode: { label: '2FA Code', type: 'text' },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) {
          throw new Error('Invalid email or password format.');
        }

        const { email, password, totpCode } = parsed.data;
        const rateKey = `login:${email}`;
        const rate = checkRateLimit(rateKey, 10, 15 * 60 * 1000);
        if (!rate.allowed) {
          throw new Error('Too many login attempts. Please try again in 15 minutes.');
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || user.role !== 'ADMIN') {
          throw new Error('Invalid email or password.');
        }

        if (user.lockedUntil && user.lockedUntil > new Date()) {
          throw new Error('Account temporarily locked due to failed attempts. Try again later.');
        }

        const validPassword = await bcrypt.compare(password, user.passwordHash);
        if (!validPassword) {
          const attempts = user.failedLoginAttempts + 1;
          await prisma.user.update({
            where: { id: user.id },
            data: {
              failedLoginAttempts: attempts,
              lockedUntil: attempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null,
            },
          });
          throw new Error('Invalid email or password.');
        }

        if (user.twoFactorEnabled) {
          if (!totpCode) {
            throw new Error('2FA_REQUIRED');
          }
          const cleanCode = totpCode.trim().toUpperCase();
          const validTotp = user.twoFactorSecret
            ? authenticator.check(cleanCode, user.twoFactorSecret)
            : false;

          let usedRecovery = false;
          if (!validTotp) {
            const idx = user.recoveryCodes.indexOf(cleanCode);
            if (idx === -1) {
              throw new Error('Invalid 2FA or recovery code.');
            }
            usedRecovery = true;
            const remainingCodes = user.recoveryCodes.filter((_, i) => i !== idx);
            await prisma.user.update({
              where: { id: user.id },
              data: { recoveryCodes: remainingCodes },
            });
          }

          if (usedRecovery) {
            await prisma.activityLog.create({
              data: {
                userId: user.id,
                action: 'SECURITY',
                entityType: 'User',
                entityId: user.id,
                summary: 'Signed in using a 2FA recovery code',
              },
            });
          }
        }

        resetRateLimit(rateKey);

        const tokenId = crypto.randomUUID();
        await prisma.$transaction([
          prisma.user.update({
            where: { id: user.id },
            data: { failedLoginAttempts: 0, lockedUntil: null },
          }),
          prisma.adminSession.create({
            data: {
              userId: user.id,
              tokenId,
            },
          }),
          prisma.activityLog.create({
            data: {
              userId: user.id,
              action: 'LOGIN',
              entityType: 'User',
              entityId: user.id,
              summary: `Admin signed in (${user.email})`,
            },
          }),
        ]);

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          tokenId,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? 'ADMIN';
        token.tokenId = (user as { tokenId?: string }).tokenId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { tokenId?: string }).tokenId = token.tokenId as string;
      }
      return session;
    },
  },
});
