import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export type AdminContext = {
  userId: string;
  email: string;
  name: string;
  tokenId?: string;
};

export async function requireAdmin(): Promise<AdminContext> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error('UNAUTHORIZED');
  }

  const user = session.user as {
    id: string;
    email?: string | null;
    name?: string | null;
    role?: string;
    tokenId?: string;
  };

  if (user.role !== 'ADMIN') {
    throw new Error('FORBIDDEN');
  }

  if (user.tokenId) {
    const dbSession = await prisma.adminSession.findUnique({
      where: { tokenId: user.tokenId },
      select: { revokedAt: true },
    });
    if (!dbSession || dbSession.revokedAt) {
      throw new Error('SESSION_REVOKED');
    }
  }

  return {
    userId: user.id,
    email: user.email || '',
    name: user.name || 'Admin',
    tokenId: user.tokenId,
  };
}

export async function getOptionalAdmin(): Promise<AdminContext | null> {
  try {
    return await requireAdmin();
  } catch {
    return null;
  }
}
