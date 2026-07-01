import { type ReactNode } from 'react';
import { type LucideIcon, TrendingUp } from 'lucide-react';

export function AdminStatCard({
  label,
  value,
  change,
  icon: Icon,
  color = 'brand',
}: {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down';
  icon: LucideIcon;
  color?: 'brand' | 'emerald' | 'gold' | 'red';
}) {
  const colorClasses: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
    gold: 'bg-gold-50 text-gold-600 dark:bg-gold-900/40 dark:text-gold-300',
    red: 'bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-brand-800 dark:bg-brand-900">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClasses[color]}`}>
          <Icon size={22} />
        </div>
        {change && (
          <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600">
            <TrendingUp size={14} />
            {change}
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-bold text-brand-950 dark:text-white">
        {value}
      </p>
      <p className="text-sm text-slate-500 dark:text-brand-300">{label}</p>
    </div>
  );
}

export function AdminCard({
  children,
  className = '',
  title,
  action,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-brand-800 dark:bg-brand-900 ${className}`}>
      {title && (
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-brand-800">
          <h3 className="font-semibold text-brand-950 dark:text-white">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function AdminBadge({
  children,
  variant = 'neutral',
}: {
  children: ReactNode;
  variant?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'gold';
}) {
  const variants: Record<string, string> = {
    neutral: 'bg-slate-100 text-slate-600 dark:bg-brand-800 dark:text-brand-300',
    success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    danger: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    info: 'bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200',
    gold: 'bg-gold-100 text-gold-700 dark:bg-gold-900/40 dark:text-gold-300',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function AdminButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
}) {
  const variants: Record<string, string> = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700',
    secondary: 'border border-slate-200 text-brand-700 hover:bg-slate-50 dark:border-brand-700 dark:text-brand-200 dark:hover:bg-brand-800',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700',
    ghost: 'text-slate-600 hover:bg-slate-100 dark:text-brand-300 dark:hover:bg-brand-800',
  };
  const sizes: Record<string, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function AdminEmptyState({
  icon: Icon,
  title,
  message,
}: {
  icon: LucideIcon;
  title: string;
  message: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-brand-800 dark:text-brand-500">
        <Icon size={28} />
      </div>
      <h3 className="mt-4 font-semibold text-brand-950 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">{message}</p>
    </div>
  );
}

export function AdminLoading() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl shimmer-bg" />
        ))}
      </div>
      <div className="h-96 rounded-2xl shimmer-bg" />
    </div>
  );
}
