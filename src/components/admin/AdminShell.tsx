'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  Cpu,
  UserCircle,
  Image as ImageIcon,
  Mail,
  Settings,
  ShieldCheck,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/services', label: 'Services', icon: Briefcase },
  { href: '/admin/skills', label: 'Skills', icon: Cpu },
  { href: '/admin/profile', label: 'Profile', icon: UserCircle },
  { href: '/admin/media', label: 'Media', icon: ImageIcon },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/account', label: 'Account', icon: ShieldCheck },
];

export function AdminShell({
  children,
  adminEmail,
  unreadCount,
}: {
  children: React.ReactNode;
  adminEmail: string;
  unreadCount: number;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('admin-color-mode');
    if (saved === 'light') setLightMode(true);
  }, []);

  const toggleMode = () => {
    const next = !lightMode;
    setLightMode(next);
    localStorage.setItem('admin-color-mode', next ? 'light' : 'dark');
  };

  const currentItem =
    NAV_ITEMS.find((item) =>
      item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
    ) || NAV_ITEMS[0];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-slate-800/60 flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center rounded-xl bg-white/95 px-2.5 py-1.5 border border-white/15 shadow-sm"
        >
          <Image
            src="/images/brand-logo.png"
            alt="Ashenafi Sileshi"
            width={624}
            height={136}
            unoptimized
            className="h-6 w-auto block object-contain"
          />
        </Link>
        <button
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                active
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                  : lightMode
                    ? 'text-slate-700 hover:bg-slate-200/70'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.href === '/admin/messages' && unreadCount > 0 && (
                <span className="px-2 py-0.5 text-[11px] font-mono rounded-full bg-cyan-500 text-slate-950 font-bold">
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800/60 space-y-1.5">
        <div className="px-3 py-1.5 text-[11px] font-mono text-slate-400 truncate">
          {adminEmail}
        </div>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium ${
            lightMode
              ? 'text-slate-700 hover:bg-slate-200/70'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <ExternalLink className="w-4 h-4" />
          <span>View site</span>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen flex ${
        lightMode ? 'bg-slate-100 text-slate-900' : 'bg-[#070b1e] text-slate-100'
      }`}
    >
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block w-64 shrink-0 border-r ${
          lightMode ? 'bg-white border-slate-200' : 'bg-[#0a0e27] border-slate-800'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className={`relative w-64 max-w-[80vw] h-full z-10 border-r ${
              lightMode ? 'bg-white border-slate-200' : 'bg-[#0a0e27] border-slate-800'
            }`}
          >
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`sticky top-0 z-30 h-16 px-4 sm:px-6 border-b flex items-center justify-between ${
            lightMode
              ? 'bg-white/95 border-slate-200 backdrop-blur'
              : 'bg-[#0a0e27]/95 border-slate-800 backdrop-blur'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold">{currentItem.label}</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleMode}
              className={`p-2 rounded-xl border text-xs flex items-center gap-1.5 ${
                lightMode
                  ? 'border-slate-200 hover:bg-slate-100 text-slate-700'
                  : 'border-slate-800 hover:bg-white/5 text-slate-300'
              }`}
              aria-label="Toggle light or dark mode"
            >
              {lightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span className="hidden sm:inline">{lightMode ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
