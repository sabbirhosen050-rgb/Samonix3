/**
 * EN: Localization dictionary for Samonix - All UI text in English and Bangla
 * BN: স্যামোনিক্সের জন্য লোকালাইজেশন ডিকশনারি - সব UI টেক্সট ইংরেজি এবং বাংলায়
 */

export type Locale = 'en' | 'bn';

export interface Dictionary {
  // EN: Navigation / BN: নেভিগেশন
  nav: {
    home: string;
    digitalProducts: string;
    aiServices: string;
    gadgets: string;
    photoBooth: string;
    trackOrder: string;
    signIn: string;
    signOut: string;
  };
  // EN: Hero section / BN: হিরো সেকশন
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
  };
  // EN: Common UI elements / BN: সাধারণ UI উপাদান
  common: {
    orderNow: string;
    learnMore: string;
    viewAll: string;
    comingSoon: string;
    launchOffer: string;
    joinWaitlist: string;
    inquiry: string;
    price: string;
    features: string;
    popular: string;
    bestseller: string;
    loading: string;
    error: string;
    success: string;
    back: string;
    next: string;
    submit: string;
    cancel: string;
    close: string;
  };
  // EN: Auth / BN: অথেনটিকেশন
  auth: {
    signInTitle: string;
    signUpTitle: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    rememberMe: string;
    forgotPassword: string;
    noAccount: string;
    hasAccount: string;
    signInButton: string;
    signUpButton: string;
    orContinueWith: string;
  };
  // EN: Checkout / BN: চেকআউট
  checkout: {
    title: string;
    deliveryInfo: string;
    fullName: string;
    phoneNumber: string;
    address: string;
    city: string;
    notes: string;
    orderSummary: string;
    subtotal: string;
    deliveryFee: string;
    total: string;
    placeOrder: string;
    sendVia: string;
    whatsapp: string;
    messenger: string;
    emailOrder: string;
    freeDeliveryDigital: string;
    freeDeliveryThreshold: string;
    deliveryInfoNote: string;
  };
  // EN: Order tracking / BN: অর্ডার ট্র্যাকিং
  tracking: {
    title: string;
    orderId: string;
    trackButton: string;
    status: {
      pending: string;
      confirmed: string;
      processing: string;
      shipped: string;
      delivered: string;
    };
    estimatedDelivery: string;
    orderDetails: string;
  };
  // EN: Footer / BN: ফুটার
  footer: {
    tagline: string;
    quickLinks: string;
    support: string;
    contactUs: string;
    privacyPolicy: string;
    termsOfService: string;
    copyright: string;
  };
  // EN: Sections / BN: সেকশন
  sections: {
    featuredProducts: string;
    aiServices: string;
    physicalProducts: string;
    photoBooth: string;
    testimonials: string;
    faq: string;
    trustBadges: string;
  };
  // EN: Photo Booth / BN: ফটো বুথ
  photoBooth: {
    title: string;
    description: string;
    features: string;
    inquiryForm: string;
    eventType: string;
    eventDate: string;
    guestCount: string;
    message: string;
  };
}

