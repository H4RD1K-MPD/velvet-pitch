import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: { absolute: 'Velvet Pitch — Creator & Brand Influencer Marketplace (India)' },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
