import { useEffect, useState } from 'react';
import {
  DollarSign, TrendingUp, CreditCard, Wallet, Receipt,
  Percent,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import type { SiteSetting } from '../../lib/types';

type PaymentRecord = {
  id: string;
  freelancer: string;
  client: string;
  project: string;
  amount: number;
  commission: number;
  method: string;
  status: string;
  date: string;
};

const mockPayments: PaymentRecord[] = [
  { id: 'p1', freelancer: 'Selam Tesfaye', client: 'TechStart Inc.', project: 'SaaS Dashboard', amount: 2500, commission: 250, method: 'Stripe', status: 'completed', date: '2026-06-28' },
  { id: 'p2', freelancer: 'David Okonkwo', client: 'FinApp Ltd.', project: 'UI/UX Redesign', amount: 1800, commission: 180, method: 'PayPal', status: 'completed', date: '2026-06-27' },
  { id: 'p3', freelancer: 'Hanna Bekele', client: 'GreenLeaf Co.', project: 'Marketing Strategy', amount: 600, commission: 60, method: 'Chapa', status: 'completed', date: '2026-06-26' },
  { id: 'p4', freelancer: 'James Mwangi', client: 'DeliveryHub', project: 'Mobile App', amount: 3200, commission: 320, method: 'Telebirr', status: 'completed', date: '2026-06-25' },
  { id: 'p5', freelancer: 'Sara Ahmed', client: 'DevBlog Media', project: 'Blog Content', amount: 450, commission: 45, method: 'Stripe', status: 'pending', date: '2026-06-29' },
  { id: 'p6', freelancer: 'Michael Asare', client: 'Habesha Coffee', project: 'Brand Identity', amount: 750, commission: 75, method: 'PayPal', status: 'completed', date: '2026-06-24' },
  { id: 'p7', freelancer: 'Liya Girma', client: 'MediaPro', project: 'Video Edit', amount: 400, commission: 40, method: 'Bank Transfer', status: 'completed', date: '2026-06-23' },
  { id: 'p8', freelancer: 'Daniel Alemu', client: 'DataFlow AI', project: 'AI Model', amount: 1299, commission: 130, method: 'Stripe', status: 'escrow', date: '2026-06-29' },
];

export function AdminPaymentsPage() {
  const { hasPermission } = useAdmin();
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('withdrawals').select('*').order('created_at', { ascending: false }),
      supabase.from('site_settings').select('*'),
    ]).then(([_wRes, sRes]) => {
      setSettings((sRes.data as unknown as SiteSetting[]) || []);
      setLoading(false);
    });
  }, []);

  if (!hasPermission('manage_payments')) {
    return (
      <AdminLayout activeSection="payments">
        <AdminEmptyState icon={CreditCard} title="Access Denied" message="You do not have permission to manage payments." />
      </AdminLayout>
    );
  }

  const totalVolume = mockPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalCommission = mockPayments.reduce((sum, p) => sum + p.commission, 0);
  const pendingCount = mockPayments.filter((p) => p.status === 'pending').length;
  const escrowCount = mockPayments.filter((p) => p.status === 'escrow').length;

  const commissionRate = settings.find((s) => s.key === 'commission_freelancer')?.value || '10';
  const clientRate = settings.find((s) => s.key === 'commission_client')?.value || '5';

  const statusVariant: Record<string, 'success' | 'warning' | 'info' | 'neutral'> = {
    completed: 'success',
    pending: 'warning',
    escrow: 'info',
  };

  return (
    <AdminLayout activeSection="payments">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Payments & Commission</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Track all platform transactions, commission earnings, and payment status.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard label="Total Volume" value={`$${totalVolume.toLocaleString()}`} change="+18%" icon={DollarSign} color="brand" />
            <AdminStatCard label="Commission Earned" value={`$${totalCommission.toLocaleString()}`} change="+22%" icon={Percent} color="emerald" />
            <AdminStatCard label="Pending Payments" value={pendingCount.toString()} icon={Receipt} color="gold" />
            <AdminStatCard label="In Escrow" value={escrowCount.toString()} icon={Wallet} color="brand" />
          </div>

          {/* Commission breakdown */}
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <AdminCard title="Commission Rates">
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-brand-300">Freelancer commission</p>
                    <p className="font-display text-2xl font-bold text-brand-950 dark:text-white">{commissionRate}%</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
                    <TrendingUp size={20} />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-brand-300">Client service fee</p>
                    <p className="font-display text-2xl font-bold text-brand-950 dark:text-white">{clientRate}%</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300">
                    <Percent size={20} />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 p-4 text-white">
                  <div>
                    <p className="text-sm text-brand-100">Total platform take rate</p>
                    <p className="font-display text-2xl font-bold">{Number(commissionRate) + Number(clientRate)}%</p>
                  </div>
                  <DollarSign size={24} className="text-brand-200" />
                </div>
              </div>
            </AdminCard>

            {/* Payment methods breakdown */}
            <AdminCard title="Payment Methods" className="lg:col-span-2">
              <div className="p-5">
                <div className="space-y-3">
                  {['Stripe', 'PayPal', 'Chapa', 'Telebirr', 'Bank Transfer'].map((method) => {
                    const methodPayments = mockPayments.filter((p) => p.method === method);
                    const methodVolume = methodPayments.reduce((sum, p) => sum + p.amount, 0);
                    const percentage = totalVolume > 0 ? (methodVolume / totalVolume) * 100 : 0;
                    return (
                      <div key={method}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-brand-950 dark:text-white">{method}</span>
                          <span className="text-slate-500 dark:text-brand-300">
                            ${methodVolume.toLocaleString()} · {methodPayments.length} transactions
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-brand-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </AdminCard>
          </div>

          {/* Transactions table */}
          <AdminCard className="mt-6" title="All Transactions">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-brand-800">
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Freelancer</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Client</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Project</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Amount</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Commission</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Method</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Status</th>
                    <th className="px-5 py-3 text-left font-medium text-slate-400">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-brand-800">
                  {mockPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-slate-50 dark:hover:bg-brand-800/50">
                      <td className="px-5 py-3 font-medium text-brand-950 dark:text-white">{payment.freelancer}</td>
                      <td className="px-5 py-3 text-slate-500 dark:text-brand-300">{payment.client}</td>
                      <td className="px-5 py-3 text-slate-500 dark:text-brand-300">{payment.project}</td>
                      <td className="px-5 py-3 font-semibold text-brand-950 dark:text-white">${payment.amount.toLocaleString()}</td>
                      <td className="px-5 py-3">
                        <span className="font-medium text-emerald-600">${payment.commission}</span>
                      </td>
                      <td className="px-5 py-3 text-slate-500 dark:text-brand-300">{payment.method}</td>
                      <td className="px-5 py-3">
                        <AdminBadge variant={statusVariant[payment.status] || 'neutral'}>
                          {payment.status}
                        </AdminBadge>
                      </td>
                      <td className="px-5 py-3 text-slate-400">
                        {new Date(payment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AdminCard>
        </>
      )}
    </AdminLayout>
  );
}
