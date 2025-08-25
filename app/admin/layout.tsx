import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Briefcase, 
  GraduationCap, 
  Award, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

const navigationItems = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: FolderOpen },
  { href: '/admin/experience', label: 'Experience', icon: Briefcase },
  { href: '/admin/education', label: 'Education', icon: GraduationCap },
  { href: '/admin/certifications', label: 'Certifications', icon: Award },
  { href: '/admin/profile', label: 'Profile', icon: User },
  { href: '/admin/settings', label: 'Settings', icon: Settings }
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();
  if (!session) redirect('/admin/login');

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-blue-600/5 to-green-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="flex relative z-10">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-72 flex-col bg-[var(--color-surface)]/80 backdrop-blur-xl border-r border-[var(--color-border)] shadow-xl">
          {/* Header */}
          <div className="p-6 border-b border-[var(--color-border)]/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text-primary">Admin Panel</h1>
                <p className="text-xs text-[var(--color-text-dim)]">Portfolio Management</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[var(--color-text-dim)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-alt)]/50 transition-all duration-300 group"
                >
                  <Icon size={18} className="group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User info & logout */}
          <div className="p-4 border-t border-[var(--color-border)]/50">
            <div className="mb-4 p-3 rounded-lg bg-[var(--color-bg-alt)]/30">
              <p className="text-sm font-medium">Logged in as</p>
              <p className="text-xs text-[var(--color-text-dim)] truncate">{session?.user?.email}</p>
            </div>
            <form action="/api/auth/signout" method="post">
              <button className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300">
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile header */}
          <header className="lg:hidden sticky top-0 z-20 px-6 py-4 bg-[var(--color-surface)]/90 backdrop-blur-xl border-b border-[var(--color-border)] shadow-sm">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <LayoutDashboard className="w-4 h-4 text-white" />
                </div>
                <h1 className="text-lg font-bold gradient-text-primary">Admin</h1>
              </div>
              <div className="flex items-center gap-2">
                <form action="/api/auth/signout" method="post">
                  <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300">
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </form>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">
            <div className="space-y-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
