import { useEffect, useState } from 'react';
import { Search, Ban, CheckCircle2, Users, Shield } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminButton, AdminLoading, AdminEmptyState } from '../../components/admin/AdminUI';
import { Avatar } from '../../components/Avatar';
import type { FreelancerWithCategory } from '../../lib/types';

export function AdminUsersPage() {
  const { admin, hasPermission } = useAdmin();
  const [users, setUsers] = useState<FreelancerWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'verified' | 'unverified' | 'suspended' | 'admins'>('all');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('freelancers')
      .select('*, category:categories(*)')
      .order('created_at', { ascending: false });
    setUsers((data as unknown as FreelancerWithCategory[]) || []);
    setLoading(false);
  };

  const logAction = async (action: string, targetId: string, details: string) => {
    await supabase.from('audit_logs').insert({
      admin_email: admin?.email || 'admin@wagawconnect.com',
      action,
      target_type: 'freelancer',
      target_id: targetId,
      details,
    });
  };

  const toggleSuspend = async (user: FreelancerWithCategory) => {
    const newSuspended = !user.suspended;
    await supabase
      .from('freelancers')
      .update({ suspended: newSuspended })
      .eq('id', user.id);
    await logAction(
      newSuspended ? 'suspended_user' : 'unsuspended_user',
      user.id,
      `${newSuspended ? 'Suspended' : 'Unsuspended'} freelancer: ${user.full_name}`
    );
    loadUsers();
  };

  const setAdminRole = async (user: FreelancerWithCategory, role: string | null) => {
    await supabase
      .from('freelancers')
      .update({ admin_role: role })
      .eq('id', user.id);
    await logAction(
      role ? 'set_admin_role' : 'removed_admin_role',
      user.id,
      `${role ? `Set ${user.full_name} as ${role}` : `Removed admin role from ${user.full_name}`}`
    );
    loadUsers();
  };

  const filtered = users.filter((u) => {
    if (search && !u.full_name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'verified') return u.verified && !u.suspended;
    if (filter === 'unverified') return !u.verified && !u.suspended;
    if (filter === 'suspended') return u.suspended;
    if (filter === 'admins') return !!u.admin_role;
    return true;
  });

  if (!hasPermission('manage_users')) {
    return (
      <AdminLayout activeSection="users">
        <AdminEmptyState icon={Shield} title="Access Denied" message="You do not have permission to manage users." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout activeSection="users">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">User Management</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
            Manage all freelancers, verify accounts, and control admin access.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-brand-700 dark:bg-brand-900">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full border-0 bg-transparent text-sm text-brand-950 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {([
          { key: 'all', label: 'All Users' },
          { key: 'verified', label: 'Verified' },
          { key: 'unverified', label: 'Unverified' },
          { key: 'suspended', label: 'Suspended' },
          { key: 'admins', label: 'Admins' },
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

      {loading ? (
        <AdminLoading />
      ) : filtered.length === 0 ? (
        <AdminCard>
          <AdminEmptyState icon={Users} title="No users found" message="Try adjusting your search or filter." />
        </AdminCard>
      ) : (
        <AdminCard>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-brand-800">
                  <th className="px-5 py-3 text-left font-medium text-slate-400">User</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Category</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Status</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Role</th>
                  <th className="px-5 py-3 text-left font-medium text-slate-400">Rating</th>
                  <th className="px-5 py-3 text-right font-medium text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-brand-800">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-brand-800/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatar_url} name={user.full_name} size={36} />
                        <div>
                          <p className="font-medium text-brand-950 dark:text-white">{user.full_name}</p>
                          <p className="text-xs text-slate-400">{user.location || 'Remote'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-500 dark:text-brand-300">
                      {user.category?.name || '—'}
                    </td>
                    <td className="px-5 py-3">
                      {user.suspended ? (
                        <AdminBadge variant="danger">Suspended</AdminBadge>
                      ) : user.verified ? (
                        <AdminBadge variant="success">Verified</AdminBadge>
                      ) : (
                        <AdminBadge variant="warning">Unverified</AdminBadge>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {user.admin_role ? (
                        <AdminBadge variant="gold">{user.admin_role.replace('_', ' ')}</AdminBadge>
                      ) : (
                        <span className="text-xs text-slate-400">User</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-slate-500 dark:text-brand-300">
                      {user.rating.toFixed(2)} ({user.review_count})
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {hasPermission('manage_settings') && (
                          <select
                            value={user.admin_role || ''}
                            onChange={(e) => setAdminRole(user, e.target.value || null)}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-brand-950 dark:border-brand-700 dark:bg-brand-800 dark:text-white"
                          >
                            <option value="">User</option>
                            <option value="moderator">Moderator</option>
                            <option value="admin">Admin</option>
                            <option value="super_admin">Super Admin</option>
                          </select>
                        )}
                        <AdminButton
                          variant={user.suspended ? 'success' : 'danger'}
                          size="sm"
                          onClick={() => toggleSuspend(user)}
                        >
                          {user.suspended ? (
                            <><CheckCircle2 size={14} /> Unsuspend</>
                          ) : (
                            <><Ban size={14} /> Suspend</>
                          )}
                        </AdminButton>
                      </div>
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
