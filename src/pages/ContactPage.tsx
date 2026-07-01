import { useState } from 'react';
import { Mail, MapPin, Phone, MessageSquare, Send } from 'lucide-react';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in">
      <div className="border-b border-slate-200 bg-gradient-to-br from-brand-50 to-emerald-50 dark:border-brand-800 dark:from-brand-950 dark:to-brand-900">
        <div className="container-page py-16 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-brand-950 dark:text-white">
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 dark:text-brand-200">
            Have a question? We are here to help. Reach out and our team will get back to you within 24 hours.
          </p>
        </div>
      </div>

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-brand-950 dark:text-white">Contact Information</h2>
            <p className="mt-2 text-slate-500 dark:text-brand-300">
              Reach us through any of these channels.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'hello@wagawconnect.com' },
                { icon: Phone, label: 'Phone', value: '+251 11 234 5678' },
                { icon: MapPin, label: 'Office', value: 'Bole Road, Addis Ababa, Ethiopia' },
                { icon: MessageSquare, label: 'Live Chat', value: 'Available 24/7' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 dark:border-brand-800">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-800 dark:text-brand-300">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="font-semibold text-brand-950 dark:text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
              <h3 className="font-semibold">Support Center</h3>
              <p className="mt-1 text-sm text-brand-100">
                Browse our help articles and FAQs for quick answers to common questions.
              </p>
              <button className="mt-4 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/20">
                Visit Help Center
              </button>
            </div>
          </div>

          <div className="card p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40">
                  <Send size={28} />
                </div>
                <h2 className="mt-4 text-xl font-bold text-brand-950 dark:text-white">
                  Message sent!
                </h2>
                <p className="mt-2 text-slate-500 dark:text-brand-300">
                  Thank you for reaching out. We will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="btn-secondary mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-2xl font-bold text-brand-950 dark:text-white">Send a Message</h2>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Subject</label>
                  <input
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-brand-950 dark:text-white">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  <Send size={16} />
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
