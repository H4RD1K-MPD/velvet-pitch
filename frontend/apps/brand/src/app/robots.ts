import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/v1', '/docs', '/__mail', '/__emu', '/creator/', '/dashboard', '/campaigns', '/settings', '/messages', '/billing', '/payments', '/login', '/signup', '/forgot', '/reset', '/verify-otp', '/mfa', '/space', '/invite'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
