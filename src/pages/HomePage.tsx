import { Hero } from './home/Hero';
import { CategoriesSection } from './home/CategoriesSection';
import { FeaturedSection } from './home/FeaturedSection';
import { HowItWorksSection } from './home/HowItWorksSection';
import { TestimonialsSection } from './home/TestimonialsSection';
import { FAQSection } from './home/FAQSection';
import { BlogSection } from './home/BlogSection';
import { CTASection } from './home/CTASection';

export function HomePage() {
  return (
    <div className="animate-fade-in">
      <Hero />
      <CategoriesSection />
      <FeaturedSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTASection />
    </div>
  );
}
