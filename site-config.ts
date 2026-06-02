/**
 * EN: Site configuration for Samonix
 * BN: স্যামোনিক্সের জন্য সাইট কনফিগারেশন
 */

export const siteConfig = {
  // EN: Brand information / BN: ব্র্যান্ড তথ্য
  brand: {
    name: 'Samonix',
    tagline: {
      en: 'Premium Digital Solutions',
      bn: 'প্রিমিয়াম ডিজিটাল সমাধান'
    },
    logo: '/images/logo.svg'
  },
  
  // EN: Contact information / BN: যোগাযোগের তথ্য
  contact: {
    whatsapp: '+8801XXXXXXXXX', // EN: Replace with actual number / BN: প্রকৃত নম্বর দিয়ে প্রতিস্থাপন করুন
    messenger: 'samonix.official', // EN: Facebook page username / BN: ফেসবুক পেজ ইউজারনেম
    email: 'hello@samonix.com',
    phone: '+8801XXXXXXXXX'
  },
  
  // EN: Social links / BN: সোশ্যাল লিঙ্ক
  social: {
    facebook: 'https://facebook.com/samonix',
    instagram: 'https://instagram.com/samonix',
    twitter: 'https://twitter.com/samonix',
    youtube: 'https://youtube.com/@samonix'
  },
  
  // EN: Business settings / BN: ব্যবসায়িক সেটিংস
  business: {
    currency: 'BDT',
    currencySymbol: '৳',
    deliveryFee: 60, // EN: Inside Dhaka / BN: ঢাকার ভেতরে
    deliveryFeeOutside: 120, // EN: Outside Dhaka / BN: ঢাকার বাইরে
    freeDeliveryThreshold: 5000 // EN: Free delivery above this amount / BN: এই পরিমাণের উপরে ফ্রি ডেলিভারি
  },
  
  // EN: SEO metadata / BN: SEO মেটাডেটা
  seo: {
    title: {
      en: 'Samonix - Premium Digital Products & AI Services',
      bn: 'স্যামোনিক্স - প্রিমিয়াম ডিজিটাল প্রোডাক্ট ও AI সেবা'
    },
    description: {
      en: 'Discover premium digital products, AI services, smart gadgets, and photo booth rentals. Transform your digital future with Samonix.',
      bn: 'প্রিমিয়াম ডিজিটাল প্রোডাক্ট, AI সেবা, স্মার্ট গ্যাজেট এবং ফটো বুথ রেন্টাল আবিষ্কার করুন। স্যামোনিক্সের সাথে আপনার ডিজিটাল ভবিষ্যৎ রূপান্তর করুন।'
    },
    keywords: [
      'digital products',
      'AI services',
      'smart gadgets',
      'photo booth',
      'Bangladesh',
      'automation',
      'web development course'
    ]
  }
};

// EN: Testimonials data / BN: প্রশংসাপত্র ডেটা
export const testimonials = [
  {
    id: 1,
    name: { en: 'Rahim Ahmed', bn: 'রহিম আহমেদ' },
    role: { en: 'Software Developer', bn: 'সফটওয়্যার ডেভেলপার' },
    content: {
      en: 'The web development course was exactly what I needed. The content is comprehensive and the support is excellent.',
      bn: 'ওয়েব ডেভেলপমেন্ট কোর্সটি ঠিক তাই ছিল যা আমার দরকার ছিল। কন্টেন্ট ব্যাপক এবং সাপোর্ট চমৎকার।'
    },
    rating: 5,
    avatar: '/images/testimonials/avatar-1.jpg'
  },
  {
    id: 2,
    name: { en: 'Fatima Khan', bn: 'ফাতিমা খান' },
    role: { en: 'Business Owner', bn: 'ব্যবসার মালিক' },
    content: {
      en: 'The AI agent setup has transformed how we handle customer support. Highly recommended!',
      bn: 'AI এজেন্ট সেটআপ আমাদের কাস্টমার সাপোর্ট পরিচালনার ধরন পরিবর্তন করেছে। অত্যন্ত সুপারিশ করছি!'
    },
    rating: 5,
    avatar: '/images/testimonials/avatar-2.jpg'
  },
  {
    id: 3,
    name: { en: 'Karim Hossain', bn: 'করিম হোসেন' },
    role: { en: 'Freelancer', bn: 'ফ্রিল্যান্সার' },
    content: {
      en: 'The automation workflow setup saved me hours of manual work every week. Amazing service!',
      bn: 'অটোমেশন ওয়ার্কফ্লো সেটআপ প্রতি সপ্তাহে আমার ঘণ্টার পর ঘণ্টা ম্যানুয়াল কাজ বাঁচিয়েছে। অসাধারণ সার্ভিস!'
    },
    rating: 5,
    avatar: '/images/testimonials/avatar-3.jpg'
  }
];

