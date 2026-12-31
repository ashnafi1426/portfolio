import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getOptionalAdmin } from '@/lib/admin-guard';
import { prisma } from '@/lib/prisma';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = {
  title: 'Admin | Portfolio',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getOptionalAdmin();
  if (!admin) {
    redirect('/login');
  }

  const unreadCount = await prisma.message.count({ where: { status: 'UNREAD' } });

  return (
    <AdminShell adminEmail={admin.email} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
