import { prisma } from '@/lib/prisma';
import { SkillsManager } from '@/components/admin/SkillsManager';

export const dynamic = 'force-dynamic';

export default async function AdminSkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });
  return <SkillsManager initialSkills={skills} />;
}
