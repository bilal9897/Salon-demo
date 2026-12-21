import type { Metadata } from 'next';
import MeetArtistClient from './MeetArtistClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildArtistJsonLd } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Meet the Artist | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Discover the professional hairdressing journey, technical training and industry experience behind Apsara Salon Unisex & Academy, established in 1970 in Faridabad.',
  path: '/meet-the-artist',
  ogAlt: 'Meet the Artist — Apsara Salon Unisex & Academy, Faridabad',
  type: 'profile',
});

export default function MeetTheArtistPage() {
  const jsonLd = buildArtistJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MeetArtistClient />
    </>
  );
}
