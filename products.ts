/**
 * EN: Centralized product data for Samonix - CMS-ready architecture
 * BN: স্যামোনিক্সের জন্য কেন্দ্রীয় প্রোডাক্ট ডেটা - CMS-প্রস্তুত আর্কিটেকচার
 * 
 * EN: Product types: 'digital' | 'physical' | 'photo_booth' | 'ai_service'
 * BN: প্রোডাক্ট টাইপ: 'digital' | 'physical' | 'photo_booth' | 'ai_service'
 * 
 * EN: Status types: 'active' | 'coming_soon' | 'teaser'
 * BN: স্ট্যাটাস টাইপ: 'active' | 'coming_soon' | 'teaser'
 */

export type ProductType = 'digital' | 'physical' | 'photo_booth' | 'ai_service';
export type ProductStatus = 'active' | 'coming_soon' | 'teaser';

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface Product {
  id: string;
  type: ProductType;
  status: ProductStatus;
  price: number;
  originalPrice?: number;
  currency: string;
  title: LocalizedText;
  description: LocalizedText;
  shortDescription: LocalizedText;
  features: LocalizedText[];
  image: string;
  category: string;
  badge?: LocalizedText;
  popular?: boolean;
}

// EN: Phase 1 - Digital Products (LIVE NOW) / BN: ফেজ ১ - ডিজিটাল প্রোডাক্ট (এখন সক্রিয়)
export const digitalProducts: Product[] = [
  {
    id: 'dp-001',
    type: 'digital',
    status: 'active',
    price: 1999,
    originalPrice: 3999,
    currency: 'BDT',
    title: {
      en: 'Complete Web Development Course',
      bn: 'সম্পূর্ণ ওয়েব ডেভেলপমেন্ট কোর্স'
    },
    description: {
      en: 'Master modern web development with React, Next.js, and TypeScript. Includes 50+ hours of video content and real-world projects.',
      bn: 'React, Next.js এবং TypeScript দিয়ে আধুনিক ওয়েব ডেভেলপমেন্ট শিখুন। ৫০+ ঘণ্টার ভিডিও কন্টেন্ট এবং বাস্তব প্রজেক্ট অন্তর্ভুক্ত।'
    },
    shortDescription: {
      en: 'Full-stack web development mastery',
      bn: 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট দক্ষতা'
    },
    features: [
      { en: '50+ hours of content', bn: '৫০+ ঘণ্টার কন্টেন্ট' },
      { en: 'Lifetime access', bn: 'আজীবন অ্যাক্সেস' },
      { en: 'Certificate included', bn: 'সার্টিফিকেট অন্তর্ভুক্ত' },
      { en: '24/7 Support', bn: '২৪/৭ সাপোর্ট' }
    ],
    image: '/images/products/web-course.jpg',
    category: 'courses',
    badge: { en: 'Bestseller', bn: 'সেরা বিক্রি' },
    popular: true
  },
  {
    id: 'dp-002',
    type: 'digital',
    status: 'active',
    price: 499,
    originalPrice: 999,
    currency: 'BDT',
    title: {
      en: 'UI/UX Design Templates Pack',
      bn: 'UI/UX ডিজাইন টেমপ্লেট প্যাক'
    },
    description: {
      en: 'Premium Figma templates for modern web and mobile applications. 100+ ready-to-use components.',
      bn: 'আধুনিক ওয়েব এবং মোবাইল অ্যাপ্লিকেশনের জন্য প্রিমিয়াম Figma টেমপ্লেট। ১০০+ ব্যবহার-প্রস্তুত কম্পোনেন্ট।'
    },
    shortDescription: {
      en: 'Premium design templates',
      bn: 'প্রিমিয়াম ডিজাইন টেমপ্লেট'
    },
    features: [
      { en: '100+ components', bn: '১০০+ কম্পোনেন্ট' },
      { en: 'Figma source files', bn: 'Figma সোর্স ফাইল' },
      { en: 'Regular updates', bn: 'নিয়মিত আপডেট' }
    ],
    image: '/images/products/ui-templates.jpg',
    category: 'templates'
  },
  {
    id: 'dp-003',
    type: 'digital',
    status: 'active',
    price: 799,
    currency: 'BDT',
    title: {
      en: 'Business Automation PDF Guide',
      bn: 'বিজনেস অটোমেশন PDF গাইড'
    },
    description: {
      en: 'Comprehensive guide to automating your business processes using modern tools and AI.',
      bn: 'আধুনিক টুলস এবং AI ব্যবহার করে আপনার ব্যবসায়িক প্রক্রিয়া স্বয়ংক্রিয় করার সম্পূর্ণ গাইড।'
    },
    shortDescription: {
      en: 'Automate your business',
      bn: 'আপনার ব্যবসা স্বয়ংক্রিয় করুন'
    },
    features: [
      { en: '200+ pages', bn: '২০০+ পৃষ্ঠা' },
      { en: 'Step-by-step tutorials', bn: 'ধাপে ধাপে টিউটোরিয়াল' },
      { en: 'Case studies', bn: 'কেস স্টাডি' }
    ],
    image: '/images/products/automation-guide.jpg',
    category: 'ebooks'
  },
  {
    id: 'dp-004',
    type: 'digital',
    status: 'active',
    price: 2499,
    originalPrice: 4999,
    currency: 'BDT',
    title: {
      en: 'Premium Software License Bundle',
      bn: 'প্রিমিয়াম সফটওয়্যার লাইসেন্স বান্ডেল'
    },
    description: {
      en: 'Get access to premium productivity software licenses at discounted rates.',
      bn: 'ডিসকাউন্ট রেটে প্রিমিয়াম প্রোডাক্টিভিটি সফটওয়্যার লাইসেন্স পান।'
    },
    shortDescription: {
      en: 'Premium software access',
      bn: 'প্রিমিয়াম সফটওয়্যার অ্যাক্সেস'
    },
    features: [
      { en: '1-year licenses', bn: '১ বছরের লাইসেন্স' },
      { en: '5+ premium tools', bn: '৫+ প্রিমিয়াম টুল' },
      { en: 'Priority support', bn: 'প্রায়োরিটি সাপোর্ট' }
    ],
    image: '/images/products/software-bundle.jpg',
    category: 'software',
    popular: true
  }
];

