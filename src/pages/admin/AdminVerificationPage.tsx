import { useEffect, useState } from 'react';
import { BadgeCheck, X, CheckCircle2, Clock, Award, FileText } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminBadge, AdminButton, AdminLoading, AdminEmptyState, AdminStatCard } from '../../components/admin/AdminUI';
import { Avatar } from '../../components/Avatar';
import { StarRating } from '../../components/StarRating';
import type { FreelancerWithCategory } from '../../lib/types';

export function AdminVerificationPage() {
  const { admin, hasPermission } = useAdmin();
  const [pending, setPending] = useState<FreelancerWithCategory[]>([]);
  const [verified, setVerified] = useState<FreelancerWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<FreelancerWithCategory | null>(null);

  useEffect(() => {
    loadFreelancers();
  }, []);

  const loadFreelancers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('freelancers')
      .select('*, category:categories(*)')
      .order('rating', { ascending: false });
    const all = (data as unknown as FreelancerWithCategory[]) || [];
    setPending(all.filter((f) => !f.verified && !f.suspended));
    setVerified(all.filter((f) => f.verified));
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

  const verifyFreelancer = async (freelancer: FreelancerWithCategory) => {
    await supabase.from('freelancers').update({ verified: true }).eq('id', freelancer.id);
    await logAction('verified_freelancer', freelancer.id, `Verified freelancer: ${freelancer.full_name}`);
    setSelected(null);
    loadFreelancers();
  };

  const rejectVerification = async (freelancer: FreelancerWithCategory) => {
    await supabase.from('freelancers').update({ suspended: true }).eq('id', freelancer.id);
    await logAction('rejected_verification', freelancer.id, `Rejected and suspended: ${freelancer.full_name}`);
    setSelected(null);
    loadFreelancers();
  };

  if (!hasPermission('verify_freelancers')) {
    return (
      <AdminLayout activeSection="verification">
        <AdminEmptyState icon={BadgeCheck} title="Access Denied" message="You do not have permission to verify freelancers." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout activeSection="verification">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Freelancer Verification</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
          Review and verify freelancer profiles to maintain platform quality.
        </p>
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <AdminStatCard label="Pending Review" value={pending.length.toString()} icon={Clock} color="gold" />
            <AdminStatCard label="Verified Freelancers" value={verified.length.toString()} icon={CheckCircle2} color="emerald" />
            <AdminStatCard label="Verification Rate" value={`${verified.length + pending.length > 0 ? Math.round((verified.length / (verified.length + pending.length)) * 100) : 0}%`} icon={Award} color="brand" />
          </div>

          {pending.length === 0 ? (
            <AdminCard>
              <AdminEmptyState icon={CheckCircle2} title="All caught up!" message="There are no freelancers pending verification." />
            </AdminCard>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {pending.map((freelancer) => (
                <AdminCard key={freelancer.id}>
                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      <Avatar src={freelancer.avatar_url} name={freelancer.full_name} size={56} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-brand-950 dark:text-white">{freelancer.full_name}</h3>
                          <AdminBadge variant="warning">Pending</AdminBadge>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-brand-300">{freelancer.headline}</p>
                        <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                          <span>{freelancer.location || 'Remote'}</span>
                          <span>·</span>
                          <StarRating rating={freelancer.rating} size={12} />
                          <span>{freelancer.rating.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {freelancer.skills.slice(0, 5).map((skill) => (
                        <span key={skill} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-brand-800 dark:text-brand-300">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3 dark:bg-brand-800/50">
                      <div>
                        <p className="text-xs text-slate-400">Projects</p>
                        <p className="font-semibold text-brand-950 dark:text-white">{freelancer.completed_projects}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Reviews</p>
                        <p className="font-semibold text-brand-950 dark:text-white">{freelancer.review_count}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Rate</p>
                        <p className="font-semibold text-brand-950 dark:text-white">${freelancer.hourly_rate?.toFixed(0)}/hr</p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <AdminButton variant="success" size="sm" onClick={() => verifyFreelancer(freelancer)} className="flex-1">
                        <CheckCircle2 size={14} /> Approve
                      </AdminButton>
                      <AdminButton variant="secondary" size="sm" onClick={() => setSelected(freelancer)}>
                        <FileText size={14} /> Review
                      </AdminButton>
                      <AdminButton variant="danger" size="sm" onClick={() => rejectVerification(freelancer)}>
                        <X size={14} />
                      </AdminButton>
                    </div>
                  </div>
                </AdminCard>
              ))}
            </div>
          )}

          {selected && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelected(null)}>
              <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-brand-900" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-brand-950 dark:text-white">Profile Review</h3>
                  <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                    <X size={20} />
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <Avatar src={selected.avatar_url} name={selected.full_name} size={64} />
                  <div>
                    <p className="font-semibold text-brand-950 dark:text-white">{selected.full_name}</p>
                    <p className="text-sm text-slate-500 dark:text-brand-300">{selected.headline}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-brand-950 dark:text-white">Bio</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-brand-300">{selected.bio || 'No bio provided.'}</p>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-brand-950 dark:text-white">Skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.skills.map((s) => (
                      <span key={s} className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-brand-950 dark:text-white">Languages</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-brand-300">{selected.languages.join(', ')}</p>
                </div>
                <div className="mt-6 flex gap-2">
                  <AdminButton variant="success" className="flex-1" onClick={() => verifyFreelancer(selected)}>
                    <CheckCircle2 size={16} /> Approve Verification
                  </AdminButton>
                  <AdminButton variant="danger" onClick={() => rejectVerification(selected)}>
                    <X size={16} /> Reject
                  </AdminButton>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </AdminLayout>
  );
}
