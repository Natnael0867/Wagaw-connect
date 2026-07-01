import { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, ArrowRight } from 'lucide-react';
import type { BlogPost } from '../lib/types';
import { supabase } from '../lib/supabase';
import { navigate } from '../lib/router';

export function BlogPostPage({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()
      .then(({ data }) => {
        setPost((data as unknown as BlogPost) || null);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="container-page py-20">
        <div className="h-96 rounded-2xl shimmer-bg" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-950 dark:text-white">Article not found</h1>
        <button onClick={() => navigate('/blog')} className="btn-primary mt-4">
          Back to blog
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="container-page py-8">
        <button
          onClick={() => navigate('/blog')}
          className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft size={16} />
          Back to blog
        </button>
      </div>

      <article className="container-page pb-16">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Calendar size={14} />
            {new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            {post.category && (
              <>
                <span>·</span>
                <span className="font-medium text-brand-600">{post.category}</span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-950 text-balance sm:text-4xl dark:text-white">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-slate-600 dark:text-brand-200">{post.excerpt}</p>

          <div className="mt-6 flex items-center gap-3 border-y border-slate-100 py-4 dark:border-brand-800">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
              {post.author[0]}
            </div>
            <div>
              <p className="font-semibold text-brand-950 dark:text-white">{post.author}</p>
              <p className="text-sm text-slate-400">Wagaw Connect</p>
            </div>
          </div>
        </div>

        {post.cover_url && (
          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl">
            <img src={post.cover_url} alt={post.title} className="aspect-[16/9] w-full object-cover" />
          </div>
        )}

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="prose prose-slate max-w-none dark:prose-invert">
            <p className="text-base leading-relaxed text-slate-700 dark:text-brand-200">
              {post.content || post.excerpt}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-brand-200">
              At Wagaw Connect, we believe that connecting talent with opportunity
              is more than just a tagline — it is our mission. We are building a
              platform that empowers freelancers across Ethiopia, Africa, and the
              world to find meaningful work, while giving clients access to a global
              pool of skilled professionals.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-brand-200">
              Our escrow-protected payment system, AI-powered matching, and
              commitment to security make us the trusted choice for thousands of
              users. Whether you are a client looking to hire or a freelancer
              looking for your next project, Wagaw Connect is here to help you
              succeed.
            </p>
          </div>

          {post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 dark:bg-brand-800 dark:text-brand-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-center">
            <h2 className="font-display text-2xl font-bold text-white">
              Ready to start your journey?
            </h2>
            <p className="mt-2 text-brand-100">
              Join Wagaw Connect today and connect with talent and opportunities.
            </p>
            <button
              onClick={() => navigate('/signup')}
              className="btn-gold mt-6"
            >
              Get started
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
