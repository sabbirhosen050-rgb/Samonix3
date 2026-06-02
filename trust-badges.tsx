'use client';

/**
 * EN: Trust badges section showing credibility indicators
 * BN: বিশ্বাসযোগ্যতা নির্দেশক দেখানো ট্রাস্ট ব্যাজ সেকশন
 */

import { motion } from 'framer-motion';
import { useI18n, useLocalizedText } from '@/contexts/i18n-context';
import { trustBadges } from '@/data/site-config';
import { Users, Shield, Headphones, RefreshCw } from 'lucide-react';

// EN: Icon mapping / BN: আইকন ম্যাপিং
const iconMap = {
  users: Users,
  shield: Shield,
  headphones: Headphones,
  refresh: RefreshCw,
};

export function TrustBadgesSection() {
  const { t } = useI18n();
  const getText = useLocalizedText();

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {trustBadges.map((badge, index) => {
            const Icon = iconMap[badge.icon as keyof typeof iconMap] || Shield;
            
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl glass"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {getText(badge.title)}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
