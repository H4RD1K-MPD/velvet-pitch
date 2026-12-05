import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const routes: { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/pricing/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/trending/', priority: 0.7, changeFrequency: 'daily' },
  { path: '/legal/privacy/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/legal/terms/', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({ url: `${siteUrl}${r.path}`, lastModified, changeFrequency: r.changeFrequency, priority: r.priority }));
}