// EN: Phase 1 - AI Services (LIVE NOW) / BN: ফেজ ১ - AI সেবা (এখন সক্রিয়)
export const aiServices: Product[] = [
  {
    id: 'ai-001',
    type: 'ai_service',
    status: 'active',
    price: 9999,
    originalPrice: 14999,
    currency: 'BDT',
    title: {
      en: 'Custom AI Agent Setup',
      bn: 'কাস্টম AI এজেন্ট সেটআপ'
    },
    description: {
      en: 'Get a fully customized AI agent for your business. Includes training, deployment, and 30-day support.',
      bn: 'আপনার ব্যবসার জন্য সম্পূর্ণ কাস্টমাইজড AI এজেন্ট পান। ট্রেনিং, ডিপ্লয়মেন্ট এবং ৩০ দিনের সাপোর্ট অন্তর্ভুক্ত।'
    },
    shortDescription: {
      en: 'Your personal AI assistant',
      bn: 'আপনার ব্যক্তিগত AI সহকারী'
    },
    features: [
      { en: 'Custom training', bn: 'কাস্টম ট্রেনিং' },
      { en: 'API integration', bn: 'API ইন্টিগ্রেশন' },
      { en: '30-day support', bn: '৩০ দিনের সাপোর্ট' },
      { en: 'Performance analytics', bn: 'পারফরম্যান্স অ্যানালিটিক্স' }
    ],
    image: '/images/products/ai-agent.jpg',
    category: 'ai',
    badge: { en: 'Popular', bn: 'জনপ্রিয়' },
    popular: true
  },
  {
    id: 'ai-002',
    type: 'ai_service',
    status: 'active',
    price: 14999,
    currency: 'BDT',
    title: {
      en: 'n8n Automation Workflow Setup',
      bn: 'n8n অটোমেশন ওয়ার্কফ্লো সেটআপ'
    },
    description: {
      en: 'Complete automation workflow setup using n8n. Connect your apps and automate repetitive tasks.',
      bn: 'n8n ব্যবহার করে সম্পূর্ণ অটোমেশন ওয়ার্কফ্লো সেটআপ। আপনার অ্যাপস কানেক্ট করুন এবং পুনরাবৃত্তিমূলক কাজ স্বয়ংক্রিয় করুন।'
    },
    shortDescription: {
      en: 'Automate everything',
      bn: 'সব কিছু স্বয়ংক্রিয় করুন'
    },
    features: [
      { en: 'Up to 10 workflows', bn: '১০টি পর্যন্ত ওয়ার্কফ্লো' },
      { en: 'App integrations', bn: 'অ্যাপ ইন্টিগ্রেশন' },
      { en: 'Documentation', bn: 'ডকুমেন্টেশন' }
    ],
    image: '/images/products/n8n-automation.jpg',
    category: 'automation'
  },
  {
    id: 'ai-003',
    type: 'ai_service',
    status: 'active',
    price: 7999,
    currency: 'BDT',
    title: {
      en: 'AI Chatbot Development',
      bn: 'AI চ্যাটবট ডেভেলপমেন্ট'
    },
    description: {
      en: 'Custom chatbot for your website or social media. Powered by latest AI models.',
      bn: 'আপনার ওয়েবসাইট বা সোশ্যাল মিডিয়ার জন্য কাস্টম চ্যাটবট। লেটেস্ট AI মডেল দ্বারা চালিত।'
    },
    shortDescription: {
      en: 'Smart chatbot solution',
      bn: 'স্মার্ট চ্যাটবট সমাধান'
    },
    features: [
      { en: 'Multi-platform', bn: 'মাল্টি-প্ল্যাটফর্ম' },
      { en: 'Natural language', bn: 'প্রাকৃতিক ভাষা' },
      { en: '24/7 availability', bn: '২৪/৭ প্রাপ্যতা' }
    ],
    image: '/images/products/chatbot.jpg',
    category: 'ai'
  },
  {
    id: 'ai-004',
    type: 'ai_service',
    status: 'active',
    price: 4999,
    currency: 'BDT',
    title: {
      en: 'Local AI Configuration',
      bn: 'লোকাল AI কনফিগারেশন'
    },
    description: {
      en: 'Set up and configure local AI models on your machine for privacy-focused AI solutions.',
      bn: 'প্রাইভেসি-ফোকাসড AI সমাধানের জন্য আপনার মেশিনে লোকাল AI মডেল সেটআপ এবং কনফিগার করুন।'
    },
    shortDescription: {
      en: 'Private AI on your device',
      bn: 'আপনার ডিভাইসে প্রাইভেট AI'
    },
    features: [
      { en: 'Complete privacy', bn: 'সম্পূর্ণ প্রাইভেসি' },
      { en: 'No internet needed', bn: 'ইন্টারনেট লাগবে না' },
      { en: 'Custom models', bn: 'কাস্টম মডেল' }
    ],
    image: '/images/products/local-ai.jpg',
    category: 'ai'
  }
];

