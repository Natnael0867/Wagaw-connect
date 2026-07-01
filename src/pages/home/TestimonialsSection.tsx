import { Quote } from 'lucide-react';
import { Avatar } from '../../components/Avatar';

const testimonials = [
  {
    name: 'Abigail Chen',
    role: 'CEO, TechStart Inc.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: 'Wagaw Connect helped us find an incredible developer in 48 hours. The escrow system gave us peace of mind, and the quality of work exceeded our expectations.',
    rating: 5,
  },
  {
    name: 'Yonas Haile',
    role: 'Founder, Habesha Coffee',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: 'As a small business in Addis Ababa, finding affordable, world-class design talent seemed impossible. Wagaw Connect made it happen. Our brand looks amazing now.',
    rating: 5,
  },
  {
    name: 'Grace Wanjiru',
    role: 'Freelance Designer',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: 'I have been freelancing on Wagaw Connect for a year now. The platform is fair, payments are always on time, and I have built a steady stream of clients from across Africa.',
    rating: 5,
  },
  {
    name: 'Mohammed Ali',
    role: 'CTO, DeliveryHub',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: 'We hired a Flutter developer through Wagaw Connect to build our food delivery app. The talent pool is deep, and the platform makes managing the project effortless.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-slate-50 py-20 dark:bg-brand-950/50">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Loved by Clients & Freelancers</h2>
          <p className="section-subtitle">
            Join thousands who trust Wagaw Connect for their projects
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6">
              <Quote size={32} className="text-brand-200 dark:text-brand-700" />
              <p className="mt-4 text-base leading-relaxed text-brand-800 dark:text-brand-100">
                "{t.text}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar src={t.avatar} name={t.name} size={44} />
                <div>
                  <p className="font-semibold text-brand-950 dark:text-white">{t.name}</p>
                  <p className="text-sm text-slate-500 dark:text-brand-300">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
