'use client';

import { ApiError, contactApi, useCatalog, type ContactRequest } from '@velvet/api-client';
import { GlassCard, GlitterField, GradientShell, PillInput, PillTextarea, SegmentedPills, SparkleDivider, cn, prefersReducedMotion, formatPaise, pillButtonClass } from '@velvet/ui';
import { ScreensReel } from './screens-reel';
import { aboutParagraphs } from './maker-section';
import { SiteFooter, SiteHeader, SmartLink, TAGLINE, useSiteInfo } from './site-chrome';
import { useAuth } from '@velvet/web-auth';
import {
  Apple,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ChevronDown,
  Coins,
  FileText,
  Gem,
  Globe,
  Handshake,
  IdCard,
  LineChart,
  Megaphone,
  MessagesSquare,
  Play,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { PricingView } from '@/features/growth/pricing-view';
import { routes } from '@/lib/routes';
import { jsonLd, siteUrl } from '@/lib/seo';


function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="fade-up scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="text-label font-semibold uppercase tracking-wider text-accent-text">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 font-display text-[clamp(1.75rem,1.2rem+2.6vw,2.5rem)] leading-tight text-on-surface">
          {title}
        </h2>
        {intro ? <p className="mt-3 text-body text-on-surface-variant">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Feature({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="card-solid flex min-w-0 gap-3 rounded-card p-4 transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-text [&_svg]:size-5">{icon}</span>
      <div className="min-w-0">
        <h4 className="text-title font-semibold text-on-surface">{title}</h4>
        <p className="mt-1 text-body-sm text-on-surface-variant">{body}</p>
      </div>
    </div>
  );
}

const brandFeatures = [
  { icon: <Megaphone />, title: 'Post campaigns', body: 'Paid or barter briefs with budgets, slots, deliverables and deadlines.' },
  { icon: <Users />, title: 'Review applications', body: 'Shortlist creators by trust score, niche, reach and past delivery.' },
  { icon: <MessagesSquare />, title: 'Secure messaging', body: 'Chat with creators while contact details stay protected.' },
  { icon: <Store />, title: 'Brand pages', body: 'A public page that showcases your brand and open campaigns.' },
  { icon: <Rocket />, title: 'Boosts & sponsored', body: 'Promote campaigns to the right creators with boosts and sponsored slots.' },
  { icon: <FileText />, title: 'Payouts & invoices', body: 'Pay securely and receive GST tax invoices for every campaign.' },
];

const creatorFeatures = [
  { icon: <Sparkles />, title: 'Showcase', body: 'A polished profile and media kit that highlights your best work.' },
  { icon: <TrendingUp />, title: 'Trending & discovery', body: 'Get discovered through trending creators and campaign feeds.' },
  { icon: <Handshake />, title: 'Apply & collaborate', body: 'Apply to campaigns, chat with brands and deliver on time.' },
  { icon: <Gem />, title: 'Gems, credits & rewards', body: 'Earn rewards, collect gems and spend credits on premium actions.' },
  { icon: <Coins />, title: 'Referrals', body: 'Invite friends and brands and earn when they join.' },
  { icon: <Wallet />, title: 'KYC-verified payouts', body: 'Complete KYC once and get paid straight to your account.' },
];

const trust = [
  { icon: <ShieldCheck />, title: 'Trust & safety', body: 'Trust scores, reports and moderation keep every collaboration honest.' },
  { icon: <IdCard />, title: 'KYC & verification', body: 'Verified identities for creators and brands before money moves.' },
  { icon: <BadgeCheck />, title: 'Protected contacts', body: 'Creator phone numbers and emails are never shared with brands.' },
];

const analytics = [
  { icon: <LineChart />, title: 'Campaign ROI', body: 'Reach, engagement and cost per result across every live post.' },
  { icon: <BarChart3 />, title: 'Page analytics', body: 'Views, followers and conversions for brand and creator pages.' },
  { icon: <TrendingUp />, title: 'Creator analytics', body: 'Audience growth, engagement rate and delivery history over time.' },
  { icon: <Wallet />, title: 'Earnings', body: 'Payouts, pending amounts, rewards and invoices in one ledger.' },
];

function Badge({ href, icon, top, name }: { href: string; icon: ReactNode; top: string; name: string }) {
  return (
    <SmartLink
      href={href}
      label={`${top} ${name}`}
      className="inline-flex min-w-0 items-center gap-2.5 rounded-xl border border-outline/60 bg-surface-solid/80 px-4 py-2 text-on-surface backdrop-blur-xl transition-colors hover:border-accent [&_svg]:size-6"
    >
      {icon}
      <span className="flex flex-col leading-tight">
        <span className="text-caption text-on-surface-variant">{top}</span>
        <span className="text-label font-semibold">{name}</span>
      </span>
    </SmartLink>
  );
}

/** Animates from 0 to the first known target exactly once; later value changes render without re-animating. */
function CountOnce({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (done.current || !el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;
    const target = value;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      done.current = true;
      let start = 0;
      const step = (t: number) => {
        if (!start) start = t;
        const k = Math.min(1, (t - start) / 1200);
        setShown(k >= 1 ? null : Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once for the first target only
  }, []);
  return <span ref={ref}>{(shown ?? value).toLocaleString('en-IN')}</span>;
}

function Stat({ label, value, money }: { label: string; value: ReactNode; money?: boolean }) {
  return (
    <div className="card-solid min-w-0 rounded-card p-5 text-center">
      <p className="truncate font-display text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-tight text-on-surface tabular">
        {money ? '₹' : ''}
        {typeof value === 'number' ? <CountOnce value={value} /> : value}
      </p>
      <p className="mt-1 text-label text-on-surface-variant">{label}</p>
    </div>
  );
}

function Packs() {
  const catalog = useCatalog();
  const gems = (catalog.data?.packs ?? []).slice(0, 4);
  const credits = (catalog.data?.creditPacks ?? []).filter((p) => p.active).sort((a, b) => a.sort - b.sort).slice(0, 4);
  if (!gems.length && !credits.length) return null;
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      {gems.length ? (
        <GlassCard radius="xl" padding="lg">
          <h3 className="flex items-center gap-2 text-title font-semibold text-on-surface">
            <Gem className="size-5 text-accent-text" /> Gem packs
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {gems.map((p) => (
              <li key={p.id} className="card-solid min-w-0 rounded-card p-3">
                <p className="truncate text-label font-semibold text-on-surface">{p.name}</p>
                <p className="text-body-sm text-on-surface-variant">
                  {p.gems + p.bonusGems} gems · {formatPaise(p.pricePaise)}
                </p>
              </li>
            ))}
          </ul>
        </GlassCard>
      ) : null}
      {credits.length ? (
        <GlassCard radius="xl" padding="lg">
          <h3 className="flex items-center gap-2 text-title font-semibold text-on-surface">
            <Coins className="size-5 text-accent-text" /> Credit packs
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {credits.map((p) => (
              <li key={p.id} className="card-solid min-w-0 rounded-card p-3">
                <p className="truncate text-label font-semibold text-on-surface">{p.name}</p>
                <p className="text-body-sm text-on-surface-variant">
                  {p.credits} credits · {formatPaise(p.pricePaise)}
                </p>
              </li>
            ))}
          </ul>
        </GlassCard>
      ) : null}
    </div>
  );
}

const brandJourney = [
  'Sign up, verify your business and set up your brand page and team.',
  'Post a paid or barter campaign with budget, slots, deliverables, niches and deadlines.',
  'Review applicants by trust score, reach, engagement and past delivery; shortlist and chat.',
  'Approve content, track live posts and see reach, engagement and cost per result.',
  'Pay creators through protected payouts and download GST invoices for every campaign.',
  'Grow with boosts, sponsored slots, branch pages, referrals and higher plans.',
];

const creatorJourney = [
  'Sign up, connect Instagram or YouTube and build your profile, portfolio and rate card.',
  'Discover campaigns, trending brands and hashtags tailored to your niche.',
  'Apply with gems and credits, chat with brands and agree deliverables.',
  'Submit content, go live and let tracking verify your views and engagement.',
  'Complete KYC once and receive payouts straight to your bank account.',
  'Earn rewards, streaks, achievements and referral bonuses, and climb the leaderboard.',
];

const faq = [
  {
    q: 'What does Velvet Pitch charge?',
    a: 'Creating an account is free. Paid campaigns carry a 12–14% agency fee on the campaign value, shown upfront before you pay. Optional plans, boosts and packs are priced on the Plans page.',
  },
  {
    q: 'How and when do creators get paid?',
    a: 'Once a brand approves the delivered content, the payout is released to the creator’s KYC-verified bank account. Payout status, pending amounts and history are visible in the earnings ledger.',
  },
  {
    q: 'Do brands get GST invoices?',
    a: 'Yes. Every paid campaign generates a GST tax invoice that brands can download from their dashboard.',
  },
  {
    q: 'How are creators verified?',
    a: 'Creators complete KYC, connect their Instagram or YouTube accounts and build a trust score from real audience data, delivery history and moderation signals.',
  },
  {
    q: 'Are creator contact details shared with brands?',
    a: 'No. Brands and creators chat through secure in-app messaging; phone numbers and emails stay protected.',
  },
  {
    q: 'Can I run barter campaigns?',
    a: 'Yes. Brands can post paid or barter campaigns with deliverables, slots and deadlines.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="card-solid rounded-card p-4">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 text-left text-title font-semibold text-on-surface"
        >
          {q}
          <ChevronDown aria-hidden className={cn('size-5 shrink-0 text-accent-text transition-transform motion-reduce:transition-none', open && 'rotate-180')} />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} hidden={!open}>
        <p className="mt-3 text-body-sm text-on-surface-variant">{a}</p>
      </div>
    </div>
  );
}

const structuredData = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Velvet Pitch', url: `${siteUrl}/` },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Velvet Pitch',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/icon-512.png`,
    sameAs: ['https://github.com/ZUXXSU/Velvet-Pitch'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Velvet Pitch',
    url: `${siteUrl}/`,
    image: `${siteUrl}/og.png`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    author: {
      '@type': 'Person',
      name: 'Hardik Kolge',
      url: 'https://hy8red.in',
      sameAs: ['https://instagram.com/__h4rdik__', 'https://github.com/ZUXXSU'],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
];

function Journey({ title, icon, steps }: { title: string; icon: ReactNode; steps: string[] }) {
  return (
    <GlassCard radius="xl" padding="lg">
      <h3 className="mb-4 flex items-center gap-2 text-title font-semibold text-on-surface [&_svg]:size-5 [&_svg]:text-accent-text">{icon} {title}</h3>
      <ol className="grid gap-3">
        {steps.map((s, i) => (
          <li key={s} className="flex min-w-0 gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/15 text-label font-semibold text-accent-text">{i + 1}</span>
            <p className="min-w-0 pt-0.5 text-body-sm text-on-surface-variant">{s}</p>
          </li>
        ))}
      </ol>
    </GlassCard>
  );
}

/** Native select styled like PillInput (outline ring + plain chevron). */
function RoleSelect() {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="px-2 text-label text-on-surface">I am a</label>
      <div className="relative">
        <select
          id={id}
          name="role"
          defaultValue=""
          className="h-cta w-full appearance-none rounded-pill bg-surface-solid pl-6 pr-12 text-body text-on-surface shadow-[inset_0_1px_2px_rgba(43,15,32,0.06),0_0_0_1px_var(--outline)] outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <option value="" disabled>Select one</option>
          <option value="brand">Brand</option>
          <option value="creator">Creator</option>
          <option value="other">Other</option>
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
      </div>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const str = (k: string) => String(fd.get(k) ?? '').trim();
    const role = str('role');
    const body: ContactRequest = {
      name: str('name'),
      email: str('email'),
      message: str('message'),
      website: str('website'),
      ...(str('subject') ? { subject: str('subject') } : {}),
      ...(role === 'brand' || role === 'creator' || role === 'other' ? { role } : {}),
    };
    if (body.message.length < 10) {
      setStatus('error');
      setError('Please write a message of at least 10 characters.');
      return;
    }
    setStatus('sending');
    setError(null);
    try {
      await contactApi.send(body);
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      if (err instanceof ApiError && err.status === 503 && err.is('CONTACT_DISABLED')) setError('Contact form is not configured yet. Please try again later.');
      else if (err instanceof ApiError && err.status === 429) setError('Too many messages. Please try again in an hour.');
      else if (err instanceof ApiError && err.status === 400) setError('Please check the fields and try again.');
      else setError('Something went wrong sending your message. Please try again.');
    }
  }

  return (
    <GlassCard className="mx-auto max-w-2xl p-6 sm:p-8">
      {status === 'sent' ? (
        <div role="status" className="py-6 text-center">
          <Send className="mx-auto size-8 text-accent-text" />
          <p className="mt-3 text-title font-semibold text-on-surface">Message sent</p>
          <p className="mt-1 text-body-sm text-on-surface-variant">Thanks for reaching out. We will reply to your email soon.</p>
          <button type="button" className={cn(pillButtonClass({ variant: 'ghost' }), 'mt-5')} onClick={() => setStatus('idle')}>
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <PillInput label="Name" name="name" required maxLength={100} autoComplete="name" />
            <PillInput label="Email" name="email" type="email" required maxLength={254} autoComplete="email" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <RoleSelect />
            <PillInput label="Subject" name="subject" maxLength={150} />
          </div>
          <PillTextarea label="Message" name="message" required minLength={10} maxLength={5000} rows={5} className="shadow-[inset_0_1px_2px_rgba(43,15,32,0.06),0_0_0_1px_var(--outline)]" />
          <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </div>
          {error ? (
            <p role="alert" className="text-body-sm text-danger">
              {error}
            </p>
          ) : null}
          <div className="flex justify-end">
            <button type="submit" disabled={status === 'sending'} className={pillButtonClass({ variant: 'accent' })}>
              <Send className="size-4" /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </div>
        </form>
      )}
    </GlassCard>
  );
}

export function WelcomeLanding() {
  const { user } = useAuth();
  const { info } = useSiteInfo();
  const [audience, setAudience] = useState<'creator' | 'brand'>(user?.kind === 'creator' ? 'creator' : 'brand');
  const { apps, stats } = info;

  return (
    <GradientShell decorated>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <div className="mx-auto w-full max-w-6xl overflow-x-clip px-4 sm:px-6 lg:px-8">
        <SiteHeader />

        <main id="main">
          <section className="relative isolate overflow-hidden rounded-card-xl px-5 py-14 text-center sm:px-10 sm:py-20">
            <ScreensReel />
            <GlitterField />
            <div className="fade-up relative mx-auto max-w-3xl rounded-card-xl bg-surface-solid/55 px-4 py-6 backdrop-blur-md dark:bg-black/55 sm:px-8">
              <h1 className="font-display text-display text-on-surface">{TAGLINE}</h1>
              <p className="mx-auto mt-4 max-w-2xl text-body text-on-surface-variant">{info.about.description}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {user ? (
                  <Link href={routes.space} className={pillButtonClass({})}>
                    Go to dashboard <ArrowRight className="size-4" />
                  </Link>
                ) : (
                  <>
                    <Link href={routes.signup} className={pillButtonClass({})}>
                      Get started <ArrowRight className="size-4" />
                    </Link>
                    <Link href={routes.login} className={pillButtonClass({ variant: 'ghost' })}>Sign in</Link>
                  </>
                )}
              </div>
              {apps.iosUrl || apps.androidUrl || apps.webUrl ? (
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {apps.iosUrl ? <Badge href={apps.iosUrl} icon={<Apple />} top="Download on the" name="App Store" /> : null}
                  {apps.androidUrl ? <Badge href={apps.androidUrl} icon={<Play />} top="Get it on" name="Google Play" /> : null}
                  {apps.webUrl ? <Badge href={apps.webUrl} icon={<Globe />} top="Open in" name="Web browser" /> : null}
                </div>
              ) : null}
            </div>
          </section>

          <SparkleDivider className="my-4" />

          <Section id="about" eyebrow="About the project" title={<>Everything about <span className="italic text-accent">{info.about.name}</span></>}>
            <GlassCard radius="xl" padding="lg">
              <div className="mx-auto max-w-3xl space-y-4 text-body text-on-surface-variant">
                {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </GlassCard>
          </Section>

          <Section id="how" eyebrow="How it works" title={<>Built for <span className="italic text-accent">both sides</span></>} intro="One platform where brands find creators who deliver and creators grow a real business.">
            <div className="grid gap-6 lg:grid-cols-2">
              <GlassCard radius="xl" padding="lg">
                <h3 className="mb-4 flex items-center gap-2 text-title font-semibold text-on-surface"><Store className="size-5 text-accent-text" /> For brands</h3>
                <div className="grid gap-3">{brandFeatures.map((f) => <Feature key={f.title} {...f} />)}</div>
              </GlassCard>
              <GlassCard radius="xl" padding="lg">
                <h3 className="mb-4 flex items-center gap-2 text-title font-semibold text-on-surface"><Sparkles className="size-5 text-accent-text" /> For creators</h3>
                <div className="grid gap-3">{creatorFeatures.map((f) => <Feature key={f.title} {...f} />)}</div>
              </GlassCard>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">{trust.map((f) => <Feature key={f.title} {...f} />)}</div>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Journey title="A brand's journey" icon={<Store />} steps={brandJourney} />
              <Journey title="A creator's journey" icon={<Sparkles />} steps={creatorJourney} />
            </div>
          </Section>

          <Section id="plans" eyebrow="Plans & subscriptions" title={<>Plans that make you <span className="italic text-accent">shine</span></>} intro="Start free and upgrade when you are ready. Every plan includes protected contacts and trust scores.">
            <div className="mb-6 flex justify-center">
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
            {/* No key: PricingView stays mounted so the Monthly/Yearly choice survives the audience switch. */}
            <PricingView audience={audience} interactive={false} />
            <Packs />
            <div className="mt-8 text-center">
              <Link href={routes.pricing} className={pillButtonClass({ variant: 'ghost' })}>
                Compare all plans <ArrowRight className="size-4" />
              </Link>
            </div>
          </Section>

          <Section id="analytics" eyebrow="Analytics" title={<>Know what <span className="italic text-accent">works</span></>} intro="Detailed, real-time analytics for every campaign, page and payout.">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{analytics.map((f) => <Feature key={f.title} {...f} />)}</div>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {stats.campaigns != null && stats.campaigns >= 100 ? <Stat label="Campaigns run" value={stats.campaigns} /> : <Stat label="Agency fee on paid campaigns" value="12–14%" />}
              {stats.paidOutInr != null && stats.paidOutInr >= 100000 ? <Stat label="Paid out to creators" value={stats.paidOutInr} money /> : <Stat label="Every paid campaign" value="GST" />}
              <Stat label="Payouts after approval" value="KYC" />
              <Stat label="Creator contacts shared" value="0" />
            </div>
          </Section>

          <Section id="faq" eyebrow="FAQ" title={<>Frequently asked <span className="italic text-accent">questions</span></>}>
            <div className="mx-auto grid max-w-3xl gap-3">
              {faq.map((f) => <FaqItem key={f.q} {...f} />)}
            </div>
          </Section>

          <Section id="contact" eyebrow="Contact" title={<>Say <span className="italic text-accent">hello</span></>} intro="Questions, partnerships or feedback. Send a message and we will get back to you by email.">
            <ContactForm />
          </Section>
        </main>

        <SiteFooter info={info} />
      </div>
    </GradientShell>
  );
}