// EN: English dictionary / BN: ইংরেজি ডিকশনারি
export const en: Dictionary = {
  nav: {
    home: 'Home',
    digitalProducts: 'Digital Products',
    aiServices: 'AI Services',
    gadgets: 'Gadgets',
    photoBooth: 'Photo Booth',
    trackOrder: 'Track Order',
    signIn: 'Sign In',
    signOut: 'Sign Out'
  },
  hero: {
    title: 'Transform Your Digital Future',
    subtitle: 'Premium digital products, AI services, and smart gadgets for the modern world. Experience innovation with Samonix.',
    cta: 'Explore Products',
    secondaryCta: 'Learn More'
  },
  common: {
    orderNow: 'Order Now',
    learnMore: 'Learn More',
    viewAll: 'View All',
    comingSoon: 'Coming Soon',
    launchOffer: 'Launch Offer',
    joinWaitlist: 'Join Waitlist',
    inquiry: 'Make Inquiry',
    price: 'Price',
    features: 'Features',
    popular: 'Popular',
    bestseller: 'Bestseller',
    loading: 'Loading...',
    error: 'Something went wrong',
    success: 'Success!',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    cancel: 'Cancel',
    close: 'Close'
  },
  auth: {
    signInTitle: 'Welcome Back',
    signUpTitle: 'Create Account',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    signInButton: 'Sign In',
    signUpButton: 'Create Account',
    orContinueWith: 'Or continue with'
  },
  checkout: {
    title: 'Checkout',
    deliveryInfo: 'Delivery Information',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    address: 'Delivery Address',
    city: 'City',
    notes: 'Order Notes (Optional)',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal',
    deliveryFee: 'Delivery Fee',
    total: 'Total',
    placeOrder: 'Place Order',
    sendVia: 'Send Order Via',
    whatsapp: 'WhatsApp',
    messenger: 'Messenger',
    emailOrder: 'Email',
    freeDeliveryDigital: 'Digital products have free delivery!',
    freeDeliveryThreshold: 'Free delivery on orders above ৳5000',
    deliveryInfoNote: 'Delivery charges apply only for physical products'
  },
  tracking: {
    title: 'Track Your Order',
    orderId: 'Order ID',
    trackButton: 'Track Order',
    status: {
      pending: 'Pending Review',
      confirmed: 'Confirmed',
      processing: 'Processing',
      shipped: 'Shipped',
      delivered: 'Delivered'
    },
    estimatedDelivery: 'Estimated Delivery',
    orderDetails: 'Order Details'
  },
  footer: {
    tagline: 'Your gateway to premium digital solutions',
    quickLinks: 'Quick Links',
    support: 'Support',
    contactUs: 'Contact Us',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    copyright: '© 2024 Samonix. All rights reserved.'
  },
  sections: {
    featuredProducts: 'Featured Products',
    aiServices: 'AI Services',
    physicalProducts: 'Smart Gadgets',
    photoBooth: 'Flashy Photo Booth',
    testimonials: 'What Our Clients Say',
    faq: 'Frequently Asked Questions',
    trustBadges: 'Trusted By'
  },
  photoBooth: {
    title: 'Flashy Photo Booth',
    description: 'Create unforgettable memories at your events with our premium photo booth service.',
    features: 'Service Features',
    inquiryForm: 'Make an Inquiry',
    eventType: 'Event Type',
    eventDate: 'Event Date',
    guestCount: 'Expected Guests',
    message: 'Your Message'
  }
};

