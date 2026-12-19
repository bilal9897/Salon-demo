import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: 'Lookbook & Style Gallery | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Explore the official lookbook and reels of Apsara Salon Unisex & Academy, NIT 5, Faridabad, Haryana. Established in 1970.',
  openGraph: {
    title: 'Lookbook & Style Gallery | Apsara Salon Unisex & Academy',
    description:
      'Explore the official portfolio of hair, skin, beauty and grooming transformations at Apsara Salon Unisex & Academy, Faridabad.',
    url: 'https://apsarasalon.in/gallery',
    siteName: 'Apsara Salon Unisex & Academy',
    images: [
      {
        url: '/images/apsara-logo-full.webp',
        width: 1200,
        height: 800,
        alt: 'Apsara Salon Unisex & Academy Signature Lookbook',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function GalleryPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Apsara Salon Unisex & Academy Official Style Lookbook',
    description: 'Portfolio of hair, beauty and grooming transformations at Apsara Salon Unisex & Academy.',
    url: 'https://apsarasalon.in/gallery',
    publisher: {
      '@type': 'BeautySalon',
      name: 'Apsara Salon Unisex & Academy',
      telephone: '+91 9911011193',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5B/20, NIT 5, Near Banke Bihari Mandir',
        addressLocality: 'Faridabad',
        addressRegion: 'Haryana',
        postalCode: '121001',
        addressCountry: 'IN',
      },
    },
  };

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
