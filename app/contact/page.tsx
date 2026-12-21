import type { Metadata } from 'next';
import ContactClient from '@/components/barbershop/ContactClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildBreadcrumbListNode, buildSalonNode, buildWebPageNode, buildWebSiteNode } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact, Hours & Directions | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Visit Apsara Salon Unisex & Academy at 5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad 121001. Open Daily 8:30 AM – 9:00 PM. Call +91 9911011193.',
  path: '/contact',
  ogAlt: 'Contact Apsara Salon Unisex & Academy, Faridabad',
});

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      buildWebPageNode({
        path: '/contact',
        title: 'Contact, Hours & Directions | Apsara Salon Unisex & Academy, Faridabad',
        description:
          'Address, phone numbers (+91 9911011193, 0129 3666259), Google Maps location and opening hours for Apsara Salon Unisex & Academy in NIT 5, Faridabad.',
        type: 'ContactPage',
      }),
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}
