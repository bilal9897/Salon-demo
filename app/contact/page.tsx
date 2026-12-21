import type { Metadata } from 'next';
import ContactClient from '@/components/barbershop/ContactClient';
import { CONTACT_FAQS } from '@/lib/seo-pages';
import { buildPageMetadata } from '@/lib/site-config';
import { buildBreadcrumbListNode, buildFaqPageNode, buildSalonNode, buildWebPageNode, buildWebSiteNode } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact, Hours & Directions in NIT 5, Faridabad | Apsara Salon',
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
        title: 'Contact, Hours & Directions in NIT 5, Faridabad | Apsara Salon',
        description:
          'Address, phone numbers (+91 9911011193, 0129 3666259), Google Maps location and opening hours for Apsara Salon Unisex & Academy in NIT 5, Faridabad.',
        type: 'ContactPage',
      }),
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
      buildFaqPageNode(CONTACT_FAQS, '/contact'),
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
