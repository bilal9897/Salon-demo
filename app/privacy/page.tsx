import type { Metadata } from 'next';
import PrivacyClient from '@/components/barbershop/PrivacyClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildBreadcrumbListNode, buildSalonNode, buildWebPageNode, buildWebSiteNode } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy & Enquiry Notice | Apsara Salon Unisex & Academy',
  description:
    'Privacy and data handling notice covering appointment enquiries, WhatsApp booking links, embedded Google Maps, and optional analytics at Apsara Salon Unisex & Academy, Faridabad.',
  path: '/privacy',
  ogAlt: 'Privacy Notice — Apsara Salon Unisex & Academy',
});

export default function PrivacyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      buildWebPageNode({
        path: '/privacy',
        title: 'Privacy Policy & Enquiry Notice | Apsara Salon Unisex & Academy',
        description:
          'Privacy information for appointment enquiries, WhatsApp reservations, Google Maps embeds and analytics.',
      }),
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy' },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrivacyClient />
    </>
  );
}
