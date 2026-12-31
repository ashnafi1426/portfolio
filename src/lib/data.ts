import { prisma } from '@/lib/prisma';

export async function getPublicPortfolioData() {
  try {
    const [profile, settings, projects, services, skills] = await Promise.all([
      prisma.profile.findUnique({ where: { id: 'singleton' } }),
      prisma.siteSettings.findUnique({ where: { id: 'singleton' } }),
      prisma.project.findMany({
        where: { published: true },
        include: { screenshots: { orderBy: { sortOrder: 'asc' } } },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      }),
      prisma.service.findMany({
        where: { visible: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      }),
      prisma.skill.findMany({
        where: { visible: true },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      }),
    ]);

    return { profile, settings, projects, services, skills };
  } catch (err) {
    console.error('Failed to load public portfolio data from database:', err);
    return {
      profile: null,
      settings: null,
      projects: [],
      services: [],
      skills: [],
    };
  }
}

export async function getAdminDashboardData() {
  const [
    publishedProjectsCount,
    draftProjectsCount,
    unreadMessagesCount,
    servicesCount,
    latestMessages,
    recentProjects,
    recentServices,
  ] = await Promise.all([
    prisma.project.count({ where: { published: true } }),
    prisma.project.count({ where: { published: false } }),
    prisma.message.count({ where: { status: 'UNREAD' } }),
    prisma.service.count(),
    prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.project.findMany({
      orderBy: { updatedAt: 'desc' },
      take: 5,
      select: { id: true, title: true, published: true, updatedAt: true, type: true },
    }),
    prisma.service.findMany({
      orderBy: { updatedAt: 'desc' },
      take: 3,
      select: { id: true, title: true, visible: true, updatedAt: true },
    }),
  ]);

  const recentlyEdited = [
    ...recentProjects.map((p) => ({
      id: p.id,
      title: p.title,
      kind: 'Project' as const,
      status: p.published ? 'Published' : 'Draft',
      href: `/admin/projects`,
      updatedAt: p.updatedAt,
    })),
    ...recentServices.map((s) => ({
      id: s.id,
      title: s.title,
      kind: 'Service' as const,
      status: s.visible ? 'Visible' : 'Hidden',
      href: `/admin/services`,
      updatedAt: s.updatedAt,
    })),
  ]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 5);

  return {
    counts: {
      publishedProjects: publishedProjectsCount,
      draftProjects: draftProjectsCount,
      unreadMessages: unreadMessagesCount,
      services: servicesCount,
    },
    latestMessages,
    recentlyEdited,
  };
}

export async function logActivity(params: {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  summary: string;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        userId: params.userId ?? null,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId ?? null,
        summary: params.summary,
      },
    });
  } catch {
    // Non-blocking audit log write
  }
}
