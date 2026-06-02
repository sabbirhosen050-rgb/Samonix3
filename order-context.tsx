'use client';

/**
 * EN: Order context for cart and order management
 * BN: কার্ট এবং অর্ডার ম্যানেজমেন্টের জন্য অর্ডার কনটেক্সট
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Product } from '@/data/products';
import { siteConfig } from '@/data/site-config';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: {
    name: string;
    phone: string;
    address: string;
    city: string;
    notes?: string;
  };
  status: OrderStatus;
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  estimatedDelivery?: string;
}

interface OrderContextType {
  cart: CartItem[];
  orders: Order[];
  allOrders: Order[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getDeliveryFee: (city: string) => number;
  createOrder: (customerInfo: Order['customerInfo']) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  generateOrderMessage: (order: Order, locale: 'en' | 'bn') => string;
  generateWhatsAppUrl: (order: Order, locale: 'en' | 'bn') => string;
  generateMessengerUrl: () => string;
  generateEmailUrl: (order: Order, locale: 'en' | 'bn') => string;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

// EN: Storage keys / BN: স্টোরেজ কী
const CART_STORAGE_KEY = 'samonix-cart';
const ORDERS_STORAGE_KEY = 'samonix-orders';
const ALL_ORDERS_STORAGE_KEY = 'samonix-all-orders'; // EN: For admin / BN: অ্যাডমিনের জন্য

export function OrderProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]); // EN: All orders for admin / BN: অ্যাডমিনের জন্য সব অর্ডার

  // EN: Load cart and orders from storage / BN: স্টোরেজ থেকে কার্ট এবং অর্ডার লোড করুন
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
    
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {
        localStorage.removeItem(ORDERS_STORAGE_KEY);
      }
    }
    
    // EN: Load all orders for admin / BN: অ্যাডমিনের জন্য সব অর্ডার লোড করুন
    const savedAllOrders = localStorage.getItem(ALL_ORDERS_STORAGE_KEY);
    if (savedAllOrders) {
      try {
        setAllOrders(JSON.parse(savedAllOrders));
      } catch {
        localStorage.removeItem(ALL_ORDERS_STORAGE_KEY);
      }
    }
  }, []);

  // EN: Save cart to storage / BN: কার্ট স্টোরেজে সেভ করুন
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // EN: Save orders to storage / BN: অর্ডার স্টোরেজে সেভ করুন
  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  // EN: Save all orders to storage (for admin) / BN: সব অর্ডার স্টোরেজে সেভ করুন (অ্যাডমিনের জন্য)
  useEffect(() => {
    localStorage.setItem(ALL_ORDERS_STORAGE_KEY, JSON.stringify(allOrders));
  }, [allOrders]);

  // EN: Add product to cart / BN: কার্টে প্রোডাক্ট যোগ করুন
  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  // EN: Remove product from cart / BN: কার্ট থেকে প্রোডাক্ট সরান
  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  // EN: Update quantity / BN: পরিমাণ আপডেট করুন
  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // EN: Clear cart / BN: কার্ট খালি করুন
  const clearCart = () => {
    setCart([]);
  };

  // EN: Get cart total / BN: কার্ট টোটাল নিন
  const getCartTotal = (): number => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  /**
   * EN: Get delivery fee based on city and product types
   * BN: শহর এবং প্রোডাক্ট টাইপ অনুযায়ী ডেলিভারি ফি নিন
   * 
   * ডেলিভারি ফি লজিক (Delivery Fee Logic):
   * --------------------------------
   * ১. ডিজিটাল প্রোডাক্ট (digital) = কোনো ডেলিভারি চার্জ নেই (No delivery charge)
   * ২. AI সার্ভিস (ai_service) = কোনো ডেলিভারি চার্জ নেই (No delivery charge)  
   * ৩. ফিজিক্যাল প্রোডাক্ট (physical) = ডেলিভারি চার্জ আছে (Delivery charge applies)
   * ৪. ফটো বুথ (photo_booth) = ডেলিভারি চার্জ আছে (Delivery charge applies)
   * 
   * ফ্রি ডেলিভারি থ্রেশহোল্ড: ৫০০০ টাকার উপরে অর্ডারে ফ্রি ডেলিভারি
   */
  const getDeliveryFee = (city: string): number => {
    // EN: Check if cart has only digital products or AI services (no delivery needed)
    // BN: চেক করুন কার্টে শুধু ডিজিটাল প্রোডাক্ট বা AI সার্ভিস আছে কিনা (ডেলিভারি লাগবে না)
    const hasOnlyDigitalProducts = cart.every(
      item => item.product.type === 'digital' || item.product.type === 'ai_service'
    );
    
    // EN: If only digital products, no delivery fee
    // BN: যদি শুধু ডিজিটাল প্রোডাক্ট থাকে, কোনো ডেলিভারি ফি নেই
    if (hasOnlyDigitalProducts) {
      return 0;
    }
    
    // EN: Calculate total for physical products only
    // BN: শুধু ফিজিক্যাল প্রোডাক্টের জন্য টোটাল হিসাব করুন
    const physicalProductsTotal = cart.reduce((total, item) => {
      if (item.product.type === 'physical' || item.product.type === 'photo_booth') {
        return total + item.product.price * item.quantity;
      }
      return total;
    }, 0);
    
    // EN: If no physical products, no delivery fee
    // BN: যদি কোনো ফিজিক্যাল প্রোডাক্ট না থাকে, কোনো ডেলিভারি ফি নেই
    if (physicalProductsTotal === 0) {
      return 0;
    }
    
    // EN: Free delivery for orders above threshold
    // BN: থ্রেশহোল্ডের উপরে অর্ডারের জন্য ফ্রি ডেলিভারি
    if (physicalProductsTotal >= siteConfig.business.freeDeliveryThreshold) {
      return 0;
    }
    
    // EN: Check if city is Dhaka for different rates
    // BN: বিভিন্ন রেটের জন্য শহর ঢাকা কিনা চেক করুন
    const isDhaka = city.toLowerCase().includes('dhaka') || city.toLowerCase().includes('ঢাকা');
    
    // EN: Return appropriate delivery fee based on location
    // BN: লোকেশন অনুযায়ী উপযুক্ত ডেলিভারি ফি রিটার্ন করুন
    // ঢাকার ভেতরে: ৬০ টাকা | ঢাকার বাইরে: ১২০ টাকা
    return isDhaka ? siteConfig.business.deliveryFee : siteConfig.business.deliveryFeeOutside;
  };

  // EN: Create a new order / BN: নতুন অর্ডার তৈরি করুন
  const createOrder = (customerInfo: Order['customerInfo']): Order => {
    const subtotal = getCartTotal();
    const deliveryFee = getDeliveryFee(customerInfo.city);
    
    const newOrder: Order = {
      id: `SMX-${Date.now().toString(36).toUpperCase()}`,
      items: [...cart],
      customerInfo,
      status: 'pending',
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()
    };

    setOrders(prevOrders => [...prevOrders, newOrder]);
    clearCart();
    
    return newOrder;
  };

  // EN: Get order by ID / BN: ID দিয়ে অর্ডার নিন
  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find(order => order.id === orderId);
  };

  // EN: Generate order message for messaging / BN: মেসেজিংয়ের জন্য অর্ডার মেসেজ তৈরি করুন
  const generateOrderMessage = (order: Order, locale: 'en' | 'bn'): string => {
    const isEnglish = locale === 'en';
    
    const itemsList = order.items
      .map(item => `• ${item.product.title[locale]} x${item.quantity} - ${siteConfig.business.currencySymbol}${item.product.price * item.quantity}`)
      .join('\n');

    if (isEnglish) {
      return `🛒 *NEW ORDER - SAMONIX*
━━━━━━━━━━━━━━━━━━

📋 *Order ID:* ${order.id}

📦 *Items:*
${itemsList}

━━━━━━━━━━━━━━━━━━
💰 Subtotal: ${siteConfig.business.currencySymbol}${order.subtotal}
🚚 Delivery: ${siteConfig.business.currencySymbol}${order.deliveryFee}
*💵 Total: ${siteConfig.business.currencySymbol}${order.total}*
━━━━━━━━━━━━━━━━━━

👤 *Customer Details:*
Name: ${order.customerInfo.name}
Phone: ${order.customerInfo.phone}
Address: ${order.customerInfo.address}
City: ${order.customerInfo.city}
${order.customerInfo.notes ? `Notes: ${order.customerInfo.notes}` : ''}

📅 Order Date: ${new Date(order.createdAt).toLocaleDateString()}`;
    }

    return `🛒 *নতুন অর্ডার - স্যামোনিক্স*
━━━━━━━━━━━━━━━━━━

📋 *অর্ডার আইডি:* ${order.id}

📦 *আইটেম:*
${itemsList}

━━━━━━━━━━━━━━━━━━
💰 সাবটোটাল: ${siteConfig.business.currencySymbol}${order.subtotal}
🚚 ডেলিভারি: ${siteConfig.business.currencySymbol}${order.deliveryFee}
*💵 মোট: ${siteConfig.business.currencySymbol}${order.total}*
━━━━━━━━━━━━━━━━━━

👤 *গ্রাহক তথ্য:*
নাম: ${order.customerInfo.name}
ফোন: ${order.customerInfo.phone}
ঠিকানা: ${order.customerInfo.address}
শহর: ${order.customerInfo.city}
${order.customerInfo.notes ? `নোট: ${order.customerInfo.notes}` : ''}

📅 অর্ডারের তারিখ: ${new Date(order.createdAt).toLocaleDateString('bn-BD')}`;
  };

  // EN: Generate WhatsApp URL / BN: WhatsApp URL তৈরি করুন
  const generateWhatsAppUrl = (order: Order, locale: 'en' | 'bn'): string => {
    const message = encodeURIComponent(generateOrderMessage(order, locale));
    return `https://wa.me/${siteConfig.contact.whatsapp.replace(/\+/g, '')}?text=${message}`;
  };

  // EN: Generate Messenger URL / BN: Messenger URL তৈরি করুন
  const generateMessengerUrl = (): string => {
    return `https://m.me/${siteConfig.contact.messenger}`;
  };

  // EN: Generate Email URL / BN: Email URL তৈরি করুন
  const generateEmailUrl = (order: Order, locale: 'en' | 'bn'): string => {
    const subject = encodeURIComponent(locale === 'en' ? `New Order - ${order.id}` : `নতুন অর্ডার - ${order.id}`);
    const body = encodeURIComponent(generateOrderMessage(order, locale).replace(/\*/g, ''));
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <OrderContext.Provider value={{
      cart,
      orders,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getDeliveryFee,
      createOrder,
      getOrderById,
      generateOrderMessage,
      generateWhatsAppUrl,
      generateMessengerUrl,
      generateEmailUrl
    }}>
      {children}
    </OrderContext.Provider>
  );
}

// EN: Hook to use order context / BN: order কনটেক্সট ব্যবহার করার হুক
export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
