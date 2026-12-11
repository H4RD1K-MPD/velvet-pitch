'use client';

import { http } from '@velvet/api-client';
import { ThemeToggle, VelvetLogo, pillButtonClass } from '@velvet/ui';
import { useAuth } from '@velvet/web-auth';
import { useQuery } from '@tanstack/react-query';
import { AtSign, Gamepad2, LifeBuoy, Mail, MapPin, Menu, MessageCircle, Phone, Play, Send, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { routes } from '@/lib/routes';

/** Single source of truth for the brand tagline (hero, footer, SSR and hydrated render). */
export const TAGLINE = 'Where creators and brands make campaigns happen.';

type Link_ = string | null;

export interface SiteInfo {
  about: { name: string | null; tagline: string | null; description: string | null };
  apps: { iosUrl: Link_; androidUrl: Link_; webUrl: Link_ };
  legal: { privacyUrl: Link_; termsUrl: Link_; licenseUrl: Link_; agreementUrl: Link_; refundUrl: Link_; cookiesUrl: Link_ };
  socials: Record<'facebook' | 'instagram' | 'linkedin' | 'x' | 'youtube' | 'threads' | 'whatsapp' | 'telegram' | 'discord' | 'github', Link_>;
  contact: { email: Link_; phone: Link_; address: Link_; supportUrl: Link_ };
  maker: { name: string | null; role: string | null; portfolioUrl: Link_; note: string | null };
  stats: { creators: number | null; brands: number | null; campaigns: number | null; paidOutInr: number | null };
}

export const fallbackSiteInfo: SiteInfo = {
  about: {
    name: 'Velvet Pitch',
    tagline: TAGLINE,
    description:
      'Velvet Pitch connects brands with verified Indian creators. Post campaigns, review applications, chat securely, track live posts and pay out with GST invoices — all in one place.',
  },
  apps: { iosUrl: null, androidUrl: null, webUrl: null },
  legal: { privacyUrl: null, termsUrl: null, licenseUrl: null, agreementUrl: null, refundUrl: null, cookiesUrl: null },
  socials: { facebook: null, instagram: null, linkedin: null, x: null, youtube: null, threads: null, whatsapp: null, telegram: null, discord: null, github: null },
  contact: { email: null, phone: null, address: null, supportUrl: null },
  maker: { name: null, role: null, portfolioUrl: null, note: null },
  stats: { creators: null, brands: null, campaigns: null, paidOutInr: null },
};

export function mergeSiteInfo(d: Partial<SiteInfo> | undefined): SiteInfo {
  if (!d) return fallbackSiteInfo;
  const fb = fallbackSiteInfo;
  return {
    // Name/tagline/description stay fixed so SSR and hydrated markup are identical.
    about: fb.about,
    apps: { ...fb.apps, ...d.apps },
    legal: { ...fb.legal, ...d.legal },
    socials: { ...fb.socials, ...d.socials },
    contact: { ...fb.contact, ...d.contact },
    maker: { ...fb.maker, ...d.maker },
    stats: { ...fb.stats, ...d.stats },
  };
}

export function useSiteInfo() {
  const q = useQuery({
    queryKey: ['public', 'site-info'],
    queryFn: () => http.get<SiteInfo>('/public/site-info'),
    staleTime: 5 * 60_000,
    retry: 1,
  });
  return { ...q, info: mergeSiteInfo(q.data) };
}

function isExternal(url: string) {
  return !url.startsWith('/');
}

export function SmartLink({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  if (isExternal(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} aria-label={label}>
      {children}
    </Link>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

const socialMeta: { key: keyof SiteInfo['socials']; label: string; icon: ReactNode }[] = [
  { key: 'facebook', label: 'Facebook', icon: <span className="text-label font-bold">f</span> },
  { key: 'instagram', label: 'Instagram', icon: <InstagramIcon /> },
  { key: 'linkedin', label: 'LinkedIn', icon: <span className="text-caption font-bold">in</span> },
  { key: 'x', label: 'X', icon: <span className="text-label font-bold">𝕏</span> },
  { key: 'youtube', label: 'YouTube', icon: <Play /> },
  { key: 'threads', label: 'Threads', icon: <AtSign /> },
  { key: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle /> },
  { key: 'telegram', label: 'Telegram', icon: <Send /> },
  { key: 'discord', label: 'Discord', icon: <Gamepad2 /> },
  { key: 'github', label: 'GitHub', icon: <GithubIcon /> },
];

const legalMeta: { key: keyof SiteInfo['legal']; label: string }[] = [
  { key: 'privacyUrl', label: 'Privacy' },
  { key: 'termsUrl', label: 'Terms' },
  { key: 'licenseUrl', label: 'Licence' },
  { key: 'agreementUrl', label: 'Agreement' },
  { key: 'refundUrl', label: 'Refunds' },
  { key: 'cookiesUrl', label: 'Cookies' },
];

/** Nav order mirrors the landing page section order. */
const navItems = [
  { id: 'about', label: 'About' },
  { id: 'how', label: 'How it works' },
  { id: 'plans', label: 'Plans' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export interface SiteChromeProps {
  /** Prefix for section links: '' on the landing page ("#about"), '/' elsewhere ("/#about"). */
  sectionBase?: string;
}

export function SiteHeader({ sectionBase = '' }: SiteChromeProps) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = 'px-2 text-label text-on-surface-variant hover:text-on-surface';
  return (
    <header className="sticky top-0 z-50 -mx-4 border-b border-outline/30 bg-surface-solid/70 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex items-center justify-between gap-3 py-3">
        <Link href={routes.home} aria-label="Velvet Pitch home" className="min-w-0">
          <VelvetLogo size={30} />
        </Link>
        <nav aria-label="Site" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((n) => (
              <li key={n.id}>
                <Link href={`${sectionBase}#${n.id}`} className={linkClass}>{n.label}</Link>
              </li>
            ))}
          </ul>
          <ThemeToggle variant="icon" size="sm" labels={{ light: 'Light', dark: 'Dark' }} />
          <Link href={user ? routes.space : routes.login} className={`${pillButtonClass({ size: 'sm', variant: 'ghost' })} hidden sm:inline-flex`}>
            {user ? 'Open app' : 'Sign in'}
          </Link>
          <button
            ref={btnRef}
            type="button"
            className="grid size-10 place-items-center rounded-full text-on-surface hover:bg-surface-muted lg:hidden [&_svg]:size-5"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </div>
      <div id={menuId} hidden={!open} className="pb-4 lg:hidden">
        <ul className="grid gap-1">
          {navItems.map((n) => (
            <li key={n.id}>
              <Link href={`${sectionBase}#${n.id}`} onClick={() => setOpen(false)} className="block rounded-card px-3 py-2.5 text-body text-on-surface hover:bg-surface-muted">
                {n.label}
              </Link>
            </li>
          ))}
          <li className="sm:hidden">
            <Link href={user ? routes.space : routes.login} onClick={() => setOpen(false)} className="block rounded-card px-3 py-2.5 text-body font-semibold text-accent-text hover:bg-surface-muted">
              {user ? 'Open app' : 'Sign in'}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

export function SiteFooter({ info, sectionBase = '' }: { info: SiteInfo } & SiteChromeProps) {
  const legal = legalMeta.filter((l) => info.legal[l.key]);
  const socials = socialMeta.filter((s) => info.socials[s.key]);
  const { contact } = info;
  const hasContact = Boolean(contact.email || contact.phone || contact.address || contact.supportUrl);
  return (
    <footer className="border-t border-outline/60 py-10">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="min-w-0 space-y-3">
          <VelvetLogo size={32} />
          <p className="text-body-sm text-on-surface-variant">{TAGLINE}</p>
          {socials.length ? (
            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={info.socials[s.key]!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="grid size-9 place-items-center rounded-full border border-outline/60 bg-surface-solid/70 text-on-surface transition-colors hover:border-accent hover:text-accent-text [&_svg]:size-4"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <nav aria-label="Product" className="space-y-2">
          <p className="text-label font-semibold text-on-surface">Product</p>
          <ul className="space-y-1.5 text-body-sm text-on-surface-variant">
            <li><Link className="hover:text-on-surface" href={routes.pricing}>Pricing</Link></li>
            <li><Link className="hover:text-on-surface" href="/about/">About</Link></li>
            <li><Link className="hover:text-on-surface" href={routes.signup}>Create account</Link></li>
            <li><Link className="hover:text-on-surface" href={routes.login}>Sign in</Link></li>
          </ul>
        </nav>
        <div className="grid min-w-0 gap-8 sm:col-span-2 sm:grid-cols-2 lg:col-span-1">
          <nav aria-label="Legal" className="space-y-2">
            <p className="text-label font-semibold text-on-surface">Legal</p>
            <ul className="space-y-1.5 text-body-sm text-on-surface-variant">
              {legal.length ? (
                legal.map((l) => (
                  <li key={l.key}>
                    <SmartLink className="hover:text-on-surface" href={info.legal[l.key]!}>
                      {l.label}
                    </SmartLink>
                  </li>
                ))
              ) : (
                <>
                  <li><Link className="hover:text-on-surface" href="/legal/terms/">Terms</Link></li>
                  <li><Link className="hover:text-on-surface" href="/legal/privacy/">Privacy</Link></li>
                </>
              )}
            </ul>
          </nav>
          <address className="min-w-0 space-y-2 not-italic">
            <p className="text-label font-semibold text-on-surface">Contact</p>
            <ul className="space-y-1.5 text-body-sm text-on-surface-variant [&_svg]:size-4 [&_svg]:shrink-0">
              {contact.email ? (
                <li><a className="flex items-center gap-2 break-all hover:text-on-surface" href={`mailto:${contact.email}`}><Mail />{contact.email}</a></li>
              ) : null}
              {contact.phone ? (
                <li><a className="flex items-center gap-2 hover:text-on-surface" href={`tel:${contact.phone.replace(/\s+/g, '')}`}><Phone />{contact.phone}</a></li>
              ) : null}
              {contact.address ? <li className="flex gap-2"><MapPin className="mt-0.5" />{contact.address}</li> : null}
              {contact.supportUrl ? (
                <li><SmartLink className="flex items-center gap-2 hover:text-on-surface" href={contact.supportUrl}><LifeBuoy />Help & support</SmartLink></li>
              ) : null}
              {hasContact ? null : (
                <li><Link className="flex items-center gap-2 hover:text-on-surface" href={`${sectionBase}#contact`}><Mail />Send a message</Link></li>
              )}
            </ul>
          </address>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-2 border-t border-outline/40 pt-6 text-caption text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {info.about.name} · Made by{' '}
          <a href="https://hy8red.in" target="_blank" rel="me noopener" className="font-semibold text-accent-text hover:underline">
            Hardik Kolge · hy8red.in
          </a>
        </p>
        <p className="min-w-0">
          Built with{' '}
          <a href="https://hy8red.in" target="_blank" rel="me noopener" className="font-semibold text-accent-text hover:underline">
            HY8RED
          </a>
        </p>
      </div>
    </footer>
  );
}
