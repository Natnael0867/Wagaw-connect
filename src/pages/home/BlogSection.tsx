import { useEffect, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import type { BlogPost } from '../../lib/types';
import { supabase } from '../../lib/supabase';
import { navigate } from '../../lib/router';

export function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .limit(3)
      .then(({ data }) => {
        setPosts((data as unknown as BlogPost[]) || []);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-slate-50 py-20 dark:bg-brand-950/50">
      <div className="container-page">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">From Our Blog</h2>
            <p className="section-subtitle">Insights, guides, and stories from the Wagaw community</p>
          </div>
          <button
            onClick={() => navigate('/blog')}
            className="hidden items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
          >
            Read all
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-80 rounded-2xl shimmer-bg" />
              ))
            : posts.map((post) => (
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
                    <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-brand-400">
                      <Calendar size={12} />
                      <span>
                        {new Date(post.published_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      {post.category && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-brand-600 dark:text-brand-400">
                            {post.category}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-brand-950 group-hover:text-brand-600 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-brand-300">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 text-sm font-medium text-brand-600 dark:text-brand-400">
                      Read more →
                    </div>
                  </div>
                </button>
              ))}
        </div>
      </div>
    </section>
  );
}
