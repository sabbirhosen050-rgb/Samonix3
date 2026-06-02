'use client';

/**
 * EN: Testimonials section with animated cards
 * BN: অ্যানিমেটেড কার্ড সহ প্রশংসাপত্র সেকশন
 */

import { motion } from 'framer-motion';
import { useI18n, useLocalizedText } from '@/contexts/i18n-context';
import { testimonials } from '@/data/site-config';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const { t } = useI18n();
  const getText = useLocalizedText();

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* EN: Section header / BN: সেকশন হেডার */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.sections.testimonials}
          </h2>
        </motion.div>

        {/* EN: Testimonials grid / BN: প্রশংসাপত্র গ্রিড */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-6 rounded-2xl glass"
            >
              {/* EN: Quote icon / BN: কোট আইকন */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-muted-foreground/20" />

              {/* EN: Rating stars / BN: রেটিং তারা */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* EN: Content / BN: কন্টেন্ট */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                {`"${getText(testimonial.content)}"`}
              </p>

              {/* EN: Author / BN: লেখক */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-semibold text-foreground">
                    {getText(testimonial.name).charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {getText(testimonial.name)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {getText(testimonial.role)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
