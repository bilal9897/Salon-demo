import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildGalleryJsonLd } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Lookbook & Studio Reels Gallery | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Explore real studio transformations, haircuts, colour, smoothing reels & bridal makeup lookbook at Apsara Salon Unisex & Academy, NIT 5, Faridabad (Est. 1970).',
  path: '/gallery',
  ogAlt: 'Apsara Salon Unisex & Academy Signature Lookbook',
});

export default function GalleryPage() {
  const jsonLd = buildGalleryJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryClient />
    </>
  );
}