// EN: Bangla dictionary / BN: বাংলা ডিকশনারি
export const bn: Dictionary = {
  nav: {
    home: 'হোম',
    digitalProducts: 'ডিজিটাল প্রোডাক্ট',
    aiServices: 'AI সেবা',
    gadgets: 'গ্যাজেট',
    photoBooth: 'ফটো বুথ',
    trackOrder: 'অর্ডার ট্র্যাক',
    signIn: 'সাইন ইন',
    signOut: 'সাইন আউট'
  },
  hero: {
    title: 'আপনার ডিজিটাল ভবিষ্যৎ রূপান্তর করুন',
    subtitle: 'আধুনিক বিশ্বের জন্য প্রিমিয়াম ডিজিটাল প্রোডাক্ট, AI সেবা এবং স্মার্ট গ্যাজেট। স্যামোনিক্সের সাথে উদ্ভাবন অনুভব করুন।',
    cta: 'প্রোডাক্ট দেখুন',
    secondaryCta: 'আরও জানুন'
  },
  common: {
    orderNow: 'এখনই অর্ডার করুন',
    learnMore: 'আরও জানুন',
    viewAll: 'সব দেখুন',
    comingSoon: 'শীঘ্রই আসছে',
    launchOffer: 'লঞ্চ অফার',
    joinWaitlist: 'ওয়েটলিস্টে যোগ দিন',
    inquiry: 'জিজ্ঞাসা করুন',
    price: 'মূল্য',
    features: 'বৈশিষ্ট্য',
    popular: 'জনপ্রিয়',
    bestseller: 'সেরা বিক্রি',
    loading: 'লোড হচ্ছে...',
    error: 'কিছু ভুল হয়েছে',
    success: 'সফল!',
    back: 'পিছনে',
    next: 'পরবর্তী',
    submit: 'জমা দিন',
    cancel: 'বাতিল',
    close: 'বন্ধ করুন'
  },
  auth: {
    signInTitle: 'স্বাগতম',
    signUpTitle: 'অ্যাকাউন্ট তৈরি করুন',
    name: 'পুরো নাম',
    email: 'ইমেইল ঠিকানা',
    phone: 'ফোন নম্বর',
    password: 'পাসওয়ার্ড',
    confirmPassword: 'পাসওয়ার্ড নিশ্চিত করুন',
    rememberMe: 'মনে রাখুন',
    forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
    noAccount: 'অ্যাকাউন্ট নেই?',
    hasAccount: 'ইতিমধ্যে অ্যাকাউন্ট আছে?',
    signInButton: 'সাইন ইন',
    signUpButton: 'অ্যাকাউন্ট তৈরি করুন',
    orContinueWith: 'অথবা দিয়ে চালিয়ে যান'
  },
  checkout: {
    title: 'চেকআউট',
    deliveryInfo: 'ডেলিভারি তথ্য',
    fullName: 'পুরো নাম',
    phoneNumber: 'ফোন নম্বর',
    address: 'ডেলিভারি ঠিকানা',
    city: 'শহর',
    notes: 'অর্ডার নোট (ঐচ্ছিক)',
    orderSummary: 'অর্ডার সারাংশ',
    subtotal: 'সাবটোটাল',
    deliveryFee: 'ডেলিভারি ফি',
    total: 'মোট',
    placeOrder: 'অর্ডার দিন',
    sendVia: 'অর্ডার পাঠান',
    whatsapp: 'হোয়াটসঅ্যাপ',
    messenger: 'মেসেঞ্জার',
    emailOrder: 'ইমেইল',
    freeDeliveryDigital: 'ডিজিটাল প্রোডাক্টে ফ্রি ডেলিভারি!',
    freeDeliveryThreshold: '৫০০০ টাকার উপরে অর্ডারে ফ্রি ডেলিভারি',
    deliveryInfoNote: 'ডেলিভারি চার্জ শুধু ফিজিক্যাল প্রোডাক্টের জন্য প্রযোজ্য'
  },
  tracking: {
    title: 'আপনার অর্ডার ট্র্যাক করুন',
    orderId: 'অর্ডার আইডি',
    trackButton: 'অর্ডার ট্র্যাক করুন',
    status: {
      pending: 'পর্যালোচনা অপেক্ষমাণ',
      confirmed: 'নিশ্চিত',
      processing: 'প্রক্রিয়াকরণ',
      shipped: 'পাঠানো হয়েছে',
      delivered: 'ডেলিভার হয়েছে'
    },
    estimatedDelivery: 'আনুমানিক ডেলিভারি',
    orderDetails: 'অর্ডার বিবরণ'
  },
  footer: {
    tagline: 'প্রিমিয়াম ডিজিটাল সমাধানের আপনার গেটওয়ে',
    quickLinks: 'দ্রুত লিঙ্ক',
    support: 'সাপোর্ট',
    contactUs: 'যোগাযোগ করুন',
    privacyPolicy: 'গোপনীয়তা নীতি',
    termsOfService: 'পরিষেবার শর্তাবলী',
    copyright: '© ২০২৪ স্যামোনিক্স। সর্বস্বত্ব সংরক্ষিত।'
  },
  sections: {
    featuredProducts: 'ফিচার্ড প্রোডাক্ট',
    aiServices: 'AI সেবা',
    physicalProducts: 'স্মার্ট গ্যাজেট',
    photoBooth: 'ফ্ল্যাশি ফটো বুথ',
    testimonials: 'আমাদের ক্লায়েন্টরা কী বলেন',
    faq: 'সাধারণ প্রশ্নাবলী',
    trustBadges: 'বিশ্বস্ত'
  },
  photoBooth: {
    title: 'ফ্ল্যাশি ফটো বুথ',
    description: 'আমাদের প্রিমিয়াম ফটো বুথ সার্ভিসের মাধ্যমে আপনার ইভেন্টে অবিস্মরণীয় স্মৃতি তৈরি করুন।',
    features: 'সার্ভিস বৈশিষ্ট্য',
    inquiryForm: 'জিজ্ঞাসা করুন',
    eventType: 'ইভেন্টের ধরন',
    eventDate: 'ইভেন্টের তারিখ',
    guestCount: 'প্রত্যাশিত অতিথি',
    message: 'আপনার বার্তা'
  }
};

// EN: Get dictionary by locale / BN: লোকেল অনুযায়ী ডিকশনারি পান
export const getDictionary = (locale: Locale): Dictionary => {
  return locale === 'bn' ? bn : en;
};

// EN: Available locales / BN: উপলব্ধ লোকেল
export const locales: Locale[] = ['en', 'bn'];

// EN: Default locale / BN: ডিফল্ট লোকেল
export const defaultLocale: Locale = 'en';