// EN: Phase 2 - Physical Products (COMING SOON) / BN: ফেজ ২ - ফিজিক্যাল প্রোডাক্ট (শীঘ্রই আসছে)
export const physicalProducts: Product[] = [
  {
    id: 'pp-001',
    type: 'physical',
    status: 'coming_soon',
    price: 3499,
    originalPrice: 4999,
    currency: 'BDT',
    title: {
      en: 'Smart LED Desk Lamp',
      bn: 'স্মার্ট LED ডেস্ক ল্যাম্প'
    },
    description: {
      en: 'Premium smart desk lamp with touch controls, multiple brightness levels, and USB charging port.',
      bn: 'টাচ কন্ট্রোল, একাধিক ব্রাইটনেস লেভেল এবং USB চার্জিং পোর্ট সহ প্রিমিয়াম স্মার্ট ডেস্ক ল্যাম্প।'
    },
    shortDescription: {
      en: 'Smart lighting for your desk',
      bn: 'আপনার ডেস্কের জন্য স্মার্ট লাইটিং'
    },
    features: [
      { en: 'Touch control', bn: 'টাচ কন্ট্রোল' },
      { en: 'USB-C charging', bn: 'USB-C চার্জিং' },
      { en: 'Eye protection', bn: 'আই প্রোটেকশন' }
    ],
    image: '/images/products/desk-lamp.jpg',
    category: 'gadgets',
    badge: { en: 'Launch Offer', bn: 'লঞ্চ অফার' }
  },
  {
    id: 'pp-002',
    type: 'physical',
    status: 'coming_soon',
    price: 1999,
    currency: 'BDT',
    title: {
      en: 'Wireless Earbuds Pro',
      bn: 'ওয়্যারলেস ইয়ারবাডস প্রো'
    },
    description: {
      en: 'High-quality wireless earbuds with active noise cancellation and 30-hour battery life.',
      bn: 'অ্যাক্টিভ নয়েজ ক্যান্সেলেশন এবং ৩০ ঘণ্টার ব্যাটারি লাইফ সহ উচ্চ-মানের ওয়্যারলেস ইয়ারবাডস।'
    },
    shortDescription: {
      en: 'Premium audio experience',
      bn: 'প্রিমিয়াম অডিও অভিজ্ঞতা'
    },
    features: [
      { en: 'ANC technology', bn: 'ANC টেকনোলজি' },
      { en: '30h battery', bn: '৩০ ঘণ্টা ব্যাটারি' },
      { en: 'IPX5 waterproof', bn: 'IPX5 ওয়াটারপ্রুফ' }
    ],
    image: '/images/products/earbuds.jpg',
    category: 'accessories',
    badge: { en: 'Coming Soon', bn: 'শীঘ্রই আসছে' }
  },
  {
    id: 'pp-003',
    type: 'physical',
    status: 'coming_soon',
    price: 4999,
    currency: 'BDT',
    title: {
      en: 'Mechanical Keyboard RGB',
      bn: 'মেকানিক্যাল কীবোর্ড RGB'
    },
    description: {
      en: 'Premium mechanical keyboard with hot-swappable switches and customizable RGB lighting.',
      bn: 'হট-সোয়াপেবল সুইচ এবং কাস্টমাইজেবল RGB লাইটিং সহ প্রিমিয়াম মেকানিক্যাল কীবোর্ড।'
    },
    shortDescription: {
      en: 'Type with precision',
      bn: 'সঠিকতার সাথে টাইপ করুন'
    },
    features: [
      { en: 'Hot-swappable', bn: 'হট-সোয়াপেবল' },
      { en: 'RGB lighting', bn: 'RGB লাইটিং' },
      { en: 'Aluminum frame', bn: 'অ্যালুমিনিয়াম ফ্রেম' }
    ],
    image: '/images/products/keyboard.jpg',
    category: 'gadgets',
    badge: { en: 'Coming Soon', bn: 'শীঘ্রই আসছে' }
  },
  {
    id: 'pp-004',
    type: 'physical',
    status: 'coming_soon',
    price: 2499,
    currency: 'BDT',
    title: {
      en: 'Smart Watch Fitness Tracker',
      bn: 'স্মার্ট ওয়াচ ফিটনেস ট্র্যাকার'
    },
    description: {
      en: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life.',
      bn: 'হার্ট রেট মনিটরিং, GPS এবং ৭ দিনের ব্যাটারি লাইফ সহ উন্নত ফিটনেস ট্র্যাকার।'
    },
    shortDescription: {
      en: 'Track your fitness',
      bn: 'আপনার ফিটনেস ট্র্যাক করুন'
    },
    features: [
      { en: 'Heart rate monitor', bn: 'হার্ট রেট মনিটর' },
      { en: 'Built-in GPS', bn: 'বিল্ট-ইন GPS' },
      { en: '7-day battery', bn: '৭ দিনের ব্যাটারি' }
    ],
    image: '/images/products/smartwatch.jpg',
    category: 'accessories',
    badge: { en: 'Coming Soon', bn: 'শীঘ্রই আসছে' }
  }
];

