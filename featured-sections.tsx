'use client';

/**
 * EN: Featured products section for home page
 * BN: হোম পেজের জন্য ফিচার্ড প্রোডাক্ট সেকশন
 */

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useI18n } from '@/contexts/i18n-context';
import { ProductGrid } from '@/components/product-card';
import { digitalProducts, aiServices } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export function FeaturedProductsSection() {
  const { t } = useI18n();

  // EN: Get featured products (popular ones) / BN: ফিচার্ড প্রোডাক্ট নিন (জনপ্রিয় গুলো)
  const featuredProducts = [
    ...digitalProducts.filter(p => p.popular),
    ...aiServices.filter(p => p.popular),
  ].slice(0, 4);

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* EN: Section header / BN: সেকশন হেডার */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              {t.sections.featuredProducts}
            </h2>
            <p className="mt-2 text-muted-foreground max-w-lg">
              {t.hero.subtitle}
            </p>
          </div>
          <Link href="/digital-products">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.common.viewAll}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </Link>
        </motion.div>

        {/* EN: Products grid / BN: প্রোডাক্ট গ্রিড */}
        <ProductGrid products={featuredProducts} columns={4} />
      </div>
    </section>
  );
}

/**
 * EN: AI Services section for home page
 * BN: হোম পেজের জন্য AI সার্ভিস সেকশন
 */
export function AIServicesSection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* EN: Background gradient / BN: ব্যাকগ্রাউন্ড গ্রেডিয়েন্ট */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* EN: Section header / BN: সেকশন হেডার */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-400/10 rounded-full">
            {locale === 'en' ? 'Phase 1 - Live Now' : 'ফেজ ১ - এখন সক্রিয়'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.sections.aiServices}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            {locale === 'en' 
              ? 'Transform your business with cutting-edge AI solutions tailored for your needs.'
              : 'আপনার প্রয়োজনে উপযোগী অত্যাধুনিক AI সমাধান দিয়ে আপনার ব্যবসা রূপান্তর করুন।'}
          </p>
        </motion.div>

        {/* EN: Services grid / BN: সার্ভিস গ্রিড */}
        <ProductGrid products={aiServices.slice(0, 4)} columns={4} />

        {/* EN: View all button / BN: সব দেখুন বাটন */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link href="/ai-services">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-foreground glass rounded-xl hover:bg-white/10 transition-all"
            >
              {t.common.viewAll} {t.sections.aiServices}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
