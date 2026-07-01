import { useEffect, useState } from 'react';
import {
  Wallet, CheckCircle2, X, Clock, DollarSign,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminButton, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import type { Withdrawal } from '../../lib/types';

export function AdminWithdrawalsPage() {
  const { admin, hasPermission } = useAdmin();
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selected, setSelected] = useState<Withdrawal | null>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    loadWithdrawals();
  }, []);

  const loadWithdrawals = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('withdrawals')
      .select('*')
      .order('created_at', { ascending: false });
    setWithdrawals((data as unknown as Withdrawal[]) || []);
    setLoading(false);
  };

  const logAction = async (action: string, targetId: string, details: string) => {
    await supabase.from('audit_logs').insert({
      admin_email: admin?.email || 'admin@wagawconnect.com',
      action,
      target_type: 'withdrawal',
      target_id: targetId,
      details,
    });
  };

  const approveWithdrawal = async (withdrawal: Withdrawal) => {
    await supabase
      .from('withdrawals')
      .update({
        status: 'approved',
        processed_by: admin?.email || 'admin@wagawconnect.com',
        processed_at: new Date().toISOString(),
        admin_note: note || 'Approved by admin',
      })
      .eq('id', withdrawal.id);
    await logAction('approved_withdrawal', withdrawal.id, `Approved withdrawal of $${withdrawal.amount} for ${withdrawal.freelancer_name}`);
    setSelected(null);
    setNote('');
    loadWithdrawals();
  };

  const rejectWithdrawal = async (withdrawal: Withdrawal) => {
    await supabase
      .from('withdrawals')
      .update({
        status: 'rejected',
        processed_by: admin?.email || 'admin@wagawconnect.com',
        processed_at: new Date().toISOString(),
        admin_note: note || 'Rejected by admin',
      })
      .eq('id', withdrawal.id);
    await logAction('rejected_withdrawal', withdrawal.id, `Rejected withdrawal of $${withdrawal.amount} for ${withdrawal.freelancer_name}`);
    setSelected(null);
    setNote('');
    loadWithdrawals();
  };

  if (!hasPermission('approve_withdrawals')) {
    return (
      <AdminLayout activeSection="withdrawals">
        <AdminEmptyState icon={Wallet} title="Access Denied" message="You do not have permission to approve withdrawals." />
      </AdminLayout>
    );
  }

  const pending = withdrawals.filter((w) => w.status === 'pending');
  const approved = withdrawals.filter((w) => w.status === 'approved');
  const rejected = withdrawals.filter((w) => w.status === 'rejected');
  const pendingAmount = pending.reduce((sum, w) => sum + w.amount, 0);

  const filtered = withdrawals.filter((w) => {
    if (filter === 'all') return true;
    return w.status === filter;
  });

  const statusVariant: Record<string, 'warning' | 'success' | 'danger'> = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
  };

  return (
    <AdminLayout activeSection="withdrawals">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Withdrawal Approvals</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Review and process freelancer withdrawal requests.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard label="Pending Approvals" value={pending.length.toString()} icon={Clock} color="gold" />
            <AdminStatCard label="Pending Amount" value={`$${pendingAmount.toLocaleString()}`} icon={DollarSign} color="brand" />
            <AdminStatCard label="Approved" value={approved.length.toString()} icon={CheckCircle2} color="emerald" />
            <AdminStatCard label="Rejected" value={rejected.length.toString()} icon={X} color="red" />
          </div>

          <div className="mb-4 flex gap-2">
            {([
              { key: 'pending', label: 'Pending' },
              { key: 'approved', label: 'Approved' },
              { key: 'rejected', label: 'Rejected' },
              { key: 'all', label: 'All' },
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
              <AdminEmptyState icon={Wallet} title="No withdrawals" message="There are no withdrawals matching this filter." />
            </AdminCard>
          ) : (
            <div className="space-y-3">
              {filtered.map((w) => (
                <AdminCard key={w.id}>
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        w.status === 'pending' ? 'bg-gold-50 text-gold-600 dark:bg-gold-900/40 dark:text-gold-300' :
                        w.status === 'approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300' :
                        'bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300'
                      }`}>
                        <Wallet size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-brand-950 dark:text-white">{w.freelancer_name}</h3>
                          <AdminBadge variant={statusVariant[w.status]}>{w.status}</AdminBadge>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                          <span className="capitalize">{w.payment_method.replace('_', ' ')}</span>
                          <span>·</span>
                          <span>{new Date(w.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          {w.processed_by && (
                            <>
                              <span>·</span>
                              <span>by {w.processed_by}</span>
                            </>
                          )}
                        </div>
                        {w.admin_note && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-brand-300">Note: {w.admin_note}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-display text-xl font-bold text-brand-950 dark:text-white">
                          ${w.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">Withdrawal amount</p>
                      </div>
                      {w.status === 'pending' && (
                        <AdminButton variant="primary" size="sm" onClick={() => { setSelected(w); setNote(''); }}>
                          Review
                        </AdminButton>
                      )}
                    </div>
                  </div>
                </AdminCard>
              ))}
            </div>
          )}
        </>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-brand-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-brand-950 dark:text-white">Review Withdrawal</h3>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                <span className="text-sm text-slate-500 dark:text-brand-300">Freelancer</span>
                <span className="font-semibold text-brand-950 dark:text-white">{selected.freelancer_name}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                <span className="text-sm text-slate-500 dark:text-brand-300">Amount</span>
                <span className="font-display text-xl font-bold text-brand-950 dark:text-white">${selected.amount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                <span className="text-sm text-slate-500 dark:text-brand-300">Payment Method</span>
                <span className="font-medium capitalize text-brand-950 dark:text-white">{selected.payment_method.replace('_', ' ')}</span>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                <p className="text-sm text-slate-500 dark:text-brand-300">Payment Details</p>
                <p className="mt-1 text-sm text-brand-950 dark:text-white">{selected.payment_details || 'Not provided'}</p>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Admin Note</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="Add a note for this decision..."
                  className="input resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <AdminButton variant="success" className="flex-1" onClick={() => approveWithdrawal(selected)}>
                <CheckCircle2 size={16} /> Approve
              </AdminButton>
              <AdminButton variant="danger" className="flex-1" onClick={() => rejectWithdrawal(selected)}>
                <X size={16} /> Reject
              </AdminButton>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
