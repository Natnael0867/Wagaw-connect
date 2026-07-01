import { useEffect, useState } from 'react';
import {
  MapPin, BadgeCheck, Clock, Globe, DollarSign, Award,
  Briefcase, MessageSquare, Calendar, ArrowLeft, Star,
} from 'lucide-react';
import type { FreelancerWithCategory, ServiceWithRelations, Review } from '../lib/types';
import { supabase } from '../lib/supabase';
import { Avatar } from '../components/Avatar';
import { StarRating } from '../components/StarRating';
import { ServiceCard } from '../components/ServiceCard';
import { navigate } from '../lib/router';

export function FreelancerPage({ id }: { id: string }) {
  const [freelancer, setFreelancer] = useState<FreelancerWithCategory | null>(null);
  const [services, setServices] = useState<ServiceWithRelations[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase
        .from('freelancers')
        .select('*, category:categories(*)')
        .eq('id', id)
        .maybeSingle(),
      supabase
        .from('services')
        .select('*, freelancer:freelancers(*), category:categories(*)')
        .eq('freelancer_id', id)
        .eq('status', 'active'),
      supabase
        .from('reviews')
        .select('*')
        .eq('freelancer_id', id)
        .order('created_at', { ascending: false })
        .limit(10),
    ]).then(([fRes, sRes, rRes]) => {
      setFreelancer((fRes.data as unknown as FreelancerWithCategory) || null);
      setServices((sRes.data as unknown as ServiceWithRelations[]) || []);
      setReviews((rRes.data as unknown as Review[]) || []);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="container-page py-20">
        <div className="h-40 rounded-2xl shimmer-bg" />
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="h-96 rounded-2xl shimmer-bg lg:col-span-2" />
          <div className="h-96 rounded-2xl shimmer-bg" />
        </div>
      </div>
    );
  }

  if (!freelancer) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-950 dark:text-white">Freelancer not found</h1>
        <button onClick={() => navigate('/browse')} className="btn-primary mt-4">
          Back to browse
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-gradient-to-br from-brand-50 to-emerald-50 dark:border-brand-800 dark:from-brand-950 dark:to-brand-900">
        <div className="container-page py-6">
          <button
            onClick={() => navigate('/browse')}
            className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft size={16} />
            Back to browse
          </button>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="relative">
                  <Avatar src={freelancer.avatar_url} name={freelancer.full_name} size={88} />
                  {freelancer.verified && (
                    <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 ring-4 ring-white dark:ring-brand-900">
                      <BadgeCheck size={16} className="text-white" />
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold text-brand-950 dark:text-white">
                      {freelancer.full_name}
                    </h1>
                    {freelancer.verified && (
                      <span className="badge-brand">Verified</span>
                    )}
                  </div>
                  <p className="mt-1 text-lg text-slate-600 dark:text-brand-200">
                    {freelancer.headline}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-brand-300">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={15} />
                      {freelancer.location || 'Remote'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={15} />
                      Responds in {freelancer.response_time || '24h'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Globe size={15} />
                      {freelancer.languages.join(', ')}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="capitalize">{freelancer.availability}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 dark:border-brand-800 sm:grid-cols-4">
                <div>
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={freelancer.rating} size={14} />
                    <span className="font-bold text-brand-950 dark:text-white">
                      {freelancer.rating.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{freelancer.review_count} reviews</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase size={16} className="text-brand-600" />
                    <span className="font-bold text-brand-950 dark:text-white">
                      {freelancer.completed_projects}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Projects completed</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign size={16} className="text-emerald-600" />
                    <span className="font-bold text-brand-950 dark:text-white">
                      ${freelancer.hourly_rate?.toFixed(0)}/hr
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Hourly rate</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <Award size={16} className="text-gold-500" />
                    <span className="font-bold text-brand-950 dark:text-white">
                      {freelancer.category?.name || 'Pro'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Specialty</p>
                </div>
              </div>
            </div>

            <div className="card mt-6 p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">About</h2>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-brand-200">
                {freelancer.bio || 'No bio provided.'}
              </p>
            </div>

            <div className="card mt-6 p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">Skills</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {freelancer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {services.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                  Services by {freelancer.full_name.split(' ')[0]}
                </h2>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {services.map((s) => <ServiceCard key={s.id} service={s} />)}
                </div>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                  Reviews
                </h2>
                <div className="mt-4 space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="card p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                            {review.client_name[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-brand-950 dark:text-white">
                              {review.client_name}
                            </p>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  size={13}
                                  className={i < review.rating ? 'fill-gold-400 text-gold-400' : 'fill-slate-200 text-slate-200 dark:fill-brand-700 dark:text-brand-700'}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400">
                          {new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-brand-200">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="card sticky top-24 p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                Hire {freelancer.full_name.split(' ')[0]}
              </h2>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 dark:bg-brand-800">
                  <span className="text-sm text-slate-500 dark:text-brand-300">Hourly rate</span>
                  <span className="font-bold text-brand-950 dark:text-white">
                    ${freelancer.hourly_rate?.toFixed(0)}/hr
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 dark:bg-brand-800">
                  <span className="text-sm text-slate-500 dark:text-brand-300">Availability</span>
                  <span className="flex items-center gap-1.5 font-medium text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="capitalize">{freelancer.availability}</span>
                  </span>
                </div>
              </div>

              <button className="btn-primary mt-5 w-full">
                <MessageSquare size={16} />
                Contact {freelancer.full_name.split(' ')[0]}
              </button>
              <button className="btn-secondary mt-3 w-full">
                <Calendar size={16} />
                Book a consultation
              </button>

              <div className="mt-6 border-t border-slate-100 pt-6 dark:border-brand-800">
                <h3 className="text-sm font-semibold text-brand-950 dark:text-white">
                  Why hire {freelancer.full_name.split(' ')[0]}?
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-brand-300">
                  <li className="flex items-start gap-2">
                    <BadgeCheck size={16} className="mt-0.5 shrink-0 text-brand-600" />
                    <span>Identity and skills verified</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award size={16} className="mt-0.5 shrink-0 text-gold-500" />
                    <span>{freelancer.rating.toFixed(2)} average rating from {freelancer.review_count} clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Briefcase size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span>{freelancer.completed_projects} projects successfully delivered</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock size={16} className="mt-0.5 shrink-0 text-brand-600" />
                    <span>Responds within {freelancer.response_time || '24 hours'}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
