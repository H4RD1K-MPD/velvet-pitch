'use client';

import { GlassCard, pillButtonClass } from '@velvet/ui';
import { ArrowRight, Mail } from 'lucide-react';
import type { SiteInfo } from './site-chrome';

export const aboutParagraphs = [
  'Velvet Pitch is a full creator–brand collaboration platform. Brands post paid or barter campaigns, review applicants with trust scores and real audience data, chat securely, track live posts and pay through KYC-verified payouts with GST invoices. Creators build a showcase profile and media kit, discover campaigns and trending brands, apply with gems and credits, deliver content and get paid straight to their account.',
  'Under the hood it is a NestJS + Postgres backend, Next.js web apps for brands, creators and admins, and a Flutter mobile app with the same features as the web. An admin console covers approvals, KYC, trust & safety, moderation, payouts, discrepancies, monetization (plans, packs, coupons, boosts), privacy requests, audit logs and staff roles with MFA.',
  'The entire project is open source and free to copy, fork and reuse. Every screen, animation and flow on this site is part of that codebase.',
];

const makerSocials = [
  { label: 'Instagram', handle: '@__h4rdik__', href: 'https://instagram.com/__h4rdik__' },
  { label: 'GitHub', handle: 'ZUXXSU', href: 'https://github.com/ZUXXSU' },
  { label: 'Figma', handle: 'All screens', href: 'https://www.figma.com/design/nOieJmZpzrvaHFSxsBbjOK' },
  { label: 'Portfolio', handle: 'hy8red.in', href: 'https://hy8red.in' },
];

/** "Made by" card, moved off the landing page onto /about. */
export function MakerCard({ info }: { info: SiteInfo }) {
  return (
    <GlassCard radius="xl" padding="lg">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {makerSocials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel={s.label === 'Portfolio' ? 'me noopener' : 'noopener noreferrer'} className={pillButtonClass({ variant: 'ghost' })}>
            {s.label} · {s.handle}
          </a>
        ))}
        {info.maker.portfolioUrl ? (
          <a href={info.maker.portfolioUrl} target="_blank" rel="noopener noreferrer" className={pillButtonClass({})}>
            Portfolio <ArrowRight className="size-4" />
          </a>
        ) : null}
        {info.contact.email ? (
          <a href={`mailto:${info.contact.email}`} className={pillButtonClass({ variant: 'ghost' })}>
            <Mail className="size-4" /> Email me
          </a>
        ) : null}
      </div>
    </GlassCard>
  );
}
