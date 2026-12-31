import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-guard';
import { AccountManager } from '@/components/admin/AccountManager';

export const dynamic = 'force-dynamic';

export default async function AdminAccountPage() {
  const admin = await requireAdmin();

  const [user, activeSessionCount, activityLogs] = await Promise.all([
    prisma.user.findUnique({
      where: { id: admin.userId },
      select: { email: true, twoFactorEnabled: true },
    }),
    prisma.adminSession.count({
      where: { userId: admin.userId, revokedAt: null },
    }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 25,
    }),
  ]);

  return (
    <AccountManager
      initialEmail={user?.email || admin.email}
      twoFactorEnabled={user?.twoFactorEnabled || false}
      activeSessionCount={activeSessionCount}
      activityLogs={activityLogs}
    />
  );
}
