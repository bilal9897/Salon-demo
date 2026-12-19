import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import { SERVICES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Services & Pricing Menu | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Services and pricing directory for Apsara Salon Unisex & Academy, 5B/20 NIT 5, Faridabad, Haryana. Established 1970. Professional Hair Services, Skin Services, Beauty Services, Grooming Services & Hair Colour & Treatments.',
  openGraph: {
    title: 'Services & Pricing Menu | Apsara Salon Unisex & Academy',
    description:
      'Explore hair services, skin services, beauty services, grooming services, and hair colour & treatments at Apsara Salon Unisex & Academy in Faridabad.',
    url: 'https://apsarasalon.in/services',
    siteName: 'Apsara Salon Unisex & Academy',
    images: [
      {
        url: '/images/apsara-logo-full.webp',
        width: 1200,
        height: 800,
        alt: 'Apsara Salon Unisex & Academy Services and Pricing Menu',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Apsara Salon Unisex & Academy',
    description: 'A Legacy of Beauty. A Tradition of Excellence. Professional Expertise. Personalised Care.',
    url: 'https://apsarasalon.in/services',
    telephone: '+91 9911011193',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5B/20, NIT 5, Near Banke Bihari Mandir',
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
        priceCurrency: 'INR',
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
