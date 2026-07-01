import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { navigate } from '../../lib/router';

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-16 text-center shadow-glow sm:px-16">
          <div className="absolute inset-0 gradient-mesh opacity-30" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Ready to start your next project?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
              Join thousands of clients and freelancers building the future of work
              on Wagaw Connect.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => navigate('/signup')}
                className="btn-gold w-full sm:w-auto"
              >
                Get started — it's free
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/how-it-works')}
                className="btn w-full border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 sm:w-auto"
              >
                Learn how it works
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-brand-100">
              {['No credit card required', 'Escrow-protected', 'Cancel anytime'].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-emerald-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
