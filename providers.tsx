'use client';

/**
 * EN: Client-side providers wrapper for context providers
 * BN: কনটেক্সট প্রোভাইডারদের জন্য ক্লায়েন্ট-সাইড প্রোভাইডার র‍্যাপার
 */

import { type ReactNode } from 'react';
import { I18nProvider } from '@/contexts/i18n-context';
import { AuthProvider } from '@/contexts/auth-context';
import { OrderProvider } from '@/contexts/order-context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <OrderProvider>
          {children}
        </OrderProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
