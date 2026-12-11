import type { Metadata, Viewport } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import localFont from 'next/font/local';
import { siteUrl } from '@/lib/seo';
import { Providers } from '@/components/providers';
import './globals.css';

const figtree = Figtree({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-figtree',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
});

const brandFont = localFont({
  src: '../../public/fonts/GreatVibes-Regular.ttf',
  variable: '--font-brand',
  display: 'swap',
  preload: true,
  weight: '400',
});

const defaultTitle = 'Velvet Pitch — Creator & Brand Influencer Marketplace (India)';
const description = 'Velvet Pitch connects Indian brands with verified creators for paid and barter campaigns, with trust scores, live post tracking, KYC payouts and GST invoices.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: '%s · Velvet Pitch' },
  description,
  keywords: ['influencer marketing India', 'creator marketplace', 'brand collaborations', 'influencer campaigns', 'barter collaborations', 'Instagram creators', 'YouTube creators', 'UGC creators', 'creator payouts', 'Velvet Pitch'],
  authors: [{ name: 'Hardik Kolge', url: 'https://hy8red.in' }],
  creator: 'Hardik Kolge',
  publisher: 'Velvet Pitch',
  applicationName: 'Velvet Pitch',
  category: 'business',
  alternates: { canonical: '/' },
  appleWebApp: { title: 'Velvet Pitch', capable: true, statusBarStyle: 'default' },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#D6277F' }],
  },
  openGraph: {
    title: defaultTitle,
    siteName: 'Velvet Pitch',
    description,
    url: '/',
    locale: 'en_IN',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Velvet Pitch — creator campaigns, made effortless' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: defaultTitle, description, images: ['/og.png'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#D6277F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="velvet" className={`${figtree.variable} ${fraunces.variable} ${brandFont.variable}`}>
      <body className="bg-velvet antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
