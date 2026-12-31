import { describe, it, expect, vi } from 'vitest';

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

vi.mock('@/lib/auth', () => ({
  auth: vi.fn().mockResolvedValue(null),
  handlers: { GET: vi.fn(), POST: vi.fn() },
  signIn: vi.fn(),
  signOut: vi.fn(),
}));

import {
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
  createServiceAction,
  createSkillAction,
  updateProfileAction,
} from '@/lib/actions';
import { projectSchema, contactMessageSchema } from '@/lib/validations';

describe('Validation schemas', () => {
  it('rejects invalid project slug', () => {
    const res = projectSchema.safeParse({
      title: 'My App',
      slug: 'Invalid Slug!',
      type: 'WEB',
      category: 'SaaS',
      statusLabel: 'Live',
      summary: 'A valid summary that is long enough.',
      problem: 'A valid problem statement that is long enough.',
      myRole: 'Lead Developer',
      solution: 'A valid solution description that is long enough.',
      coverImage: '/images/Ashu.jpg',
      result: 'Great result',
    });
    expect(res.success).toBe(false);
  });

  it('rejects invalid contact message email', () => {
    const res = contactMessageSchema.safeParse({
      name: 'Alice',
      email: 'not-an-email',
      message: 'Hello this is a test message.',
    });
    expect(res.success).toBe(false);
  });
});

describe('Admin authorization guards', () => {
  it('blocks unauthenticated create, edit, and delete actions', async () => {
    const createRes = await createProjectAction({});
    expect(createRes.ok).toBe(false);
    if (!createRes.ok) expect(createRes.error).toContain('Authentication required');

    const updateRes = await updateProjectAction('123', {});
    expect(updateRes.ok).toBe(false);

    const deleteRes = await deleteProjectAction('123');
    expect(deleteRes.ok).toBe(false);

    const serviceRes = await createServiceAction({});
    expect(serviceRes.ok).toBe(false);

    const skillRes = await createSkillAction({});
    expect(skillRes.ok).toBe(false);

    const profileRes = await updateProfileAction({});
    expect(profileRes.ok).toBe(false);
  });
});
