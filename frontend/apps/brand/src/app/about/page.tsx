'use client';

import { GlassCard, GradientShell } from '@velvet/ui';
import { MakerCard, aboutParagraphs } from '@/features/landing/maker-section';
import { SiteFooter, SiteHeader, useSiteInfo } from '@/features/landing/site-chrome';

export default function AboutPage() {
  const { info } = useSiteInfo();
  return (
    <GradientShell decorated>
      <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6 lg:px-8">
        <SiteHeader sectionBase="/" />
        <main id="main" className="py-12 sm:py-16">
          <section aria-labelledby="about-title" className="mx-auto max-w-3xl">
            <p className="text-center text-label font-semibold uppercase tracking-wider text-accent-text">About</p>
            <h1 id="about-title" className="mt-2 text-center font-display text-[clamp(1.75rem,1.2rem+2.6vw,2.5rem)] leading-tight text-on-surface">
              Made by <span className="italic text-accent">Hardik Kolge</span>
            </h1>
            <p className="mt-3 text-center text-body text-on-surface-variant">A personal, open-source project. Free to copy, fork and reuse.</p>
            <GlassCard radius="xl" padding="lg" className="mt-8">
              <div className="space-y-4 text-body text-on-surface-variant">
                {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </GlassCard>
            <div className="mt-6">
              <MakerCard info={info} />
            </div>
          </section>
        </main>
        <SiteFooter info={info} sectionBase="/" />
      </div>
    </GradientShell>
  );
}
