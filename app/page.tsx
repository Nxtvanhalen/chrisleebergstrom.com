import type { Metadata } from 'next';
import { headers } from 'next/headers';
import ChatContextSetter from '@/components/ChatContextSetter';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import History from '@/components/History';
import HowIThink from '@/components/HowIThink';
import Interests from '@/components/Interests';
import Intro from '@/components/Intro';
import OtherPursuits from '@/components/OtherPursuits';
import SelectedWork from '@/components/SelectedWork';
import IndexClient from './IndexClient';
import { OG_IMAGES } from './og-image';

export const metadata: Metadata = {
  title: {
    absolute: 'Chris Lee Bergstrom',
  },
  description:
    'Live sound, software, AI experiments and science fiction. A look inside Chris Lee Bergstrom’s workshop in Portland, Oregon.',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  authors: [{ name: 'Chris Lee Bergstrom' }],
  keywords: [
    'Chris Lee Bergstrom',
    'AI developer',
    'agentic AI',
    'live entertainment software',
    'venue management software',
    'front-of-house engineer',
    'tour management technology',
    'AI agents development',
    'entertainment technology',
    'AI consultant for venues',
    'live events technology',
    'AI developer entertainment industry',
    'SPL monitoring',
    'SPL monitoring Portland',
    'sound level monitoring for events',
    'acoustic monitoring live events',
    'venue noise monitoring',
  ],
  alternates: { canonical: 'https://chrisleebergstrom.com' },
  openGraph: {
    title: 'Chris Lee Bergstrom',
    description:
      'Live sound, software, AI experiments and science fiction. A look inside Chris Lee Bergstrom’s workshop in Portland, Oregon.',
    type: 'website',
    url: 'https://chrisleebergstrom.com',
    images: OG_IMAGES,
  },
  // twitter.images is auto-filled from openGraph.images by Next.
  twitter: {
    card: 'summary_large_image',
    title: 'Chris Lee Bergstrom',
    description:
      'Live sound, software, AI experiments and science fiction. A look inside Chris Lee Bergstrom’s workshop in Portland, Oregon.',
  },
};

const landingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': 'https://chrisleebergstrom.com/#organization',
      name: 'CLB Consulting',
      alternateName: ['Chris Lee Bergstrom', 'CLB'],
      url: 'https://chrisleebergstrom.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://chrisleebergstrom.com/images/profile/chris-profile.jpg',
      },
      image: 'https://chrisleebergstrom.com/images/profile/chris-profile.jpg',
      description:
        'CLB Consulting is the business entity behind Chris Lee Bergstrom, a sound engineer, tour manager, software developer and writer in Portland, Oregon, with more than twenty years in live entertainment. It operates Beacons and is available for consulting on venue operations, AI training and web security.',
      founder: {
        '@type': 'Person',
        '@id': 'https://chrisleebergstrom.com/about#person',
        name: 'Chris Lee Bergstrom',
      },
      owner: {
        '@type': 'Person',
        '@id': 'https://chrisleebergstrom.com/about#person',
        name: 'Chris Lee Bergstrom',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'chrisleebergstrom@gmail.com',
        contactType: 'Business Inquiries',
        availableLanguage: 'English',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Portland',
        addressRegion: 'OR',
        addressCountry: 'US',
      },
      areaServed: [
        { '@type': 'City', name: 'Portland' },
        { '@type': 'State', name: 'Oregon' },
        { '@type': 'State', name: 'Washington' },
        'Pacific Northwest',
        'United States',
      ],
      priceRange: '$$$',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      sameAs: [
        'https://www.linkedin.com/in/chris-bergstrom',
        'https://www.instagram.com/chrisleebergstrom',
        'https://www.youtube.com/@chrisleebergstrom',
        'https://www.facebook.com/share/15a8S2BF9S/?mibextid=wwXIfr',
        'https://github.com/Nxtvanhalen',
        'https://chrisleebergstrom.substack.com',
      ],
      knowsAbout: [
        'Agentic AI Development',
        'Multi-Agent Systems',
        'Live Entertainment Software',
        'Venue Operations',
        'Entertainment Operations',
        'AI Education and Training',
        'Web Security',
        'Bot Protection',
        'Entertainment Technology',
        'Live Events Management',
        'Audio Engineering',
        'SPL Monitoring',
        'Acoustic Monitoring',
        'Sound Level Monitoring for Venues and Events',
        'Noise Compliance for Live Events',
        'Tour Management',
        'Production Infrastructure',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://chrisleebergstrom.com/about#person',
      name: 'Chris Lee Bergstrom',
      alternateName: ['Chris Bergstrom', 'CLB'],
      jobTitle: ['Sound Engineer', 'Tour Manager', 'Software Developer', 'Writer'],
      description:
        'Sound engineer, tour manager, software developer and writer in Portland, Oregon. More than twenty years in live entertainment: front of house for The Dandy Warhols, Black Rebel Motorcycle Club and Macklemore, international tour management and venue technical direction. Builds software including Beacons, and is writing a science fiction novella, The Archivists.',
      url: 'https://chrisleebergstrom.com/about',
      image: 'https://chrisleebergstrom.com/images/profile/chris-profile.jpg',
      worksFor: {
        '@id': 'https://chrisleebergstrom.com/#organization',
      },
      owns: {
        '@id': 'https://chrisleebergstrom.com/#organization',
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
      affiliation: [
        {
          '@type': 'MusicGroup',
          name: 'The Dandy Warhols',
          sameAs: 'https://en.wikipedia.org/wiki/The_Dandy_Warhols',
        },
        {
          '@type': 'MusicGroup',
          name: 'Black Rebel Motorcycle Club',
          sameAs: 'https://en.wikipedia.org/wiki/Black_Rebel_Motorcycle_Club',
        },
        {
          '@type': 'MusicGroup',
          name: 'Macklemore',
          sameAs: 'https://en.wikipedia.org/wiki/Macklemore',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/in/chris-bergstrom',
        'https://www.instagram.com/chrisleebergstrom',
        'https://www.youtube.com/@chrisleebergstrom',
        'https://www.facebook.com/share/15a8S2BF9S/?mibextid=wwXIfr',
        'https://github.com/Nxtvanhalen',
        'https://chrisleebergstrom.substack.com',
      ],
      email: 'chrisleebergstrom@gmail.com',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://chrisleebergstrom.com/#underground',
      name: 'Beacon Underground',
      alternateName: 'Beacon Underground — Venue Management Sim',
      description:
        'A browser game about running a venue: a rock club in an old palace theatre, wired with Beacons sound and environment monitoring. Book the bands, look after the crew and try to make rent. Free, in English and Spanish, no sign-up.',
      url: 'https://underground-venue-manager.onrender.com',
      applicationCategory: 'GameApplication',
      applicationSubCategory: 'Simulation',
      operatingSystem: 'Web Browser',
      creator: { '@id': 'https://chrisleebergstrom.com/about#person' },
      author: { '@id': 'https://chrisleebergstrom.com/about#person' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      genre: 'Management simulation',
      keywords: 'venue management, music venue sim, rock club, live sound, Beacons, browser game',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://chrisleebergstrom.com/#byte',
      name: 'Byte',
      alternateName: 'Byte — AI Assistant Over Email',
      description:
        'AI by email. Write to byte@firstlyte.co, attach a file if you like, and carry on the conversation in your inbox: no app, no login, no account. Handles attachments, remembers threads and routes to the right model. Free community project.',
      url: 'https://firstlyte.co',
      applicationCategory: 'CommunicationApplication',
      operatingSystem: 'Web / Email',
      creator: { '@id': 'https://chrisleebergstrom.com/about#person' },
      author: { '@id': 'https://chrisleebergstrom.com/about#person' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      keywords: 'AI email assistant, inbox AI, agentic AI, free community project',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://chrisleebergstrom.com/#beacons',
      name: 'Beacons',
      alternateName: 'Beacons — SPL & Acoustic Monitoring',
      description:
        'SPL and acoustic monitoring for live events: a crew can follow sound levels in several places at once, from the mixing desk to the back of the room and across the street, and look back at what happened over the night. iPhone app, web dashboard and cloud logging. Operated by Christopher Lee Bergstrom (CLB Consulting) in Portland, Oregon, serving the Pacific Northwest.',
      url: 'https://beaconsio.com',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'iOS / Web',
      creator: { '@id': 'https://chrisleebergstrom.com/about#person' },
      author: { '@id': 'https://chrisleebergstrom.com/about#person' },
      provider: { '@id': 'https://chrisleebergstrom.com/#organization' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      keywords:
        'SPL monitoring, acoustic monitoring, sound level monitoring, noise monitoring, live events, venues, concerts, noise compliance, Portland Oregon',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://chrisleebergstrom.com/#fuel-estimator',
      name: 'Fuel Estimator',
      alternateName: 'Fuel Estimator — Tour-Bus Fuel Calculator',
      description:
        'Tour bus fuel calculator: works out what it will cost to get the bus through the whole tour, with fuel prices along the route.',
      url: 'https://fuel-estimator.onrender.com',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web Browser',
      creator: { '@id': 'https://chrisleebergstrom.com/about#person' },
      author: { '@id': 'https://chrisleebergstrom.com/about#person' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      keywords:
        'tour bus fuel calculator, tour budgeting, fuel cost estimator, touring, tour management',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://chrisleebergstrom.com/#webpage',
      url: 'https://chrisleebergstrom.com',
      name: 'Chris Lee Bergstrom',
      isPartOf: { '@id': 'https://chrisleebergstrom.com/#website' },
      about: { '@id': 'https://chrisleebergstrom.com/about#person' },
      mainEntity: { '@id': 'https://chrisleebergstrom.com/about#person' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['[data-speakable]'],
      },
      mainContentOfPage: [
        { '@id': 'https://chrisleebergstrom.com/#beacons' },
        { '@id': 'https://chrisleebergstrom.com/#underground' },
        { '@id': 'https://chrisleebergstrom.com/#byte' },
        { '@id': 'https://chrisleebergstrom.com/#fuel-estimator' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://chrisleebergstrom.com/#website',
      url: 'https://chrisleebergstrom.com',
      name: 'Chris Lee Bergstrom',
      description:
        'Chris Lee Bergstrom’s workshop: live sound, software, AI experiments and science fiction.',
      publisher: {
        '@id': 'https://chrisleebergstrom.com/#organization',
      },
      inLanguage: 'en-US',
    },
  ],
};

export default async function LandingPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(landingSchema) }}
      />
      <Header />
      <ChatContextSetter context="Home" />
      <IndexClient>
        <Intro />
        <SelectedWork />
        <HowIThink />
        <Interests />
        <History />
        <OtherPursuits />
        <Contact />
      </IndexClient>
      <Footer />
    </>
  );
}
