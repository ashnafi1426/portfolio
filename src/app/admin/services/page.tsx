import { prisma } from '@/lib/prisma';
import { ServicesManager } from '@/components/admin/ServicesManager';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
  });
  return <ServicesManager initialServices={services} />;
}
