import { useEffect, useState } from 'react';
import { Search, Clock, DollarSign, Users, ArrowRight, Briefcase } from 'lucide-react';
import type { JobWithCategory, Category } from '../lib/types';
import { supabase } from '../lib/supabase';
import { navigate } from '../lib/router';

export function JobsPage() {
  const [jobs, setJobs] = useState<JobWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    supabase.from('categories').select('*').order('sort_order').then(({ data }) => {
      setCategories(data || []);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    let q = supabase
      .from('jobs')
      .select('*, category:categories(*)')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (query) {
      q = q.or(`title.ilike.%${query}%,description.ilike.%${query}%,skills.cs.{${query}}`);
    }
    if (selectedCategory) {
      q = q.eq('category_id', categories.find((c) => c.slug === selectedCategory)?.id || '');
    }

    q.limit(30).then(({ data }) => {
      setJobs((data as unknown as JobWithCategory[]) || []);
      setLoading(false);
    });
  }, [query, selectedCategory, categories]);

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-gradient-to-br from-brand-50 to-emerald-50 dark:border-brand-800 dark:from-brand-950 dark:to-brand-900">
        <div className="container-page py-12">
          <h1 className="font-display text-3xl font-bold text-brand-950 dark:text-white sm:text-4xl">
            Find Your Next Project
          </h1>
          <p className="mt-2 text-slate-600 dark:text-brand-200">
            Browse open jobs from clients around the world
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 dark:border-brand-700 dark:bg-brand-900">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs by title, skill, or keyword..."
              className="w-full border-0 bg-transparent text-sm text-brand-950 placeholder:text-slate-400 focus:outline-none dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="flex gap-8">
          <aside className="hidden w-64 shrink-0 lg:block">
            <h3 className="mb-3 text-sm font-semibold text-brand-950 dark:text-white">
              Categories
            </h3>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory('')}
                className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                  !selectedCategory
                    ? 'bg-brand-50 font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200'
                    : 'text-slate-500 hover:bg-slate-50 dark:text-brand-300 dark:hover:bg-brand-900'
                }`}
              >
                All categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-brand-50 font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200'
                      : 'text-slate-500 hover:bg-slate-50 dark:text-brand-300 dark:hover:bg-brand-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-brand-300">
                {loading ? 'Loading...' : `${jobs.length} jobs found`}
              </p>
            </div>

            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-32 rounded-2xl shimmer-bg" />
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="card flex flex-col items-center justify-center py-20 text-center">
                <Briefcase size={48} className="text-slate-300 dark:text-brand-700" />
                <h3 className="mt-4 text-lg font-semibold text-brand-950 dark:text-white">
                  No jobs found
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
                  Try adjusting your search
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <button
                    key={job.id}
                    onClick={() => navigate(`/job/${job.id}`)}
                    className="card group block w-full p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          {job.category && (
                            <span className="badge-brand">{job.category.name}</span>
                          )}
                          <span className="text-xs text-slate-400">
                            {new Date(job.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-brand-950 group-hover:text-brand-600 dark:text-white">
                          {job.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-brand-300">
                          {job.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-brand-300">
                          <div className="flex items-center gap-1.5">
                            <DollarSign size={14} />
                            {job.budget_type === 'hourly'
                              ? `$${job.budget?.toFixed(0)}/hr`
                              : `$${job.budget?.toFixed(0)} fixed`}
                          </div>
                          {job.duration && (
                            <div className="flex items-center gap-1.5">
                              <Clock size={14} />
                              {job.duration}
                            </div>
                          )}
                          <div className="flex items-center gap-1.5">
                            <Users size={14} />
                            {job.proposals_count} proposals
                          </div>
                          {job.experience_level && (
                            <span className="text-xs font-medium text-slate-400">
                              {job.experience_level}
                            </span>
                          )}
                        </div>
                        {job.skills.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {job.skills.slice(0, 5).map((skill) => (
                              <span
                                key={skill}
                                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-brand-800 dark:text-brand-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <ArrowRight
                        size={20}
                        className="mt-1 shrink-0 text-slate-300 transition-colors group-hover:text-brand-600"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
