import { useEffect } from 'react';
import {
  DollarSign, Briefcase, Eye, Star,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../lib/auth';
import { navigate } from '../lib/router';
import { Avatar } from '../components/Avatar';

export function DashboardPage() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading]);

  if (!user) return null;

  const stats = [
    { label: 'Total earnings', value: '$12,450', change: '+12.5%', up: true, icon: DollarSign, color: 'emerald' },
    { label: 'Active projects', value: '7', change: '+2', up: true, icon: Briefcase, color: 'brand' },
    { label: 'Profile views', value: '1,234', change: '+18.2%', up: true, icon: Eye, color: 'gold' },
    { label: 'Avg. rating', value: '4.92', change: '+0.05', up: true, icon: Star, color: 'emerald' },
  ];

  const projects = [
    { title: 'E-commerce Platform Redesign', client: 'ShopRight', budget: '$2,500', status: 'in-progress', deadline: '5 days' },
    { title: 'Mobile App API Integration', client: 'DeliveryHub', budget: '$1,800', status: 'in-progress', deadline: '12 days' },
    { title: 'Landing Page Development', client: 'GreenLeaf Co.', budget: '$600', status: 'completed', deadline: 'Delivered' },
    { title: 'Dashboard Analytics Feature', client: 'TechStart Inc.', budget: '$3,200', status: 'review', deadline: '3 days' },
  ];

  const statusColors: Record<string, string> = {
    'in-progress': 'badge-brand',
    'completed': 'badge-emerald',
    'review': 'badge-gold',
  };

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-slate-50 dark:border-brand-800 dark:bg-brand-950/50">
        <div className="container-page py-8">
          <div className="flex items-center gap-4">
            <Avatar name={user.email || 'User'} size={56} />
            <div>
              <h1 className="font-display text-2xl font-bold text-brand-950 dark:text-white">
                Welcome back
              </h1>
              <p className="text-sm text-slate-500 dark:text-brand-300">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-5">
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-${stat.color}-50 text-${stat.color}-600 dark:bg-${stat.color}-900/40`}>
                  <stat.icon size={20} />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                  {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-bold text-brand-950 dark:text-white">
                {stat.value}
              </p>
              <p className="text-sm text-slate-500 dark:text-brand-300">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                  Active Projects
                </h2>
                <button className="text-sm font-medium text-brand-600 hover:text-brand-700">
                  View all
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {projects.map((project, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition-colors hover:bg-slate-50 dark:border-brand-800 dark:hover:bg-brand-900"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium text-brand-950 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-brand-300">
                        {project.client}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-brand-950 dark:text-white">
                          {project.budget}
                        </p>
                        <p className="flex items-center gap-1 text-xs text-slate-400">
                          {project.status === 'completed' ? (
                            <CheckCircle2 size={12} className="text-emerald-500" />
                          ) : (
                            <Clock size={12} />
                          )}
                          {project.deadline}
                        </p>
                      </div>
                      <span className={statusColors[project.status]}>
                        {project.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card mt-6 p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                Earnings Overview
              </h2>
              <div className="mt-6 flex items-end justify-between gap-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => {
                  const heights = [40, 55, 45, 70, 60, 85];
                  return (
                    <div key={month} className="flex flex-1 flex-col items-center gap-2">
                      <div className="flex w-full items-end justify-center" style={{ height: '120px' }}>
                        <div
                          className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all hover:from-brand-700 hover:to-brand-500"
                          style={{ height: `${heights[i]}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400">{month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                Profile Completion
              </h2>
              <div className="mt-4 flex items-center justify-center">
                <div className="relative h-32 w-32">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-brand-800" />
                    <circle
                      cx="50" cy="50" r="42" fill="none"
                      stroke="currentColor" strokeWidth="8" strokeLinecap="round"
                      className="text-brand-600 transition-all"
                      strokeDasharray={`${2 * Math.PI * 42 * 0.75} ${2 * Math.PI * 42}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold text-brand-950 dark:text-white">75%</span>
                    <span className="text-xs text-slate-400">complete</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Add profile photo', done: true },
                  { label: 'Verify email', done: true },
                  { label: 'Add skills', done: true },
                  { label: 'Add portfolio', done: false },
                  { label: 'Link payment method', done: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm">
                    <CheckCircle2
                      size={16}
                      className={item.done ? 'text-emerald-500' : 'text-slate-300 dark:text-brand-700'}
                    />
                    <span className={item.done ? 'text-slate-500 line-through dark:text-brand-400' : 'text-brand-950 dark:text-white'}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                Recent Activity
              </h2>
              <div className="mt-4 space-y-3">
                {[
                  { text: 'New proposal received', time: '2h ago', icon: Briefcase },
                  { text: 'Payment of $600 received', time: '5h ago', icon: DollarSign },
                  { text: 'New 5-star review', time: '1d ago', icon: Star },
                  { text: 'Profile viewed 23 times', time: '2d ago', icon: Eye },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300">
                      <activity.icon size={14} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-brand-950 dark:text-white">{activity.text}</p>
                      <p className="text-xs text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
