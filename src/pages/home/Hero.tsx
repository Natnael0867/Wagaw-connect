import { useState } from 'react';
import { Search, ArrowRight, Sparkles, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { navigate } from '../../lib/router';

const popularSearches = ['Web Development', 'UI/UX Design', 'Logo Design', 'SEO', 'Mobile Apps'];

export function Hero() {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/browse${query ? `?q=${encodeURIComponent(query)}` : ''}`);
  };

  return (
    <section className="relative overflow-hidden gradient-mesh">
      <div className="container-page relative py-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/60 px-4 py-1.5 text-sm font-medium text-brand-700 backdrop-blur dark:border-brand-700 dark:bg-brand-900/60 dark:text-brand-200">
            <Sparkles size={14} className="text-gold-500" />
            <span>AI-powered talent matching</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-950 text-balance sm:text-5xl lg:text-6xl dark:text-white">
            Connecting Talent with{' '}
            <span className="gradient-text">Opportunity</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 text-balance dark:text-brand-200">
            The trusted marketplace where clients find skilled freelancers and
            freelancers find meaningful work — across Ethiopia, Africa, and the world.
          </p>

          <form onSubmit={handleSearch} className="mx-auto mt-8 max-w-2xl">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-card dark:border-brand-700 dark:bg-brand-900">
              <div className="flex flex-1 items-center gap-2 pl-3">
                <Search size={20} className="text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for services or freelancers..."
                  className="w-full border-0 bg-transparent py-2.5 text-sm text-brand-950 placeholder:text-slate-400 focus:outline-none focus:ring-0 dark:text-white"
                />
              </div>
              <button type="submit" className="btn-primary shrink-0">
                Search
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-500 dark:text-brand-300">
            <span>Popular:</span>
            {popularSearches.map((s) => (
              <button
                key={s}
                onClick={() => navigate(`/browse?q=${encodeURIComponent(s)}`)}
                className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-brand-700 dark:hover:border-brand-600 dark:hover:bg-brand-900"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Users, label: 'Active freelancers', value: '12,000+' },
            { icon: TrendingUp, label: 'Projects completed', value: '45,000+' },
            { icon: ShieldCheck, label: 'Escrow protected', value: '100%' },
            { icon: Sparkles, label: 'Avg. rating', value: '4.9/5' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card flex flex-col items-center gap-1 p-5 text-center"
            >
              <stat.icon size={24} className="text-brand-600 dark:text-brand-400" />
              <p className="font-display text-2xl font-bold text-brand-950 dark:text-white">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-brand-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
