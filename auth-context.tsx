'use client';

/**
 * EN: Authentication context for user session management with Admin role support
 * BN: অ্যাডমিন রোল সাপোর্ট সহ ইউজার সেশন ম্যানেজমেন্টের জন্য অথেনটিকেশন কনটেক্সট
 * 
 * এই ফাইল পরিবর্তন করলে প্রভাবিত হবে:
 * - ইউজার লগইন/সাইনআপ
 * - অ্যাডমিন অ্যাক্সেস কন্ট্রোল
 * - সব অথেনটিকেশন সম্পর্কিত ফিচার
 * 
 * রোল সিস্টেম (Role System):
 * - 'customer' = সাধারণ গ্রাহক (শুধু প্রোডাক্ট ও অর্ডার দেখতে পারবে)
 * - 'admin' = অ্যাডমিন (সব কিছু দেখতে ও পরিবর্তন করতে পারবে)
 * 
 * অ্যাডমিন লগইন ক্রেডেনশিয়াল:
 * - Email: admin@samonix.com
 * - Password: admin123
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// EN: User roles / BN: ইউজার রোল
export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signUp: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; message: string }>;
  signOut: () => void;
  adminSignIn: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// EN: Storage keys / BN: স্টোরেজ কী
const USER_STORAGE_KEY = 'samonix-user';

/**
 * EN: Default admin credentials (change in production)
 * BN: ডিফল্ট অ্যাডমিন ক্রেডেনশিয়াল (প্রোডাকশনে পরিবর্তন করুন)
 * 
 * অ্যাডমিন ক্রেডেনশিয়াল পরিবর্তন করতে:
 * - নিচের ADMIN_CREDENTIALS অবজেক্ট পরিবর্তন করুন
 */
const ADMIN_CREDENTIALS = {
  email: 'admin@samonix.com',
  password: 'admin123',
  name: 'Samonix Admin',
  phone: '+8801700000000'
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * EN: Load user from storage on mount
   * BN: মাউন্টে স্টোরেজ থেকে ইউজার লোড করুন
   */
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY);
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  /**
   * EN: Customer sign in function
   * BN: কাস্টমার সাইন ইন ফাংশন
   * 
   * এই ফাংশন শুধু কাস্টমারদের জন্য
   * অ্যাডমিন লগইন করতে পারবে না এই ফাংশন দিয়ে
   */
  const signIn = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    // EN: Simulate API call / BN: API কল সিমুলেট করুন
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // EN: Prevent admin login through customer portal
    // BN: কাস্টমার পোর্টাল দিয়ে অ্যাডমিন লগইন বন্ধ করুন
    if (email === ADMIN_CREDENTIALS.email) {
      setIsLoading(false);
      return { 
        success: false, 
        message: 'Please use admin login portal' 
      };
    }
    
    // EN: Check if user exists in localStorage
    // BN: ইউজার localStorage এ আছে কিনা চেক করুন
    const usersData = localStorage.getItem('samonix-users');
    const users = usersData ? JSON.parse(usersData) : [];
    
    const foundUser = users.find((u: User & { password: string }) => 
      u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      // EN: Ensure customer role / BN: কাস্টমার রোল নিশ্চিত করুন
      const customerUser = { ...userWithoutPassword, role: 'customer' as UserRole };
      setUser(customerUser);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(customerUser));
      setIsLoading(false);
      return { success: true, message: 'Login successful' };
    }
    
    setIsLoading(false);
    return { success: false, message: 'Invalid email or password' };
  };

  /**
   * EN: Admin sign in function (separate from customer login)
   * BN: অ্যাডমিন সাইন ইন ফাংশন (কাস্টমার লগইন থেকে আলাদা)
   * 
   * শুধু অ্যাডমিনরা এই ফাংশন ব্যবহার করতে পারবে
   * কাস্টমার ক্রেডেনশিয়াল এখানে কাজ করবে না
   */
  const adminSignIn = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    // EN: Simulate API call / BN: API কল সিমুলেট করুন
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // EN: Check admin credentials / BN: অ্যাডমিন ক্রেডেনশিয়াল চেক করুন
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        id: 'admin-001',
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        phone: ADMIN_CREDENTIALS.phone,
        role: 'admin'
      };
      setUser(adminUser);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(adminUser));
      setIsLoading(false);
      return { success: true, message: 'Admin login successful' };
    }
    
    setIsLoading(false);
    return { success: false, message: 'Invalid admin credentials' };
  };

  /**
   * EN: Sign up function (for customers only)
   * BN: সাইন আপ ফাংশন (শুধু কাস্টমারদের জন্য)
   * 
   * নতুন ইউজার সবসময় 'customer' রোল পাবে
   * অ্যাডমিন একাউন্ট সাইনআপ দিয়ে তৈরি করা যাবে না
   */
  const signUp = async (name: string, email: string, phone: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    // EN: Simulate API call / BN: API কল সিমুলেট করুন
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // EN: Prevent registration with admin email
    // BN: অ্যাডমিন ইমেইল দিয়ে রেজিস্ট্রেশন বন্ধ করুন
    if (email === ADMIN_CREDENTIALS.email) {
      setIsLoading(false);
      return { success: false, message: 'This email is not available' };
    }
    
    // EN: Get existing users / BN: বিদ্যমান ইউজারদের নিন
    const usersData = localStorage.getItem('samonix-users');
    const users = usersData ? JSON.parse(usersData) : [];
    
    // EN: Check if email already exists / BN: ইমেইল ইতিমধ্যে আছে কিনা চেক করুন
    if (users.some((u: User) => u.email === email)) {
      setIsLoading(false);
      return { success: false, message: 'Email already registered' };
    }
    
    // EN: Create new customer user / BN: নতুন কাস্টমার ইউজার তৈরি করুন
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      password,
      role: 'customer' as UserRole
    };
    
    // EN: Save to users list / BN: ইউজার লিস্টে সেভ করুন
    users.push(newUser);
    localStorage.setItem('samonix-users', JSON.stringify(users));
    
    // EN: Set current user (without password) / BN: বর্তমান ইউজার সেট করুন (পাসওয়ার্ড ছাড়া)
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userWithoutPassword));
    
    setIsLoading(false);
    return { success: true, message: 'Account created successfully' };
  };

  /**
   * EN: Sign out function
   * BN: সাইন আউট ফাংশন
   */
  const signOut = () => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      isLoading,
      signIn,
      signUp,
      signOut,
      adminSignIn
    }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * EN: Hook to use auth context
 * BN: auth কনটেক্সট ব্যবহার করার হুক
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
