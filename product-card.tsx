'use client';

/**
 * EN: Product card component with glassmorphism and animations
 * BN: গ্লাসমরফিজম এবং অ্যানিমেশন সহ প্রোডাক্ট কার্ড কম্পোনেন্ট
 * 
 * এই কম্পোনেন্ট পরিবর্তন করলে প্রভাবিত হবে:
 * - ডিজিটাল প্রোডাক্ট পেজ
 * - AI সার্ভিস পেজ
 * - গ্যাজেট পেজ
 * - হোম পেজের প্রোডাক্ট সেকশন
 * 
 * (Changing this component will affect:
 * - Digital products page
 * - AI services page
 * - Gadgets page
 * - Home page product sections)
 */

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n, useLocalizedText } from '@/contexts/i18n-context';
import { useAuth } from '@/contexts/auth-context';
import { useOrder } from '@/contexts/order-context';
import { type Product } from '@/data/products';
import { siteConfig } from '@/data/site-config';
import { ShoppingBag, Sparkles, Clock, ArrowRight, Truck } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { t, locale } = useI18n();
  const getText = useLocalizedText();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useOrder();
  const router = useRouter();

  // EN: Handle order click / BN: অর্ডার ক্লিক হ্যান্ডেল করুন
  const handleOrderClick = () => {
    if (product.status !== 'active') return;
    
    if (!isAuthenticated) {
      // EN: Store intended product and redirect to auth / BN: ইচ্ছিত প্রোডাক্ট সংরক্ষণ করুন এবং auth এ রিডাইরেক্ট করুন
      localStorage.setItem('samonix-intended-product', product.id);
      router.push('/auth');
      return;
    }
    
    addToCart(product);
    router.push('/checkout');
  };

  // EN: Handle waitlist / inquiry click / BN: ওয়েটলিস্ট / জিজ্ঞাসা ক্লিক হ্যান্ডেল করুন
  const handleWaitlistClick = () => {
    if (product.type === 'photo_booth') {
      router.push('/photo-booth');
    }
  };

  /**
   * EN: Determine badge text and style based on product status
   * BN: প্রোডাক্ট স্ট্যাটাস অনুযায়ী ব্যাজ টেক্সট এবং স্টাইল নির্ধারণ করুন
   * 
   * ব্যাজ টাইপ:
   * - Bestseller/সেরা বিক্রি = সাদা ব্যাকগ্রাউন্ড
   * - Coming Soon/শীঘ্রই আসছে = সায়ান-পার্পল গ্রেডিয়েন্ট
   * - Waitlist/জয়েন ওয়েটলিস্ট = পিংক-অরেঞ্জ গ্রেডিয়েন্ট
   */
  const getBadgeConfig = () => {
    if (product.badge) {
      return {
        text: getText(product.badge),
        className: product.status === 'active' 
          ? 'bg-foreground text-background' 
          : 'bg-gradient-to-r from-cyan-500/80 to-purple-500/80 text-white'
      };
    }
    if (product.status === 'coming_soon') {
      return {
        text: t.common.comingSoon,
        className: 'bg-gradient-to-r from-cyan-500/80 to-purple-500/80 text-white'
      };
    }
    if (product.status === 'teaser') {
      return {
        text: t.common.joinWaitlist,
        className: 'bg-gradient-to-r from-pink-500/80 to-orange-500/80 text-white'
      };
    }
    return null;
  };

  const badgeConfig = getBadgeConfig();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      {/* EN: Card container / BN: কার্ড কনটেইনার */}
      <div className="relative glass rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-lg group-hover:shadow-white/5">
        {/* EN: Image section / BN: ইমেজ সেকশন */}
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30">
          {/* EN: Placeholder gradient for missing images / BN: অনুপস্থিত ইমেজের জন্য প্লেসহোল্ডার গ্রেডিয়েন্ট */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary to-background flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-muted-foreground/30" />
          </div>
          
          {/* EN: Actual image (when available) / BN: প্রকৃত ইমেজ (উপলব্ধ হলে) */}
          {product.image && (
            <Image
              src={product.image}
              alt={getText(product.title)}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}

          {/* EN: Overlay for coming soon / teaser products / BN: coming soon / teaser প্রোডাক্টের জন্য ওভারলে */}
          {product.status !== 'active' && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-2 text-white"
              >
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium">
                  {product.status === 'coming_soon' ? t.common.comingSoon : t.common.joinWaitlist}
                </span>
              </motion.div>
            </div>
          )}

          {/* EN: Badge / BN: ব্যাজ */}
          {badgeConfig && (
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-semibold ${badgeConfig.className}`}
            >
              {badgeConfig.text}
            </motion.div>
          )}
          {/* 
            EN: Free delivery badge for digital/AI products
            BN: ডিজিটাল/AI প্রোডাক্টের জন্য ফ্রি ডেলিভারি ব্যাজ
          */}
          {(product.type === 'digital' || product.type === 'ai_service') && product.status === 'active' && (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/90 text-white text-xs font-medium"
            >
              <Truck className="w-3 h-3" />
              {locale === 'en' ? 'Free Delivery' : 'ফ্রি ডেলিভারি'}
            </motion.div>
          )}
        </div>

        {/* 
          EN: Content section with title, description, price
          BN: টাইটেল, বিবরণ, মূল্য সহ কন্টেন্ট সেকশন
          
          এই সেকশন পরিবর্তন করলে:
          - প্রোডাক্টের টাইটেল স্টাইল পরিবর্তন হবে
          - মূল্য প্রদর্শন পরিবর্তন হবে
          - অর্ডার বাটন পরিবর্তন হবে
        */}
        <div className="p-5">
          {/* EN: Category tag / BN: ক্যাটাগরি ট্যাগ */}
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            {product.category}
          </span>

          {/* EN: Title / BN: টাইটেল */}
          <h3 className="mt-2 text-lg font-semibold text-foreground line-clamp-2 group-hover:text-foreground/90 transition-colors">
            {getText(product.title)}
          </h3>

          {/* EN: Short description / BN: সংক্ষিপ্ত বিবরণ */}
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {getText(product.shortDescription)}
          </p>

          {/* EN: Price and CTA / BN: মূল্য এবং CTA */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-foreground">
                {siteConfig.business.currencySymbol}{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {siteConfig.business.currencySymbol}{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* EN: Action button / BN: অ্যাকশন বাটন */}
            {product.status === 'active' ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOrderClick}
                className="flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">{t.common.orderNow}</span>
              </motion.button>
            ) : product.status === 'teaser' ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWaitlistClick}
                className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-medium rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                <span className="hidden sm:inline">{t.common.inquiry}</span>
              </motion.button>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t.common.comingSoon}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * EN: Product grid component for displaying multiple products
 * BN: একাধিক প্রোডাক্ট প্রদর্শনের জন্য প্রোডাক্ট গ্রিড কম্পোনেন্ট
 */
interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
}

export function ProductGrid({ products, columns = 3 }: ProductGridProps) {
  const colsClass = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid grid-cols-1 ${colsClass[columns]} gap-6`}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
