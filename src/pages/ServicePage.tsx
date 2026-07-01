import { useEffect, useState } from 'react';
import {
  ArrowLeft, Clock, Heart, Share2, ShieldCheck, Star,
  CheckCircle2, MessageSquare, Package,
} from 'lucide-react';
import type { ServiceWithRelations, Review } from '../lib/types';
import { supabase } from '../lib/supabase';
import { StarRating } from '../components/StarRating';
import { Avatar } from '../components/Avatar';
import { navigate } from '../lib/router';

export function ServicePage({ id }: { id: string }) {
  const [service, setService] = useState<ServiceWithRelations | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    Promise.all([
      supabase
        .from('services')
        .select('*, freelancer:freelancers(*), category:categories(*)')
        .eq('id', id)
        .maybeSingle(),
      supabase
        .from('reviews')
        .select('*')
        .eq('service_id', id)
        .order('created_at', { ascending: false })
        .limit(5),
    ]).then(([sRes, rRes]) => {
      setService((sRes.data as unknown as ServiceWithRelations) || null);
      setReviews((rRes.data as unknown as Review[]) || []);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="container-page py-20">
        <div className="h-96 rounded-2xl shimmer-bg" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-950 dark:text-white">Service not found</h1>
        <button onClick={() => navigate('/browse')} className="btn-primary mt-4">
          Back to browse
        </button>
      </div>
    );
  }

  const freelancer = service.freelancer;

  return (
    <div className="animate-fade-in">
      <div className="container-page py-6">
        <button
          onClick={() => navigate('/browse')}
          className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft size={16} />
          Back to browse
        </button>
      </div>

      <div className="container-page pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-brand-800">
              {service.image_url && (
                <img
                  src={service.image_url}
                  alt={service.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {freelancer && (
                <>
                  <button onClick={() => navigate(`/freelancer/${freelancer.id}`)}>
                    <Avatar src={freelancer.avatar_url} name={freelancer.full_name} size={48} />
                  </button>
                  <div>
                    <button
                      onClick={() => navigate(`/freelancer/${freelancer.id}`)}
                      className="font-semibold text-brand-950 hover:text-brand-600 dark:text-white"
                    >
                      {freelancer.full_name}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={service.rating} size={13} />
                      <span className="text-sm font-semibold text-brand-950 dark:text-white">
                        {service.rating.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400">({service.review_count} reviews)</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <h1 className="mt-4 font-display text-2xl font-bold text-brand-950 dark:text-white">
              {service.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 card p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">Description</h2>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-brand-200">
                {service.description}
              </p>
            </div>

            <div className="mt-6 card p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">What's Included</h2>
              <div className="mt-4 space-y-3">
                {[
                  'Professional quality work',
                  `${service.delivery_days} day delivery`,
                  'Unlimited revisions',
                  'Source files included',
                  '24/7 support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <span className="text-slate-700 dark:text-brand-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {reviews.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-brand-950 dark:text-white">Reviews</h2>
                <div className="mt-4 space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="card p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                            {review.client_name[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-brand-950 dark:text-white">{review.client_name}</p>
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
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-sm text-slate-400">Starting at</p>
                  <p className="font-display text-3xl font-bold text-brand-950 dark:text-white">
                    ${service.price.toFixed(0)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSaved((s) => !s)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-brand-700 dark:hover:bg-brand-800"
                  >
                    <Heart size={18} className={saved ? 'fill-red-500 text-red-500' : 'text-slate-500'} />
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-brand-700 dark:hover:bg-brand-800">
                    <Share2 size={18} className="text-slate-500" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3 border-y border-slate-100 py-4 dark:border-brand-800">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-500 dark:text-brand-300">
                    <Clock size={16} />
                    Delivery
                  </span>
                  <span className="font-medium text-brand-950 dark:text-white">
                    {service.delivery_days} days
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-500 dark:text-brand-300">
                    <Package size={16} />
                    Orders
                  </span>
                  <span className="font-medium text-brand-950 dark:text-white">
                    {service.orders} completed
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-500 dark:text-brand-300">
                    <ShieldCheck size={16} />
                    Protection
                  </span>
                  <span className="font-medium text-emerald-600">Escrow secured</span>
                </div>
              </div>

              <button className="btn-primary mt-5 w-full">
                Continue (${service.price.toFixed(0)})
              </button>
              <button className="btn-secondary mt-3 w-full">
                <MessageSquare size={16} />
                Contact seller
              </button>

              <div className="mt-6 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck size={16} />
                  Escrow-protected payment
                </div>
                <p className="mt-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  Your payment is held securely and only released when you approve the delivered work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
