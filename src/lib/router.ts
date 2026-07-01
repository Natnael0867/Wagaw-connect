import { useEffect, useState, useCallback } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'browse'; query?: string; category?: string }
  | { name: 'freelancer'; id: string }
  | { name: 'service'; id: string }
  | { name: 'jobs' }
  | { name: 'job'; id: string }
  | { name: 'login' }
  | { name: 'signup' }
  | { name: 'dashboard' }
  | { name: 'blog' }
  | { name: 'blog-post'; slug: string }
  | { name: 'how-it-works' }
  | { name: 'contact' }
  | { name: 'admin-login' }
  | { name: 'admin'; section?: AdminSection };

export type AdminSection =
  | 'overview'
  | 'users'
  | 'verification'
  | 'jobs'
  | 'payments'
  | 'withdrawals'
  | 'tickets'
  | 'settings'
  | 'audit';

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const [path, queryString] = hash.split('?');
  const segments = path.split('/').filter(Boolean);
  const params = new URLSearchParams(queryString || '');

  if (segments.length === 0) return { name: 'home' };

  switch (segments[0]) {
    case 'browse':
      return {
        name: 'browse',
        query: params.get('q') || undefined,
        category: params.get('category') || undefined,
      };
    case 'freelancer':
      return { name: 'freelancer', id: segments[1] || '' };
    case 'service':
      return { name: 'service', id: segments[1] || '' };
    case 'jobs':
      return { name: 'jobs' };
    case 'job':
      return { name: 'job', id: segments[1] || '' };
    case 'login':
      return { name: 'login' };
    case 'signup':
      return { name: 'signup' };
    case 'dashboard':
      return { name: 'dashboard' };
    case 'blog':
      return segments[1]
        ? { name: 'blog-post', slug: segments[1] }
        : { name: 'blog' };
    case 'how-it-works':
      return { name: 'how-it-works' };
    case 'contact':
      return { name: 'contact' };
    case 'admin':
      if (segments[1] === 'login') return { name: 'admin-login' };
      return { name: 'admin', section: (segments[1] as AdminSection) || 'overview' };
    default:
      return { name: 'home' };
  }
}

export function navigate(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const handler = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return route;
}

export function useNavigate() {
  return useCallback((path: string) => navigate(path), []);
}
