import type { Metadata } from 'next';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: 'Lookbook & Style Gallery | Apsara Salon (Unisex)',
  description: 'Explore the official Apsara Salon style gallery. High-resolution portfolio of precision skin fades, beard sculpting, custom hair color, and luxury salon studio atmosphere.',
  openGraph: {
    title: 'Lookbook & Style Gallery | Apsara Salon (Unisex)',
    description: 'Explore the official Apsara Salon style gallery. High-resolution portfolio of precision skin fades, beard sculpting, and hair transformations.',
    url: 'https://apsarasalon.in/gallery',
    siteName: 'APSARA SALON',
    images: [
      {
        url: '/images/apsara-logo-full.webp',
        width: 1200,
        height: 800,
        alt: 'Apsara Salon Signature Style Portfolio',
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
    name: 'Apsara Salon Official Style Lookbook',
    description: 'Professional portfolio of hair transformations, skin fades, and studio atmosphere.',
    url: 'https://apsarasalon.in/gallery',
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
