import type { Metadata, Viewport } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import './globals.css';

/**
 * EN: Font configuration for Samonix
 * BN: স্যামোনিক্সের জন্য ফন্ট কনফিগারেশন
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

/**
 * EN: SEO metadata for Samonix
 * BN: স্যামোনিক্সের জন্য SEO মেটাডেটা
 */
export const metadata: Metadata = {
  title: 'Samonix - Premium Digital Products & AI Services',
  description: 'Discover premium digital products, AI services, smart gadgets, and photo booth rentals. Transform your digital future with Samonix.',
  keywords: ['digital products', 'AI services', 'smart gadgets', 'photo booth', 'Bangladesh', 'automation', 'web development'],
  authors: [{ name: 'Samonix' }],
  creator: 'Samonix',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'bn_BD',
    siteName: 'Samonix',
    title: 'Samonix - Premium Digital Products & AI Services',
    description: 'Transform your digital future with premium products and AI services.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samonix - Premium Digital Products & AI Services',
    description: 'Transform your digital future with premium products and AI services.',
  },
};

/**
 * EN: Viewport configuration
 * BN: ভিউপোর্ট কনফিগারেশন
 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased min-h-screen`}>
        <Providers>
          <Navbar />
          <main className="pt-24">
            {children}
          </main>
          <Footer />
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
