import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How does Wagaw Connect protect my payments?',
    a: 'Every project on Wagaw Connect is protected by our escrow system. Clients fund the project upfront, and funds are only released to the freelancer when agreed milestones are completed and approved. This protects both parties throughout the engagement.',
  },
  {
    q: 'What commission does Wagaw Connect charge?',
    a: 'Freelancers pay a 10% commission on completed projects, and clients pay a 5% service fee. The commission is automatically calculated and deducted — no hidden fees. This helps us maintain the platform, provide support, and ensure security.',
  },
  {
    q: 'Which payment methods are supported?',
    a: 'We support Stripe, PayPal, Chapa, Telebirr, and bank transfer. This makes it easy for clients and freelancers across Ethiopia, Africa, and globally to transact seamlessly.',
  },
  {
    q: 'How do I find the right freelancer for my project?',
    a: 'Use our search and filter tools to browse by category, skills, budget, and rating. Our AI-powered recommendation engine also suggests freelancers based on your project requirements. You can review profiles, portfolios, and reviews before making contact.',
  },
  {
    q: 'Can I hire freelancers for ongoing work?',
    a: 'Yes. Many clients hire freelancers for hourly or ongoing contracts. You can set up milestones, track time, and manage long-term projects directly through the platform.',
  },
  {
    q: 'What if I am not satisfied with the work?',
    a: 'If you are not satisfied, you can request revisions based on the agreed scope. If issues cannot be resolved, our support team mediates disputes and the escrow system ensures fair resolution for both parties.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about working with Wagaw Connect
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="card overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-semibold text-brand-950 dark:text-white">
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-slate-400 transition-transform ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-brand-300">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
