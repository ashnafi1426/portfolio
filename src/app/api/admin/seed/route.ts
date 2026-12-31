import { NextResponse } from 'next/server';
import { ProjectType } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-guard';

export async function POST() {
  try {
    await requireAdmin();

    const kera = await prisma.project.upsert({
      where: { slug: 'kera-spare-tracker' },
      update: {
        coverImage: '/images/kera-spare-tracker.jpg',
        type: ProjectType.MOBILE,
        published: true,
        featured: true,
      },
      create: {
        title: 'Kera Spare Tracker',
        slug: 'kera-spare-tracker',
        subtitle: 'Offline-First Multi-Tenant SaaS Mobile Application',
        type: ProjectType.MOBILE,
        category: 'Mobile · SaaS',
        statusLabel: 'Mobile Application',
        coverImage: '/images/kera-spare-tracker.jpg',
        summary:
          'Offline-first, multi-tenant (SaaS) mobile application designed specifically for spare parts business owners in Kera, Addis Ababa, Ethiopia.',
        problem:
          'Spare parts business owners in Kera need reliable inventory, stock movement tracking, and POS sales even when internet connectivity is unavailable or on low-end Android smartphones.',
        myRole: 'Lead Mobile & Backend Engineer',
        solution:
          'Built an offline-first Flutter mobile app with Drift (SQLite) local persistence, append-only stock_movements ledger, automatic background sync, Amharic-first localization, and Supabase PostgreSQL with Row Level Security (RLS).',
        features: [
          {
            title: '1. Offline-First Resilience',
            description:
              'All inventory, movements, and sales operate completely offline with automatic background sync when connectivity is restored.',
          },
          {
            title: '2. Amharic-First Localization',
            description:
              'Localized in Amharic by default with optional English switching in settings.',
          },
          {
            title: '3. Multi-Tenant Isolation',
            description:
              "Private inventory management where each owner's data is isolated and protected with Supabase Row Level Security (RLS).",
          },
          {
            title: '4. Ledger-Based Inventory',
            description:
              'Stock quantity is tracked via append-only stock_movements to eliminate race conditions across offline edits.',
          },
          {
            title: '5. Point-of-Sale (POS) & Mobile-First UX',
            description:
              'Instant pricing, automatic profit computation, sale-time pricing snapshots, and high-contrast Material 3 design with 48+ dp touch targets.',
          },
        ],
        techStack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'Supabase', 'PostgreSQL'],
        demoUrl: null,
        sourceUrl: 'https://github.com/ashnafi1426/Kera-Spare-Tracker-App',
        result: 'Offline-first POS, append-only stock ledger & Amharic-first Material 3 UX',
        featured: true,
        published: true,
        sortOrder: 2,
        screenshots: {
          create: [
            {
              url: '/images/kera-spare-tracker.jpg',
              altText: 'Kera Spare Tracker mobile app screenshot',
              sortOrder: 0,
            },
          ],
        },
      },
    });

    await prisma.profile.updateMany({
      where: { id: 'singleton' },
      data: { cvUrl: '/cv/Ashenafi_Sileshi_CV.jpg' },
    });

    return NextResponse.json({ ok: true, projectId: kera.id });
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}
