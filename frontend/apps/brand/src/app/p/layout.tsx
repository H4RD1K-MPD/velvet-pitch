import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('Brand page', 'Public brand page on Velvet Pitch: campaigns, collaborations and creator partnerships.', '/p/');

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
