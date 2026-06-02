'use client';

/**
 * EN: CTA section with conversion-focused design
 * BN: কনভার্সন-ফোকাসড ডিজাইন সহ CTA সেকশন
 */

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useI18n } from '@/contexts/i18n-context';
import { ArrowRight, Zap } from 'lucide-react';

export function CTASection() {
  const { t, locale } = useI18n();

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass p-8 sm:p-12 lg:p-16 text-center"
        >
          {/* EN: Background decoration / BN: ব্যাকগ্রাউন্ড ডেকোরেশন */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-cyan-500/10 via-purple-500/5 to-transparent blur-3xl"
            />
          </div>

          {/* EN: Content / BN: কন্টেন্ট */}
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-foreground/10 mb-6"
            >
              <Zap className="w-7 h-7 text-foreground" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              {locale === 'en' 
                ? 'Ready to Transform Your Business?' 
                : 'আপনার ব্যবসা রূপান্তর করতে প্রস্তুত?'}
            </h2>

            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              {locale === 'en'
                ? 'Get started with our premium digital products and AI services today. Join hundreds of satisfied customers.'
                : 'আজই আমাদের প্রিমিয়াম ডিজিটাল প্রোডাক্ট এবং AI সেবা দিয়ে শুরু করুন। শত শত সন্তুষ্ট গ্রাহকদের সাথে যোগ দিন।'}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/digital-products">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background font-semibold rounded-xl hover:bg-foreground/90 transition-all"
                >
                  {t.hero.cta}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </Link>
              <Link href="/ai-services">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-8 py-4 text-foreground font-medium rounded-xl border border-border hover:bg-white/5 transition-all"
                >
                  {locale === 'en' ? 'View AI Services' : 'AI সেবা দেখুন'}
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
