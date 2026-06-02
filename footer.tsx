'use client';

/**
 * EN: Footer component with links and social icons
 * BN: লিঙ্ক এবং সোশ্যাল আইকন সহ ফুটার কম্পোনেন্ট
 */

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from '@/contexts/i18n-context';
import { siteConfig } from '@/data/site-config';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const { t, locale } = useI18n();

  // EN: Footer links / BN: ফুটার লিঙ্ক
  const quickLinks = [
    { href: '/digital-products', label: t.nav.digitalProducts },
    { href: '/ai-services', label: t.nav.aiServices },
    { href: '/gadgets', label: t.nav.gadgets },
    { href: '/photo-booth', label: t.nav.photoBooth },
  ];

  const supportLinks = [
    { href: '/track-order', label: t.nav.trackOrder },
    { href: '#', label: t.footer.contactUs },
    { href: '#', label: t.footer.privacyPolicy },
    { href: '#', label: t.footer.termsOfService },
  ];

  const socialLinks = [
    { href: siteConfig.social.facebook, icon: Facebook, label: 'Facebook' },
    { href: siteConfig.social.instagram, icon: Instagram, label: 'Instagram' },
    { href: siteConfig.social.twitter, icon: Twitter, label: 'Twitter' },
    { href: siteConfig.social.youtube, icon: Youtube, label: 'YouTube' },
  ];

  return (
    <footer className="relative mt-24 border-t border-border/50">
      {/* EN: Background glow effect / BN: ব্যাকগ্রাউন্ড গ্লো ইফেক্ট */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-radial from-white/5 to-transparent opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* EN: Brand section / BN: ব্র্যান্ড সেকশন */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link href="/" className="inline-block">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {siteConfig.brand.name}
                </h3>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {t.footer.tagline}
              </p>
              
              {/* EN: Social links / BN: সোশ্যাল লিঙ্ক */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* EN: Quick links / BN: দ্রুত লিঙ্ক */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* EN: Support links / BN: সাপোর্ট লিঙ্ক */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                {t.footer.support}
              </h4>
              <ul className="space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* EN: Contact info / BN: যোগাযোগের তথ্য */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                {t.footer.contactUs}
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    {locale === 'en' ? 'Dhaka, Bangladesh' : 'ঢাকা, বাংলাদেশ'}
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* EN: Copyright / BN: কপিরাইট */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
          <p className="text-sm text-muted-foreground">
            {locale === 'en' ? 'Made with passion in Bangladesh' : 'বাংলাদেশে ভালোবাসায় তৈরি'}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
