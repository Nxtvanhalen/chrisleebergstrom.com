import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import { OG_IMAGES } from '@/app/og-image';
import ChatContextSetter from '@/components/ChatContextSetter';
import DetailRow from '@/components/DetailRow';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PageCta from '@/components/PageCta';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: {
    absolute: 'About Chris Lee Bergstrom',
  },
  description:
    'Sound engineer, tour manager, software developer and writer in Portland, Oregon. Front of house for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore, international tour management and venue technical direction.',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  authors: [{ name: 'Chris Lee Bergstrom' }],
  keywords: [
    'Chris Lee Bergstrom',
    'AI developer',
    'front-of-house engineer',
    'live sound engineer',
    'tour manager',
    'technical director',
    'agentic AI',
    'entertainment technology',
    'Dandy Warhols front of house',
    'BRMC tour manager',
    'Macklemore tour',
  ],
  alternates: { canonical: 'https://chrisleebergstrom.com/about' },
  openGraph: {
    title: 'About Chris Lee Bergstrom',
    description:
      'Sound engineer, tour manager, software developer and writer in Portland, Oregon. Front of house for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore, international tour management and venue technical direction.',
    type: 'website',
    url: 'https://chrisleebergstrom.com/about',
    images: OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Chris Lee Bergstrom',
    description:
      'Sound engineer, tour manager, software developer and writer in Portland, Oregon. Front of house for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore, international tour management and venue technical direction.',
  },
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://chrisleebergstrom.com/about#person',
    name: 'Chris Lee Bergstrom',
    alternateName: ['Chris Bergstrom', 'CLB'],
    jobTitle: ['Sound Engineer', 'Tour Manager', 'Software Developer', 'Writer'],
    description:
      'Sound engineer, tour manager, software developer and writer in Portland, Oregon. More than twenty years in live entertainment: front of house for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore, international tour management and venue technical direction. Builds software including Beacons, and is writing a science fiction novella, The Archivists.',
    image: 'https://chrisleebergstrom.com/images/profile/chris-profile.jpg',
    email: 'chrisleebergstrom@gmail.com',
    homeLocation: {
      '@type': 'Place',
      name: 'Portland, Oregon',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Portland',
        addressRegion: 'OR',
        addressCountry: 'US',
      },
    },
    worksFor: {
      '@type': 'Organization',
      '@id': 'https://chrisleebergstrom.com/#organization',
      name: 'CLB Consulting',
    },
    founder: {
      '@type': 'Organization',
      '@id': 'https://chrisleebergstrom.com/#organization',
      name: 'CLB Consulting',
    },
    knowsAbout: [
      'Agentic AI Development',
      'Multi-Agent Systems',
      'Live Entertainment Software',
      'Venue Operations',
      'Front-of-House Engineering',
      'Tour Management',
      'Audio Engineering',
      'SPL Monitoring',
      'Acoustic Monitoring',
      'AI Implementation',
      'Web Security',
    ],
    sameAs: [
      'https://www.linkedin.com/in/chris-bergstrom',
      'https://www.instagram.com/chrisleebergstrom',
      'https://www.youtube.com/@chrisleebergstrom',
      'https://www.facebook.com/share/15a8S2BF9S/?mibextid=wwXIfr',
      'https://github.com/Nxtvanhalen',
      'https://chrisleebergstrom.substack.com',
    ],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://chrisleebergstrom.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: 'https://chrisleebergstrom.com/about',
      },
    ],
  },
};

// The touring credits, as a ledger. The homepage tells them in a sentence.
const CREDITS = [
  {
    code: 'FOH',
    label: 'Front of House',
    detail:
      'The Dandy Warhols. Black Rebel Motorcycle Club. Macklemore. Arenas, festivals, and civic halls.',
  },
  {
    code: 'TM',
    label: 'Tour Management',
    detail:
      'International touring. Routing, advancing, settling. The work that decides whether the show even reaches the stage.',
  },
  {
    code: 'TD',
    label: 'Technical Direction',
    detail:
      'Venue operations and production direction. Two decades of front-of-house and studio work — some of it credited, some of it not.',
  },
];

const ALIASES = [
  'AI-Native Technical Architect',
  'Agentic Development Orchestrator',
  'AI-Augmented Product Architect',
  'Context Engineer & Systems Designer',
  'Solo Technical Founder (AI-Native)',
  'Full-Stack AI Systems Builder',
];

export default async function AboutPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <>
      <Header />
      <ChatContextSetter context="About" />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative text-white outline-none"
        aria-label="About Chris Lee Bergstrom"
      >
        {/* Hero / Intro */}
        <section className="relative px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-48 lg:pb-24">
          <div className="mx-auto max-w-4xl">
            <Reveal on="mount" y={10} duration={0.7} className="flex items-center gap-5 mb-10">
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border border-mauve/40 overflow-hidden shrink-0">
                <Image
                  src="/images/profile/CBAI.webp"
                  alt="Chris Lee Bergstrom"
                  fill
                  className="object-cover object-top"
                  sizes="96px"
                  priority
                />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.35em] uppercase text-mauve">
                  Personnel
                </p>
                <h1 className="font-heading text-3xl md:text-4xl uppercase tracking-tight leading-none mt-2 text-white">
                  About
                </h1>
              </div>
            </Reveal>

            <Reveal
              as="p"
              on="mount"
              y={10}
              duration={0.8}
              delay={0.2}
              className="font-body text-lg md:text-xl leading-relaxed text-white"
            >
              A tour manager and a sound engineer can walk into the same room and see entirely
              different problems. I've had both jobs. I've also been the guy at the venue who gets
              the phone call from each of them.
            </Reveal>

            <Reveal
              as="p"
              on="mount"
              duration={0.8}
              delay={0.35}
              className="font-body text-lg md:text-xl mt-6 leading-relaxed text-cream/85"
            >
              I think that's where I picked up the habit of asking,{' '}
              <span className="text-mauve">“What do you think?”</span> It's a particularly useful
              question when I'm convinced I already know the answer.
            </Reveal>
          </div>
        </section>

        {/* Credits */}
        <section
          id="credits"
          aria-labelledby="credits-heading"
          className="relative px-6 py-16 md:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <SectionHeading id="credits-heading" size="md">
              Credits
            </SectionHeading>

            <div className="mt-10 border-t border-white/10">
              {CREDITS.map((credit, i) => (
                <DetailRow key={credit.code} {...credit} delay={i * 0.05} />
              ))}
            </div>

            <Reveal margin="-60px" delay={0.2} className="mt-10">
              <Link
                href="/technical"
                className="group inline-flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/70 transition-colors hover:text-white"
              >
                <span>How I build and test things</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1 text-mauve"
                >
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* AKA */}
        <section
          id="aka"
          aria-labelledby="aka-heading"
          className="relative px-6 py-16 md:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <SectionHeading id="aka-heading" size="md">
              Also Known As
            </SectionHeading>

            <Reveal margin="-80px" duration={0.7} className="mt-10 flex flex-wrap gap-2">
              {ALIASES.map((alias) => (
                <span
                  key={alias}
                  className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase px-3 py-2 rounded-xs border border-mauve/35 text-white/80"
                >
                  {alias}
                </span>
              ))}
            </Reveal>
          </div>
        </section>

        <PageCta heading="Want to work together?" subject="Project Inquiry" />
      </main>
      <Footer />
    </>
  );
}
