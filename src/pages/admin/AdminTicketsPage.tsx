import { useEffect, useState } from 'react';
import {
  Ticket, Clock, CheckCircle2, AlertTriangle, MessageSquare,
  Send, X, User, Mail,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminButton, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import type { SupportTicket } from '../../lib/types';

export function AdminTicketsPage() {
  const { admin, hasPermission } = useAdmin();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'open' | 'in_progress' | 'resolved'>('all');
  const [selected, setSelected] = useState<SupportTicket | null>(null);
  const [reply, setReply] = useState('');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('support_tickets')
      .select('*')
      .order('created_at', { ascending: false });
    setTickets((data as unknown as SupportTicket[]) || []);
    setLoading(false);
  };

  const logAction = async (action: string, targetId: string, details: string) => {
    await supabase.from('audit_logs').insert({
      admin_email: admin?.email || 'admin@wagawconnect.com',
      action,
      target_type: 'support_ticket',
      target_id: targetId,
      details,
    });
  };

  const updateTicket = async (ticket: SupportTicket, status: string, adminReply: string) => {
    await supabase
      .from('support_tickets')
      .update({
        status,
        admin_reply: adminReply,
        assigned_to: admin?.name || 'Admin',
        updated_at: new Date().toISOString(),
      })
      .eq('id', ticket.id);
    await logAction(
      status === 'resolved' ? 'resolved_ticket' : 'updated_ticket',
      ticket.id,
      `${status === 'resolved' ? 'Resolved' : 'Updated'} ticket: ${ticket.subject}`
    );
    loadTickets();
  };

  const handleReply = () => {
    if (!selected || !reply.trim()) return;
    updateTicket(selected, 'resolved', reply);
    setSelected(null);
    setReply('');
  };

  const handleAssign = (ticket: SupportTicket) => {
    updateTicket(ticket, 'in_progress', ticket.admin_reply || 'Assigned to admin');
  };

  if (!hasPermission('manage_tickets')) {
    return (
      <AdminLayout activeSection="tickets">
        <AdminEmptyState icon={Ticket} title="Access Denied" message="You do not have permission to manage support tickets." />
      </AdminLayout>
    );
  }

  const open = tickets.filter((t) => t.status === 'open');
  const inProgress = tickets.filter((t) => t.status === 'in_progress');
  const resolved = tickets.filter((t) => t.status === 'resolved');

  const filtered = tickets.filter((t) => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  const priorityVariant: Record<string, 'danger' | 'warning' | 'neutral'> = {
    urgent: 'danger',
    high: 'warning',
    medium: 'neutral',
    low: 'neutral',
  };

  const statusVariant: Record<string, 'warning' | 'info' | 'success'> = {
    open: 'warning',
    in_progress: 'info',
    resolved: 'success',
  };

  return (
    <AdminLayout activeSection="tickets">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Support Tickets</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Manage user support requests and resolve issues.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard label="Open Tickets" value={open.length.toString()} icon={AlertTriangle} color="red" />
            <AdminStatCard label="In Progress" value={inProgress.length.toString()} icon={Clock} color="gold" />
            <AdminStatCard label="Resolved" value={resolved.length.toString()} icon={CheckCircle2} color="emerald" />
            <AdminStatCard label="Total" value={tickets.length.toString()} icon={Ticket} color="brand" />
          </div>

          <div className="mb-4 flex gap-2">
            {([
              { key: 'all', label: 'All' },
              { key: 'open', label: 'Open' },
              { key: 'in_progress', label: 'In Progress' },
              { key: 'resolved', label: 'Resolved' },
            ] as const).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  filter === tab.key
                    ? 'bg-brand-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-brand-900 dark:text-brand-300 dark:hover:bg-brand-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <AdminCard>
              <AdminEmptyState icon={Ticket} title="No tickets" message="There are no tickets matching this filter." />
            </AdminCard>
          ) : (
            <div className="space-y-3">
              {filtered.map((ticket) => (
                <AdminCard key={ticket.id}>
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        ticket.priority === 'urgent' ? 'bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300' :
                        ticket.priority === 'high' ? 'bg-gold-50 text-gold-600 dark:bg-gold-900/40 dark:text-gold-300' :
                        'bg-slate-100 text-slate-500 dark:bg-brand-800 dark:text-brand-300'
                      }`}>
                        <Ticket size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-brand-950 dark:text-white">{ticket.subject}</h3>
                          <AdminBadge variant={priorityVariant[ticket.priority] || 'neutral'}>{ticket.priority}</AdminBadge>
                          <AdminBadge variant={statusVariant[ticket.status] || 'neutral'}>
                            {ticket.status.replace('_', ' ')}
                          </AdminBadge>
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-brand-300">{ticket.message}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                          <span className="flex items-center gap-1"><User size={12} /> {ticket.user_name}</span>
                          <span className="flex items-center gap-1"><Mail size={12} /> {ticket.user_email}</span>
                          <span>·</span>
                          <span>{new Date(ticket.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                          {ticket.assigned_to && (
                            <>
                              <span>·</span>
                              <span>Assigned to {ticket.assigned_to}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <AdminButton variant="secondary" size="sm" onClick={() => { setSelected(ticket); setReply(ticket.admin_reply || ''); }}>
                        <MessageSquare size={14} /> Reply
                      </AdminButton>
                      {ticket.status === 'open' && (
                        <AdminButton variant="primary" size="sm" onClick={() => handleAssign(ticket)}>
                          Assign
                        </AdminButton>
                      )}
                    </div>
                  </div>
                  {ticket.admin_reply && ticket.status === 'resolved' && (
                    <div className="mx-5 mb-5 rounded-xl bg-emerald-50 p-3 dark:bg-emerald-900/20">
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">Admin reply:</p>
                      <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-200">{ticket.admin_reply}</p>
                    </div>
                  )}
                </AdminCard>
              ))}
            </div>
          )}
        </>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelected(null)}>
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-brand-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-brand-950 dark:text-white">Reply to Ticket</h3>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-brand-950 dark:text-white">{selected.subject}</h4>
                <AdminBadge variant={priorityVariant[selected.priority] || 'neutral'}>{selected.priority}</AdminBadge>
              </div>
              <p className="mt-1 text-xs text-slate-400">{selected.user_name} · {selected.user_email}</p>
              <p className="mt-3 text-sm text-slate-600 dark:text-brand-300">{selected.message}</p>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Your Reply</label>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                rows={4}
                placeholder="Type your response to the user..."
                className="input resize-none"
              />
            </div>

            <div className="mt-6 flex gap-2">
              <AdminButton variant="success" className="flex-1" onClick={handleReply} disabled={!reply.trim()}>
                <Send size={16} /> Send & Resolve
              </AdminButton>
              <AdminButton variant="secondary" onClick={() => setSelected(null)}>
                Cancel
              </AdminButton>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
