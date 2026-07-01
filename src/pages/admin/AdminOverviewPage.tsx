import { useEffect, useState } from 'react';
import {
  Users, Briefcase, DollarSign, Ticket, Wallet,
  BadgeCheck, TrendingUp, Activity, AlertTriangle,
  CheckCircle2, ArrowRight,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminStatCard, AdminCard, AdminBadge, AdminLoading } from '../../components/admin/AdminUI';
import { navigate } from '../../lib/router';
import type { AuditLog, SupportTicket, Withdrawal } from '../../lib/types';

type DashboardStats = {
  totalFreelancers: number;
  totalJobs: number;
  pendingVerifications: number;
  openTickets: number;
  pendingWithdrawals: number;
  totalWithdrawalAmount: number;
  totalCommission: number;
  totalRevenue: number;
};

export function AdminOverviewPage() {
  const { admin } = useAdmin();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentLogs, setRecentLogs] = useState<AuditLog[]>([]);
  const [recentTickets, setRecentTickets] = useState<SupportTicket[]>([]);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('freelancers').select('*', { count: 'exact', head: true }),
      supabase.from('jobs').select('*', { count: 'exact', head: true }),
      supabase.from('freelancers').select('*', { count: 'exact', head: true }).eq('verified', false),
      supabase.from('support_tickets').select('*', { count: 'exact', head: true }).eq('status', 'open'),
      supabase.from('withdrawals').select('*').eq('status', 'pending').order('created_at', { ascending: false }),
      supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(8),
      supabase.from('support_tickets').select('*').order('created_at', { ascending: false }).limit(5),
    ]).then(([fCount, jCount, vCount, tCount, wRes, logRes, ticketRes]) => {
      const withdrawals = (wRes.data as unknown as Withdrawal[]) || [];
      setStats({
        totalFreelancers: fCount.count || 0,
        totalJobs: jCount.count || 0,
        pendingVerifications: vCount.count || 0,
        openTickets: tCount.count || 0,
        pendingWithdrawals: withdrawals.length,
        totalWithdrawalAmount: withdrawals.reduce((sum, w) => sum + w.amount, 0),
        totalCommission: 8450,
        totalRevenue: 168900,
      });
      setPendingWithdrawals(withdrawals);
      setRecentLogs((logRes.data as unknown as AuditLog[]) || []);
      setRecentTickets((ticketRes.data as unknown as SupportTicket[]) || []);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <AdminLayout activeSection="overview">
        <AdminLoading />
      </AdminLayout>
    );
  }

  const priorityVariant: Record<string, 'danger' | 'warning' | 'neutral'> = {
    urgent: 'danger',
    high: 'warning',
    medium: 'neutral',
    low: 'neutral',
  };

  return (
    <AdminLayout activeSection="overview">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">
          Welcome back, {admin?.name?.split(' ')[0]}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Here's what's happening on Wagaw Connect today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard label="Total Freelancers" value={stats?.totalFreelancers.toString() || '0'} change="+12%" icon={Users} color="brand" />
        <AdminStatCard label="Active Jobs" value={stats?.totalJobs.toString() || '0'} change="+8%" icon={Briefcase} color="emerald" />
        <AdminStatCard label="Platform Revenue" value={`$${(stats?.totalRevenue || 0).toLocaleString()}`} change="+23%" icon={DollarSign} color="gold" />
        <AdminStatCard label="Total Commission" value={`$${(stats?.totalCommission || 0).toLocaleString()}`} change="+15%" icon={TrendingUp} color="emerald" />
      </div>

      {/* Action items */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          onClick={() => navigate('/admin/verification')}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-brand-300 hover:shadow-sm dark:border-brand-800 dark:bg-brand-900"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600 dark:bg-gold-900/40 dark:text-gold-300">
            <BadgeCheck size={20} />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-brand-950 dark:text-white">
              {stats?.pendingVerifications || 0}
            </p>
            <p className="text-xs text-slate-500 dark:text-brand-300">Pending verifications</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/admin/withdrawals')}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-brand-300 hover:shadow-sm dark:border-brand-800 dark:bg-brand-900"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
            <Wallet size={20} />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-brand-950 dark:text-white">
              {stats?.pendingWithdrawals || 0}
            </p>
            <p className="text-xs text-slate-500 dark:text-brand-300">Pending withdrawals</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/admin/tickets')}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-brand-300 hover:shadow-sm dark:border-brand-800 dark:bg-brand-900"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300">
            <Ticket size={20} />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-brand-950 dark:text-white">
              {stats?.openTickets || 0}
            </p>
            <p className="text-xs text-slate-500 dark:text-brand-300">Open tickets</p>
          </div>
        </button>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-brand-800 dark:bg-brand-900">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300">
            <Activity size={20} />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-brand-950 dark:text-white">
              ${((stats?.totalWithdrawalAmount || 0) / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-slate-500 dark:text-brand-300">Pending payout value</p>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Recent activity */}
        <AdminCard title="Recent Admin Activity" action={
          <button onClick={() => navigate('/admin/audit')} className="text-sm font-medium text-brand-600 hover:text-brand-700">
            View all
          </button>
        }>
          <div className="divide-y divide-slate-100 dark:divide-brand-800">
            {recentLogs.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-400">No recent activity</p>
            ) : (
              recentLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-3 px-5 py-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300">
                    {log.action.includes('verified') ? <BadgeCheck size={14} /> :
                     log.action.includes('approved') ? <CheckCircle2 size={14} /> :
                     log.action.includes('rejected') ? <AlertTriangle size={14} /> :
                     log.action.includes('suspended') ? <AlertTriangle size={14} /> :
                     <Activity size={14} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-brand-950 dark:text-white">
                      {log.details || log.action}
                    </p>
                    <p className="text-xs text-slate-400">
                      {log.admin_email} · {new Date(log.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </AdminCard>

        {/* Recent tickets */}
        <AdminCard title="Recent Support Tickets" action={
          <button onClick={() => navigate('/admin/tickets')} className="text-sm font-medium text-brand-600 hover:text-brand-700">
            View all
          </button>
        }>
          <div className="divide-y divide-slate-100 dark:divide-brand-800">
            {recentTickets.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-400">No tickets</p>
            ) : (
              recentTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-start gap-3 px-5 py-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-brand-800 dark:text-brand-300">
                    <Ticket size={14} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-brand-950 dark:text-white">
                        {ticket.subject}
                      </p>
                      <AdminBadge variant={priorityVariant[ticket.priority] || 'neutral'}>
                        {ticket.priority}
                      </AdminBadge>
                    </div>
                    <p className="text-xs text-slate-400">
                      {ticket.user_name} · {new Date(ticket.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </AdminCard>
      </div>

      {/* Pending withdrawals preview */}
      {pendingWithdrawals.length > 0 && (
        <AdminCard
          className="mt-6"
          title="Pending Withdrawal Approvals"
          action={
            <button onClick={() => navigate('/admin/withdrawals')} className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
              Review all <ArrowRight size={14} />
            </button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-brand-800">
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Freelancer</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Amount</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Method</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Requested</th>
                  <th className="px-5 py-3 text-right font-medium text-slate-400">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-brand-800">
                {pendingWithdrawals.slice(0, 4).map((w) => (
                  <tr key={w.id} className="hover:bg-slate-50 dark:hover:bg-brand-800/50">
                    <td className="px-5 py-3 font-medium text-brand-950 dark:text-white">{w.freelancer_name}</td>
                    <td className="px-5 py-3 font-semibold text-brand-950 dark:text-white">${w.amount.toFixed(2)}</td>
                    <td className="px-5 py-3 text-slate-500 dark:text-brand-300">
                      <span className="capitalize">{w.payment_method.replace('_', ' ')}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-400">
                      {new Date(w.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => navigate('/admin/withdrawals')}
                        className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Review →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>
      )}
    </AdminLayout>
  );
}
