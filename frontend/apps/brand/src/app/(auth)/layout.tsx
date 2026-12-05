import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { noIndex } from '@/lib/seo';
import { AuthShell } from './shell';

export const metadata: Metadata = { robots: noIndex };

export default function RouteLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
