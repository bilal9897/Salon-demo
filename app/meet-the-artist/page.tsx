import type { Metadata } from 'next';
import MeetArtistClient from './MeetArtistClient';
import { ARTIST_PROFILE, BRAND_CONFIG } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Meet the Artist | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Discover the professional hairdressing journey, technical training and industry experience behind Apsara Salon Unisex & Academy, established in 1970 in Faridabad.',
  openGraph: {
    title: 'Meet the Artist | Apsara Salon Unisex & Academy',
    description:
      'Discover the professional hairdressing journey, technical training and industry experience behind Apsara Salon Unisex & Academy, established in 1970 in Faridabad.',
    url: 'https://apsarasalon.in/meet-the-artist',
    siteName: BRAND_CONFIG.fullName,
    images: [
      {
        url: '/images/apsara-logo-full.webp',
        width: 1200,
        height: 630,
        alt: 'Meet the Artist — Apsara Salon Unisex & Academy, Faridabad',
      },
    ],
    locale: 'en_IN',
    type: 'profile',
  },
};

export default function MeetTheArtistPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'Meet the Artist | Apsara Salon Unisex & Academy',
    url: 'https://apsarasalon.in/meet-the-artist',
    mainEntity: {
      '@type': 'Person',
      ...(ARTIST_PROFILE.name ? { name: ARTIST_PROFILE.name } : {}),
      jobTitle: ARTIST_PROFILE.designation,
      worksFor: {
        '@type': 'BeautySalon',
        name: BRAND_CONFIG.fullName,
        foundingDate: BRAND_CONFIG.established,
        telephone: BRAND_CONFIG.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '5B/20, NIT 5, Near Banke Bihari Mandir',
          addressLocality: 'Faridabad',
          addressRegion: 'Haryana',
          postalCode: '121001',
          addressCountry: 'IN',
        },
      },
      alumniOf: ARTIST_PROFILE.education.map((edu) => ({
        '@type': 'EducationalOrganization',
        name: edu.institution,
      })),
      knowsAbout: ARTIST_PROFILE.expertise,
    },
  };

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
