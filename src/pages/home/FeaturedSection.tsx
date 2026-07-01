import { useEffect, useState } from 'react';
import type { FreelancerWithCategory, ServiceWithRelations } from '../../lib/types';
import { supabase } from '../../lib/supabase';
import { FreelancerCard } from '../../components/FreelancerCard';
import { ServiceCard } from '../../components/ServiceCard';
import { navigate } from '../../lib/router';
import { ArrowRight } from 'lucide-react';

export function FeaturedSection() {
  const [freelancers, setFreelancers] = useState<FreelancerWithCategory[]>([]);
  const [services, setServices] = useState<ServiceWithRelations[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase
        .from('freelancers')
        .select('*, category:categories(*)')
        .order('rating', { ascending: false })
        .limit(4),
      supabase
        .from('services')
        .select('*, freelancer:freelancers(*), category:categories(*)')
        .eq('featured', true)
        .order('rating', { ascending: false })
        .limit(4),
    ]).then(([fRes, sRes]) => {
      setFreelancers((fRes.data as unknown as FreelancerWithCategory[]) || []);
      setServices((sRes.data as unknown as ServiceWithRelations[]) || []);
      setLoading(false);
    });
  }, []);

  return (
    <section className="bg-slate-50 py-20 dark:bg-brand-950/50">
      <div className="container-page">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">Featured Freelancers</h2>
            <p className="section-subtitle">Top-rated talent ready to work with you</p>
          </div>
          <button
            onClick={() => navigate('/browse')}
            className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-64 rounded-2xl shimmer-bg" />
              ))
            : freelancers.map((f) => <FreelancerCard key={f.id} freelancer={f} />)}
        </div>

        <div className="mt-16 flex items-end justify-between">
          <div>
            <h2 className="section-title">Popular Services</h2>
            <p className="section-subtitle">Fixed-price gigs from our best freelancers</p>
          </div>
          <button
            onClick={() => navigate('/browse')}
            className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-72 rounded-2xl shimmer-bg" />
              ))
            : services.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </div>
    </section>
  );
}
