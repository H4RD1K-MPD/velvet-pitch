import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('Pricing', 'Velvet Pitch pricing for brands and creators in India: free to start, transparent plans, GST invoices and Razorpay or Cashfree checkout.', '/pricing/');

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
