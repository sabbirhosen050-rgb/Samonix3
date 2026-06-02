'use client';

/**
 * EN: Floating Dynamic Island style navbar with glassmorphism
 * BN: গ্লাসমরফিজম সহ ফ্লোটিং ডায়নামিক আইল্যান্ড স্টাইল নেভবার
 * 
 * এই কম্পোনেন্ট পরিবর্তন করলে প্রভাবিত হবে:
 * - সব পেজের উপরের নেভিগেশন বার
 * - মোবাইল মেনু
 * - কার্ট আইকন এবং কাউন্টার
 * - ভাষা পরিবর্তন বাটন
 * 
 * মূল ফিচার:
 * - স্ক্রল করলে নেভবার ছোট হয়
 * - গ্লাসমরফিজম ইফেক্ট
 * - স্মুথ অ্যানিমেশন
 * - মোবাইল রেসপন্সিভ
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/contexts/i18n-context';
import { useAuth } from '@/contexts/auth-context';
import { useOrder } from '@/contexts/order-context';
import { Menu, X, ShoppingBag, Globe, User, Package } from 'lucide-react';

export function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const { isAuthenticated, signOut } = useAuth();
  const { cart } = useOrder();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // EN: Track scroll position for navbar style / BN: নেভবার স্টাইলের জন্য স্ক্রল পজিশন ট্র্যাক করুন
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // EN: Navigation links / BN: নেভিগেশন লিঙ্ক
  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/digital-products', label: t.nav.digitalProducts },
    { href: '/ai-services', label: t.nav.aiServices },
    { href: '/gadgets', label: t.nav.gadgets },
    { href: '/photo-booth', label: t.nav.photoBooth },
  ];

  // EN: Toggle language / BN: ভাষা টগল করুন
  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'bn' : 'en');
  };

  // EN: Cart item count / BN: কার্ট আইটেম সংখ্যা
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* EN: Main floating navbar / BN: মূল ফ্লোটিং নেভবার */}
      {/* 
        নেভবার পজিশন এবং স্টাইল:
        - fixed: সবসময় দৃশ্যমান থাকে
        - top-4: উপর থেকে ১৬px দূরে
        - isScrolled হলে: top-2 হয়ে ছোট হয়
        - glass: গ্লাসমরফিজম ইফেক্ট
      */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-500 ${
          isScrolled ? 'top-2' : 'top-4'
        }`}
      >
        <nav
          className={`glass rounded-2xl px-4 py-3 flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'shadow-lg shadow-black/20' : ''
          }`}
        >
          {/* EN: Logo / BN: লোগো */}
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl font-bold tracking-tight text-foreground"
            >
              Samonix
            </motion.div>
          </Link>

          {/* EN: Desktop Navigation / BN: ডেস্কটপ নেভিগেশন */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* EN: Right side actions / BN: ডানদিকের অ্যাকশন */}
          <div className="flex items-center gap-2">
            {/* EN: Language switcher / BN: ভাষা পরিবর্তনকারী */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{locale === 'en' ? 'বাং' : 'EN'}</span>
            </motion.button>

            {/* EN: Track order / BN: অর্ডার ট্র্যাক */}
            <Link href="/track-order">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
              >
                <Package className="w-4 h-4" />
                <span className="hidden sm:inline">{t.nav.trackOrder}</span>
              </motion.button>
            </Link>

            {/* EN: Cart button / BN: কার্ট বাটন */}
            <Link href="/checkout">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs font-medium rounded-full flex items-center justify-center"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* EN: Auth button / BN: অথ বাটন */}
            {isAuthenticated ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={signOut}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{t.nav.signOut}</span>
              </motion.button>
            ) : (
              <Link href="/auth">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.nav.signIn}</span>
                </motion.button>
              </Link>
            )}

            {/* EN: Mobile menu button / BN: মোবাইল মেনু বাটন */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* EN: Mobile menu overlay / BN: মোবাইল মেনু ওভারলে */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* EN: Backdrop / BN: ব্যাকড্রপ */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* EN: Mobile menu / BN: মোবাইল মেনু */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed top-20 left-4 right-4 glass rounded-2xl p-6 z-50 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-lg text-foreground hover:bg-white/5 rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
