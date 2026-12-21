import type { Metadata } from 'next';
import AcademyClient from '@/components/barbershop/AcademyClient';
import { ACADEMY_FAQS } from '@/lib/seo-pages';
import { buildPageMetadata, SITE_URL } from '@/lib/site-config';
import { buildBreadcrumbListNode, buildFaqPageNode, buildPostalAddressNode, buildSalonNode, buildWebPageNode, buildWebSiteNode } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Hair & Beauty Academy in NIT 5, Faridabad | Apsara Salon',
  description:
    'Enquire about hairdressing & beauty training at Apsara Salon Unisex & Academy, NIT 5, Faridabad (Est. 1970). Mentored by experienced industry trainers.',
  path: '/academy',
  ogAlt: 'Apsara Salon Unisex & Academy — Faridabad',
});

export default function AcademyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      buildWebPageNode({
        path: '/academy',
        title: 'Hair & Beauty Academy in NIT 5, Faridabad | Apsara Salon',
        description:
          'Technical hairdressing & beauty training enquiries at Apsara Salon Unisex & Academy, 5B/20 NIT 5, Faridabad 121001.',
      }),
      {
        '@type': 'EducationalOrganization',
        '@id': `${SITE_URL}/academy#org`,
        name: 'Apsara Salon Unisex & Academy',
        url: `${SITE_URL}/academy`,
        telephone: '+91 9911011193',
        address: buildPostalAddressNode(),
        parentOrganization: { '@id': `${SITE_URL}/#salon` },
      },
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Academy', path: '/academy' },
      ]),
      buildFaqPageNode(ACADEMY_FAQS, '/academy'),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AcademyClient />
    </>
  );
}
