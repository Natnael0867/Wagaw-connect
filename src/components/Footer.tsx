import { Logo } from './Logo';
import { navigate } from '../lib/router';
import { Twitter, Linkedin, Facebook, Instagram, Github, Mail, MapPin } from 'lucide-react';

const footerSections = [
  {
    title: 'For Clients',
    links: [
      { label: 'How to Hire', path: '/how-it-works' },
      { label: 'Browse Talent', path: '/browse' },
      { label: 'Post a Job', path: '/jobs' },
      { label: 'Enterprise', path: '/contact' },
    ],
  },
  {
    title: 'For Freelancers',
    links: [
      { label: 'How to Find Work', path: '/how-it-works' },
      { label: 'Browse Jobs', path: '/jobs' },
      { label: 'Create Profile', path: '/signup' },
      { label: 'Community', path: '/blog' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', path: '/blog' },
      { label: 'Help Center', path: '/contact' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Privacy Policy', path: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/how-it-works' },
      { label: 'Careers', path: '/contact' },
      { label: 'Terms of Service', path: '/contact' },
      { label: 'Affiliate Program', path: '/contact' },
      { label: 'Admin Panel', path: '/admin/login' },
    ],
  },
];

const socials = [
  { icon: Twitter, label: 'Twitter' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Github, label: 'GitHub' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-brand-800 dark:bg-brand-950">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-brand-300">
              Connecting Talent with Opportunity. The trusted marketplace for
              clients and freelancers across Ethiopia, Africa, and the world.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-500 dark:text-brand-300">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-brand-500" />
                <span>hello@wagawconnect.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-brand-500" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <button
                  key={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 dark:border-brand-800 dark:text-brand-300 dark:hover:border-brand-700 dark:hover:bg-brand-900"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-brand-950 dark:text-white">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <button
                        onClick={() => navigate(link.path)}
                        className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:text-brand-300 dark:hover:text-brand-200"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-brand-800 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-brand-300">
            &copy; {new Date().getFullYear()} Wagaw Connect. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-brand-300">
            <span className="badge-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
