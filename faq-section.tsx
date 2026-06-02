'use client';

/**
 * EN: FAQ section with accordion-style answers
 * BN: অ্যাকর্ডিয়ন-স্টাইল উত্তর সহ FAQ সেকশন
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n, useLocalizedText } from '@/contexts/i18n-context';
import { faqs } from '@/data/site-config';
import { Plus, Minus } from 'lucide-react';

export function FAQSection() {
  const { t } = useI18n();
  const getText = useLocalizedText();
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        {/* EN: Section header / BN: সেকশন হেডার */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.sections.faq}
          </h2>
        </motion.div>

        {/* EN: FAQ list / BN: FAQ তালিকা */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl glass overflow-hidden"
            >
              {/* EN: Question button / BN: প্রশ্ন বাটন */}
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-foreground pr-8">
                  {getText(faq.question)}
                </span>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 w-6 h-6 rounded-full bg-secondary flex items-center justify-center"
                >
                  {openId === faq.id ? (
                    <Minus className="w-4 h-4 text-foreground" />
                  ) : (
                    <Plus className="w-4 h-4 text-foreground" />
                  )}
                </motion.div>
              </button>

              {/* EN: Answer / BN: উত্তর */}
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-muted-foreground leading-relaxed">
                      {getText(faq.answer)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