// EN: FAQ data / BN: FAQ ডেটা
export const faqs = [
  {
    id: 1,
    question: {
      en: 'How do I place an order?',
      bn: 'আমি কিভাবে অর্ডার দেব?'
    },
    answer: {
      en: 'Simply browse our products, click "Order Now", and fill in your delivery details. We will contact you via WhatsApp or Messenger to confirm your order.',
      bn: 'শুধু আমাদের প্রোডাক্ট ব্রাউজ করুন, "এখনই অর্ডার করুন" ক্লিক করুন এবং আপনার ডেলিভারি তথ্য পূরণ করুন। আমরা আপনার অর্ডার নিশ্চিত করতে WhatsApp বা Messenger এ যোগাযোগ করব।'
    }
  },
  {
    id: 2,
    question: {
      en: 'What payment methods do you accept?',
      bn: 'আপনারা কোন পেমেন্ট পদ্ধতি গ্রহণ করেন?'
    },
    answer: {
      en: 'We accept bKash, Nagad, bank transfer, and cash on delivery for physical products.',
      bn: 'আমরা বিকাশ, নগদ, ব্যাংক ট্রান্সফার এবং ফিজিক্যাল প্রোডাক্টের জন্য ক্যাশ অন ডেলিভারি গ্রহণ করি।'
    }
  },
  {
    id: 3,
    question: {
      en: 'How long does delivery take?',
      bn: 'ডেলিভারিতে কত সময় লাগে?'
    },
    answer: {
      en: 'Digital products are delivered instantly. Physical products take 2-3 days inside Dhaka and 5-7 days outside Dhaka.',
      bn: 'ডিজিটাল প্রোডাক্ট তাৎক্ষণিক ডেলিভারি হয়। ফিজিক্যাল প্রোডাক্ট ঢাকার ভেতরে ২-৩ দিন এবং ঢাকার বাইরে ৫-৭ দিন সময় নেয়।'
    }
  },
  {
    id: 4,
    question: {
      en: 'Do you offer refunds?',
      bn: 'আপনারা কি রিফান্ড দেন?'
    },
    answer: {
      en: 'Digital products have a 7-day money-back guarantee. Physical products can be returned within 3 days if unopened.',
      bn: 'ডিজিটাল প্রোডাক্টে ৭ দিনের মানি-ব্যাক গ্যারান্টি আছে। ফিজিক্যাল প্রোডাক্ট খোলা না হলে ৩ দিনের মধ্যে ফেরত দেওয়া যায়।'
    }
  },
  {
    id: 5,
    question: {
      en: 'How can I book the photo booth service?',
      bn: 'আমি কিভাবে ফটো বুথ সার্ভিস বুক করব?'
    },
    answer: {
      en: 'The Flashy Photo Booth service is coming soon! You can join our waitlist to be notified when bookings open.',
      bn: 'ফ্ল্যাশি ফটো বুথ সার্ভিস শীঘ্রই আসছে! বুকিং খুললে জানতে আমাদের ওয়েটলিস্টে যোগ দিতে পারেন।'
    }
  }
];

// EN: Trust badges / BN: ট্রাস্ট ব্যাজ
export const trustBadges = [
  {
    id: 1,
    title: { en: '500+ Happy Customers', bn: '৫০০+ সন্তুষ্ট গ্রাহক' },
    icon: 'users'
  },
  {
    id: 2,
    title: { en: 'Secure Checkout', bn: 'নিরাপদ চেকআউট' },
    icon: 'shield'
  },
  {
    id: 3,
    title: { en: '24/7 Support', bn: '২৪/৭ সাপোর্ট' },
    icon: 'headphones'
  },
  {
    id: 4,
    title: { en: 'Money Back Guarantee', bn: 'মানি ব্যাক গ্যারান্টি' },
    icon: 'refresh'
  }
];
