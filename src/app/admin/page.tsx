import Link from 'next/link';
import { getAdminDashboardData } from '@/lib/data';
import { Plus, Upload, Mail, FileEdit } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const { counts, latestMessages, recentlyEdited } = await getAdminDashboardData();

  const stats = [
    { label: 'Published Projects', value: counts.publishedProjects, href: '/admin/projects' },
    { label: 'Draft Projects', value: counts.draftProjects, href: '/admin/projects' },
    { label: 'Unread Messages', value: counts.unreadMessages, href: '/admin/messages' },
    { label: 'Services', value: counts.services, href: '/admin/services' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">Overview</h2>
          <p className="text-sm text-slate-400">Real-time status of your portfolio content.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/projects?new=1" className="btn btn-primary text-xs">
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </Link>
          <Link href="/admin/media" className="btn btn-ghost text-xs">
            <Upload className="w-4 h-4" />
            <span>Upload Image</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-2xl border border-slate-800 bg-[#0e1538] p-5 hover:border-slate-700 transition-colors"
          >
            <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
              {stat.label}
            </div>
            <div className="font-display text-3xl font-bold text-white mt-2">{stat.value}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold flex items-center gap-2 text-white">
              <Mail className="w-4 h-4 text-accent" />
              <span>Latest Messages</span>
            </h3>
            <Link href="/admin/messages" className="text-xs font-mono text-accent hover:underline">
              View all
            </Link>
          </div>
          {latestMessages.length === 0 ? (
            <p className="text-sm text-slate-400">No messages received yet.</p>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {latestMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href="/admin/messages"
                  className="block py-3 hover:bg-white/[0.02] rounded-lg px-2 -mx-2 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{msg.name}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        msg.status === 'UNREAD'
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate mt-1">{msg.message}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0e1538] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-semibold flex items-center gap-2 text-white">
              <FileEdit className="w-4 h-4 text-accent" />
              <span>Recently Edited</span>
            </h3>
          </div>
          {recentlyEdited.length === 0 ? (
            <p className="text-sm text-slate-400">No recent edits.</p>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {recentlyEdited.map((item) => (
                <Link
                  key={`${item.kind}-${item.id}`}
                  href={item.href}
                  className="flex items-center justify-between py-3 hover:bg-white/[0.02] rounded-lg px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">{item.title}</div>
                    <div className="text-xs font-mono text-slate-500">{item.kind}</div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 shrink-0">{item.status}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
