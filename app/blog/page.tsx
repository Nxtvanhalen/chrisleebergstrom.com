import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { OG_IMAGES } from '@/app/og-image';
import ChatContextSetter from '@/components/ChatContextSetter';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: { absolute: 'Musings | Chris Lee Bergstrom' },
  description:
    'Notes, questions and experiments from Chris Lee Bergstrom, plus The Archivists, a science fiction novella published one installment at a time.',
  alternates: { canonical: 'https://chrisleebergstrom.com/blog' },
  openGraph: {
    title: 'Musings | Chris Lee Bergstrom',
    description:
      'Notes, questions and experiments from Chris Lee Bergstrom, plus The Archivists, a science fiction novella published one installment at a time.',
    type: 'website',
    url: 'https://chrisleebergstrom.com/blog',
    images: OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Musings | Chris Lee Bergstrom',
    description:
      'Notes, questions and experiments from Chris Lee Bergstrom, plus The Archivists, a science fiction novella published one installment at a time.',
  },
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Musings — Chris Lee Bergstrom',
  description:
    'Notes, questions and experiments from Chris Lee Bergstrom, plus The Archivists, a science fiction novella published one installment at a time.',
  url: 'https://chrisleebergstrom.com/blog',
  publisher: {
    '@type': 'Organization',
    '@id': 'https://chrisleebergstrom.com/#organization',
    name: 'CLB Consulting',
  },
  author: {
    '@type': 'Person',
    '@id': 'https://chrisleebergstrom.com/about#person',
    name: 'Chris Lee Bergstrom',
  },
  blogPost: [],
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
        name: 'Blog',
        item: 'https://chrisleebergstrom.com/blog',
      },
    ],
  },
};

export default async function BlogPage() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <>
      <Header />
      <ChatContextSetter context="Blog" />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogClient />
      <Footer />
    </>
  );
}
