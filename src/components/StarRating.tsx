import { Star } from 'lucide-react';

export function StarRating({
  rating,
  size = 16,
  showNumber = false,
  className = '',
}: {
  rating: number;
  size?: number;
  showNumber?: boolean;
  className?: string;
}) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < full;
          const isHalf = i === full && hasHalf;
          return (
            <Star
              key={i}
              size={size}
              className={
                isFull
                  ? 'fill-gold-400 text-gold-400'
                  : isHalf
                    ? 'fill-gold-400/50 text-gold-400'
                    : 'fill-slate-200 text-slate-200 dark:fill-brand-700 dark:text-brand-700'
              }
            />
          );
        })}
      </div>
      {showNumber && (
        <span className="text-sm font-semibold text-brand-950 dark:text-white">
          {rating.toFixed(2)}
        </span>
      )}
    </div>
  );
}
