import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { OG_IMAGES } from '@/app/og-image';
import ChatContextSetter from '@/components/ChatContextSetter';
import DetailRow from '@/components/DetailRow';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PageCta from '@/components/PageCta';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

// How Chris builds and checks software, for technical readers. The detail that
// used to sit in the homepage's Method and Skills sections lives here now.
// Tool and model names stay in the dated note at the bottom, so they can change
// without rewriting the page.

const TITLE = 'How I build and test things';
const DESCRIPTION =
  'How Chris Lee Bergstrom uses AI to research, build and check software, what he decides himself, and why he still wants to see the test.';
const REPO = 'https://github.com/Nxtvanhalen/chrisleebergstrom.com';

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Chris Lee Bergstrom` },
  description: DESCRIPTION,
  alternates: { canonical: 'https://chrisleebergstrom.com/technical' },
  openGraph: {
    title: `${TITLE} | Chris Lee Bergstrom`,
    description: DESCRIPTION,
    type: 'article',
    url: 'https://chrisleebergstrom.com/technical',
    images: OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | Chris Lee Bergstrom`,
    description: DESCRIPTION,
  },
};

const technicalSchema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: TITLE,
  description: DESCRIPTION,
  url: 'https://chrisleebergstrom.com/technical',
  author: {
    '@type': 'Person',
    '@id': 'https://chrisleebergstrom.com/about#person',
    name: 'Chris Lee Bergstrom',
  },
  publisher: { '@id': 'https://chrisleebergstrom.com/#organization' },
  isPartOf: { '@id': 'https://chrisleebergstrom.com/#website' },
  inLanguage: 'en-US',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://chrisleebergstrom.com' },
      {
        '@type': 'ListItem',
        position: 2,
        name: TITLE,
        item: 'https://chrisleebergstrom.com/technical',
      },
    ],
  },
};

// Who decides what, step by step. `sub` says who does the step.
const STEPS = [
  {
    code: '01',
    label: 'Question',
    sub: 'I decide',
    detail:
      "What are we trying to find out, who is it for, and what would change my mind? I'll have models research a problem and argue the options, but I choose the approach.",
  },
  {
    code: '02',
    label: 'Build',
    sub: 'Mostly the tools',
    detail:
      'A coding agent writes the code, runs it and fixes what the linter, the type checker and the tests complain about. It works from written specs and project notes that live in the repository, not from memory.',
  },
  {
    code: '03',
    label: 'Check',
    sub: 'Both',
    detail:
      'Lint, type checks and automated tests run on every change. Anything going live also gets a second model, told to find what is wrong with it. I read each finding against the code before anything gets fixed, because reviewers are confidently wrong too.',
  },
  {
    code: '04',
    label: 'Ship',
    sub: 'I decide',
    detail:
      'I look at the change before it merges and decide when it deploys. Errors from the live site are reported back, so the next fix starts from evidence.',
  },
  {
    code: '05',
    label: 'Keep',
    sub: 'Written down',
    detail:
      'Every project keeps its own instructions and a record of what changed and why, so the next session, human or agent, starts where the last one stopped.',
  },
];

const KIT = [
  {
    code: 'LIVE',
    label: 'Live',
    detail:
      'Front of house, tour management and venue operations. Sound measurement (SPL, RT60, FFT), Dante and AES67 networks, show control over MIDI, OSC and DMX.',
  },
  {
    code: 'CODE',
    label: 'Software',
    detail:
      'TypeScript, React, Next.js, Bun, Hono, Node.js, Swift and Python. PostgreSQL, Supabase, pgvector and Redis. Render, Vercel, Cloudflare, Sentry and GitHub Actions. ESP32 and MQTT when there is hardware involved.',
  },
  {
    code: 'AI',
    label: 'AI',
    detail:
      'Agents that build and review, retrieval and long-term memory, speech in and out, and local models for anything private.',
  },
];

const LINK =
  'text-mauve underline decoration-1 decoration-mauve/60 underline-offset-4 transition-colors hover:text-white';
const BODY = 'font-body text-lg md:text-xl leading-relaxed';

export default async function TechnicalPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <>
      <Header />
      <ChatContextSetter context="Technical" />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(technicalSchema) }}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative bg-black text-white outline-none"
        aria-label={TITLE}
      >
        <PageHero
          eyebrow="Technical"
          title={TITLE}
          intro="I use AI to help me research a problem, write software and pick apart the result. I'll often give a second model the same work and ask it to find the holes. If they agree, I still want to see the test."
        >
          <Reveal
            as="p"
            on="mount"
            duration={0.7}
            delay={0.35}
            className="font-body text-base md:text-lg lg:text-xl max-w-3xl mt-6 leading-relaxed text-cream/82"
          >
            Take a sound meter. Two pieces of software can agree to the decimal place and both be
            wrong. At some point you have to get out a reference instrument.
          </Reveal>
        </PageHero>

        <section
          id="who-decides"
          aria-labelledby="who-decides-heading"
          className="relative px-6 py-12 md:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <SectionHeading id="who-decides-heading" size="md">
              Who decides what
            </SectionHeading>
            <div className="mt-10 border-t border-white/10">
              {STEPS.map((step, i) => (
                <DetailRow key={step.code} {...step} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="example"
          aria-labelledby="example-heading"
          className="relative px-6 py-12 md:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <SectionHeading id="example-heading" size="md">
              One example: this website
            </SectionHeading>

            <Reveal
              as="p"
              margin="-60px"
              duration={0.7}
              className={`${BODY} mt-10 max-w-3xl text-cream/85`}
            >
              This site runs a strict Content Security Policy. Every script on a page needs a
              one-time key from the server, so a script someone manages to slip in won't run. The
              question is whether that rule still holds on every page after every change, and a
              careful read of the code doesn't answer it.
            </Reveal>

            <Reveal
              as="p"
              margin="-60px"
              duration={0.7}
              delay={0.1}
              className={`${BODY} mt-6 max-w-3xl text-cream/85`}
            >
              A test does. On every change, the{' '}
              <a
                href={`${REPO}/blob/main/tests/e2e/pages.e2e.ts`}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                end-to-end suite
              </a>{' '}
              opens every page in the sitemap in a real browser and fails if the policy blocks
              anything, if the page loses its single main heading, or if it has a serious or
              critical WCAG A or AA accessibility problem. Lint, type checks and unit tests run
              alongside it. All of it, tests included, is{' '}
              <a href={REPO} target="_blank" rel="noopener noreferrer" className={LINK}>
                on GitHub
              </a>
              .
            </Reveal>
          </div>
        </section>

        <section id="kit" aria-labelledby="kit-heading" className="relative px-6 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <SectionHeading id="kit-heading" size="md">
              What I work with
            </SectionHeading>
            <div className="mt-10 border-t border-white/10">
              {KIT.map((item, i) => (
                <DetailRow key={item.code} {...item} delay={i * 0.05} />
              ))}
            </div>

            <Reveal
              as="p"
              margin="-60px"
              delay={0.2}
              className="mt-10 max-w-3xl font-body text-base leading-relaxed text-cream/65"
            >
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-mauve">
                Tools, December 2026 ·{' '}
              </span>
              Claude Code does most of the building, and Codex reviews anything going live. DeepSeek
              and Gemini, among others, give second and third opinions on bigger changes, and local
              models handle private data. These change often; this note gets a new date when they
              do.
            </Reveal>
          </div>
        </section>

        <PageCta heading="Want to know how something was built?" subject="How it was built" />
      </main>
      <Footer />
    </>
  );
}
