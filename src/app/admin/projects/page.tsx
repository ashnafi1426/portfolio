import { prisma } from '@/lib/prisma';
import { ProjectsManager } from '@/components/admin/ProjectsManager';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>;
}) {
  const sp = await searchParams;
  const projects = await prisma.project.findMany({
    include: { screenshots: { orderBy: { sortOrder: 'asc' } } },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
  });

  return <ProjectsManager initialProjects={projects} openNewOnMount={sp.new === '1'} />;
}
