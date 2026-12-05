import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('Creator profile', 'Public creator profile on Velvet Pitch: verified socials, portfolio, rate card and trust score for brand collaborations.', '/c/');

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
