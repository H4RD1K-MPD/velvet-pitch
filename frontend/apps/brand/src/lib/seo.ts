import type { Metadata } from 'next';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetpitch.hy8red.in').replace(/\/+$/, '');

export const noIndex: Metadata['robots'] = { index: false, follow: false, nocache: true };

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · Velvet Pitch`, description, url: path, siteName: 'Velvet Pitch', locale: 'en_IN', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: `${title} · Velvet Pitch`, description, images: ['/og.png'] },
  };
}

export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
