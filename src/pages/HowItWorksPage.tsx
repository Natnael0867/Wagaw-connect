import {
  Search, FileText, ShieldCheck, CreditCard, Users, Briefcase,
  Star, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { navigate } from '../lib/router';

const clientSteps = [
  { icon: Search, title: 'Post a job or browse talent', desc: 'Tell us what you need or search our marketplace of 12,000+ verified freelancers.' },
  { icon: FileText, title: 'Review proposals', desc: 'Receive tailored proposals from interested freelancers and compare profiles, portfolios, and rates.' },
  { icon: ShieldCheck, title: 'Hire with escrow protection', desc: 'Fund your project securely. Funds are only released when you approve the delivered work.' },
  { icon: CreditCard, title: 'Pay and review', desc: 'Complete payment through your preferred method and leave a review to help the community.' },
];

const freelancerSteps = [
  { icon: Users, title: 'Create your profile', desc: 'Showcase your skills, portfolio, and experience. Get verified to stand out.' },
  { icon: Search, title: 'Find projects', desc: 'Browse jobs that match your skills or get AI-powered recommendations.' },
  { icon: FileText, title: 'Send proposals', desc: 'Submit compelling proposals with competitive bids and cover letters.' },
  { icon: CreditCard, title: 'Deliver and get paid', desc: 'Complete milestones, deliver work, and withdraw earnings via your preferred method.' },
];

const features = [
  { icon: ShieldCheck, title: 'Escrow Protection', desc: 'Every project is protected. Funds are held securely until work is delivered and approved.' },
  { icon: Star, title: 'Verified Talent', desc: 'All top-rated freelancers are identity-verified with proven track records.' },
  { icon: CreditCard, title: 'Multiple Payment Options', desc: 'Stripe, PayPal, Chapa, Telebirr, and bank transfer — choose what works for you.' },
  { icon: Users, title: 'Global Community', desc: 'Connect with clients and freelancers across Ethiopia, Africa, and the world.' },
];

export function HowItWorksPage() {
  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-gradient-to-br from-brand-50 to-emerald-50 dark:border-brand-800 dark:from-brand-950 dark:to-brand-900">
        <div className="container-page py-16 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-950 dark:text-white">
            How Wagaw Connect Works
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-brand-200">
            Whether you are hiring talent or looking for work, we make the process
            simple, secure, and rewarding.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Briefcase size={24} />
                </div>
                <h2 className="font-display text-2xl font-bold text-brand-950 dark:text-white">
                  For Clients
                </h2>
              </div>
              <div className="mt-8 space-y-6">
                {clientSteps.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700 dark:bg-brand-800 dark:text-brand-200">
                        {i + 1}
                      </div>
                      {i < clientSteps.length - 1 && (
                        <div className="mt-2 h-full w-px flex-1 bg-slate-200 dark:bg-brand-800" />
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-semibold text-brand-950 dark:text-white">{step.title}</h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/signup')} className="btn-primary mt-4">
                Start hiring
                <ArrowRight size={16} />
              </button>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Users size={24} />
                </div>
                <h2 className="font-display text-2xl font-bold text-brand-950 dark:text-white">
                  For Freelancers
                </h2>
              </div>
              <div className="mt-8 space-y-6">
                {freelancerSteps.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                        {i + 1}
                      </div>
                      {i < freelancerSteps.length - 1 && (
                        <div className="mt-2 h-full w-px flex-1 bg-slate-200 dark:bg-brand-800" />
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-semibold text-brand-950 dark:text-white">{step.title}</h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/signup')} className="btn-primary mt-4">
                Start earning
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-950/50">
        <div className="container-page">
          <h2 className="text-center section-title">Why Choose Wagaw Connect</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 text-white">
                  <f.icon size={24} />
                </div>
                <h3 className="mt-4 font-semibold text-brand-950 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-brand-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="card p-8">
            <h2 className="text-center text-2xl font-bold text-brand-950 dark:text-white">
              Commission & Fees
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-500 dark:text-brand-300">
              Transparent pricing with no hidden fees. Commission is automatically calculated.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-6 dark:border-brand-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                  <h3 className="font-semibold text-brand-950 dark:text-white">For Freelancers</h3>
                </div>
                <p className="mt-4 font-display text-4xl font-bold text-brand-950 dark:text-white">10%</p>
                <p className="text-sm text-slate-500 dark:text-brand-300">commission on completed projects</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6 dark:border-brand-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                  <h3 className="font-semibold text-brand-950 dark:text-white">For Clients</h3>
                </div>
                <p className="mt-4 font-display text-4xl font-bold text-brand-950 dark:text-white">5%</p>
                <p className="text-sm text-slate-500 dark:text-brand-300">service fee on project budget</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
