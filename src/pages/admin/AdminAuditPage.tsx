import { useEffect, useState } from 'react';
import {
  ScrollText, BadgeCheck, CheckCircle2, AlertTriangle,
  Ban, Wallet, Ticket, Activity, Search,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import type { AuditLog } from '../../lib/types';

export function AdminAuditPage() {
  const { hasPermission } = useAdmin();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'user' | 'withdrawal' | 'job' | 'support_ticket' | 'freelancer'>('all');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    setLogs((data as unknown as AuditLog[]) || []);
    setLoading(false);
  };

  if (!hasPermission('view_audit_logs')) {
    return (
      <AdminLayout activeSection="audit">
        <AdminEmptyState icon={ScrollText} title="Access Denied" message="You do not have permission to view audit logs." />
      </AdminLayout>
    );
  }

  const getActionIcon = (action: string) => {
    if (action.includes('verified')) return { icon: BadgeCheck, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/40 dark:text-emerald-300' };
    if (action.includes('approved')) return { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/40 dark:text-emerald-300' };
    if (action.includes('rejected')) return { icon: AlertTriangle, color: 'text-red-600 bg-red-50 dark:bg-red-900/40 dark:text-red-300' };
    if (action.includes('suspended')) return { icon: Ban, color: 'text-red-600 bg-red-50 dark:bg-red-900/40 dark:text-red-300' };
    if (action.includes('withdrawal')) return { icon: Wallet, color: 'text-brand-600 bg-brand-50 dark:bg-brand-800 dark:text-brand-300' };
    if (action.includes('ticket')) return { icon: Ticket, color: 'text-gold-600 bg-gold-50 dark:bg-gold-900/40 dark:text-gold-300' };
    return { icon: Activity, color: 'text-slate-500 bg-slate-100 dark:bg-brand-800 dark:text-brand-300' };
  };

  const filtered = logs.filter((log) => {
    if (search) {
      const q = search.toLowerCase();
      return (
        log.details?.toLowerCase().includes(q) ||
        log.admin_email.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q)
      );
    }
    if (filter !== 'all') return log.target_type === filter;
    return true;
  });

  const targetTypes = ['user', 'freelancer', 'withdrawal', 'job', 'support_ticket'];

  return (
    <AdminLayout activeSection="audit">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Audit Logs</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Immutable record of all admin actions for accountability and security.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <AdminStatCard label="Total Actions" value={logs.length.toString()} icon={Activity} color="brand" />
            <AdminStatCard label="Unique Admins" value={new Set(logs.map((l) => l.admin_email)).size.toString()} icon={BadgeCheck} color="emerald" />
            <AdminStatCard label="Last 24 Hours" value={logs.filter((l) => Date.now() - new Date(l.created_at).getTime() < 86400000).length.toString()} icon={ScrollText} color="gold" />
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-brand-700 dark:bg-brand-900 sm:w-64">
              <Search size={16} className="text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search logs..."
                className="w-full border-0 bg-transparent text-sm text-brand-950 placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  filter === 'all' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-brand-900 dark:text-brand-300 dark:hover:bg-brand-800'
                }`}
              >
                All
              </button>
              {targetTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as typeof filter)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                    filter === type ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-brand-900 dark:text-brand-300 dark:hover:bg-brand-800'
                  }`}
                >
                  {type.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <AdminCard>
              <AdminEmptyState icon={ScrollText} title="No logs found" message="There are no audit logs matching your search." />
            </AdminCard>
          ) : (
            <AdminCard>
              <div className="divide-y divide-slate-100 dark:divide-brand-800">
                {filtered.map((log) => {
                  const { icon: Icon, color } = getActionIcon(log.action);
                  return (
                    <div key={log.id} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50 dark:hover:bg-brand-800/50">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${color}`}>
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-brand-950 dark:text-white">
                            {log.details || log.action.replace(/_/g, ' ')}
                          </p>
                          <AdminBadge variant="neutral">{log.target_type.replace('_', ' ')}</AdminBadge>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">
                          <span className="font-medium text-slate-500 dark:text-brand-300">{log.admin_email}</span>
                          {' · '}
                          {new Date(log.created_at).toLocaleString('en-US', {
                            month: 'short', day: 'numeric', year: 'numeric',
                            hour: '2-digit', minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AdminCard>
          )}
        </>
      )}
    </AdminLayout>
  );
}
