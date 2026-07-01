import { navigate } from '../lib/router';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <button
      onClick={() => navigate('/')}
      className={`flex items-center gap-2.5 group ${className}`}
      aria-label="Wagaw Connect home"
    >
      <div className="relative">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 shadow-soft transition-transform group-hover:scale-105">
          <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
            <path
              d="M9 22V10l7 8 7-8v12"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="25" r="2" fill="#fbbf24" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col items-start leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-brand-950 dark:text-white">
          Wagaw
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Connect
        </span>
      </div>
    </button>
  );
}
