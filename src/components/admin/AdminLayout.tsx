import { type ReactNode } from 'react';
import {
  LayoutDashboard, Users, BadgeCheck, Briefcase, CreditCard,
  Wallet, Ticket, Settings, ScrollText, LogOut, Menu, X,
  ShieldCheck, ChevronRight, Bell,
} from 'lucide-react';
import { useAdmin } from '../../lib/admin-auth';
import { navigate, type AdminSection } from '../../lib/router';
import { useState } from 'react';
import type { AdminPermission } from '../../lib/types';

type NavItem = {
  section: AdminSection;
  label: string;
  icon: typeof LayoutDashboard;
  permission: AdminPermission;
};

const navItems: NavItem[] = [
  { section: 'overview', label: 'Overview', icon: LayoutDashboard, permission: 'view_dashboard' },
  { section: 'users', label: 'User Management', icon: Users, permission: 'manage_users' },
  { section: 'verification', label: 'Verification', icon: BadgeCheck, permission: 'verify_freelancers' },
  { section: 'jobs', label: 'Job Moderation', icon: Briefcase, permission: 'moderate_jobs' },
  { section: 'payments', label: 'Payments', icon: CreditCard, permission: 'manage_payments' },
  { section: 'withdrawals', label: 'Withdrawals', icon: Wallet, permission: 'approve_withdrawals' },
  { section: 'tickets', label: 'Support Tickets', icon: Ticket, permission: 'manage_tickets' },
  { section: 'settings', label: 'Site Settings', icon: Settings, permission: 'manage_settings' },
  { section: 'audit', label: 'Audit Logs', icon: ScrollText, permission: 'view_audit_logs' },
];

const roleLabels: Record<string, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  moderator: 'Moderator',
};

const roleColors: Record<string, string> = {
  super_admin: 'bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-300',
  admin: 'bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200',
  moderator: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
};

export function AdminLayout({
  children,
  activeSection,
}: {
  children: ReactNode;
  activeSection: AdminSection;
}) {
  const { admin, hasPermission, signOut } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!admin) return null;

  const visibleItems = navItems.filter((item) => hasPermission(item.permission));

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-950">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-white transition-transform duration-300 dark:border-brand-800 dark:bg-brand-900 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-brand-800">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-700">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold text-brand-950 dark:text-white">
                Wagaw Admin
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Control Panel
              </span>
            </div>
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-brand-800 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {visibleItems.map((item) => {
            const isActive = activeSection === item.section;
            return (
              <button
                key={item.section}
                onClick={() => {
                  navigate(`/admin/${item.section}`);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-soft'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-brand-200 dark:hover:bg-brand-800'
                }`}
              >
                <item.icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                {item.label}
                {isActive && <ChevronRight size={16} className="ml-auto" />}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-3 dark:border-brand-800">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-brand-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
              {admin.name[0]?.toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-brand-950 dark:text-white">
                {admin.name}
              </p>
              <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleColors[admin.role || 'moderator']}`}>
                {roleLabels[admin.role || 'moderator']}
              </span>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950/40"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl dark:border-brand-800 dark:bg-brand-900/80 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-brand-800 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-display text-lg font-bold capitalize text-brand-950 dark:text-white">
              {navItems.find((i) => i.section === activeSection)?.label || 'Overview'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:text-brand-300 dark:hover:bg-brand-800">
              <Bell size={20} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-brand-950 dark:text-white">{admin.email}</p>
              <p className="text-xs text-slate-400">{roleLabels[admin.role || 'moderator']}</p>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
