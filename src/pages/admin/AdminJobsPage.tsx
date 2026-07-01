import { useEffect, useState } from 'react';
import { Briefcase, Ban, CheckCircle2, Eye, X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminButton, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import type { JobWithCategory } from '../../lib/types';

export function AdminJobsPage() {
  const { admin, hasPermission } = useAdmin();
  const [jobs, setJobs] = useState<JobWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'open' | 'suspended'>('all');
  const [selected, setSelected] = useState<JobWithCategory | null>(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('jobs')
      .select('*, category:categories(*)')
      .order('created_at', { ascending: false });
    setJobs((data as unknown as JobWithCategory[]) || []);
    setLoading(false);
  };

  const logAction = async (action: string, targetId: string, details: string) => {
    await supabase.from('audit_logs').insert({
      admin_email: admin?.email || 'admin@wagawconnect.com',
      action,
      target_type: 'job',
      target_id: targetId,
      details,
    });
  };

  const toggleSuspend = async (job: JobWithCategory) => {
    const newSuspended = !job.suspended;
    await supabase.from('jobs').update({ suspended: newSuspended }).eq('id', job.id);
    await logAction(
      newSuspended ? 'suspended_job' : 'unsuspended_job',
      job.id,
      `${newSuspended ? 'Suspended' : 'Unsuspended'} job: ${job.title}`
    );
    loadJobs();
  };

  const filtered = jobs.filter((j) => {
    if (filter === 'open') return !j.suspended;
    if (filter === 'suspended') return j.suspended;
    return true;
  });

  if (!hasPermission('moderate_jobs')) {
    return (
      <AdminLayout activeSection="jobs">
        <AdminEmptyState icon={Briefcase} title="Access Denied" message="You do not have permission to moderate jobs." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout activeSection="jobs">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Job Moderation</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Monitor job postings, suspend inappropriate content, and maintain quality.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <AdminStatCard label="Total Jobs" value={jobs.length.toString()} icon={Briefcase} color="brand" />
            <AdminStatCard label="Active" value={jobs.filter((j) => !j.suspended).length.toString()} icon={CheckCircle2} color="emerald" />
            <AdminStatCard label="Suspended" value={jobs.filter((j) => j.suspended).length.toString()} icon={Ban} color="red" />
          </div>

          <div className="mb-4 flex gap-2">
            {([
              { key: 'all', label: 'All Jobs' },
              { key: 'open', label: 'Active' },
              { key: 'suspended', label: 'Suspended' },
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
              <AdminEmptyState icon={Briefcase} title="No jobs found" message="There are no jobs matching this filter." />
            </AdminCard>
          ) : (
            <div className="space-y-3">
              {filtered.map((job) => (
                <AdminCard key={job.id}>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        {job.category && <AdminBadge variant="info">{job.category.name}</AdminBadge>}
                        {job.suspended ? (
                          <AdminBadge variant="danger">Suspended</AdminBadge>
                        ) : (
                          <AdminBadge variant="success">Active</AdminBadge>
                        )}
                        <span className="text-xs text-slate-400">
                          {new Date(job.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="mt-2 font-semibold text-brand-950 dark:text-white">{job.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-brand-300">{job.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span>Budget: <strong className="text-brand-950 dark:text-white">${job.budget?.toFixed(0)} {job.budget_type === 'hourly' ? '/hr' : 'fixed'}</strong></span>
                        <span>Proposals: <strong className="text-brand-950 dark:text-white">{job.proposals_count}</strong></span>
                        {job.duration && <span>Duration: {job.duration}</span>}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2">
                      <AdminButton variant="secondary" size="sm" onClick={() => setSelected(job)}>
                        <Eye size={14} /> View
                      </AdminButton>
                      <AdminButton
                        variant={job.suspended ? 'success' : 'danger'}
                        size="sm"
                        onClick={() => toggleSuspend(job)}
                      >
                        {job.suspended ? <><CheckCircle2 size={14} /> Reinstate</> : <><Ban size={14} /> Suspend</>}
                      </AdminButton>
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
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-brand-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-brand-950 dark:text-white">Job Details</h3>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="mt-4">
              <div className="flex items-center gap-2">
                {selected.category && <AdminBadge variant="info">{selected.category.name}</AdminBadge>}
                {selected.suspended ? <AdminBadge variant="danger">Suspended</AdminBadge> : <AdminBadge variant="success">Active</AdminBadge>}
              </div>
              <h4 className="mt-3 font-semibold text-brand-950 dark:text-white">{selected.title}</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-brand-300">{selected.description}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 dark:bg-brand-800/50">
                <div>
                  <p className="text-xs text-slate-400">Budget</p>
                  <p className="font-semibold text-brand-950 dark:text-white">${selected.budget?.toFixed(0)} {selected.budget_type === 'hourly' ? '/hr' : 'fixed'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Duration</p>
                  <p className="font-semibold text-brand-950 dark:text-white">{selected.duration || 'Not specified'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Experience Level</p>
                  <p className="font-semibold text-brand-950 dark:text-white">{selected.experience_level || 'Any'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Proposals</p>
                  <p className="font-semibold text-brand-950 dark:text-white">{selected.proposals_count}</p>
                </div>
              </div>
              {selected.skills.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-brand-950 dark:text-white">Required Skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.skills.map((s) => (
                      <span key={s} className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200">{s}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-6 flex gap-2">
                <AdminButton
                  variant={selected.suspended ? 'success' : 'danger'}
                  className="flex-1"
                  onClick={() => { toggleSuspend(selected); setSelected(null); }}
                >
                  {selected.suspended ? <><CheckCircle2 size={16} /> Reinstate Job</> : <><Ban size={16} /> Suspend Job</>}
                </AdminButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
