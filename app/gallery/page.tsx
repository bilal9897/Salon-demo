import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: 'Lookbook & Style Gallery | Apsara Saloon',
  description: 'Explore the official Apsara Saloon style gallery. High-resolution portfolio of precision skin fades, beard sculpting, custom hair color, and luxury salon studio atmosphere.',
  openGraph: {
    title: 'Lookbook & Style Gallery | Apsara Saloon',
    description: 'Explore the official Apsara Saloon style gallery. High-resolution portfolio of precision skin fades, beard sculpting, and hair transformations.',
    url: 'https://apsarasaloon.com/gallery',
    siteName: 'APSARA SALOON',
    images: [
      {
        url: '/images/gallery/gallery-fade.jpg',
        width: 1200,
        height: 800,
        alt: 'Apsara Saloon Signature Style Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function GalleryPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Apsara Saloon Official Style Lookbook',
    description: 'Professional portfolio of hair transformations, skin fades, and studio atmosphere.',
    url: 'https://apsarasaloon.com/gallery',
    publisher: {
      '@type': 'BeautySalon',
      name: 'Apsara Salon (Unisex) & Academy',
      telephone: '099110 11193',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shop No-5B, Singh Marg, 20, Sardar Kulbir Marg, near Lenskart, NIT 5',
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
