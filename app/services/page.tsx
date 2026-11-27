import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import { SERVICES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Services & Pricing Menu | Apsara Saloon',
  description: 'Complete salon services and pricing menu for Apsara Saloon. Transparent prices for precision haircuts, master skin fades, balayage hair color, keratin smoothing, deep facials, and hot towel beard sculpting.',
  openGraph: {
    title: 'Services & Pricing Menu | Apsara Saloon',
    description: 'Explore all haircuts, hair color, treatments, facials, and beard sculpting services with upfront pricing at Apsara Saloon.',
    url: 'https://apsarasaloon.com/services',
    siteName: 'APSARA SALOON',
    images: [
      {
        url: '/images/gallery/gallery-scissors.jpg',
        width: 1200,
        height: 800,
        alt: 'Apsara Saloon Services and Pricing Menu',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Apsara Saloon',
    description: 'Luxury hair, color, skin treatment, and grooming studio.',
    url: 'https://apsarasaloon.com/services',
    telephone: '099110 11193',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No-5B, Singh Marg, 20, Sardar Kulbir Marg, near Lenskart, NIT 5',
      addressLocality: 'Faridabad',
      addressRegion: 'Haryana',
      postalCode: '121001',
      addressCountry: 'IN',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Apsara Salon Complete Services & Pricing Menu',
      itemListElement: SERVICES.map(svc => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.name,
          description: svc.desc,
          category: svc.categoryLabel,
        },
        price: svc.price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesClient />
    </>
  );
}
