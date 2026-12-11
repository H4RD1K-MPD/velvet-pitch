'use client';

import { GradientShell, PageTransition, SegmentedPills } from '@velvet/ui';
import { useAuth } from '@velvet/web-auth';
import { useState } from 'react';
import { OffersBanner } from '@/features/growth/offers-banner';
import { PricingView } from '@/features/growth/pricing-view';
import { SiteFooter, SiteHeader, useSiteInfo } from '@/features/landing/site-chrome';

export default function PricingPage() {
  const { user } = useAuth();
  const { info } = useSiteInfo();
  const [audience, setAudience] = useState<'creator' | 'brand'>(user?.kind === 'creator' ? 'creator' : 'brand');
  return (
    <GradientShell decorated>
      <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6 lg:px-8">
        <SiteHeader sectionBase="/" />
      </div>
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-6">
        <main id="main">
          <PageTransition>
            <div className="fade-up mb-8 space-y-3 text-center">
              <h1 className="font-display text-display text-on-surface">
                Plans that make you <span className="italic text-accent">shine</span>
              </h1>
              <p className="text-body text-on-surface-variant">Every plan includes protected contacts, trust scores and live post tracking.</p>
              <div className="flex justify-center">
                <SegmentedPills
                  ariaLabel="Plans for"
                  value={audience}
                  onChange={setAudience}
                  options={[
                    { value: 'brand', label: 'For brands' },
                    { value: 'creator', label: 'For creators' },
                  ]}
                />
              </div>
            </div>
            {user ? <OffersBanner className="mb-6" /> : null}
            <PricingView audience={audience} interactive={!!user} />
          </PageTransition>
        </main>
      </div>
      <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6 lg:px-8">
        <SiteFooter info={info} sectionBase="/" />
      </div>
    </GradientShell>
  );
}
