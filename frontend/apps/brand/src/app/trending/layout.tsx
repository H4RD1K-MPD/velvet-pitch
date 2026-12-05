import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('Trending', 'Trending Indian creators and campaigns on Velvet Pitch, ranked by verified views, engagement and trust scores.', '/trending/');

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
