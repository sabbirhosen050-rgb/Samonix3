'use client';

/**
 * EN: Hero section with animated headline and futuristic background
 * BN: অ্যানিমেটেড হেডলাইন এবং ফিউচারিস্টিক ব্যাকগ্রাউন্ড সহ হিরো সেকশন
 */

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useI18n } from '@/contexts/i18n-context';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  const { t, locale } = useI18n();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* EN: Animated background elements / BN: অ্যানিমেটেড ব্যাকগ্রাউন্ড উপাদান */}
      <div className="absolute inset-0 overflow-hidden">
        {/* EN: Grid pattern / BN: গ্রিড প্যাটার্ন */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        
        {/* EN: Floating glow orbs / BN: ফ্লোটিং গ্লো অর্ব */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-radial from-cyan-500/10 via-transparent to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-radial from-purple-500/10 via-transparent to-transparent blur-3xl"
        />
      </div>

      {/* EN: Main content / BN: মূল কন্টেন্ট */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        {/* EN: Announcement badge / BN: ঘোষণা ব্যাজ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-muted-foreground">
            {locale === 'en' ? 'Launching AI Services Now' : 'AI সেবা এখন চালু'}
          </span>
        </motion.div>

        {/* EN: Main headline / BN: মূল হেডলাইন */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight text-balance"
        >
          {t.hero.title}
        </motion.h1>

        {/* EN: Subtitle / BN: সাবটাইটেল */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* EN: CTA buttons / BN: CTA বাটন */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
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
              className="flex items-center gap-2 px-8 py-4 text-foreground font-medium rounded-xl glass hover:bg-white/10 transition-all"
            >
              {t.hero.secondaryCta}
            </motion.button>
          </Link>
        </motion.div>

        {/* EN: Trust indicators / BN: বিশ্বাস নির্দেশক */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">500+</span>
            <span className="text-sm">{locale === 'en' ? 'Happy Customers' : 'সন্তুষ্ট গ্রাহক'}</span>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">24/7</span>
            <span className="text-sm">{locale === 'en' ? 'Support' : 'সাপোর্ট'}</span>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">100%</span>
            <span className="text-sm">{locale === 'en' ? 'Secure' : 'নিরাপদ'}</span>
          </div>
        </motion.div>
      </div>

      {/* EN: Scroll indicator / BN: স্ক্রল ইন্ডিকেটর */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-muted-foreground rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
