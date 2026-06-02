import { HeroSection } from '@/components/home/hero-section';
import { FeaturedProductsSection, AIServicesSection } from '@/components/home/featured-sections';
import { TrustBadgesSection } from '@/components/home/trust-badges';
import { TestimonialsSection } from '@/components/home/testimonials';
import { FAQSection } from '@/components/home/faq-section';
import { CTASection } from '@/components/home/cta-section';

/**
 * EN: Home page with all sections
 * BN: সব সেকশন সহ হোম পেজ
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadgesSection />
      <FeaturedProductsSection />
      <AIServicesSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
