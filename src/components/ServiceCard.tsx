import { Clock, Heart } from 'lucide-react';
import { useState } from 'react';
import type { ServiceWithRelations } from '../lib/types';
import { StarRating } from './StarRating';
import { navigate } from '../lib/router';

export function ServiceCard({ service }: { service: ServiceWithRelations }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => navigate(`/service/${service.id}`)}
      className="card group flex flex-col overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-brand-800">
        {service.image_url ? (
          <img
            src={service.image_url}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            No image
          </div>
        )}
        {service.featured && (
          <span className="absolute left-3 top-3 badge-gold shadow-soft">
            Featured
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSaved((s) => !s);
          }}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-colors hover:bg-white dark:bg-brand-900/90"
          aria-label="Save service"
        >
          <Heart
            size={18}
            className={saved ? 'fill-red-500 text-red-500' : 'text-slate-500'}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          {service.freelancer && (
            <>
              <span className="text-sm font-medium text-brand-700 dark:text-brand-200">
                {service.freelancer.full_name}
              </span>
              {service.freelancer.verified && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-600">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </>
          )}
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-brand-950 group-hover:text-brand-600 dark:text-white">
          {service.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5">
          <StarRating rating={service.rating} size={13} />
          <span className="text-xs font-semibold text-brand-950 dark:text-white">
            {service.rating.toFixed(2)}
          </span>
          <span className="text-xs text-slate-400">({service.review_count})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-brand-400">
            <Clock size={12} />
            <span>{service.delivery_days} days</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 dark:text-brand-400">Starting at</p>
            <p className="text-lg font-bold text-brand-950 dark:text-white">
              ${service.price.toFixed(0)}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
