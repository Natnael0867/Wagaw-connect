import { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import type { Category } from '../../lib/types';
import { supabase } from '../../lib/supabase';
import { navigate } from '../../lib/router';

export function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('categories')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        setCategories(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Explore Categories</h2>
          <p className="section-subtitle">
            Find the right talent across 23 professional categories
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {loading
            ? Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-28 rounded-2xl shimmer-bg" />
              ))
            : categories.slice(0, 12).map((cat) => {
                const Icon = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[cat.icon] || Icons.Grid3x3;
                return (
                  <button
                    key={cat.id}
                    onClick={() => navigate(`/browse?category=${cat.slug}`)}
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card dark:border-brand-800 dark:bg-brand-900 dark:hover:border-brand-600"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-800 dark:text-brand-300">
                      <Icon size={22} />
                    </div>
                    <span className="text-sm font-medium text-brand-950 dark:text-white">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => navigate('/browse')} className="btn-secondary">
            View all categories
          </button>
        </div>
      </div>
    </section>
  );
}
