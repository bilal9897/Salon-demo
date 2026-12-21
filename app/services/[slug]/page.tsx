import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICE_LANDING_PAGES } from '@/lib/seo-pages';
import { buildPageMetadata } from '@/lib/site-config';
import { buildServiceLandingJsonLd } from '@/lib/schema';
import { ServiceLandingView } from '@/components/barbershop/ServiceLandingView';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICE_LANDING_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_LANDING_PAGES[slug];
  if (!page) return {};

  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    ogImage: page.photos[0]?.src,
    ogAlt: page.h1,
  });
}

export default async function ServiceCategoryLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = SERVICE_LANDING_PAGES[slug];
  if (!config) {
    notFound();
  }

  const offers = config.sections.flatMap((s) =>
    s.items.map((i) => ({
      name: i.name,
      price: i.numericPrice,
      priceLabel: i.priceText,
    }))
  );

  const jsonLd = buildServiceLandingJsonLd({
    path: config.path,
    title: config.metaTitle,
    description: config.metaDescription,
    breadcrumbLabel: config.breadcrumb,
    serviceName: config.serviceType,
    serviceCategory: config.serviceType,
    offers,
    faqs: config.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceLandingView config={config} />
    </>
  );
}
