import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import { SERVICES_DIRECTORY_FAQS } from '@/lib/seo-pages';
import { buildPageMetadata } from '@/lib/site-config';
import { buildServicesDirectoryJsonLd } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services & Pricing Menu | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'Complete studio rate card for Apsara Salon Unisex & Academy, NIT 5, Faridabad (Est. 1970): hair styling, colour, keratin, nanoplastia, facials, waxing & bridal makeup.',
  path: '/services',
  ogAlt: 'Apsara Salon Unisex & Academy Services and Pricing Menu',
});

export default function ServicesPage() {
  const jsonLd = buildServicesDirectoryJsonLd(SERVICES_DIRECTORY_FAQS);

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