// EN: Phase 3 - Photo Booth Service (TEASER) / BN: ফেজ ৩ - ফটো বুথ সার্ভিস (টিজার)
export const photoBoothService: Product = {
  id: 'pb-001',
  type: 'photo_booth',
  status: 'teaser',
  price: 15000,
  currency: 'BDT',
  title: {
    en: 'Flashy Photo Booth',
    bn: 'ফ্ল্যাশি ফটো বুথ'
  },
  description: {
    en: 'Premium photo booth rental service for weddings, parties, and corporate events. Includes props, instant prints, and digital gallery.',
    bn: 'বিবাহ, পার্টি এবং কর্পোরেট ইভেন্টের জন্য প্রিমিয়াম ফটো বুথ রেন্টাল সার্ভিস। প্রপস, ইনস্ট্যান্ট প্রিন্ট এবং ডিজিটাল গ্যালারি অন্তর্ভুক্ত।'
  },
  shortDescription: {
    en: 'Capture memories beautifully',
    bn: 'সুন্দরভাবে স্মৃতি ধরে রাখুন'
  },
  features: [
    { en: 'Professional equipment', bn: 'প্রফেশনাল ইকুইপমেন্ট' },
    { en: 'Instant prints', bn: 'ইনস্ট্যান্ট প্রিন্ট' },
    { en: 'Digital gallery', bn: 'ডিজিটাল গ্যালারি' },
    { en: 'Custom props', bn: 'কাস্টম প্রপস' },
    { en: 'On-site support', bn: 'অন-সাইট সাপোর্ট' }
  ],
  image: '/images/products/photo-booth.jpg',
  category: 'services',
  badge: { en: 'Coming 2025', bn: '২০২৫ এ আসছে' }
};

// EN: Helper function to get all products / BN: সব প্রোডাক্ট পেতে হেল্পার ফাংশন
export const getAllProducts = (): Product[] => {
  return [...digitalProducts, ...aiServices, ...physicalProducts, photoBoothService];
};

// EN: Helper function to get product by ID / BN: ID দিয়ে প্রোডাক্ট পেতে হেল্পার ফাংশন
export const getProductById = (id: string): Product | undefined => {
  return getAllProducts().find(product => product.id === id);
};

// EN: Helper function to get products by type / BN: টাইপ অনুযায়ী প্রোডাক্ট পেতে হেল্পার ফাংশন
export const getProductsByType = (type: ProductType): Product[] => {
  return getAllProducts().filter(product => product.type === type);
};

// EN: Helper function to get products by status / BN: স্ট্যাটাস অনুযায়ী প্রোডাক্ট পেতে হেল্পার ফাংশন
export const getProductsByStatus = (status: ProductStatus): Product[] => {
  return getAllProducts().filter(product => product.status === status);
};
