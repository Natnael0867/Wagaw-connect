import { MapPin, BadgeCheck, Clock } from 'lucide-react';
import type { FreelancerWithCategory } from '../lib/types';
import { Avatar } from './Avatar';
import { StarRating } from './StarRating';
import { navigate } from '../lib/router';

export function FreelancerCard({ freelancer }: { freelancer: FreelancerWithCategory }) {
  return (
    <button
      onClick={() => navigate(`/freelancer/${freelancer.id}`)}
      className="card group flex flex-col p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar src={freelancer.avatar_url} name={freelancer.full_name} size={56} />
          {freelancer.verified && (
            <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 ring-2 ring-white dark:ring-brand-900">
              <BadgeCheck size={12} className="text-white" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-brand-950 group-hover:text-brand-600 dark:text-white">
            {freelancer.full_name}
          </h3>
          <p className="truncate text-sm text-slate-500 dark:text-brand-300">
            {freelancer.headline}
          </p>
          <div className="mt-1 flex items-center gap-1 text-xs text-slate-400 dark:text-brand-400">
            <MapPin size={12} />
            <span className="truncate">{freelancer.location || 'Remote'}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {freelancer.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/60 dark:text-brand-200"
          >
            {skill}
          </span>
        ))}
        {freelancer.skills.length > 3 && (
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 dark:bg-brand-800 dark:text-brand-300">
            +{freelancer.skills.length - 3}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-brand-800">
        <div className="flex items-center gap-2">
          <StarRating rating={freelancer.rating} size={14} />
          <span className="text-sm font-semibold text-brand-950 dark:text-white">
            {freelancer.rating.toFixed(2)}
          </span>
          <span className="text-xs text-slate-400">({freelancer.review_count})</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 dark:text-brand-400">from</p>
          <p className="text-sm font-bold text-brand-950 dark:text-white">
            ${freelancer.hourly_rate?.toFixed(0)}/hr
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1 text-xs text-slate-400 dark:text-brand-400">
        <Clock size={12} />
        <span>Responds in {freelancer.response_time || '24h'}</span>
      </div>
    </button>
  );
}
