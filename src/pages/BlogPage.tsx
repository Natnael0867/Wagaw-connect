import { useEffect, useState } from 'react';
import { Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import type { BlogPost } from '../lib/types';
import { supabase } from '../lib/supabase';
import { navigate } from '../lib/router';

export function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .then(({ data }) => {
        setPosts((data as unknown as BlogPost[]) || []);
        setLoading(false);
      });
  }, []);

  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-slate-50 dark:border-brand-800 dark:bg-brand-950/50">
        <div className="container-page py-12">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft size={16} />
            Back home
          </button>
          <h1 className="mt-4 font-display text-3xl font-bold text-brand-950 dark:text-white sm:text-4xl">
            Wagaw Connect Blog
          </h1>
          <p className="mt-2 text-slate-600 dark:text-brand-200">
            Insights, guides, and stories from the world of freelancing
          </p>
        </div>
      </div>

      <div className="container-page py-12">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl shimmer-bg" />
            ))}
          </div>
        ) : (
          <>
            {featured && (
              <button
                onClick={() => navigate(`/blog/${featured.slug}`)}
                className="card group mb-12 grid w-full overflow-hidden text-left md:grid-cols-2"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-brand-800 md:aspect-auto">
                  {featured.cover_url && (
                    <img
                      src={featured.cover_url}
                      alt={featured.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-col justify-center p-8">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar size={12} />
                    {new Date(featured.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    {featured.category && (
                      <>
                        <span>·</span>
                        <span className="font-medium text-brand-600">{featured.category}</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold text-brand-950 group-hover:text-brand-600 dark:text-white">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-brand-300">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                    Read article
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <button
                  key={post.id}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="card group flex flex-col overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-brand-800">
                    {post.cover_url && (
                      <img
                        src={post.cover_url}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Calendar size={12} />
                      {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {post.category && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-brand-600">{post.category}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-brand-950 group-hover:text-brand-600 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-brand-300">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 text-sm font-medium text-brand-600">
                      Read more →
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
