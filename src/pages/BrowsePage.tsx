import { useEffect, useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Category, FreelancerWithCategory, ServiceWithRelations } from '../lib/types';
import { supabase } from '../lib/supabase';
import { FreelancerCard } from '../components/FreelancerCard';
import { ServiceCard } from '../components/ServiceCard';
import { useRoute } from '../lib/router';

type Tab = 'freelancers' | 'services';
type SortOption = 'rating' | 'price-low' | 'price-high' | 'reviews';

export function BrowsePage() {
  const route = useRoute();
  const initialQuery = route.name === 'browse' ? route.query || '' : '';
  const initialCategory = route.name === 'browse' ? route.category || '' : '';

  const [tab, setTab] = useState<Tab>('freelancers');
  const [query, setQuery] = useState(initialQuery);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortOption>('rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [freelancers, setFreelancers] = useState<FreelancerWithCategory[]>([]);
  const [services, setServices] = useState<ServiceWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    supabase.from('categories').select('*').order('sort_order').then(({ data }) => {
      setCategories(data || []);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    if (tab === 'freelancers') {
      let q = supabase
        .from('freelancers')
        .select('*, category:categories(*)');

      if (selectedCategory) {
        q = q.eq('category_id', categories.find((c) => c.slug === selectedCategory)?.id || '');
      }
      if (query) {
        q = q.or(`full_name.ilike.%${query}%,headline.ilike.%${query}%,skills.cs.{${query}}`);
      }
      if (minRating > 0) q = q.gte('rating', minRating);
      if (verifiedOnly) q = q.eq('verified', true);

      switch (sort) {
        case 'rating': q = q.order('rating', { ascending: false }); break;
        case 'reviews': q = q.order('review_count', { ascending: false }); break;
      }

      q.limit(24).then(({ data }) => {
        setFreelancers((data as unknown as FreelancerWithCategory[]) || []);
        setLoading(false);
      });
    } else {
      let q = supabase
        .from('services')
        .select('*, freelancer:freelancers(*), category:categories(*)')
        .eq('status', 'active');

      if (selectedCategory) {
        q = q.eq('category_id', categories.find((c) => c.slug === selectedCategory)?.id || '');
      }
      if (query) {
        q = q.or(`title.ilike.%${query}%,tags.cs.{${query}}`);
      }
      if (minPrice) q = q.gte('price', parseFloat(minPrice));
      if (maxPrice) q = q.lte('price', parseFloat(maxPrice));
      if (minRating > 0) q = q.gte('rating', minRating);

      switch (sort) {
        case 'rating': q = q.order('rating', { ascending: false }); break;
        case 'price-low': q = q.order('price', { ascending: true }); break;
        case 'price-high': q = q.order('price', { ascending: false }); break;
        case 'reviews': q = q.order('review_count', { ascending: false }); break;
      }

      q.limit(24).then(({ data }) => {
        setServices((data as unknown as ServiceWithRelations[]) || []);
        setLoading(false);
      });
    }
  }, [tab, query, selectedCategory, minPrice, maxPrice, minRating, sort, verifiedOnly, categories]);

  const results = tab === 'freelancers' ? freelancers : services;

  const clearFilters = () => {
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setVerifiedOnly(false);
    setQuery('');
  };

  const hasFilters = useMemo(
    () => selectedCategory || minPrice || maxPrice || minRating > 0 || verifiedOnly || query,
    [selectedCategory, minPrice, maxPrice, minRating, verifiedOnly, query]
  );

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-slate-50 dark:border-brand-800 dark:bg-brand-950/50">
        <div className="container-page py-8">
          <h1 className="font-display text-3xl font-bold text-brand-950 dark:text-white">
            Browse Marketplace
          </h1>
          <p className="mt-2 text-slate-500 dark:text-brand-300">
            Discover top freelancers and services
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 dark:border-brand-700 dark:bg-brand-900">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, skill, or service..."
                className="w-full border-0 bg-transparent text-sm text-brand-950 placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
            </div>
            <button
              onClick={() => setShowFilters((s) => !s)}
              className="btn-secondary lg:hidden"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>

          <div className="mt-4 flex items-center gap-1 rounded-xl bg-white p-1 dark:bg-brand-900 w-fit">
            {(['freelancers', 'services'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  tab === t
                    ? 'bg-brand-600 text-white shadow-soft'
                    : 'text-slate-500 hover:text-brand-700 dark:text-brand-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="flex gap-8">
          <aside
            className={`${
              showFilters ? 'fixed inset-0 z-40 overflow-y-auto bg-white p-6 lg:static lg:bg-transparent lg:p-0 dark:bg-brand-950' : 'hidden'
            } w-full shrink-0 lg:block lg:w-64`}
          >
            <div className="flex items-center justify-between lg:hidden">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="p-2">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-brand-950 dark:text-white">
                  Category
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
              </div>

              {tab === 'services' && (
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-brand-950 dark:text-white">
                    Budget
                  </h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="Min"
                      className="input py-2 text-sm"
                    />
                    <span className="text-slate-400">—</span>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max"
                      className="input py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <h3 className="mb-3 text-sm font-semibold text-brand-950 dark:text-white">
                  Minimum Rating
                </h3>
                <div className="space-y-1.5">
                  {[0, 3, 4, 4.5].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                        minRating === r
                          ? 'bg-brand-50 font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200'
                          : 'text-slate-500 hover:bg-slate-50 dark:text-brand-300 dark:hover:bg-brand-900'
                      }`}
                    >
                      {r === 0 ? 'Any rating' : `${r}+ stars`}
                    </button>
                  ))}
                </div>
              </div>

              {tab === 'freelancers' && (
                <div>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                    />
                    <span className="text-sm text-slate-600 dark:text-brand-300">
                      Verified only
                    </span>
                  </label>
                </div>
              )}

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="btn-secondary w-full text-sm"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-brand-300">
                {loading ? 'Loading...' : `${results.length} results`}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-brand-950 dark:border-brand-700 dark:bg-brand-900 dark:text-white"
              >
                <option value="rating">Top rated</option>
                <option value="reviews">Most reviewed</option>
                {tab === 'services' && (
                  <>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </>
                )}
              </select>
            </div>

            {loading ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-64 rounded-2xl shimmer-bg" />
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="card flex flex-col items-center justify-center py-20 text-center">
                <Search size={48} className="text-slate-300 dark:text-brand-700" />
                <h3 className="mt-4 text-lg font-semibold text-brand-950 dark:text-white">
                  No results found
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
                  Try adjusting your search or filters
                </p>
                {hasFilters && (
                  <button onClick={clearFilters} className="btn-secondary mt-4">
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {tab === 'freelancers'
                  ? freelancers.map((f) => <FreelancerCard key={f.id} freelancer={f} />)
                  : services.map((s) => <ServiceCard key={s.id} service={s} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
