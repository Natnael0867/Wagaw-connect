import { Search, FileText, ShieldCheck, CreditCard } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover Talent',
    description: 'Browse verified freelancer profiles, portfolios, and reviews to find the perfect match for your project.',
  },
  {
    icon: FileText,
    title: 'Post or Apply',
    description: 'Clients post jobs and receive proposals. Freelancers apply with tailored cover letters and competitive bids.',
  },
  {
    icon: ShieldCheck,
    title: 'Work Securely',
    description: 'Collaborate with confidence using our escrow system. Funds are held safely until milestones are delivered.',
  },
  {
    icon: CreditCard,
    title: 'Get Paid',
    description: 'Receive payments via Stripe, PayPal, Chapa, Telebirr, or bank transfer. Withdraw earnings anytime.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">How Wagaw Connect Works</h2>
          <p className="section-subtitle">
            From finding talent to getting paid — a simple, secure process
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="card h-full p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 text-white shadow-soft">
                  <step.icon size={26} />
                </div>
                <div className="absolute right-6 top-6 font-display text-5xl font-bold text-slate-100 dark:text-brand-800">
                  {i + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-brand-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-brand-300">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 hidden h-px w-6 bg-slate-200 dark:bg-brand-700 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
