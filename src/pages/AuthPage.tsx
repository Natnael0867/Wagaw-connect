import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Briefcase, User } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { navigate } from '../lib/router';
import { Logo } from '../components/Logo';

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'client' | 'freelancer'>('client');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password);

    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 lg:block">
        <div className="absolute inset-0 gradient-mesh opacity-40" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo className="[&_span]:text-white [&_.text-emerald-600]:text-emerald-300" />
          <div>
            <h2 className="font-display text-4xl font-bold text-white text-balance">
              Connecting Talent with Opportunity
            </h2>
            <p className="mt-4 max-w-md text-lg text-brand-100">
              Join thousands of clients and freelancers building the future of work
              across Ethiopia, Africa, and the world.
            </p>
            <div className="mt-8 flex gap-6">
              <div>
                <p className="font-display text-3xl font-bold text-white">12K+</p>
                <p className="text-sm text-brand-200">Freelancers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white">45K+</p>
                <p className="text-sm text-brand-200">Projects</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white">4.9★</p>
                <p className="text-sm text-brand-200">Avg. rating</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-brand-200">
            "Wagaw Connect helped us find an incredible developer in 48 hours."
            <br />— Abigail Chen, CEO of TechStart Inc.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="lg:hidden">
            <Logo />
          </div>

          <h1 className="mt-8 font-display text-3xl font-bold text-brand-950 dark:text-white">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mt-2 text-slate-500 dark:text-brand-300">
            {mode === 'login'
              ? 'Sign in to your Wagaw Connect account'
              : 'Join Wagaw Connect and start your journey'}
          </p>

          {mode === 'signup' && (
            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-brand-950 dark:text-white">
                I want to
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('client')}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                    role === 'client'
                      ? 'border-brand-600 bg-brand-50 dark:bg-brand-900'
                      : 'border-slate-200 hover:border-brand-300 dark:border-brand-800'
                  }`}
                >
                  <Briefcase size={24} className={role === 'client' ? 'text-brand-600' : 'text-slate-400'} />
                  <span className="text-sm font-medium text-brand-950 dark:text-white">Hire talent</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('freelancer')}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                    role === 'freelancer'
                      ? 'border-brand-600 bg-brand-50 dark:bg-brand-900'
                      : 'border-slate-200 hover:border-brand-300 dark:border-brand-800'
                  }`}
                >
                  <User size={24} className={role === 'freelancer' ? 'text-brand-600' : 'text-slate-400'} />
                  <span className="text-sm font-medium text-brand-950 dark:text-white">Find work</span>
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input pl-10"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200 dark:bg-brand-800" />
            <span className="text-xs text-slate-400">or continue with</span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-brand-800" />
          </div>

          <button
            onClick={() => setError('Google sign-in requires configuration. Use email/password for now.')}
            className="btn-secondary w-full"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-brand-300">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => navigate(mode === 'login' ? '/signup' : '/login')}
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
