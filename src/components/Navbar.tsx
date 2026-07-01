import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Search, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../lib/theme';
import { navigate, useRoute } from '../lib/router';
import { useAuth } from '../lib/auth';

const navLinks = [
  { label: 'Find Talent', path: '/browse' },
  { label: 'Find Work', path: '/jobs' },
  { label: 'How it Works', path: '/how-it-works' },
  { label: 'Blog', path: '/blog' },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { user, signOut } = useAuth();
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [route]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-brand-800 dark:bg-brand-950/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-900 dark:text-brand-200 dark:hover:bg-brand-900 dark:hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/browse')}
            className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-500 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-brand-800 dark:text-brand-300 dark:hover:border-brand-700 sm:flex"
          >
            <Search size={16} />
            <span>Search talent...</span>
          </button>

          <button
            onClick={toggle}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-700 transition-colors hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-brand-900"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {user ? (
            <div className="relative hidden sm:block">
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 px-2 py-1.5 text-sm font-medium transition-colors hover:border-brand-300 dark:border-brand-800 dark:hover:border-brand-700"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
                  {user.email?.[0]?.toUpperCase()}
                </span>
                <ChevronDown size={14} className="text-slate-400" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card dark:border-brand-800 dark:bg-brand-900">
                  <div className="border-b border-slate-100 px-4 py-3 dark:border-brand-800">
                    <p className="truncate text-sm font-medium text-brand-950 dark:text-white">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="block w-full px-4 py-2.5 text-left text-sm text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-brand-800"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={async () => {
                      await signOut();
                      navigate('/');
                    }}
                    className="block w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => navigate('/login')}
                className="btn-ghost"
              >
                Sign in
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="btn-primary"
              >
                Join
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-brand-900 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-brand-800 dark:bg-brand-950 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-brand-900"
              >
                {link.label}
              </button>
            ))}
            <div className="my-2 h-px bg-slate-200 dark:bg-brand-800" />
            {user ? (
              <>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-brand-700 hover:bg-brand-50 dark:text-brand-200 dark:hover:bg-brand-900"
                >
                  Dashboard
                </button>
                <button
                  onClick={async () => {
                    await signOut();
                    navigate('/');
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <button onClick={() => navigate('/login')} className="btn-secondary w-full">
                  Sign in
                </button>
                <button onClick={() => navigate('/signup')} className="btn-primary w-full">
                  Join Wagaw Connect
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
